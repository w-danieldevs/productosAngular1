import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductForm } from './features/products/components/product-form/product-form';
import { ProductList } from './features/products/components/product-list/product-list';
import { ProductCard } from './features/products/components/product-card/product-card';
import { ProductFrom } from './product-from/product-from';
import { ProductPage } from './features/products/pages/product-page/product-page';

@NgModule({
  declarations: [App, ProductForm, ProductList, ProductCard, ProductFrom, ProductPage],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
  bootstrap: [App],
})
export class AppModule {}

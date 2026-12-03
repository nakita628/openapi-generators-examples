import { Elysia } from 'elysia'
import { products } from './modules/products'
import { estimates } from './modules/estimates'
import { me } from './modules/me'
import { history } from './modules/history'

export const app = new Elysia().use(products).use(estimates).use(me).use(history)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

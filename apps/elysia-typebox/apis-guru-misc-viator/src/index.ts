import { Elysia } from 'elysia'
import { available } from './modules/available'
import { booking } from './modules/booking'
import { bookings } from './modules/bookings'
import { health } from './modules/health'
import { merchant } from './modules/merchant'
import { product } from './modules/product'
import { search } from './modules/search'
import { taxonomy } from './modules/taxonomy'

export const app = new Elysia()
  .use(available)
  .use(booking)
  .use(bookings)
  .use(health)
  .use(merchant)
  .use(product)
  .use(search)
  .use(taxonomy)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

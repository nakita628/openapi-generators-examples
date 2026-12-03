import { Elysia } from 'elysia'
import { bookings } from './modules/bookings'
import { hotels } from './modules/hotels'

export const app = new Elysia().use(bookings).use(hotels)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

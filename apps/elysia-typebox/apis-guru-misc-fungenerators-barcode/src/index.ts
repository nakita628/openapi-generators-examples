import { Elysia } from 'elysia'
import { barcode } from './modules/barcode'

export const app = new Elysia().use(barcode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

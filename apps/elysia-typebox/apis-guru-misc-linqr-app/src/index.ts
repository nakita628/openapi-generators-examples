import { Elysia } from 'elysia'
import { batch } from './modules/batch'
import { images } from './modules/images'
import { qrcode } from './modules/qrcode'

export const app = new Elysia().use(batch).use(images).use(qrcode)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

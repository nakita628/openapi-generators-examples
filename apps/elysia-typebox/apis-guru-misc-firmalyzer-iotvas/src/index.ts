import { Elysia } from 'elysia'
import { device } from './modules/device'
import { firmware } from './modules/firmware'

export const app = new Elysia().use(device).use(firmware)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

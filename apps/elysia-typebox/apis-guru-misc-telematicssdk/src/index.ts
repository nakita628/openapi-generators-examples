import { Elysia } from 'elysia'
import { mobilesdk } from './modules/mobilesdk'
import { statistics } from './modules/statistics'

export const app = new Elysia().use(mobilesdk).use(statistics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

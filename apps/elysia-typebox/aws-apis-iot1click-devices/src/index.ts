import { Elysia } from 'elysia'
import { claims } from './modules/claims'
import { devices } from './modules/devices'
import { tags } from './modules/tags'

export const app = new Elysia().use(claims).use(devices).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

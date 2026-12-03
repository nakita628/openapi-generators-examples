import { Elysia } from 'elysia'
import { vochse } from './modules/vochse'

export const app = new Elysia().use(vochse)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

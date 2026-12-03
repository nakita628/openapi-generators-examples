import { Elysia } from 'elysia'
import { meta } from './modules/meta'

export const app = new Elysia().use(meta)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

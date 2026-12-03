import { Elysia } from 'elysia'
import { versions } from './modules/versions'

export const app = new Elysia().use(versions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

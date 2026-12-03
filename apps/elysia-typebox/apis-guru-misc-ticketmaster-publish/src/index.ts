import { Elysia } from 'elysia'
import { publish } from './modules/publish'

export const app = new Elysia().use(publish)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

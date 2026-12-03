import { Elysia } from 'elysia'
import { settings } from './modules/settings'

export const app = new Elysia().use(settings)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

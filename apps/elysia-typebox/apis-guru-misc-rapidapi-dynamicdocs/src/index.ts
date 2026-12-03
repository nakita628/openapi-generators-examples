import { Elysia } from 'elysia'
import { templates } from './modules/templates'

export const app = new Elysia().use(templates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

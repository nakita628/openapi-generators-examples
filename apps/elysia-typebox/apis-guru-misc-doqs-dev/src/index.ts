import { Elysia } from 'elysia'
import { designer } from './modules/designer'
import { templates } from './modules/templates'

export const app = new Elysia().use(designer).use(templates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

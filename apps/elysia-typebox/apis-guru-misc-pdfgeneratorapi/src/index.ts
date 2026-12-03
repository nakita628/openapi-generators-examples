import { Elysia } from 'elysia'
import { templates } from './modules/templates'
import { workspaces } from './modules/workspaces'

export const app = new Elysia().use(templates).use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

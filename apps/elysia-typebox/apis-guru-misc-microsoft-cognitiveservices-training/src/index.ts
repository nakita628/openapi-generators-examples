import { Elysia } from 'elysia'
import { domains } from './modules/domains'
import { projects } from './modules/projects'

export const app = new Elysia().use(domains).use(projects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

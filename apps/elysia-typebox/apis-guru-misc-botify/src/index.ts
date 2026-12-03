import { Elysia } from 'elysia'
import { analyses } from './modules/analyses'
import { projects } from './modules/projects'

export const app = new Elysia().use(analyses).use(projects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

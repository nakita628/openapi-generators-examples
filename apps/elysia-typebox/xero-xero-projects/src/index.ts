import { Elysia } from 'elysia'
import { projects } from './modules/projects'
import { projectsusers } from './modules/projectsusers'

export const app = new Elysia().use(projects).use(projectsusers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { locations } from './modules/locations'
import { projects } from './modules/projects'

export const app = new Elysia().use(locations).use(projects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

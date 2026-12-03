import { Elysia } from 'elysia'
import { projects } from './modules/projects'
import { tags } from './modules/tags'

export const app = new Elysia().use(projects).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

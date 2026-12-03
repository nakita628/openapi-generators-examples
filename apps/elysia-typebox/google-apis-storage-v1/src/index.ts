import { Elysia } from 'elysia'
import { b } from './modules/b'
import { channels } from './modules/channels'
import { projects } from './modules/projects'

export const app = new Elysia().use(b).use(channels).use(projects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

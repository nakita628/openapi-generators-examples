import { Elysia } from 'elysia'
import { notes } from './modules/notes'
import { tasks } from './modules/tasks'

export const app = new Elysia().use(notes).use(tasks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

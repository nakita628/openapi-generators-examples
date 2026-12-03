import { Elysia } from 'elysia'
import { serviceInfo } from './modules/serviceInfo'
import { tasks } from './modules/tasks'

export const app = new Elysia().use(serviceInfo).use(tasks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

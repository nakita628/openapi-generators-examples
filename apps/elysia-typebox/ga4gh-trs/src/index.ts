import { Elysia } from 'elysia'
import { serviceInfo } from './modules/serviceInfo'
import { tools } from './modules/tools'
import { toolclasses } from './modules/toolclasses'

export const app = new Elysia().use(serviceInfo).use(tools).use(toolclasses)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

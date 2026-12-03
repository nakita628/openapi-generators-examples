import { Elysia } from 'elysia'
import { serviceInfo } from './modules/serviceInfo'
import { objects } from './modules/objects'

export const app = new Elysia().use(serviceInfo).use(objects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

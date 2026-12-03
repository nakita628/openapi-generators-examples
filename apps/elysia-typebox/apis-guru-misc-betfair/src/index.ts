import { Elysia } from 'elysia'
import { request } from './modules/request'

export const app = new Elysia().use(request)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

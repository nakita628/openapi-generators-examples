import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { webmasters } from './modules/webmasters'

export const app = new Elysia().use(v1).use(webmasters)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

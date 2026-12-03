import { Elysia } from 'elysia'
import { govid } from './modules/govid'

export const app = new Elysia().use(govid)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { apis } from './modules/apis'

export const app = new Elysia().use(apis)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { query } from './modules/query'

export const app = new Elysia().use(query)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

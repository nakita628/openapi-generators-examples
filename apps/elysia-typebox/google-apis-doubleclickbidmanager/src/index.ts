import { Elysia } from 'elysia'
import { queries } from './modules/queries'
import { query } from './modules/query'

export const app = new Elysia().use(queries).use(query)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

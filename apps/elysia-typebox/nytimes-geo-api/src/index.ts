import { Elysia } from 'elysia'
import { queryJson } from './modules/queryJson'

export const app = new Elysia().use(queryJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

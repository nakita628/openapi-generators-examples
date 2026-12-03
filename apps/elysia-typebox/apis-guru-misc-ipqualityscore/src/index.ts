import { Elysia } from 'elysia'
import { json } from './modules/json'

export const app = new Elysia().use(json)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { names } from './modules/names'

export const app = new Elysia().use(names)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

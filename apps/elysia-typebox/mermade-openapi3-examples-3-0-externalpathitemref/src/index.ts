import { Elysia } from 'elysia'
import { test } from './modules/test'
import { test2 } from './modules/test2'

export const app = new Elysia().use(test).use(test2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

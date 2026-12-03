import { Elysia } from 'elysia'
import { v2 } from './modules/v2'
import { v3 } from './modules/v3'
import { v1 } from './modules/v1'

export const app = new Elysia().use(v2).use(v3).use(v1)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

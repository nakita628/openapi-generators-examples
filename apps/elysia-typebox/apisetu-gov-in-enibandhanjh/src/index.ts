import { Elysia } from 'elysia'
import { rdcer } from './modules/rdcer'
import { regrii } from './modules/regrii'
import { rmcer } from './modules/rmcer'

export const app = new Elysia().use(rdcer).use(regrii).use(rmcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

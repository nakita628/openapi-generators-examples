import { Elysia } from 'elysia'
import { rdcer } from './modules/rdcer'
import { ror1b } from './modules/ror1b'

export const app = new Elysia().use(rdcer).use(ror1b)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

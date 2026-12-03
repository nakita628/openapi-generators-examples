import { Elysia } from 'elysia'
import { generate } from './modules/generate'
import { get } from './modules/get'
import { validate } from './modules/validate'

export const app = new Elysia().use(generate).use(get).use(validate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

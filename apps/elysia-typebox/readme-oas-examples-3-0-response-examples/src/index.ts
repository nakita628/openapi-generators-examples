import { Elysia } from 'elysia'
import { example } from './modules/example'
import { examples } from './modules/examples'

export const app = new Elysia().use(example).use(examples)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { ndcer } from './modules/ndcer'

export const app = new Elysia().use(ndcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

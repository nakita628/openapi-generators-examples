import { Elysia } from 'elysia'
import { trcer } from './modules/trcer'

export const app = new Elysia().use(trcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

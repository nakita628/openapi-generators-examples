import { Elysia } from 'elysia'
import { nbcer } from './modules/nbcer'

export const app = new Elysia().use(nbcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

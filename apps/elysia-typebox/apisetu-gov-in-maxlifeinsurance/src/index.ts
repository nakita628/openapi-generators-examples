import { Elysia } from 'elysia'
import { licer } from './modules/licer'

export const app = new Elysia().use(licer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

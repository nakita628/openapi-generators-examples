import { Elysia } from 'elysia'
import { nncer } from './modules/nncer'

export const app = new Elysia().use(nncer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

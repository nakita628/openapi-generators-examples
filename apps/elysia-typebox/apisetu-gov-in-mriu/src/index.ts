import { Elysia } from 'elysia'
import { dgcer } from './modules/dgcer'

export const app = new Elysia().use(dgcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

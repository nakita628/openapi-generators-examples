import { Elysia } from 'elysia'
import { ai } from './modules/ai'

export const app = new Elysia().use(ai)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

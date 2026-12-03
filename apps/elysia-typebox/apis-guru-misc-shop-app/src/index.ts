import { Elysia } from 'elysia'
import { openai } from './modules/openai'

export const app = new Elysia().use(openai)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

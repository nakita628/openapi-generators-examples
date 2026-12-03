import { Elysia } from 'elysia'
import { suggestions } from './modules/suggestions'

export const app = new Elysia().use(suggestions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

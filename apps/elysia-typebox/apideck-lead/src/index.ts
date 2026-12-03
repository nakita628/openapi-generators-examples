import { Elysia } from 'elysia'
import { lead } from './modules/lead'

export const app = new Elysia().use(lead)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

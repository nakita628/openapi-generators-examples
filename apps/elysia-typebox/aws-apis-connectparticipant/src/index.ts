import { Elysia } from 'elysia'
import { participant } from './modules/participant'

export const app = new Elysia().use(participant)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

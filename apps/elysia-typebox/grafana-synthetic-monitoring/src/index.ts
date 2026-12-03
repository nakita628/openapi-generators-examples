import { Elysia } from 'elysia'
import { secrets } from './modules/secrets'

export const app = new Elysia().use(secrets)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { marketing } from './modules/marketing'

export const app = new Elysia().use(marketing)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

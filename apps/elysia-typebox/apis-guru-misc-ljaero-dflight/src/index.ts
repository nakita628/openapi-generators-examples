import { Elysia } from 'elysia'
import { us } from './modules/us'

export const app = new Elysia().use(us)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

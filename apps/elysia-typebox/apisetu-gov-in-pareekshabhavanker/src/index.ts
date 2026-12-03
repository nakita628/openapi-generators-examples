import { Elysia } from 'elysia'
import { sslcr } from './modules/sslcr'

export const app = new Elysia().use(sslcr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

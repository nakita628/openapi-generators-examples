import { Elysia } from 'elysia'
import { ratcr } from './modules/ratcr'

export const app = new Elysia().use(ratcr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

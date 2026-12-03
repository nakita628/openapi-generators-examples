import { Elysia } from 'elysia'
import { ats } from './modules/ats'

export const app = new Elysia().use(ats)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

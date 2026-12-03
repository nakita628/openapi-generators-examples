import { Elysia } from 'elysia'
import { anything } from './modules/anything'

export const app = new Elysia().use(anything)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { setup } from './modules/setup'

export const app = new Elysia().use(setup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

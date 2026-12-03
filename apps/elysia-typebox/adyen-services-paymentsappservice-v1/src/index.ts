import { Elysia } from 'elysia'
import { merchants } from './modules/merchants'

export const app = new Elysia().use(merchants)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

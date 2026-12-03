import { Elysia } from 'elysia'
import { v1beta3 } from './modules/v1beta3'

export const app = new Elysia().use(v1beta3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

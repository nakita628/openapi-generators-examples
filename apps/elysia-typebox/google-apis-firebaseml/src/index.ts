import { Elysia } from 'elysia'
import { v1beta2 } from './modules/v1beta2'

export const app = new Elysia().use(v1beta2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

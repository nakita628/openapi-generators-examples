import { Elysia } from 'elysia'
import { v1beta } from './modules/v1beta'

export const app = new Elysia().use(v1beta)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

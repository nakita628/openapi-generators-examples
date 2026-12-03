import { Elysia } from 'elysia'
import { v1alpha } from './modules/v1alpha'

export const app = new Elysia().use(v1alpha)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

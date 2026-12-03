import { Elysia } from 'elysia'
import { v1alpha2 } from './modules/v1alpha2'

export const app = new Elysia().use(v1alpha2)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

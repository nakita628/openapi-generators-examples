import { Elysia } from 'elysia'
import { v2beta } from './modules/v2beta'

export const app = new Elysia().use(v2beta)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

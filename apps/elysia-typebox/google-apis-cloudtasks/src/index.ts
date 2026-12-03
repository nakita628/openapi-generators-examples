import { Elysia } from 'elysia'
import { v2beta3 } from './modules/v2beta3'

export const app = new Elysia().use(v2beta3)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { magneticField } from './modules/magneticField'

export const app = new Elysia().use(magneticField)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

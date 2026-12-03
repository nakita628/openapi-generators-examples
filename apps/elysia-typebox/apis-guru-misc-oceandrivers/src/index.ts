import { Elysia } from 'elysia'
import { v10 } from './modules/v10'

export const app = new Elysia().use(v10)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

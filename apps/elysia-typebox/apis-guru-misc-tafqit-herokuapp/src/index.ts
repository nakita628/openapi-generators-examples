import { Elysia } from 'elysia'
import { convert } from './modules/convert'

export const app = new Elysia().use(convert)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

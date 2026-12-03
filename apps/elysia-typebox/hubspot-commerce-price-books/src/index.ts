import { Elysia } from 'elysia'
import { commerce } from './modules/commerce'

export const app = new Elysia().use(commerce)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { k } from './modules/k'

export const app = new Elysia().use(k)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

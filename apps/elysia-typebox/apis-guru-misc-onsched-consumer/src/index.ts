import { Elysia } from 'elysia'
import { consumer } from './modules/consumer'

export const app = new Elysia().use(consumer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

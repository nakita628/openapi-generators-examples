import { Elysia } from 'elysia'
import { info0Json } from './modules/info0Json'

export const app = new Elysia().use(info0Json)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

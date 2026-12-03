import { Elysia } from 'elysia'
import { proxy } from './modules/proxy'

export const app = new Elysia().use(proxy)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

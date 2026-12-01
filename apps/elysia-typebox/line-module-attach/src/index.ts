import { Elysia } from 'elysia'
import { module } from './modules/module'

export const app = new Elysia().use(module)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

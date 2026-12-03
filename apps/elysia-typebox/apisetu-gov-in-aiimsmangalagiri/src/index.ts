import { Elysia } from 'elysia'
import { labrp } from './modules/labrp'

export const app = new Elysia().use(labrp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { dpcer } from './modules/dpcer'

export const app = new Elysia().use(dpcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

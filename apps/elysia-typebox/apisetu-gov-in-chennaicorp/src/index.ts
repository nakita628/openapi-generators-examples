import { Elysia } from 'elysia'
import { btcer } from './modules/btcer'
import { dtcer } from './modules/dtcer'

export const app = new Elysia().use(btcer).use(dtcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

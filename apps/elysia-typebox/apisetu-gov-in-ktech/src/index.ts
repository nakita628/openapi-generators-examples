import { Elysia } from 'elysia'
import { cocer } from './modules/cocer'
import { rfcer } from './modules/rfcer'

export const app = new Elysia().use(cocer).use(rfcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

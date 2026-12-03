import { Elysia } from 'elysia'
import { ctcer } from './modules/ctcer'
import { ewcer } from './modules/ewcer'
import { incer } from './modules/incer'
import { rscer } from './modules/rscer'

export const app = new Elysia().use(ctcer).use(ewcer).use(incer).use(rscer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

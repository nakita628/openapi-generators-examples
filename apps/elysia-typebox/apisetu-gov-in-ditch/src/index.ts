import { Elysia } from 'elysia'
import { incer } from './modules/incer'
import { rmcer } from './modules/rmcer'
import { rscer } from './modules/rscer'
import { sicrd } from './modules/sicrd'

export const app = new Elysia().use(incer).use(rmcer).use(rscer).use(sicrd)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

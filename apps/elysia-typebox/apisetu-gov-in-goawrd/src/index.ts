import { Elysia } from 'elysia'
import { ercer } from './modules/ercer'
import { pfdaw } from './modules/pfdaw'
import { tpcer } from './modules/tpcer'

export const app = new Elysia().use(ercer).use(pfdaw).use(tpcer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

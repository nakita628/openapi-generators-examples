import { Elysia } from 'elysia'
import { oauth } from './modules/oauth'
import { wellKnown } from './modules/wellKnown'
import { opik } from './modules/opik'
import { v1 } from './modules/v1'
import { isAlive } from './modules/isAlive'

export const app = new Elysia().use(oauth).use(wellKnown).use(opik).use(v1).use(isAlive)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

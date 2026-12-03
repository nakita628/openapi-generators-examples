import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { cvipc } from './modules/cvipc'
import { gicer } from './modules/gicer'
import { hlipc } from './modules/hlipc'
import { hmipc } from './modules/hmipc'
import { twipc } from './modules/twipc'

export const app = new Elysia().use(cripc).use(cvipc).use(gicer).use(hlipc).use(hmipc).use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { hlipc } from './modules/hlipc'
import { twipc } from './modules/twipc'

export const app = new Elysia().use(cripc).use(hlipc).use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { cripc } from './modules/cripc'
import { twipc } from './modules/twipc'

export const app = new Elysia().use(cripc).use(twipc)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

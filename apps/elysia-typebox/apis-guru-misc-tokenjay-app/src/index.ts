import { Elysia } from 'elysia'
import { ageusd } from './modules/ageusd'
import { cancelbabel } from './modules/cancelbabel'
import { createbabel } from './modules/createbabel'
import { mosaik } from './modules/mosaik'
import { payment } from './modules/payment'
import { peers } from './modules/peers'
import { sigrsv } from './modules/sigrsv'
import { sigusd } from './modules/sigusd'
import { tokens } from './modules/tokens'

export const app = new Elysia()
  .use(ageusd)
  .use(cancelbabel)
  .use(createbabel)
  .use(mosaik)
  .use(payment)
  .use(peers)
  .use(sigrsv)
  .use(sigusd)
  .use(tokens)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

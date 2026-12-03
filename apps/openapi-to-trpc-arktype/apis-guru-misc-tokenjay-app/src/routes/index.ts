import { initTRPC } from '@trpc/server'
import { ageusdRouter } from './ageusd'
import { cancelbabelRouter } from './cancelbabel'
import { createbabelRouter } from './createbabel'
import { mosaikRouter } from './mosaik'
import { paymentRouter } from './payment'
import { peersRouter } from './peers'
import { sigrsvRouter } from './sigrsv'
import { sigusdRouter } from './sigusd'
import { tokensRouter } from './tokens'

const t = initTRPC.create()

export const appRouter = t.router({
  ageusd: ageusdRouter,
  cancelbabel: cancelbabelRouter,
  createbabel: createbabelRouter,
  mosaik: mosaikRouter,
  payment: paymentRouter,
  peers: peersRouter,
  sigrsv: sigrsvRouter,
  sigusd: sigusdRouter,
  tokens: tokensRouter,
})

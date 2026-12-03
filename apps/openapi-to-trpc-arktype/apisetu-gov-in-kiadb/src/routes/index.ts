import { initTRPC } from '@trpc/server'
import { alltrRouter } from './alltr'
import { bknocRouter } from './bknoc'
import { bpcerRouter } from './bpcer'
import { cfltrRouter } from './cfltr'
import { lcsagRouter } from './lcsag'
import { pscerRouter } from './pscer'
import { psnocRouter } from './psnoc'
import { wtrblRouter } from './wtrbl'

const t = initTRPC.create()

export const appRouter = t.router({
  alltr: alltrRouter,
  bknoc: bknocRouter,
  bpcer: bpcerRouter,
  cfltr: cfltrRouter,
  lcsag: lcsagRouter,
  pscer: pscerRouter,
  psnoc: psnocRouter,
  wtrbl: wtrblRouter,
})

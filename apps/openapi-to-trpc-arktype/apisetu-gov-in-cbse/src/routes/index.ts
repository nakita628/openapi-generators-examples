import { initTRPC } from '@trpc/server'
import { hpcerRouter } from './hpcer'
import { hscerRouter } from './hscer'
import { hsmgrRouter } from './hsmgr'
import { nchscRouter } from './nchsc'
import { nctscRouter } from './nctsc'
import { nsescRouter } from './nsesc'
import { nstscRouter } from './nstsc'
import { ntltrRouter } from './ntltr'
import { ntmksRouter } from './ntmks'
import { skhscRouter } from './skhsc'
import { sktscRouter } from './sktsc'
import { spcerRouter } from './spcer'
import { sscerRouter } from './sscer'
import { ssmgrRouter } from './ssmgr'
import { tetcrRouter } from './tetcr'
import { tetmsRouter } from './tetms'

const t = initTRPC.create()

export const appRouter = t.router({
  hpcer: hpcerRouter,
  hscer: hscerRouter,
  hsmgr: hsmgrRouter,
  nchsc: nchscRouter,
  nctsc: nctscRouter,
  nsesc: nsescRouter,
  nstsc: nstscRouter,
  ntltr: ntltrRouter,
  ntmks: ntmksRouter,
  skhsc: skhscRouter,
  sktsc: sktscRouter,
  spcer: spcerRouter,
  sscer: sscerRouter,
  ssmgr: ssmgrRouter,
  tetcr: tetcrRouter,
  tetms: tetmsRouter,
})

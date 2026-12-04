import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthAlive: t.procedure
    .output(type({ status: type('string').describe('Always "ok".') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReady: t.procedure
    .output(type({ status: type('string').describe('Always "ok".') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

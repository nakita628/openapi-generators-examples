import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(type(type({ 'iso_3166_1?': 'string', 'english_name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getfullnamematchRouter = t.router({
  getGetfullnamematch: t.procedure
    .input(type({ license: 'string', fullname: 'string' }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

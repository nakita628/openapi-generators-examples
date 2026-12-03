import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getfullnameparsedmatchRouter = t.router({
  getGetfullnameparsedmatch: t.procedure
    .input(type({ license: 'string', firstname: 'string', lastname: 'string' }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

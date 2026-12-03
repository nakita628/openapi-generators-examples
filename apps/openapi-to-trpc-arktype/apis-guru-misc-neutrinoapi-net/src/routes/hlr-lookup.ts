import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HLRLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const hlrLookupRouter = t.router({
  getHlrLookup: t.procedure
    .input(type({ number: 'string', 'country-code?': 'string' }))
    .output(HLRLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

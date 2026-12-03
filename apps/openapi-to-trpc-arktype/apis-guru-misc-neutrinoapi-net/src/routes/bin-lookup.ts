import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BINLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const binLookupRouter = t.router({
  getBinLookup: t.procedure
    .input(type({ 'bin-number': 'string', 'customer-ip?': 'string' }))
    .output(BINLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

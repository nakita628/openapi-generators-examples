import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const IPLookupRouter = t.router({
  getIPLookup: t.procedure
    .input(
      type({
        key: 'string',
        ip: 'string',
        'params?': 'string',
        'lang?': 'string',
        'format?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

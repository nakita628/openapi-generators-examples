import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const BulkLookupRouter = t.router({
  getBulkLookup: t.procedure
    .input(
      type({
        key: 'string',
        ips: 'string',
        'params?': 'string',
        'lang?': 'string',
        'format?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

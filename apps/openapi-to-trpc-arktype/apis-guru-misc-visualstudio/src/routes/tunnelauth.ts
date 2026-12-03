import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const tunnelauthRouter = t.router({
  getTunnelauth: t.procedure
    .input(
      type({
        'id?': 'string',
        'cluster?': 'string',
        'name?': 'string',
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pb?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTunnelauth: t.procedure
    .input(
      type({
        'op?': 'string',
        'id?': 'string',
        'cluster?': 'string',
        'name?': 'string',
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

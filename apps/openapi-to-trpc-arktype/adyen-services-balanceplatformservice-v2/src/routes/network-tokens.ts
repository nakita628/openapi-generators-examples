import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetNetworkTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const networkTokensRouter = t.router({
  getNetworkTokensNetworkTokenId: t.procedure
    .input(type({ networkTokenId: 'string' }))
    .output(GetNetworkTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkTokensNetworkTokenId: t.procedure
    .input(
      type({
        networkTokenId: 'string',
        'status?': type("'active' | 'suspended' | 'closed'").describe(
          'The new status of the network token. Possible values: **active**, **suspended**, **closed**. The **closed** status is final and cannot be changed.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

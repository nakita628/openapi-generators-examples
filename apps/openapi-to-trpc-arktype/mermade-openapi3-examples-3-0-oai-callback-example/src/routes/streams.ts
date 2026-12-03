import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const streamsRouter = t.router({
  postStreams: t.procedure
    .input(type({ callbackUrl: 'string.url' }))
    .output(
      type({
        subscriptionId: type('string').describe(
          'this unique identifier allows management of the subscription',
        ),
      }).describe('subscription information'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

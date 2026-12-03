import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpotInstanceRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotInstanceRequestsRouter = t.router({
  getActionCancelSpotInstanceRequests: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        SpotInstanceRequestId: type(type(SpotInstanceRequestIdSchema).and('unknown')).array(),
        Action: "'CancelSpotInstanceRequests'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotInstanceRequests: t.procedure
    .input(type({ Action: "'CancelSpotInstanceRequests'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

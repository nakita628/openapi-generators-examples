import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelSpotFleetRequestsRouter = t.router({
  getActionCancelSpotFleetRequests: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        SpotFleetRequestId: type(type(SpotFleetRequestIdSchema).and('unknown')).array(),
        TerminateInstances: 'boolean',
        Action: "'CancelSpotFleetRequests'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelSpotFleetRequests: t.procedure
    .input(type({ Action: "'CancelSpotFleetRequests'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

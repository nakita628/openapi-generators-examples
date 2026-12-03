import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetCapacityReservationUsageRouter = t.router({
  getActionGetCapacityReservationUsage: t.procedure
    .input(
      type({
        CapacityReservationId: 'string',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'DryRun?': 'boolean',
        Action: "'GetCapacityReservationUsage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetCapacityReservationUsage: t.procedure
    .input(type({ Action: "'GetCapacityReservationUsage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

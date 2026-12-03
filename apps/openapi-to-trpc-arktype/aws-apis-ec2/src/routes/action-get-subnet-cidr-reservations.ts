import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetSubnetCidrReservationsRouter = t.router({
  getActionGetSubnetCidrReservations: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        SubnetId: 'string',
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'GetSubnetCidrReservations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSubnetCidrReservations: t.procedure
    .input(type({ Action: "'GetSubnetCidrReservations'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

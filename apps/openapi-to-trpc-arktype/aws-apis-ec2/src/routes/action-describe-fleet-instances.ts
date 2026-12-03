import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFleetInstancesRouter = t.router({
  getActionDescribeFleetInstances: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        FleetId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeFleetInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleetInstances: t.procedure
    .input(type({ Action: "'DescribeFleetInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

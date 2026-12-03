import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, FleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeFleetsRouter = t.router({
  getActionDescribeFleets: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        'FleetId?': type(FleetIdSchema).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        Action: "'DescribeFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFleets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

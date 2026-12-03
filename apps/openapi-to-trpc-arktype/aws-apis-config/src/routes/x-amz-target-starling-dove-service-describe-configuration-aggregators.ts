import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConfigurationAggregatorNameListSchema,
  DescribeConfigurationAggregatorsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsRouter = t.router({
  postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregators: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        'ConfigurationAggregatorNames?': type(ConfigurationAggregatorNameListSchema).and(
          type('unknown').describe('The name of the configuration aggregators.'),
        ),
      }),
    )
    .output(DescribeConfigurationAggregatorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

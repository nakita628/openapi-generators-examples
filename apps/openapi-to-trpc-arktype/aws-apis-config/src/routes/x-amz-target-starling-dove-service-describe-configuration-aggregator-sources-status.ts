import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AggregatedSourceStatusTypeListSchema,
  ConfigurationAggregatorNameSchema,
  DescribeConfigurationAggregatorSourcesStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus: t.procedure
      .input(
        type({
          'Limit?': 'string',
          'NextToken?': 'string',
          ConfigurationAggregatorName: type(ConfigurationAggregatorNameSchema).and(
            type('unknown').describe('The name of the configuration aggregator.'),
          ),
          'UpdateStatus?': type(AggregatedSourceStatusTypeListSchema).and(
            type('unknown').describe(
              '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
            ),
          ),
        }),
      )
      .output(DescribeConfigurationAggregatorSourcesStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

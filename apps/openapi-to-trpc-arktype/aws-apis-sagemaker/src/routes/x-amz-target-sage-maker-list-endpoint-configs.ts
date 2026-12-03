import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  ListEndpointConfigsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEndpointConfigsRouter = t.router({
  postXAmzTargetSageMakerListEndpointConfigs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortBy?': type(EndpointConfigSortKeySchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(OrderKeySchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Descending</code>.',
          ),
        ),
        'NameContains?': type(EndpointConfigNameContainsSchema).and(
          type('unknown').describe(
            'A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string. ',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only endpoint configurations created before the specified time (timestamp).',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).',
          ),
        ),
      }),
    )
    .output(ListEndpointConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

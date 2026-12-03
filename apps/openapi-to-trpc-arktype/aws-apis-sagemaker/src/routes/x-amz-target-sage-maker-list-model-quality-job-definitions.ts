import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointNameSchema,
  ListModelQualityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelQualityJobDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListModelQualityJobDefinitions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'EndpointName?': type(EndpointNameSchema).and(
          type('unknown').describe(
            'A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.',
          ),
        ),
        'SortBy?': type(MonitoringJobDefinitionSortKeySchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Descending</code>.',
          ),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified string.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only model quality monitoring job definitions created before the specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only model quality monitoring job definitions created after the specified time.',
          ),
        ),
      }),
    )
    .output(ListModelQualityJobDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

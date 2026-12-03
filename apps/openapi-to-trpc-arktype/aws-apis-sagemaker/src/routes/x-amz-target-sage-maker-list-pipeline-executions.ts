import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListPipelineExecutionsResponseSchema,
  PipelineNameOrArnSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PipelineName: type(PipelineNameOrArnSchema).and(
          type('unknown').describe('The name of the pipeline.'),
        ),
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns the pipeline executions that were created after a specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns the pipeline executions that were created before a specified time.',
          ),
        ),
        'SortBy?': type(SortPipelineExecutionsBySchema).and(
          type('unknown').describe(
            'The field by which to sort results. The default is <code>CreatedTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order for results.'),
        ),
      }),
    )
    .output(ListPipelineExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

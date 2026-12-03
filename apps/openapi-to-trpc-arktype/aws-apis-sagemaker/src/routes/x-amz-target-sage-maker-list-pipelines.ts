import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListPipelinesResponseSchema,
  PipelineNameSchema,
  SortOrderSchema,
  SortPipelinesBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelinesRouter = t.router({
  postXAmzTargetSageMakerListPipelines: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'PipelineNamePrefix?': type(PipelineNameSchema).and(
          type('unknown').describe('The prefix of the pipeline name.'),
        ),
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns the pipelines that were created after a specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns the pipelines that were created before a specified time.',
          ),
        ),
        'SortBy?': type(SortPipelinesBySchema).and(
          type('unknown').describe(
            'The field by which to sort results. The default is <code>CreatedTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order for results.'),
        ),
      }),
    )
    .output(ListPipelinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

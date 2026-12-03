import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListPipelineExecutionStepsResponseSchema,
  PipelineExecutionArnSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineExecutionStepsRouter = t.router({
  postXAmzTargetSageMakerListPipelineExecutionSteps: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'PipelineExecutionArn?': type(PipelineExecutionArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline execution.'),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The field by which to sort results. The default is <code>CreatedTime</code>.',
          ),
        ),
      }),
    )
    .output(ListPipelineExecutionStepsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

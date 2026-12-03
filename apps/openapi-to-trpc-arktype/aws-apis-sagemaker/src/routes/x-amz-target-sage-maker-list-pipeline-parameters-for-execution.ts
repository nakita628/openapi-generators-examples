import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListPipelineParametersForExecutionResponseSchema,
  PipelineExecutionArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListPipelineParametersForExecutionRouter = t.router({
  postXAmzTargetSageMakerListPipelineParametersForExecution: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PipelineExecutionArn: type(PipelineExecutionArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the pipeline execution.'),
        ),
      }),
    )
    .output(ListPipelineParametersForExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

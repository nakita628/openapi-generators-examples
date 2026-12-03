import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListPipelineExecutionsOutputSchema, PipelineNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelineExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelineExecutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        pipelineName: type(PipelineNameSchema).and(
          type('unknown').describe(
            'The name of the pipeline for which you want to get execution summary information.',
          ),
        ),
      }),
    )
    .output(ListPipelineExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

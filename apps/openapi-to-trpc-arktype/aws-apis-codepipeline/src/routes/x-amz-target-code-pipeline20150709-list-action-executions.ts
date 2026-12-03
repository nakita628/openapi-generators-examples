import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionExecutionFilterSchema,
  ListActionExecutionsOutputSchema,
  PipelineNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionExecutionsRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionExecutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        pipelineName: type(PipelineNameSchema).and(
          type('unknown').describe(
            ' The name of the pipeline for which you want to list action execution history.',
          ),
        ),
        'filter?': type(ActionExecutionFilterSchema).and(
          type('unknown').describe('Input information used to filter action execution history.'),
        ),
      }),
    )
    .output(ListActionExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

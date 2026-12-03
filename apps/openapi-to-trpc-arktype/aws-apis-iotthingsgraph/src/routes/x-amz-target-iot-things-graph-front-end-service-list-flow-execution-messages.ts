import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FlowExecutionIdSchema, ListFlowExecutionMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        flowExecutionId: type(FlowExecutionIdSchema).and(
          type('unknown').describe('The ID of the flow execution.'),
        ),
      }),
    )
    .output(ListFlowExecutionMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

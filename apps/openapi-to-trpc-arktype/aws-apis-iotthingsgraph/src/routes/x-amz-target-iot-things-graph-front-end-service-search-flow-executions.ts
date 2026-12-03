import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FlowExecutionIdSchema,
  SearchFlowExecutionsResponseSchema,
  TimestampSchema,
  UrnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        systemInstanceId: type(UrnSchema).and(
          type('unknown').describe('The ID of the system instance that contains the flow.'),
        ),
        'flowExecutionId?': type(FlowExecutionIdSchema).and(
          type('unknown').describe('The ID of a flow execution.'),
        ),
        'startTime?': type(TimestampSchema).and(
          type('unknown').describe('The date and time of the earliest flow execution to return.'),
        ),
        'endTime?': type(TimestampSchema).and(
          type('unknown').describe('The date and time of the latest flow execution to return.'),
        ),
      }),
    )
    .output(SearchFlowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

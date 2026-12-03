import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  GetExecutionHistoryOutputSchema,
  IncludeExecutionDataGetExecutionHistorySchema,
  ReverseOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsGetExecutionHistoryRouter = t.router({
  postXAmzTargetAWSStepFunctionsGetExecutionHistory: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        executionArn: type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the execution.'),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'Lists events in descending order of their <code>timeStamp</code>.',
          ),
        ),
        'includeExecutionData?': type(IncludeExecutionDataGetExecutionHistorySchema).and(
          type('unknown').describe(
            'You can select whether execution data (input or output of a history event) is returned. The default is <code>true</code>.',
          ),
        ),
      }),
    )
    .output(GetExecutionHistoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomationExecutionFilterListSchema,
  DescribeAutomationExecutionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAutomationExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAutomationExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(AutomationExecutionFilterListSchema).and(
          type('unknown').describe(
            'Filters used to limit the scope of executions that are requested.',
          ),
        ),
      }),
    )
    .output(DescribeAutomationExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

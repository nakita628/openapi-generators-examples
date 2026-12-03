import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutomationExecutionIdSchema,
  BooleanSchema,
  DescribeAutomationStepExecutionsResultSchema,
  StepExecutionFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAutomationStepExecutionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAutomationStepExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AutomationExecutionId: type(AutomationExecutionIdSchema).and(
          type('unknown').describe(
            'The Automation execution ID for which you want step execution descriptions.',
          ),
        ),
        'Filters?': type(StepExecutionFilterListSchema).and(
          type('unknown').describe(
            'One or more filters to limit the number of step executions returned by the request.',
          ),
        ),
        'ReverseOrder?': type(BooleanSchema).and(
          type('unknown').describe(
            "Indicates whether to list step executions in reverse order by start time. The default value is 'false'.",
          ),
        ),
      }),
    )
    .output(DescribeAutomationStepExecutionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

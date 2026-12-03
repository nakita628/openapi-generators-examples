import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainNameSchema,
  HistorySchema,
  ReverseOrderSchema,
  WorkflowExecutionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistory: t.procedure
    .input(
      type({
        'maximumPageSize?': 'string',
        'nextPageToken?': 'string',
        domain: type(DomainNameSchema).and(
          type('unknown').describe('The name of the domain containing the workflow execution.'),
        ),
        execution: type(WorkflowExecutionSchema).and(
          type('unknown').describe(
            'Specifies the workflow execution for which to return the history.',
          ),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
          ),
        ),
      }),
    )
    .output(HistorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

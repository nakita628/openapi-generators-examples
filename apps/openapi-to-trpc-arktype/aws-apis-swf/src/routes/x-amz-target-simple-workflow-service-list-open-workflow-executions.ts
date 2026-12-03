import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainNameSchema,
  ExecutionTimeFilterSchema,
  ReverseOrderSchema,
  TagFilterSchema,
  WorkflowExecutionFilterSchema,
  WorkflowExecutionInfosSchema,
  WorkflowTypeFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutions: t.procedure
    .input(
      type({
        'maximumPageSize?': 'string',
        'nextPageToken?': 'string',
        domain: type(DomainNameSchema).and(
          type('unknown').describe(
            'The name of the domain that contains the workflow executions to list.',
          ),
        ),
        startTimeFilter: type(ExecutionTimeFilterSchema).and(
          type('unknown').describe(
            'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
          ),
        ),
        'typeFilter?': type(WorkflowTypeFilterSchema).and(
          type('unknown').describe(
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
        'tagFilter?': type(TagFilterSchema).and(
          type('unknown').describe(
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
        'reverseOrder?': type(ReverseOrderSchema).and(
          type('unknown').describe(
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
          ),
        ),
        'executionFilter?': type(WorkflowExecutionFilterSchema).and(
          type('unknown').describe(
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
          ),
        ),
      }),
    )
    .output(WorkflowExecutionInfosSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

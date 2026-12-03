import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWorkflowStepExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowStepExecutionsRouter = t.router({
  postListWorkflowStepExecutions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        workflowExecutionId: type('string')
          .and(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .describe(
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
          ),
      }),
    )
    .output(ListWorkflowStepExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

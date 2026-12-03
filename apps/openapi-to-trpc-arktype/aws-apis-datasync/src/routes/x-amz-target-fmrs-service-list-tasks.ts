import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTasksResponseSchema, TaskFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTasksRouter = t.router({
  postXAmzTargetFmrsServiceListTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(TaskFiltersSchema).and(
          type('unknown').describe(
            'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
          ),
        ),
      }),
    )
    .output(ListTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

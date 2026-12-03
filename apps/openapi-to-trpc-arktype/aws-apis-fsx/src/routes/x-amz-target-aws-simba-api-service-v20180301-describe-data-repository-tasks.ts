import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataRepositoryTaskFiltersSchema,
  DescribeDataRepositoryTasksResponseSchema,
  TaskIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TaskIds?': type(TaskIdsSchema).and(
          type('unknown').describe(
            '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
          ),
        ),
        'Filters?': type(DataRepositoryTaskFiltersSchema).and(
          type('unknown').describe(
            '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
          ),
        ),
      }),
    )
    .output(DescribeDataRepositoryTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

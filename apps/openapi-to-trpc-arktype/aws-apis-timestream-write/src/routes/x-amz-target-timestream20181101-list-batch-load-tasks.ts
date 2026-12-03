import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchLoadStatusSchema, ListBatchLoadTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListBatchLoadTasksRouter = t.router({
  postXAmzTargetTimestream20181101ListBatchLoadTasks: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TaskStatus?': type(BatchLoadStatusSchema).and(
          type('unknown').describe('Status of the batch load task.'),
        ),
      }),
    )
    .output(ListBatchLoadTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

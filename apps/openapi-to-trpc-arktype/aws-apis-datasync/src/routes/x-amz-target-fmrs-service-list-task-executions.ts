import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTaskExecutionsResponseSchema, TaskArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceListTaskExecutionsRouter = t.router({
  postXAmzTargetFmrsServiceListTaskExecutions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'TaskArn?': type(TaskArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
          ),
        ),
      }),
    )
    .output(ListTaskExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

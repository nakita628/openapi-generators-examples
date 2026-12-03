import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppRunnerResourceArnSchema, ListOperationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListOperationsRouter = t.router({
  postXAmzTargetAppRunnerListOperations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceArn: type(AppRunnerResourceArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the App Runner service that you want a list of operations for.',
          ),
        ),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListUsersResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListUsersRouter = t.router({
  postXAmzTargetTransferServiceListUsers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServerId: type(ServerIdSchema).and(
          type('unknown').describe(
            'A system-assigned unique identifier for a server that has users assigned to it.',
          ),
        ),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

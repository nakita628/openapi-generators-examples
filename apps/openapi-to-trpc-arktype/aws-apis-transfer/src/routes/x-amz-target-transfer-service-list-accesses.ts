import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAccessesResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListAccessesRouter = t.router({
  postXAmzTargetTransferServiceListAccesses: t.procedure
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
    .output(ListAccessesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

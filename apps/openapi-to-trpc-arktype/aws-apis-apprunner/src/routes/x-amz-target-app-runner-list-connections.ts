import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionNameSchema, ListConnectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListConnections: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ConnectionName?': type(ConnectionNameSchema).and(
          type('unknown').describe(
            "If specified, only this connection is returned. If not specified, the result isn't filtered by name.",
          ),
        ),
      }),
    )
    .output(ListConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

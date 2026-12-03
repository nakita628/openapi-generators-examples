import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeServersResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeServersRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeServers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ServerName?': type(ServerNameSchema).and(
          type('unknown').describe('Describes the server with the specified ServerName.'),
        ),
      }),
    )
    .output(DescribeServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

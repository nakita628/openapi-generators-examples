import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEventsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeEventsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeEvents: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServerName: type(ServerNameSchema).and(
          type('unknown').describe('The name of the server for which you want to view events.'),
        ),
      }),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

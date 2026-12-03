import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListHostsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts: t.procedure
      .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
      .output(ListHostsOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

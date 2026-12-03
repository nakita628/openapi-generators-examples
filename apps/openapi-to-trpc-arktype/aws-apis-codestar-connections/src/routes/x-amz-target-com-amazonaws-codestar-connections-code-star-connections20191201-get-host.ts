import { initTRPC, TRPCError } from '@trpc/server'
import { GetHostInputSchema, GetHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost: t.procedure
      .input(GetHostInputSchema)
      .output(GetHostOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

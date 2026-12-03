import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConnectionInputSchema, DeleteConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection:
      t.procedure
        .input(DeleteConnectionInputSchema)
        .output(DeleteConnectionOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })

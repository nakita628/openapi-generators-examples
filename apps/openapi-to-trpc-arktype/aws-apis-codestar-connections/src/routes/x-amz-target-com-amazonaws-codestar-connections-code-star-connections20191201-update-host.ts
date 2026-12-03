import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateHostInputSchema, UpdateHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost: t.procedure
      .input(UpdateHostInputSchema)
      .output(UpdateHostOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

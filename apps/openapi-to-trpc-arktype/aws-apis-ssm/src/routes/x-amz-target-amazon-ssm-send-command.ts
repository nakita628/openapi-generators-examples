import { initTRPC, TRPCError } from '@trpc/server'
import { SendCommandRequestSchema, SendCommandResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMSendCommandRouter = t.router({
  postXAmzTargetAmazonSSMSendCommand: t.procedure
    .input(SendCommandRequestSchema)
    .output(SendCommandResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

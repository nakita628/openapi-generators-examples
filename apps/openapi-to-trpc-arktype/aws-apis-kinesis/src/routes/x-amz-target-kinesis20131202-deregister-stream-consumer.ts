import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterStreamConsumerInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DeregisterStreamConsumerRouter = t.router({
  postXAmzTargetKinesis20131202DeregisterStreamConsumer: t.procedure
    .input(DeregisterStreamConsumerInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

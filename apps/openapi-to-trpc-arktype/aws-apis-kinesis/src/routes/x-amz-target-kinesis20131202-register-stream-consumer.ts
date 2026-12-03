import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterStreamConsumerInputSchema,
  RegisterStreamConsumerOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202RegisterStreamConsumerRouter = t.router({
  postXAmzTargetKinesis20131202RegisterStreamConsumer: t.procedure
    .input(RegisterStreamConsumerInputSchema)
    .output(RegisterStreamConsumerOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDeliveryStreamInputSchema, DeleteDeliveryStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFirehose20150804DeleteDeliveryStreamRouter = t.router({
  postXAmzTargetFirehose20150804DeleteDeliveryStream: t.procedure
    .input(DeleteDeliveryStreamInputSchema)
    .output(DeleteDeliveryStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

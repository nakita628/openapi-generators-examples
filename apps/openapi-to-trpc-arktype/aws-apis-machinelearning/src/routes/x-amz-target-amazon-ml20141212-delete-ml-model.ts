import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMLModelInputSchema, DeleteMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteMLModel: t.procedure
    .input(DeleteMLModelInputSchema)
    .output(DeleteMLModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

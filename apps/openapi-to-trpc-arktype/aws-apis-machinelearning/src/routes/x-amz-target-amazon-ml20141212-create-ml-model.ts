import { initTRPC, TRPCError } from '@trpc/server'
import { CreateMLModelInputSchema, CreateMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212CreateMLModel: t.procedure
    .input(CreateMLModelInputSchema)
    .output(CreateMLModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

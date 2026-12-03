import { initTRPC, TRPCError } from '@trpc/server'
import { GetMLModelInputSchema, GetMLModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetMLModelRouter = t.router({
  postXAmzTargetAmazonML20141212GetMLModel: t.procedure
    .input(GetMLModelInputSchema)
    .output(GetMLModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709UntagResourceRouter = t.router({
  postXAmzTargetCodePipeline20150709UntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

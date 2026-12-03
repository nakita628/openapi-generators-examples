import { initTRPC, TRPCError } from '@trpc/server'
import { PutActionRevisionInputSchema, PutActionRevisionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutActionRevisionRouter = t.router({
  postXAmzTargetCodePipeline20150709PutActionRevision: t.procedure
    .input(PutActionRevisionInputSchema)
    .output(PutActionRevisionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { UntagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UntagResourceRouter = t.router({
  postXAmzTargetCodeCommit20150413UntagResource: t.procedure
    .input(UntagResourceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

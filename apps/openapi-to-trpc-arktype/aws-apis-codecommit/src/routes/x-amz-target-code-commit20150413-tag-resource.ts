import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413TagResourceRouter = t.router({
  postXAmzTargetCodeCommit20150413TagResource: t.procedure
    .input(TagResourceInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

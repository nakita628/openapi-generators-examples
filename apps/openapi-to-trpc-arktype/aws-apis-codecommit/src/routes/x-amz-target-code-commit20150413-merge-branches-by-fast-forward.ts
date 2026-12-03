import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergeBranchesByFastForwardInputSchema,
  MergeBranchesByFastForwardOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesByFastForwardRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesByFastForward: t.procedure
    .input(MergeBranchesByFastForwardInputSchema)
    .output(MergeBranchesByFastForwardOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

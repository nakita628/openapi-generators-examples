import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergeBranchesByThreeWayInputSchema,
  MergeBranchesByThreeWayOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesByThreeWayRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesByThreeWay: t.procedure
    .input(MergeBranchesByThreeWayInputSchema)
    .output(MergeBranchesByThreeWayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

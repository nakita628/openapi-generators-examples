import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterPatchBaselineForPatchGroupRequestSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterPatchBaselineForPatchGroup: t.procedure
    .input(DeregisterPatchBaselineForPatchGroupRequestSchema)
    .output(DeregisterPatchBaselineForPatchGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

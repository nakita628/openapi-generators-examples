import { initTRPC, TRPCError } from '@trpc/server'
import { RollbackApplicationRequestSchema, RollbackApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523RollbackApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523RollbackApplication: t.procedure
    .input(RollbackApplicationRequestSchema)
    .output(RollbackApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

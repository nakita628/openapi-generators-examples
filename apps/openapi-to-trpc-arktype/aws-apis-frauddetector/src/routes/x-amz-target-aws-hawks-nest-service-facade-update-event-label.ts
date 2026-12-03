import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEventLabelRequestSchema, UpdateEventLabelResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateEventLabelRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateEventLabel: t.procedure
    .input(UpdateEventLabelRequestSchema)
    .output(UpdateEventLabelResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

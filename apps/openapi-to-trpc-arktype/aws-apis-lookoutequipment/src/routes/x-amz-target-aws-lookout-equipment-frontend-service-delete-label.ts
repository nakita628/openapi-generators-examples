import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLabelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabel: t.procedure
    .input(DeleteLabelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

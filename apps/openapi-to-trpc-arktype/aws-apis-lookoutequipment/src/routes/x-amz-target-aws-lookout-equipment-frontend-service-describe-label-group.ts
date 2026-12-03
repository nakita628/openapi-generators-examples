import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLabelGroupRequestSchema, DescribeLabelGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroup: t.procedure
    .input(DescribeLabelGroupRequestSchema)
    .output(DescribeLabelGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

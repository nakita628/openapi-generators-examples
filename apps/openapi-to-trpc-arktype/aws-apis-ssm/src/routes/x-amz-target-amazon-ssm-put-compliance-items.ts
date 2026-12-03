import { initTRPC, TRPCError } from '@trpc/server'
import { PutComplianceItemsRequestSchema, PutComplianceItemsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMPutComplianceItemsRouter = t.router({
  postXAmzTargetAmazonSSMPutComplianceItems: t.procedure
    .input(PutComplianceItemsRequestSchema)
    .output(PutComplianceItemsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

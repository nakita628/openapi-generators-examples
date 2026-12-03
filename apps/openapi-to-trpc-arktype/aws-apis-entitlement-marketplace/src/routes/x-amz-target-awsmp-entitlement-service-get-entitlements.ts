import { initTRPC, TRPCError } from '@trpc/server'
import { GetEntitlementsRequestSchema, GetEntitlementsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPEntitlementServiceGetEntitlementsRouter = t.router({
  postXAmzTargetAWSMPEntitlementServiceGetEntitlements: t.procedure
    .input(GetEntitlementsRequestSchema)
    .output(GetEntitlementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

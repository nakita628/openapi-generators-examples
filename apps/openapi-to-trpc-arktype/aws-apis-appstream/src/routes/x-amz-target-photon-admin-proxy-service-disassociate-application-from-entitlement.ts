import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateApplicationFromEntitlementRequestSchema,
  DisassociateApplicationFromEntitlementResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementRouter =
  t.router({
    postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement: t.procedure
      .input(DisassociateApplicationFromEntitlementRequestSchema)
      .output(DisassociateApplicationFromEntitlementResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSMPEntitlementServiceGetEntitlementsRouter } from './x-amz-target-awsmp-entitlement-service-get-entitlements'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSMPEntitlementServiceGetEntitlements:
    XAmzTargetAWSMPEntitlementServiceGetEntitlementsRouter,
})

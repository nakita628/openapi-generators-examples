import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEmergencyContactSettingsRequestSchema,
  DescribeEmergencyContactSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeEmergencyContactSettingsRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeEmergencyContactSettings: t.procedure
    .input(DescribeEmergencyContactSettingsRequestSchema)
    .output(DescribeEmergencyContactSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

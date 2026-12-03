import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEmergencyContactSettingsRequestSchema,
  UpdateEmergencyContactSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateEmergencyContactSettingsRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateEmergencyContactSettings: t.procedure
    .input(UpdateEmergencyContactSettingsRequestSchema)
    .output(UpdateEmergencyContactSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

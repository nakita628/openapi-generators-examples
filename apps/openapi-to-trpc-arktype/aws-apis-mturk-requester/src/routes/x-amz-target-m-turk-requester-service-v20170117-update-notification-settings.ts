import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateNotificationSettingsRequestSchema,
  UpdateNotificationSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettingsRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117UpdateNotificationSettings: t.procedure
    .input(UpdateNotificationSettingsRequestSchema)
    .output(UpdateNotificationSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

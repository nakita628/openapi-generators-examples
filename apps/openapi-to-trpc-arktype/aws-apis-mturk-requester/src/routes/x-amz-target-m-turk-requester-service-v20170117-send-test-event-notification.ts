import { initTRPC, TRPCError } from '@trpc/server'
import {
  SendTestEventNotificationRequestSchema,
  SendTestEventNotificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117SendTestEventNotificationRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117SendTestEventNotification: t.procedure
    .input(SendTestEventNotificationRequestSchema)
    .output(SendTestEventNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

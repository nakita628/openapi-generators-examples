import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetNotificationChannelRequestSchema,
  GetNotificationChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101GetNotificationChannel: t.procedure
    .input(GetNotificationChannelRequestSchema)
    .output(GetNotificationChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

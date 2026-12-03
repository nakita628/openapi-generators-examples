import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotificationChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeleteNotificationChannelRouter = t.router({
  postXAmzTargetAWSFMS20180101DeleteNotificationChannel: t.procedure
    .input(DeleteNotificationChannelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

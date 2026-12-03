import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteNotificationRequestSchema, DeleteNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteNotification: t.procedure
    .input(DeleteNotificationRequestSchema)
    .output(DeleteNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

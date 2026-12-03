import { initTRPC, TRPCError } from '@trpc/server'
import { CreateNotificationRequestSchema, CreateNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateNotification: t.procedure
    .input(CreateNotificationRequestSchema)
    .output(CreateNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEventTypeRequestSchema, DeleteEventTypeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteEventTypeRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteEventType: t.procedure
    .input(DeleteEventTypeRequestSchema)
    .output(DeleteEventTypeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDeleteEventsByEventTypeStatusRequestSchema,
  GetDeleteEventsByEventTypeStatusResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatusRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus: t.procedure
    .input(GetDeleteEventsByEventTypeStatusRequestSchema)
    .output(GetDeleteEventsByEventTypeStatusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

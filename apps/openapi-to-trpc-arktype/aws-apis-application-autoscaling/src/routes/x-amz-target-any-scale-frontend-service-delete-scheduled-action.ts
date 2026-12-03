import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteScheduledActionRequestSchema,
  DeleteScheduledActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeleteScheduledActionRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeleteScheduledAction: t.procedure
    .input(DeleteScheduledActionRequestSchema)
    .output(DeleteScheduledActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

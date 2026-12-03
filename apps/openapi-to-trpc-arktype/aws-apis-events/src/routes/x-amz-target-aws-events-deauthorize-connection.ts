import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeauthorizeConnectionRequestSchema,
  DeauthorizeConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeauthorizeConnectionRouter = t.router({
  postXAmzTargetAWSEventsDeauthorizeConnection: t.procedure
    .input(DeauthorizeConnectionRequestSchema)
    .output(DeauthorizeConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { TerminateSessionRequestSchema, TerminateSessionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaTerminateSessionRouter = t.router({
  postXAmzTargetAmazonAthenaTerminateSession: t.procedure
    .input(TerminateSessionRequestSchema)
    .output(TerminateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateHealthCheckRequestSchema,
  AssociateHealthCheckResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateHealthCheckRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateHealthCheck: t.procedure
    .input(AssociateHealthCheckRequestSchema)
    .output(AssociateHealthCheckResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

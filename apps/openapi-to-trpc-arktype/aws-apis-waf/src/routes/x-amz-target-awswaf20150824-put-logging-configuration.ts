import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824PutLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20150824PutLoggingConfiguration: t.procedure
    .input(PutLoggingConfigurationRequestSchema)
    .output(PutLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

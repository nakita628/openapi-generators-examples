import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteLoggingConfiguration: t.procedure
    .input(DeleteLoggingConfigurationRequestSchema)
    .output(DeleteLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

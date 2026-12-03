import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutLoggingConfigurationRequestSchema,
  PutLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729PutLoggingConfigurationRouter = t.router({
  postXAmzTargetAWSWAF20190729PutLoggingConfiguration: t.procedure
    .input(PutLoggingConfigurationRequestSchema)
    .output(PutLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateObservabilityConfigurationRequestSchema,
  CreateObservabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateObservabilityConfigurationRouter = t.router({
  postXAmzTargetAppRunnerCreateObservabilityConfiguration: t.procedure
    .input(CreateObservabilityConfigurationRequestSchema)
    .output(CreateObservabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

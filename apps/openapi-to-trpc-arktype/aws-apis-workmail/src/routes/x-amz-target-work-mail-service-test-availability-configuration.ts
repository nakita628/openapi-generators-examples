import { initTRPC, TRPCError } from '@trpc/server'
import {
  TestAvailabilityConfigurationRequestSchema,
  TestAvailabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceTestAvailabilityConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceTestAvailabilityConfiguration: t.procedure
    .input(TestAvailabilityConfigurationRequestSchema)
    .output(TestAvailabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

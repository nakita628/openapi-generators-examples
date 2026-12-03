import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAccessControlConfigurationRequestSchema,
  UpdateAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfiguration: t.procedure
    .input(UpdateAccessControlConfigurationRequestSchema)
    .output(UpdateAccessControlConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

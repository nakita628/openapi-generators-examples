import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAccessControlConfigurationRequestSchema,
  CreateAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfiguration: t.procedure
    .input(CreateAccessControlConfigurationRequestSchema)
    .output(CreateAccessControlConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

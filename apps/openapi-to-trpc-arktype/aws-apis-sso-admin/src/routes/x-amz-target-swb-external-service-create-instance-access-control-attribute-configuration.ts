import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInstanceAccessControlAttributeConfigurationRequestSchema,
  CreateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration: t.procedure
      .input(CreateInstanceAccessControlAttributeConfigurationRequestSchema)
      .output(CreateInstanceAccessControlAttributeConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

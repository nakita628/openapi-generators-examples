import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
  DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfiguration: t.procedure
      .input(DescribeInstanceAccessControlAttributeConfigurationRequestSchema)
      .output(DescribeInstanceAccessControlAttributeConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

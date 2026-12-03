import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRegistryScanningConfigurationRequestSchema,
  GetRegistryScanningConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfigurationRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryScanningConfiguration: t.procedure
      .input(GetRegistryScanningConfigurationRequestSchema)
      .output(GetRegistryScanningConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

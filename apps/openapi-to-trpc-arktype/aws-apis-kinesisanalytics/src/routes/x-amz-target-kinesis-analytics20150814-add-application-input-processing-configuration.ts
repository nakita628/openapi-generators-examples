import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationInputProcessingConfigurationRequestSchema,
  AddApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfiguration: t.procedure
      .input(AddApplicationInputProcessingConfigurationRequestSchema)
      .output(AddApplicationInputProcessingConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

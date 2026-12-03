import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationInputProcessingConfigurationRequestSchema,
  DeleteApplicationInputProcessingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfiguration: t.procedure
      .input(DeleteApplicationInputProcessingConfigurationRequestSchema)
      .output(DeleteApplicationInputProcessingConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

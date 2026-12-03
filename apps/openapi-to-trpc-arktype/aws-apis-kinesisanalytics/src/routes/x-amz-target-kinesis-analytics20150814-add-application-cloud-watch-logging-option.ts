import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption: t.procedure
      .input(AddApplicationCloudWatchLoggingOptionRequestSchema)
      .output(AddApplicationCloudWatchLoggingOptionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

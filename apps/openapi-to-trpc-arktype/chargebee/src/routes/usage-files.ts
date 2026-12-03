import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsageFileSchema } from '../components'

const t = initTRPC.create()

export const usageFilesRouter = t.router({
  getUsageFilesUsageFileIdProcessingStatus: t.procedure
    .input(type({ 'usage-file-id': 'string' }))
    .output(
      type({ usage_file: UsageFileSchema.describe('Resource object representing usage_file\n') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageFilesUploadUrl: t.procedure
    .output(
      type({ usage_file: UsageFileSchema.describe('Resource object representing usage_file\n') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

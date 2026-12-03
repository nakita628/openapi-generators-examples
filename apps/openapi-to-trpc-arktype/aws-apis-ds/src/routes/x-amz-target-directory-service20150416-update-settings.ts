import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSettingsRequestSchema, UpdateSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateSettings: t.procedure
    .input(UpdateSettingsRequestSchema)
    .output(UpdateSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

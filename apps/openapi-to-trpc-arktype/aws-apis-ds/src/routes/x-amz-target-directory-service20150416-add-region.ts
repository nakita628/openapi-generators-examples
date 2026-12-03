import { initTRPC, TRPCError } from '@trpc/server'
import { AddRegionRequestSchema, AddRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AddRegionRouter = t.router({
  postXAmzTargetDirectoryService20150416AddRegion: t.procedure
    .input(AddRegionRequestSchema)
    .output(AddRegionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

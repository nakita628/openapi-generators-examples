import { initTRPC, TRPCError } from '@trpc/server'
import { DisableRadiusRequestSchema, DisableRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableRadius: t.procedure
    .input(DisableRadiusRequestSchema)
    .output(DisableRadiusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

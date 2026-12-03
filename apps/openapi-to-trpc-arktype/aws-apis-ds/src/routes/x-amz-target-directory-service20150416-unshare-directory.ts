import { initTRPC, TRPCError } from '@trpc/server'
import { UnshareDirectoryRequestSchema, UnshareDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UnshareDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416UnshareDirectory: t.procedure
    .input(UnshareDirectoryRequestSchema)
    .output(UnshareDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

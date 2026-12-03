import { initTRPC, TRPCError } from '@trpc/server'
import {
  RejectSharedDirectoryRequestSchema,
  RejectSharedDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RejectSharedDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416RejectSharedDirectory: t.procedure
    .input(RejectSharedDirectoryRequestSchema)
    .output(RejectSharedDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

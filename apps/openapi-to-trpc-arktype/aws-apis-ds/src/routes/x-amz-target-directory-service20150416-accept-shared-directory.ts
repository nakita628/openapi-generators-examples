import { initTRPC, TRPCError } from '@trpc/server'
import {
  AcceptSharedDirectoryRequestSchema,
  AcceptSharedDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AcceptSharedDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416AcceptSharedDirectory: t.procedure
    .input(AcceptSharedDirectoryRequestSchema)
    .output(AcceptSharedDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

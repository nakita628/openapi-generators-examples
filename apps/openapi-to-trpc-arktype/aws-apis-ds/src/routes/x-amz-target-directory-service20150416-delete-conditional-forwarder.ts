import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteConditionalForwarderRequestSchema,
  DeleteConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteConditionalForwarder: t.procedure
    .input(DeleteConditionalForwarderRequestSchema)
    .output(DeleteConditionalForwarderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

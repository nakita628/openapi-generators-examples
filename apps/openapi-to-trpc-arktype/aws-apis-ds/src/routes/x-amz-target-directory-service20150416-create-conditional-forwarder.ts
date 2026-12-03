import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateConditionalForwarderRequestSchema,
  CreateConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateConditionalForwarder: t.procedure
    .input(CreateConditionalForwarderRequestSchema)
    .output(CreateConditionalForwarderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

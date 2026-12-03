import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateConditionalForwarderRequestSchema,
  UpdateConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateConditionalForwarder: t.procedure
    .input(UpdateConditionalForwarderRequestSchema)
    .output(UpdateConditionalForwarderResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

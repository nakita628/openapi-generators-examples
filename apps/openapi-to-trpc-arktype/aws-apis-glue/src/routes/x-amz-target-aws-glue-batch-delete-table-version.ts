import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDeleteTableVersionRequestSchema,
  BatchDeleteTableVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueBatchDeleteTableVersionRouter = t.router({
  postXAmzTargetAWSGlueBatchDeleteTableVersion: t.procedure
    .input(BatchDeleteTableVersionRequestSchema)
    .output(BatchDeleteTableVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelDataRepositoryTaskRequestSchema,
  CancelDataRepositoryTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTask: t.procedure
    .input(CancelDataRepositoryTaskRequestSchema)
    .output(CancelDataRepositoryTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

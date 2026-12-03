import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUserDefinedFunctionRequestSchema,
  GetUserDefinedFunctionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUserDefinedFunctionRouter = t.router({
  postXAmzTargetAWSGlueGetUserDefinedFunction: t.procedure
    .input(GetUserDefinedFunctionRequestSchema)
    .output(GetUserDefinedFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

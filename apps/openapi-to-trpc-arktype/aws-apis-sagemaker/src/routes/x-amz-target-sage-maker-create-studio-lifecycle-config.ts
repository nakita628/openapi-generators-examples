import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStudioLifecycleConfigRequestSchema,
  CreateStudioLifecycleConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerCreateStudioLifecycleConfig: t.procedure
    .input(CreateStudioLifecycleConfigRequestSchema)
    .output(CreateStudioLifecycleConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

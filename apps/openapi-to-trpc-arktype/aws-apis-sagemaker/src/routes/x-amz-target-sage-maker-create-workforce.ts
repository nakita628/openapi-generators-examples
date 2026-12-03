import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWorkforceRequestSchema, CreateWorkforceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateWorkforceRouter = t.router({
  postXAmzTargetSageMakerCreateWorkforce: t.procedure
    .input(CreateWorkforceRequestSchema)
    .output(CreateWorkforceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

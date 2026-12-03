import { initTRPC, TRPCError } from '@trpc/server'
import { CreateComponentRequestSchema, CreateComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateComponent: t.procedure
    .input(CreateComponentRequestSchema)
    .output(CreateComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterToWorkMailRequestSchema, RegisterToWorkMailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceRegisterToWorkMailRouter = t.router({
  postXAmzTargetWorkMailServiceRegisterToWorkMail: t.procedure
    .input(RegisterToWorkMailRequestSchema)
    .output(RegisterToWorkMailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

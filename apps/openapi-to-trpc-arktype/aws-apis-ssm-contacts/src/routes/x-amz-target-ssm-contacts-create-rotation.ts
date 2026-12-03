import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRotationRequestSchema, CreateRotationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsCreateRotationRouter = t.router({
  postXAmzTargetSSMContactsCreateRotation: t.procedure
    .input(CreateRotationRequestSchema)
    .output(CreateRotationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

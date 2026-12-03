import { initTRPC, TRPCError } from '@trpc/server'
import { OperationStatusSchema, PasswordUpdateContentSchema } from '../components'

const t = initTRPC.create()

export const passwordRouter = t.router({
  postPassword: t.procedure
    .input(PasswordUpdateContentSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

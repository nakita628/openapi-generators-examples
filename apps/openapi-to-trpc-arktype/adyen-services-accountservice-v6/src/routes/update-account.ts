import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAccountRequestSchema, UpdateAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAccountRouter = t.router({
  postUpdateAccount: t.procedure
    .input(UpdateAccountRequestSchema)
    .output(UpdateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

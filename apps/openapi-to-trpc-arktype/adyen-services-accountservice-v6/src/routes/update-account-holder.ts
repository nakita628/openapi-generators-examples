import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAccountHolderRequestSchema, UpdateAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAccountHolderRouter = t.router({
  postUpdateAccountHolder: t.procedure
    .input(UpdateAccountHolderRequestSchema)
    .output(UpdateAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

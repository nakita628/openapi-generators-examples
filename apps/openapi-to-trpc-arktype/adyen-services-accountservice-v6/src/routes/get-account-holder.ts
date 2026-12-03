import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountHolderRequestSchema, GetAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const getAccountHolderRouter = t.router({
  postGetAccountHolder: t.procedure
    .input(GetAccountHolderRequestSchema)
    .output(GetAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

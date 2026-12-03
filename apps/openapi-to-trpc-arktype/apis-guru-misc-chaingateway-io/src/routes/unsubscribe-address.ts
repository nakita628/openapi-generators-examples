import { initTRPC, TRPCError } from '@trpc/server'
import { UnsubscribeAddressRequestSchema, UnsubscribeAddressSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeAddressRouter = t.router({
  postUnsubscribeAddress: t.procedure
    .input(UnsubscribeAddressRequestSchema)
    .output(UnsubscribeAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

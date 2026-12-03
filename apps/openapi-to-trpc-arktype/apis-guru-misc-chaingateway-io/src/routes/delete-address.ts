import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAddressRequestSchema, DeleteAddressSchema } from '../components'

const t = initTRPC.create()

export const deleteAddressRouter = t.router({
  postDeleteAddress: t.procedure
    .input(DeleteAddressRequestSchema)
    .output(DeleteAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

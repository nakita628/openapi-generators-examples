import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAddressRequestSchema, DeleteAddressSchema } from '../components'

const t = initTRPC.create()

export const deleteAddressRouter = t.router({
  postDeleteAddress: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NewAddressRequestSchema, NewAddressSchema } from '../components'

const t = initTRPC.create()

export const newAddressRouter = t.router({
  postNewAddress: t.procedure
    .input(Schema.toStandardSchemaV1(NewAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(NewAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

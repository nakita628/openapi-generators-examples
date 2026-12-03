import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClearAddressRequestSchema, ClearAddressSchema } from '../components'

const t = initTRPC.create()

export const clearAddressRouter = t.router({
  postClearAddress: t.procedure
    .input(Schema.toStandardSchemaV1(ClearAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(ClearAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

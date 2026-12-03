import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportAddressRequestSchema, ImportAddressSchema } from '../components'

const t = initTRPC.create()

export const importAddressRouter = t.router({
  postImportAddress: t.procedure
    .input(Schema.toStandardSchemaV1(ImportAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

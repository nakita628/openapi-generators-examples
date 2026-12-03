import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportAddressRequestSchema, ExportAddressSchema } from '../components'

const t = initTRPC.create()

export const exportAddressRouter = t.router({
  postExportAddress: t.procedure
    .input(Schema.toStandardSchemaV1(ExportAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

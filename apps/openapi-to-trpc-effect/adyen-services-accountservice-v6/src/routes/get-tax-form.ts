import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTaxFormRequestSchema, GetTaxFormResponseSchema } from '../components'

const t = initTRPC.create()

export const getTaxFormRouter = t.router({
  postGetTaxForm: t.procedure
    .input(Schema.toStandardSchemaV1(GetTaxFormRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTaxFormResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

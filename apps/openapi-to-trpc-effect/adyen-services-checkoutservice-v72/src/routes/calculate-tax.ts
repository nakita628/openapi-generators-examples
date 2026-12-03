import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CalculateTaxRequestSchema, CalculateTaxResponseSchema } from '../components'

const t = initTRPC.create()

export const calculateTaxRouter = t.router({
  postCalculateTax: t.procedure
    .input(Schema.toStandardSchemaV1(CalculateTaxRequestSchema))
    .output(Schema.toStandardSchemaV1(CalculateTaxResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

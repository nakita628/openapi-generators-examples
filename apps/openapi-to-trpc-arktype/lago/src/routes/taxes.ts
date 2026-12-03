import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TaxBaseInputSchema,
  TaxCreateInputSchema,
  TaxSchema,
  TaxesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const taxesRouter = t.router({
  getTaxes: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(TaxesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxes: t.procedure
    .input(TaxCreateInputSchema)
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(TaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxesCode: t.procedure
    .input(type({ code: 'string', tax: TaxBaseInputSchema }))
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxesCode: t.procedure
    .input(type({ code: 'string' }))
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

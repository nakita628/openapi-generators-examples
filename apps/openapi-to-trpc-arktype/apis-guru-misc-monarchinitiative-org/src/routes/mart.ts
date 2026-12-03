import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const martRouter = t.router({
  getMartCaseObjectCategoryTaxon: t.procedure
    .input(type({ taxon: 'string', object_category: 'string', 'slim?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartDiseaseObjectCategoryTaxon: t.procedure
    .input(type({ taxon: 'string', object_category: 'string', 'slim?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartGeneObjectCategoryTaxon: t.procedure
    .input(type({ taxon: 'string', object_category: 'string', 'slim?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartOrthologTaxon1Taxon2: t.procedure
    .input(type({ taxon2: 'string', taxon1: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartParalogTaxon1Taxon2: t.procedure
    .input(type({ taxon2: 'string', taxon1: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const agrRouter = t.router({
  getAgrAffectedGenomicModelsTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrAllelesTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrExpressionTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrPhenotypesTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrVariantsTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAgrTaxonId: t.procedure.input(type({ taxonId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

const t = initTRPC.create()

export const simRouter = t.router({
  getSimCompare: t.procedure
    .input(
      type({
        'is_feature_set?': 'boolean',
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'ref_id?': 'string[]',
        'query_id?': 'string[]',
      }),
    )
    .output(SimResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCompare: t.procedure
    .input(CompareInputSchema)
    .output(SimResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimScore: t.procedure
    .input(type({ 'id?': 'string[]', 'absent_id?': 'string[]' }))
    .output(SufficiencyOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimScore: t.procedure
    .input(SufficiencyPostInputSchema)
    .output(SufficiencyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimSearch: t.procedure
    .input(
      type({
        'is_feature_set?': 'boolean',
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'id?': 'string[]',
        'limit?': 'number.integer',
        'taxon?': 'string',
      }),
    )
    .output(SimResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const relationRouter = t.router({
  getRelationUsage: t.procedure
    .input(type({ 'subject_taxon?': 'string', 'evidence?': 'string' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsageBetweenSubjectCategoryObjectCategory: t.procedure
    .input(
      type({
        subject_category: 'string',
        object_category: 'string',
        'subject_taxon?': 'string',
        'evidence?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivot: t.procedure
    .input(type({ 'subject_taxon?': 'string', 'evidence?': 'string' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivotLabel: t.procedure
    .input(type({ 'subject_taxon?': 'string', 'evidence?': 'string' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

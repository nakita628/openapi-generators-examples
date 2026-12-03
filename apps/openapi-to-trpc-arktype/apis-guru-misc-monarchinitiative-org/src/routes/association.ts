import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const associationRouter = t.router({
  getAssociationBetweenSubjectObject: t.procedure
    .input(
      type({
        object: 'string',
        subject: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategory: t.procedure
    .input(
      type({
        subject_category: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
        'subject_taxon?': 'string',
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategoryObjectCategory: t.procedure
    .input(
      type({
        object_category: 'string',
        subject_category: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
        'subject?': 'string',
        'object?': 'string',
        'subject_taxon?': 'string',
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFromSubject: t.procedure
    .input(
      type({
        subject: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationToObject: t.procedure
    .input(
      type({
        object: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationTypeAssociationType: t.procedure
    .input(
      type({
        association_type: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'evidence?': 'string',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'use_compact_associations?': 'boolean',
        'subject?': 'string',
        'object?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationId: t.procedure
    .input(type({ id: 'string' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

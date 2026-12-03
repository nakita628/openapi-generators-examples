import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const bioentitysetRouter = t.router({
  getBioentitysetAssociations: t.procedure
    .input(
      type({
        'subject?': 'string[]',
        'background?': 'string[]',
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    )
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetDescriptorCounts: t.procedure
    .input(
      type({
        'subject?': 'string[]',
        'background?': 'string[]',
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetGraph: t.procedure
    .input(
      type({
        'subject?': 'string[]',
        'background?': 'string[]',
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetHomologs: t.procedure
    .input(type({ 'subject?': 'string[]' }))
    .output(type(AssociationResultsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetOverrepresentation: t.procedure
    .input(
      type({
        'object_category?': 'string',
        'subject?': 'string[]',
        'background?': 'string[]',
        'subject_category?': 'string',
        'max_p_value?': 'string',
        'ontology?': 'string',
        'taxon?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerAnatomy: t.procedure
    .input(
      type({
        subject: 'string[]',
        slim: 'string[]',
        'exclude_automatic_assertions?': 'boolean',
        'rows?': 'number.integer',
        'start?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerFunction: t.procedure
    .input(
      type({
        'relationship_type?': "'involved_in' | 'acts_upstream_of_or_within'",
        subject: 'string[]',
        slim: 'string[]',
        'exclude_automatic_assertions?': 'boolean',
        'rows?': 'number.integer',
        'start?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitysetSlimmerPhenotype: t.procedure
    .input(
      type({
        subject: 'string[]',
        slim: 'string[]',
        'exclude_automatic_assertions?': 'boolean',
        'rows?': 'number.integer',
        'start?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

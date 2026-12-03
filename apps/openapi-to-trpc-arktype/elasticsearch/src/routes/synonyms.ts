import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymRuleSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymsUpdateResultSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const synonymsRouter = t.router({
  getSynonymsId: t.procedure
    .input(
      type({ id: TypesIdSchema, 'from?': 'number', 'size?': 'number', 'search_after?': 'string' }),
    )
    .output(
      type({
        count: type('number').describe(
          'The total number of synonyms rules that the synonyms set contains.',
        ),
        synonyms_set: type(SynonymsTypesSynonymRuleReadSchema)
          .array()
          .describe('Synonym rule details.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsId: t.procedure
    .input(
      type({
        id: TypesIdSchema,
        'refresh?': 'boolean',
        'append?': 'boolean',
        synonyms_set: type(SynonymsTypesSynonymRuleSchema)
          .or(type(SynonymsTypesSynonymRuleSchema).array())
          .describe('The synonym rules definitions for the synonyms set.'),
      }),
    )
    .output(
      type({
        result: TypesResultSchema.describe('The update operation result.'),
        'reload_analyzers_details?': IndicesReloadSearchAnalyzersReloadResultSchema.describe(
          'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsId: t.procedure
    .input(type({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymsSetIdRuleId: t.procedure
    .input(type({ set_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(SynonymsTypesSynonymRuleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsSetIdRuleId: t.procedure
    .input(
      type({
        set_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        'refresh?': 'boolean',
        synonyms: SynonymsTypesSynonymStringSchema.describe(
          'The synonym rule information definition, which must be in Solr format.',
        ),
      }),
    )
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsSetIdRuleId: t.procedure
    .input(type({ set_id: TypesIdSchema, rule_id: TypesIdSchema, 'refresh?': 'boolean' }))
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonyms: t.procedure
    .input(type({ 'from?': 'number', 'size?': 'number' }))
    .output(
      type({
        count: type('number').describe('The total number of synonyms sets defined.'),
        results: type(SynonymsGetSynonymsSetsSynonymsSetItemSchema)
          .array()
          .describe(
            'The identifier and total number of defined synonym rules for each synonyms set.',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CurationExcludeSchema,
  CurationIncludeSchema,
  CurationItemCreateSchemaSchema,
  CurationItemDeleteSchemaSchema,
  CurationItemSchemaSchema,
  CurationRuleSchema,
  CurationSetDeleteSchemaSchema,
  CurationSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const curationSetsRouter = t.router({
  getCurationSets: t.procedure.output(type(CurationSetSchemaSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCurationSetsCurationSetName: t.procedure
    .input(type({ curationSetName: 'string' }))
    .output(CurationSetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetName: t.procedure
    .input(
      type({
        curationSetName: 'string',
        items: type(CurationItemCreateSchemaSchema).array().describe('Array of curation items'),
        'description?': type('string').describe('Optional description for the curation set'),
      }),
    )
    .output(CurationSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetName: t.procedure
    .input(type({ curationSetName: 'string' }))
    .output(CurationSetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItems: t.procedure
    .input(type({ curationSetName: 'string' }))
    .output(type(CurationItemSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(type({ curationSetName: 'string', itemId: 'string' }))
    .output(CurationItemSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(
      type({
        curationSetName: 'string',
        itemId: 'string',
        rule: CurationRuleSchema,
        'includes?': type(CurationIncludeSchema)
          .array()
          .describe(
            'List of document `id`s that should be included in the search results with their corresponding `position`s.',
          ),
        'excludes?': type(CurationExcludeSchema)
          .array()
          .describe('List of document `id`s that should be excluded from the search results.'),
        'filter_by?': type('string').describe(
          'A filter by clause that is applied to any search query that matches the curation rule.\n',
        ),
        'remove_matched_tokens?': type('boolean').describe(
          "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
        ),
        'metadata?': type({}).describe(
          'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
        ),
        'sort_by?': type('string').describe(
          'A sort by clause that is applied to any search query that matches the curation rule.\n',
        ),
        'replace_query?': type('string').describe(
          'Replaces the current search query with this value, when the search query matches the curation rule.\n',
        ),
        'filter_curated_hits?': type('boolean').describe(
          'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
        ),
        'effective_from_ts?': type('number.integer').describe(
          'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
        ),
        'effective_to_ts?': type('number.integer').describe(
          'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
        ),
        'stop_processing?': type('boolean').describe(
          'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
        ),
        'id?': type('string').describe('ID of the curation item'),
        'diversity?': type({
          'similarity_metric?': type(
            type(
              type({
                field: type('string').describe('The field to compare.'),
                method: type("'equality' | 'jaccard' | 'vector_distance'").describe(
                  "How the field's values are compared (case-insensitive).",
                ),
                'weight?': type('number').describe(
                  'Weight of this measure in the combined similarity. Default: 1.',
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .describe('The measures that are combined to score how similar two hits are.'),
        }).describe(
          'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
        ),
      }),
    )
    .output(CurationItemSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(type({ curationSetName: 'string', itemId: 'string' }))
    .output(CurationItemDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

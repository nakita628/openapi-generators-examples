import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BrowseQuerySchema,
  ChatSettingsSchema,
  DocumentDeletionByFilterSchema,
  DocumentEditionByFunctionSchema,
  FacetSearchQuerySchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  IndexCreateRequestSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  PaginationSettingsSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  SearchQuerySchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarQuerySchema,
  TypoSettingsSchema,
  UpdateIndexRequestSchema,
} from '../components'

export const indexesHandler = new Hono()
  .get(
    '/indexes',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/indexes', sValidator('json', IndexCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/indexes/:indexUid', sValidator('param', z.object({ indexUid: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/indexes/:indexUid', sValidator('param', z.object({ indexUid: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/:indexUid',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', UpdateIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(z.any())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        retrieveVectors: z.stringbool().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/documents',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'query',
      z.object({ primaryKey: z.string().exactOptional(), csvDelimiter: z.string().default(',') }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'query',
      z.object({ primaryKey: z.string().exactOptional(), csvDelimiter: z.string().default(',') }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', DocumentDeletionByFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', DocumentEditionByFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', BrowseQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    sValidator('param', z.object({ indexUid: z.string(), documentId: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        retrieveVectors: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    sValidator('param', z.object({ indexUid: z.string(), documentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/facet-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', FacetSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/search',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'query',
      z.object({
        q: z.string().exactOptional(),
        vector: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
          ),
        ),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        hitsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        attributesToRetrieve: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        retrieveVectors: z.stringbool(),
        attributesToCrop: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        cropLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(10),
        attributesToHighlight: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        distinct: z.string().exactOptional(),
        showMatchesPosition: z.stringbool(),
        showRankingScore: z.stringbool(),
        showRankingScoreDetails: z.stringbool(),
        facets: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        highlightPreTag: z.string().default('<em>'),
        highlightPostTag: z.string().default('</em>'),
        cropMarker: z.string().default('…'),
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        hybridEmbedder: z.string().exactOptional(),
        hybridSemanticRatio: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        rankingScoreThreshold: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        locales: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(LocaleSchema),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/search',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', SearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', SettingsUncheckedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.record(z.string(), SettingEmbeddingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.record(z.string(), SettingEmbeddingSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(FilterableAttributesRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(LocalizedAttributesRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(RankingRuleViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.record(z.string(), z.array(z.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', z.record(z.string(), z.array(z.string()))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/similar',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator(
      'query',
      z.object({
        id: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(20),
        attributes_to_retrieve: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        retrieve_vectors: z.stringbool(),
        filter: z.string().exactOptional(),
        show_ranking_score: z.stringbool(),
        show_ranking_score_details: z.stringbool(),
        ranking_score_threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        embedder: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/similar',
    sValidator('param', z.object({ indexUid: z.string() })),
    sValidator('json', SimilarQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/stats',
    sValidator('param', z.object({ indexUid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

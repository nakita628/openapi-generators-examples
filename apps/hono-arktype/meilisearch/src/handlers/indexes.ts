import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/indexes', sValidator('json', IndexCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/indexes/:indexUid', sValidator('param', type({ indexUid: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/indexes/:indexUid', sValidator('param', type({ indexUid: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/indexes/:indexUid',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', UpdateIndexRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/delete-batch',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type('unknown[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/documents',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('query', type({ 'primaryKey?': 'string', csvDelimiter: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('query', type({ 'primaryKey?': 'string', csvDelimiter: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/delete',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', DocumentDeletionByFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/edit',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', DocumentEditionByFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/documents/fetch',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', BrowseQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/documents/:documentId',
    sValidator('param', type({ indexUid: 'string', documentId: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'retrieveVectors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/documents/:documentId',
    sValidator('param', type({ indexUid: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/facet-search',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', FacetSearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/search',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'query',
      type({
        'q?': 'string',
        vector: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ).array(),
        ),
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'hitsPerPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        attributesToRetrieve: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        retrieveVectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        attributesToCrop: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        cropLength: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        attributesToHighlight: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
        'sort?': 'string',
        'distinct?': 'string',
        showMatchesPosition: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        showRankingScore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        showRankingScoreDetails: type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        facets: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        highlightPreTag: 'string',
        highlightPostTag: 'string',
        cropMarker: 'string',
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hybridEmbedder?': 'string',
        hybridSemanticRatio: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        rankingScoreThreshold: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        locales: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LocaleSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/search',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', SearchQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/:indexUid/settings', sValidator('param', type({ indexUid: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/indexes/:indexUid/settings',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', SettingsUncheckedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/chat',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', ChatSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/dictionary',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/displayed-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/distinct-attribute',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type({ '[string]': SettingEmbeddingSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/embedders',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type({ '[string]': SettingEmbeddingSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/facet-search',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/faceting',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', FacetingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(FilterableAttributesRuleSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/filterable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(FilterableAttributesRuleSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(LocalizedAttributesRuleViewSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/localized-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(LocalizedAttributesRuleViewSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/non-separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/pagination',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', PaginationSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/prefix-search',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', PrefixSearchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/proximity-precision',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', ProximityPrecisionViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(RankingRuleViewSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/ranking-rules',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type(RankingRuleViewSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/search-cutoff-ms',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/searchable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/separator-tokens',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/sortable-attributes',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/stop-words',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'json',
      type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type({ '[string]': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/synonyms',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', type({ '[string]': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', type({ indexUid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/indexes/:indexUid/settings/typo-tolerance',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', TypoSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/indexes/:indexUid/similar',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator(
      'query',
      type({
        id: 'string',
        offset: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        limit: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        attributes_to_retrieve: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        retrieve_vectors: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        show_ranking_score: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        show_ranking_score_details: type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ranking_score_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        embedder: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/indexes/:indexUid/similar',
    sValidator('param', type({ indexUid: 'string' })),
    sValidator('json', SimilarQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexes/:indexUid/stats', sValidator('param', type({ indexUid: 'string' })), (c) => { throw new Error('Not implemented') })

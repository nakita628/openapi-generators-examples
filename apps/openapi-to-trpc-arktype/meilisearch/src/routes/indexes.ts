import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  HybridQuerySchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexViewSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  RankingScoreThresholdSchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarResultSchema,
  SummarizedTaskViewSchema,
  TypoSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure
    .input(type({ 'offset?': 'number.integer >= 0', 'limit?': 'number.integer >= 0' }))
    .output(PaginationViewIndexViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(IndexCreateRequestSchema)
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUid: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(IndexViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUid: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUid: t.procedure
    .input(
      type({
        indexUid: 'string',
        'primaryKey?': type('string | null').describe('The new primary key of the index'),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDeleteBatch: t.procedure
    .input(type({ indexUid: 'string', body: 'unknown[]' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocuments: t.procedure
    .input(
      type({
        indexUid: 'string',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 0',
        'fields?': 'string[]',
        'retrieveVectors?': 'boolean',
        'ids?': 'string[]',
        'filter?': 'string',
      }),
    )
    .output(PaginationViewValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidDocuments: t.procedure
    .input(
      type({
        indexUid: 'string',
        'primaryKey?': 'string',
        csvDelimiter: 'string',
        body: 'unknown',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocuments: t.procedure
    .input(
      type({
        indexUid: 'string',
        'primaryKey?': 'string',
        csvDelimiter: 'string',
        body: 'unknown',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocuments: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsDelete: t.procedure
    .input(type({ indexUid: 'string', filter: 'unknown' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsEdit: t.procedure
    .input(
      type({
        indexUid: 'string',
        'filter?': type('unknown').describe('A string containing a RHAI function.'),
        'context?': type('unknown').describe('A string containing a filter expression.'),
        function: type('string').describe(
          'An object with data Meilisearch should make available for the editing function.',
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsFetch: t.procedure
    .input(
      type({
        indexUid: 'string',
        offset: 'number.integer >= 0',
        limit: 'number.integer >= 0',
        'fields?': 'string[] | null',
        retrieveVectors: 'boolean',
        'ids?': 'string[] | null',
        'filter?': 'unknown',
      }),
    )
    .output(PaginationViewValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(
      type({
        indexUid: 'string',
        documentId: 'string',
        'fields?': 'string[]',
        'retrieveVectors?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(type({ indexUid: 'string', documentId: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidFacetSearch: t.procedure
    .input(
      type({
        indexUid: 'string',
        'facet_query?': 'string | null',
        facet_name: 'string',
        'q?': 'string | null',
        'vector?': type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).or('null'),
        'hybrid?': type('null').or(HybridQuerySchema),
        'filter?': 'unknown',
        matching_strategy: MatchingStrategySchema,
        'attributes_to_search_on?': 'string[] | null',
        'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
        'locales?': type(type(LocaleSchema).array()).or('null'),
        'exhaustive_facet_count?': 'boolean | null',
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSearch: t.procedure
    .input(
      type({
        indexUid: 'string',
        'q?': 'string',
        vector: type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).array(),
        offset: 'number.integer >= 0',
        limit: 'number.integer >= 0',
        'page?': 'number.integer >= 0',
        'hitsPerPage?': 'number.integer >= 0',
        attributesToRetrieve: 'string[]',
        retrieveVectors: 'boolean',
        attributesToCrop: 'string[]',
        cropLength: 'number.integer >= 0',
        attributesToHighlight: 'string[]',
        'filter?': 'string',
        'sort?': 'string',
        'distinct?': 'string',
        showMatchesPosition: 'boolean',
        showRankingScore: 'boolean',
        showRankingScoreDetails: 'boolean',
        facets: 'string[]',
        highlightPreTag: 'string',
        highlightPostTag: 'string',
        cropMarker: 'string',
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: 'string[]',
        'hybridEmbedder?': 'string',
        hybridSemanticRatio: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        rankingScoreThreshold: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        locales: type(LocaleSchema).array(),
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSearch: t.procedure
    .input(
      type({
        indexUid: 'string',
        'q?': 'string | null',
        'vector?': type(
          type(
            type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          ).array(),
        ).or('null'),
        'hybrid?': type('null').or(HybridQuerySchema),
        offset: 'number.integer >= 0',
        limit: 'number.integer >= 0',
        'page?': 'number.integer >= 0 | null',
        'hits_per_page?': 'number.integer >= 0 | null',
        'attributes_to_retrieve?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        retrieve_vectors: 'boolean',
        'attributes_to_crop?': 'string[] | null',
        crop_length: 'number.integer >= 0',
        'attributes_to_highlight?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        show_matches_position: 'boolean',
        show_ranking_score: 'boolean',
        show_ranking_score_details: 'boolean',
        'filter?': 'unknown',
        'sort?': 'string[] | null',
        'distinct?': 'string | null',
        'facets?': 'string[] | null',
        highlight_pre_tag: 'string',
        highlight_post_tag: 'string',
        crop_marker: 'string',
        matching_strategy: MatchingStrategySchema,
        'attributes_to_search_on?': 'string[] | null',
        'ranking_score_threshold?': type('null').or(RankingScoreThresholdSchema),
        'locales?': type(type(LocaleSchema).array()).or('null'),
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettings: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SettingsUncheckedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettings: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettings: t.procedure
    .input(
      type({
        indexUid: 'string',
        'displayedAttributes?': type('string[] | null').describe(
          'Fields displayed in the returned documents.',
        ),
        'searchableAttributes?': type('string[] | null').describe(
          'Fields in which to search for matching query words sorted by order of importance.',
        ),
        'filterableAttributes?': type(type(FilterableAttributesRuleSchema).array())
          .or('null')
          .describe(
            'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
          ),
        'sortableAttributes?': type('string[] | null').describe(
          'Attributes to use when sorting search results.',
        ),
        'rankingRules?': type('string[] | null').describe(
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        ),
        'stopWords?': type('string[] | null').describe(
          'List of words ignored when present in search queries.',
        ),
        'nonSeparatorTokens?': type('string[] | null').describe(
          'List of characters not delimiting where one term begins and ends.',
        ),
        'separatorTokens?': type('string[] | null').describe(
          'List of characters delimiting where one term begins and ends.',
        ),
        'dictionary?': type('string[] | null').describe(
          'List of strings Meilisearch should parse as a single term.',
        ),
        'synonyms?': type(type({ '[string]': 'string[]' }))
          .or('null')
          .describe(
            'List of associated words treated similarly. A word associated to an array of word as synonyms.',
          ),
        'distinctAttribute?': type('string | null').describe(
          'Search returns documents with distinct (different) values of the given field.',
        ),
        'proximityPrecision?': type('string | null').describe(
          'Precision level when calculating the proximity ranking rule.',
        ),
        'typoTolerance?': type('null').or(
          TypoSettingsSchema.describe('Customize typo tolerance feature.'),
        ),
        'faceting?': type('null').or(FacetingSettingsSchema.describe('Faceting settings.')),
        'pagination?': type('null').or(PaginationSettingsSchema.describe('Pagination settings.')),
        'embedders?': type(type({ '[string]': SettingEmbeddingSettingsSchema }))
          .or('null')
          .describe('Embedder required for performing semantic search queries.'),
        'searchCutoffMs?': type('number.integer >= 0 | null').describe(
          'Maximum duration of a search query.',
        ),
        'localizedAttributes?': type(type(LocalizedAttributesRuleViewSchema).array()).or('null'),
        'facetSearch?': 'boolean | null',
        'prefixSearch?': type('null').or(PrefixSearchSettingsSchema),
        'chat?': type('null').or(ChatSettingsSchema.describe('Customize the chat prompting.')),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsChat: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(ChatSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsChat: t.procedure
    .input(
      type({
        indexUid: 'string',
        'description?': 'string | null',
        'documentTemplate?': type('string | null').describe(
          'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        ),
        'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
          'Rendered texts are truncated to this size. Defaults to 400.',
        ),
        'searchParameters?': type('null').or(
          ChatSearchParamsSchema.describe('The search parameters to use for the LLM.'),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsChat: t.procedure
    .input(
      type({
        indexUid: 'string',
        'description?': 'string | null',
        'documentTemplate?': type('string | null').describe(
          'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
        ),
        'documentTemplateMaxBytes?': type('number.integer >= 0 | null').describe(
          'Rendered texts are truncated to this size. Defaults to 400.',
        ),
        'searchParameters?': type('null').or(
          ChatSearchParamsSchema.describe('The search parameters to use for the LLM.'),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDictionary: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(type({ indexUid: 'string', body: 'string[]' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(type({ indexUid: 'string', body: 'string[]' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsEmbedders: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type({ '[string]': SettingEmbeddingSettingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsEmbedders: t.procedure
    .input(type({ indexUid: 'string', body: type({ '[string]': SettingEmbeddingSettingsSchema }) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsEmbedders: t.procedure
    .input(type({ indexUid: 'string', body: type({ '[string]': SettingEmbeddingSettingsSchema }) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFaceting: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(FacetingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      type({
        indexUid: 'string',
        'maxValuesPerFacet?': 'number.integer >= 0 | null',
        'sortFacetValuesBy?': type(type({ '[string]': FacetValuesSortSchema })).or('null'),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      type({
        indexUid: 'string',
        'maxValuesPerFacet?': 'number.integer >= 0 | null',
        'sortFacetValuesBy?': type(type({ '[string]': FacetValuesSortSchema })).or('null'),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type(FilterableAttributesRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(type({ indexUid: 'string', body: type(FilterableAttributesRuleSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(type({ indexUid: 'string', body: type(FilterableAttributesRuleSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type(LocalizedAttributesRuleViewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(type({ indexUid: 'string', body: type(LocalizedAttributesRuleViewSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(type({ indexUid: 'string', body: type(LocalizedAttributesRuleViewSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPagination: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(PaginationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPagination: t.procedure
    .input(type({ indexUid: 'string', 'maxTotalHits?': 'number.integer >= 0 | null' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsPagination: t.procedure
    .input(type({ indexUid: 'string', 'maxTotalHits?': 'number.integer >= 0 | null' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(PrefixSearchSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(type({ indexUid: 'string', body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(type({ indexUid: 'string', body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(ProximityPrecisionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(type({ indexUid: 'string', body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(type({ indexUid: 'string', body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsRankingRules: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type(RankingRuleViewSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsRankingRules: t.procedure
    .input(type({ indexUid: 'string', body: type(RankingRuleViewSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsRankingRules: t.procedure
    .input(type({ indexUid: 'string', body: type(RankingRuleViewSchema).array() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('number.integer >= 0'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(type({ indexUid: 'string', body: 'string[]' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(type({ indexUid: 'string', body: 'string[]' }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsStopWords: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      type({
        indexUid: 'string',
        body: type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSynonyms: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(type({ '[string]': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSynonyms: t.procedure
    .input(type({ indexUid: 'string', body: type({ '[string]': 'string[]' }) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSynonyms: t.procedure
    .input(type({ indexUid: 'string', body: type({ '[string]': 'string[]' }) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(TypoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      type({
        indexUid: 'string',
        'enabled?': 'boolean | null',
        'minWordSizeForTypos?': type('null').or(MinWordSizeTyposSettingSchema),
        'disableOnWords?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'disableOnAttributes?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'disableOnNumbers?': 'boolean | null',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      type({
        indexUid: 'string',
        'enabled?': 'boolean | null',
        'minWordSizeForTypos?': type('null').or(MinWordSizeTyposSettingSchema),
        'disableOnWords?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'disableOnAttributes?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'disableOnNumbers?': 'boolean | null',
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSimilar: t.procedure
    .input(
      type({
        indexUid: 'string',
        id: 'string',
        offset: 'number.integer >= 0',
        limit: 'number.integer >= 0',
        attributes_to_retrieve: 'string[]',
        retrieve_vectors: 'boolean',
        'filter?': 'string',
        show_ranking_score: 'boolean',
        show_ranking_score_details: 'boolean',
        'ranking_score_threshold?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        embedder: 'string',
      }),
    )
    .output(SimilarResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSimilar: t.procedure
    .input(
      type({
        indexUid: 'string',
        id: 'string',
        offset: 'number.integer >= 0',
        limit: 'number.integer >= 0',
        'filter?': 'unknown',
        embedder: 'string',
        'attributes_to_retrieve?': type(
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        retrieve_vectors: 'boolean',
        show_ranking_score: 'boolean',
        show_ranking_score_details: 'boolean',
        ranking_score_threshold: 'number',
      }),
    )
    .output(SimilarResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidStats: t.procedure
    .input(type({ indexUid: 'string' }))
    .output(IndexStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

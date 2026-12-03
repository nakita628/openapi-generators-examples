import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FieldSchema = type({
  name: 'string',
  type: 'string',
  'optional?': 'boolean',
  'facet?': 'boolean',
  'index?': 'boolean',
  'locale?': 'string',
  'sort?': 'boolean',
  'infix?': 'boolean',
  'reference?': type('string').describe(
    'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
  ),
  'async_reference?': type('boolean').describe(
    "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
  ),
  'cascade_delete?': type('boolean').describe(
    'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
  ),
  'num_dim?': 'number.integer',
  'hnsw_params?': type({
    'ef_construction?': type('number.integer >= 1').describe(
      'Size of the candidate list while building the index. Default: 200.',
    ),
    'M?': type('number.integer >= 1').describe(
      'Number of connections each node keeps in the index. Default: 16.',
    ),
  }).describe('Parameters of the HNSW index built for a vector field.'),
  'drop?': 'boolean',
  'store?': type('boolean').describe(
    'When set to false, the field value will not be stored on disk. Default: true.\n',
  ),
  'vec_dist?': type('string').describe(
    'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
  ),
  'range_index?': type('boolean').describe(
    'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
  ),
  'stem?': type('boolean').describe(
    'Values are stemmed before indexing in-memory. Default: false.\n',
  ),
  'stem_dictionary?': type('string').describe(
    'Name of the stemming dictionary to use for this field',
  ),
  'truncate_len?': type('number.integer >= 0').describe(
    'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
  ),
  'token_separators?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
    ),
  )
    .array()
    .describe(
      'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    ),
  'symbols_to_index?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
    ),
  )
    .array()
    .describe('List of symbols or special characters to be indexed.\n'),
  'embed?': type({
    from: 'string[]',
    model_config: type({
      model_name: 'string',
      'api_key?': 'string',
      'url?': 'string',
      'access_token?': 'string',
      'refresh_token?': 'string',
      'client_id?': 'string',
      'client_secret?': 'string',
      'project_id?': 'string',
      'region?': type('string').describe(
        'GCP region of the Vertex AI model. Default: `us-central1`.',
      ),
      'service_account?': type({
        client_email: 'string',
        private_key: 'string',
        'token_uri?': type('string').describe('Default: `https://oauth2.googleapis.com/token`.'),
      }).describe(
        'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
      ),
      'document_task?': type('string').describe(
        'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
      ),
      'query_task?': type('string').describe(
        'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
      ),
      'indexing_prefix?': 'string',
      'query_prefix?': 'string',
    }),
  }),
})

export type Field = typeof FieldSchema.infer

export const VoiceQueryModelCollectionConfigSchema = type({ 'model_name?': 'string' }).describe(
  'Configuration for the voice query model\n',
)

export type VoiceQueryModelCollectionConfig = typeof VoiceQueryModelCollectionConfigSchema.infer

export const CollectionSchemaSchema = type({
  name: type('string').describe('Name of the collection'),
  fields: type(FieldSchema)
    .array()
    .describe('A list of fields for querying, filtering and faceting'),
  'default_sorting_field?': type('string').describe(
    'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
  ),
  'token_separators?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
    ),
  )
    .array()
    .describe(
      'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    ),
  'synonym_sets?': type('string[]').describe(
    'List of synonym set names to associate with this collection',
  ),
  'enable_nested_fields?': type('boolean').describe(
    'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
  ),
  'symbols_to_index?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
    ),
  )
    .array()
    .describe('List of symbols or special characters to be indexed.\n'),
  'curation_sets?': type('string[]').describe(
    'List of curation set names to associate with this collection',
  ),
  'voice_query_model?': VoiceQueryModelCollectionConfigSchema,
  'metadata?': type({}).describe(
    'Optional details about the collection, e.g., when it was created, who created it etc.\n',
  ),
})

export type CollectionSchema = typeof CollectionSchemaSchema.infer

export const CollectionUpdateSchemaSchema = type({
  'fields?': type(FieldSchema)
    .array()
    .describe('A list of fields for querying, filtering and faceting'),
  'synonym_sets?': type('string[]').describe(
    'List of synonym set names to associate with this collection',
  ),
  'curation_sets?': type('string[]').describe(
    'List of curation set names to associate with this collection',
  ),
  'metadata?': type({}).describe(
    'Optional details about the collection, e.g., when it was created, who created it etc.\n',
  ),
}).narrow((data) => Object.keys(data).length >= 1)

export type CollectionUpdateSchema = typeof CollectionUpdateSchemaSchema.infer

export const CollectionResponseSchema = type(CollectionSchemaSchema).and(
  type({
    num_documents: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Number of documents in the collection'),
    created_at: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Timestamp of when the collection was created (Unix epoch in seconds)'),
  }),
)

export type CollectionResponse = typeof CollectionResponseSchema.infer

export const CollectionAliasSchemaSchema = type({
  collection_name: type('string').describe('Name of the collection you wish to map the alias to'),
})

export type CollectionAliasSchema = typeof CollectionAliasSchemaSchema.infer

export const CollectionAliasSchema = type({
  name: type('string').describe('Name of the collection alias'),
  collection_name: type('string').describe('Name of the collection the alias mapped to'),
})

export type CollectionAlias = typeof CollectionAliasSchema.infer

export const CollectionAliasesResponseSchema = type({
  aliases: type(CollectionAliasSchema).array(),
})

export type CollectionAliasesResponse = typeof CollectionAliasesResponseSchema.infer

export const FacetCountsSchema = type({
  'counts?': type(
    type({
      'count?': 'number.integer',
      'highlighted?': 'string',
      'value?': 'string',
      'parent?': type({}),
    }),
  ).array(),
  'field_name?': 'string',
  'sampled?': 'boolean',
  'stats?': type({
    'max?': 'number',
    'min?': 'number',
    'sum?': 'number',
    'total_values?': 'number.integer',
    'avg?': 'number',
  }),
})

export type FacetCounts = typeof FacetCountsSchema.infer

export const SearchHighlightSchema = type({
  'field?': 'string',
  'snippet?': type('string').describe('Present only for (non-array) string fields'),
  'snippets?': type('string[]').describe('Present only for (array) string[] fields'),
  'value?': type('string').describe(
    'Full field value with highlighting, present only for (non-array) string fields',
  ),
  'values?': type('string[]').describe(
    'Full field value with highlighting, present only for (array) string[] fields',
  ),
  'indices?': type('number.integer[]').describe(
    'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
  ),
  'matched_tokens?': type(type({})).array(),
})

export type SearchHighlight = typeof SearchHighlightSchema.infer

export const SearchResultHitSchema = type({
  'highlights?': type(SearchHighlightSchema)
    .array()
    .describe('(Deprecated) Contains highlighted portions of the search fields'),
  'highlight?': type('unknown').describe('Highlighted version of the matching document'),
  'document?': type({ '[string]': type({}) }).describe('Can be any key-value pair'),
  'text_match?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'text_match_info?': type({
    'best_field_score?': 'string',
    'best_field_weight?': 'number.integer',
    'fields_matched?': 'number.integer',
    'num_tokens_dropped?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'score?': 'string',
    'tokens_matched?': 'number.integer',
    'typo_prefix_score?': 'number.integer',
  }),
  'geo_distance_meters?': type({ '[string]': 'number.integer' }).describe(
    'Can be any key-value pair',
  ),
  'vector_distance?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe("Distance between the query vector and matching document's vector value"),
  'hybrid_search_info?': type({
    'rank_fusion_score?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Combined score from rank fusion of text and vector search'),
  }).describe('Information about hybrid search scoring'),
  'search_index?': type('number.integer').describe(
    'Returned only for union query response. Indicates the index of the query which this document matched to.',
  ),
})

export type SearchResultHit = typeof SearchResultHitSchema.infer

export const SearchGroupedHitSchema = type({
  'found?': 'number.integer',
  group_key: 'unknown[]',
  hits: type(SearchResultHitSchema).array().describe('The documents that matched the search query'),
})

export type SearchGroupedHit = typeof SearchGroupedHitSchema.infer

export const SearchRequestParamsSchema = type({
  collection_name: 'string',
  'first_q?': 'string',
  q: 'string',
  per_page: 'number.integer',
  'voice_query?': type({ 'transcribed_query?': 'string' }),
})

export type SearchRequestParams = typeof SearchRequestParamsSchema.infer

export const SearchResultConversationSchema = type({
  answer: 'string',
  conversation_history: type(type({})).array(),
  conversation_id: 'string',
  query: 'string',
})

export type SearchResultConversation = typeof SearchResultConversationSchema.infer

export const SearchResultSchema = type({
  'facet_counts?': type(FacetCountsSchema).array(),
  'found?': type('number.integer').describe('The number of documents found'),
  'found_docs?': 'number.integer',
  'search_time_ms?': type('number.integer').describe('The number of milliseconds the search took'),
  'out_of?': type('number.integer').describe('The total number of documents in the collection'),
  'search_cutoff?': type('boolean').describe('Whether the search was cut off'),
  'page?': type('number.integer').describe('The search result page number'),
  'grouped_hits?': type(SearchGroupedHitSchema).array(),
  'hits?': type(SearchResultHitSchema)
    .array()
    .describe('The documents that matched the search query'),
  'request_params?': SearchRequestParamsSchema,
  'conversation?': SearchResultConversationSchema,
  'union_request_params?': type(SearchRequestParamsSchema)
    .array()
    .describe('Returned only for union query response.'),
  'metadata?': type('unknown').describe(
    'Custom JSON object that can be returned in the search response',
  ),
})

export type SearchResult = typeof SearchResultSchema.infer

export const SearchSynonymSchemaSchema = type({
  'root?': type('string').describe(
    'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
  ),
  synonyms: type('string[]').describe('Array of words that should be considered as synonyms.'),
  'locale?': type('string').describe(
    'Locale for the synonym, leave blank to use the standard tokenizer.',
  ),
  'symbols_to_index?': type('string[]').describe(
    'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
  ),
})

export type SearchSynonymSchema = typeof SearchSynonymSchemaSchema.infer

export const SearchSynonymSchema = type(SearchSynonymSchemaSchema).and(type({ id: 'string' }))

export type SearchSynonym = typeof SearchSynonymSchema.infer

export const SearchSynonymDeleteResponseSchema = type({
  id: type('string').describe('The id of the synonym that was deleted'),
})

export type SearchSynonymDeleteResponse = typeof SearchSynonymDeleteResponseSchema.infer

export const SearchSynonymsResponseSchema = type({ synonyms: type(SearchSynonymSchema).array() })

export type SearchSynonymsResponse = typeof SearchSynonymsResponseSchema.infer

export const HealthStatusSchema = type({ ok: 'boolean' })

export type HealthStatus = typeof HealthStatusSchema.infer

export const SchemaChangeStatusSchema = type({
  'collection?': type('string').describe('Name of the collection being modified'),
  'validated_docs?': type('number.integer').describe(
    'Number of documents that have been validated',
  ),
  'altered_docs?': type('number.integer').describe('Number of documents that have been altered'),
})

export type SchemaChangeStatus = typeof SchemaChangeStatusSchema.infer

export const SuccessStatusSchema = type({ success: 'boolean' })

export type SuccessStatus = typeof SuccessStatusSchema.infer

export const ApiResponseSchema = type({ message: 'string' })

export type ApiResponse = typeof ApiResponseSchema.infer

export const ApiKeySchemaSchema = type({
  'value?': 'string',
  description: 'string',
  actions: 'string[]',
  collections: 'string[]',
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'autodelete?': type('boolean').describe(
    'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
  ),
})

export type ApiKeySchema = typeof ApiKeySchemaSchema.infer

export const ApiKeySchema = type(ApiKeySchemaSchema).and(
  type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'value_prefix?': 'string',
  }),
)

export type ApiKey = typeof ApiKeySchema.infer

export const ApiKeyDeleteResponseSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of the API key that was deleted'),
})

export type ApiKeyDeleteResponse = typeof ApiKeyDeleteResponseSchema.infer

export const ApiKeysResponseSchema = type({ keys: type(ApiKeySchema).array() })

export type ApiKeysResponse = typeof ApiKeysResponseSchema.infer

export const MultiSearchResultItemSchema = type(SearchResultSchema).and(
  type({
    'code?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('HTTP error code'),
    'error?': type('string').describe('Error description'),
  }),
)

export type MultiSearchResultItem = typeof MultiSearchResultItemSchema.infer

export const MultiSearchResultSchema = type({
  results: type(MultiSearchResultItemSchema).array(),
  'conversation?': SearchResultConversationSchema,
})

export type MultiSearchResult = typeof MultiSearchResultSchema.infer

export const DropTokensModeSchema = type(
  "'right_to_left' | 'left_to_right' | 'both_sides:3'",
).describe(
  'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
)

export type DropTokensMode = typeof DropTokensModeSchema.infer

export const SearchParametersSchema = type({
  'q?': type('string').describe(
    'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
  ),
  'query_by?': type('string').describe(
    'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
  ),
  'validate_field_names?': type('boolean').describe(
    'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
  ),
  'nl_query?': type('boolean').describe(
    'Whether to use natural language processing to parse the query.',
  ),
  'nl_model_id?': type('string').describe('The ID of the natural language model to use.'),
  'nl_query_prompt_cache_ttl?': type('number.integer').describe(
    'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
  ),
  'query_by_weights?': type('string').describe(
    'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
  ),
  'text_match_type?': type('string').describe(
    'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
  ),
  'prefix?': type('string').describe(
    'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
  ),
  'infix?': type('string').describe(
    'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
  ),
  'max_extra_prefix?': type('number.integer').describe(
    'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
  ),
  'max_extra_suffix?': type('number.integer').describe(
    'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
  ),
  'filter_by?': type('string').describe(
    'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
  ),
  'enable_lazy_filter?': type('boolean').describe(
    'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
  ),
  'max_filter_by_candidates?': type('number.integer').describe(
    'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
  ),
  'sort_by?': type('string').describe(
    'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
  ),
  'facet_by?': type('string').describe(
    'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
  ),
  'max_facet_values?': type('number.integer').describe(
    'Maximum number of facet values to be returned.',
  ),
  'facet_query?': type('string').describe(
    'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
  ),
  'facet_query_num_typos?': type('number.integer').describe(
    'Controls the fuzziness of the facet query filter. Default: 2.\n',
  ),
  'num_typos?': type('string').describe(
    'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
  ),
  'page?': type('number.integer').describe(
    'Results from this specific page number would be fetched.',
  ),
  'per_page?': type('number.integer').describe('Number of results to fetch per page. Default: 10'),
  'limit?': type('number.integer').describe(
    'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
  ),
  'offset?': type('number.integer').describe(
    'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
  ),
  'group_by?': type('string').describe(
    'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
  ),
  'group_limit?': type('number.integer').describe(
    'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
  ),
  'group_missing_values?': type('boolean').describe(
    'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
  ),
  'group_max_candidates?': type('number.integer').describe(
    'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
  ),
  'include_fields?': type('string').describe(
    'List of fields from the document to include in the search result',
  ),
  'exclude_fields?': type('string').describe(
    'List of fields from the document to exclude in the search result',
  ),
  'highlight_full_fields?': type('string').describe(
    'List of fields which should be highlighted fully without snippeting',
  ),
  'highlight_affix_num_tokens?': type('number.integer').describe(
    'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
  ),
  'highlight_start_tag?': type('string').describe(
    'The start tag used for the highlighted snippets. Default: `<mark>`\n',
  ),
  'highlight_end_tag?': type('string').describe(
    'The end tag used for the highlighted snippets. Default: `</mark>`\n',
  ),
  'enable_highlight_v1?': type('boolean').describe(
    'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
  ),
  'enable_analytics?': type('boolean').describe(
    'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
  ),
  'analytics_tag?': type('string').describe(
    'A tag recorded with the analytics events this search query generates.\n',
  ),
  'snippet_threshold?': type('number.integer').describe(
    'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
  ),
  'synonym_sets?': type('string').describe(
    'List of synonym set names to associate with this search query',
  ),
  'drop_tokens_threshold?': type('number.integer').describe(
    'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
  ),
  'drop_tokens_mode?': DropTokensModeSchema,
  'typo_tokens_threshold?': type('number.integer').describe(
    'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
  ),
  'enable_typos_for_alpha_numerical_tokens?': type('boolean').describe(
    'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
  ),
  'filter_curated_hits?': type('boolean').describe(
    'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
  ),
  'enable_synonyms?': type('boolean').describe(
    'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
  ),
  'synonym_prefix?': type('boolean').describe(
    'Allow synonym resolution on word prefixes in the query. Default: false\n',
  ),
  'demote_synonym_match?': type('boolean').describe(
    'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
  ),
  'synonym_num_typos?': type('number.integer').describe(
    'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
  ),
  'pinned_hits?': type('string').describe(
    "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
  ),
  'hidden_hits?': type('string').describe(
    "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
  ),
  'curation_tags?': type('string').describe(
    'Comma separated list of tags to trigger the curations rules that match the tags.',
  ),
  'highlight_fields?': type('string').describe(
    "A list of custom fields that must be highlighted even if you don't query for them\n",
  ),
  'rerank_hybrid_matches?': type('boolean').describe(
    'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
  ),
  'split_join_tokens?': type('string').describe(
    'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
  ),
  'pre_segmented_query?': type('boolean').describe(
    'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
  ),
  'preset?': type('string').describe(
    'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
  ),
  'enable_curations?': type('boolean').describe(
    'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
  ),
  'prioritize_exact_match?': type('boolean').describe(
    'Set this parameter to true to ensure that an exact match is ranked above the others\n',
  ),
  'max_candidates?': type('number.integer').describe(
    'Control the number of words that Typesense considers for typo and prefix searching.\n',
  ),
  'prioritize_token_position?': type('boolean').describe(
    'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
  ),
  'prioritize_num_matching_fields?': type('boolean').describe(
    'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
  ),
  'enable_typos_for_numerical_tokens?': type('boolean').describe(
    'Make Typesense disable typos for numerical tokens.\n',
  ),
  'exhaustive_search?': type('boolean').describe(
    'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
  ),
  'search_cutoff_ms?': type('number.integer').describe(
    'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
  ),
  'limit_hits?': type('number.integer').describe(
    'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
  ),
  'use_cache?': type('boolean').describe(
    'Enable server side caching of search query results. By default, caching is disabled.\n',
  ),
  'cache_ttl?': type('number.integer').describe(
    'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
  ),
  'min_len_1typo?': type('number.integer').describe(
    'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
  ),
  'min_len_2typo?': type('number.integer').describe(
    'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
  ),
  'vector_query?': type('string').describe(
    'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
  ),
  'remote_embedding_timeout_ms?': type('number.integer').describe(
    'Timeout (in milliseconds) for fetching remote embeddings.\n',
  ),
  'remote_embedding_num_tries?': type('number.integer').describe(
    'Number of times to retry fetching remote embeddings.\n',
  ),
  'facet_strategy?': type('string').describe(
    'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
  ),
  'stopwords?': type('string').describe(
    'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
  ),
  'facet_return_parent?': type('string').describe(
    'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
  ),
  'facet_sample_percent?': type('number.integer').describe(
    'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
  ),
  'facet_sample_threshold?': type('number.integer').describe(
    'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
  ),
  'facet_sample_slope?': type('number').describe(
    'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
  ),
  'voice_query?': type('string').describe(
    'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
  ),
  'conversation?': type('boolean').describe('Enable conversational search.\n'),
  'conversation_model_id?': type('string').describe('The Id of Conversation Model to be used.\n'),
  'conversation_id?': type('string').describe(
    'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
  ),
  'diversity_lambda?': type('number').describe(
    'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
  ),
})

export type SearchParameters = typeof SearchParametersSchema.infer

export const MultiSearchParametersSchema = type({
  'q?': type('string').describe(
    'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
  ),
  'query_by?': type('string').describe(
    'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
  ),
  'nl_query?': type('boolean').describe(
    'Whether to use natural language processing to parse the query.',
  ),
  'nl_model_id?': type('string').describe('The ID of the natural language model to use.'),
  'nl_query_prompt_cache_ttl?': type('number.integer').describe(
    'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
  ),
  'query_by_weights?': type('string').describe(
    'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
  ),
  'text_match_type?': type('string').describe(
    'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
  ),
  'prefix?': type('string').describe(
    'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
  ),
  'infix?': type('string').describe(
    'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
  ),
  'max_extra_prefix?': type('number.integer').describe(
    'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
  ),
  'max_extra_suffix?': type('number.integer').describe(
    'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
  ),
  'filter_by?': type('string').describe(
    'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
  ),
  'enable_lazy_filter?': type('boolean').describe(
    'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
  ),
  'max_filter_by_candidates?': type('number.integer').describe(
    'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
  ),
  'sort_by?': type('string').describe(
    'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
  ),
  'facet_by?': type('string').describe(
    'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
  ),
  'max_facet_values?': type('number.integer').describe(
    'Maximum number of facet values to be returned.',
  ),
  'facet_query?': type('string').describe(
    'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
  ),
  'facet_query_num_typos?': type('number.integer').describe(
    'Controls the fuzziness of the facet query filter. Default: 2.\n',
  ),
  'num_typos?': type('string').describe(
    'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
  ),
  'page?': type('number.integer').describe(
    'Results from this specific page number would be fetched.',
  ),
  'per_page?': type('number.integer').describe('Number of results to fetch per page. Default: 10'),
  'limit?': type('number.integer').describe(
    'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
  ),
  'offset?': type('number.integer').describe(
    'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
  ),
  'group_by?': type('string').describe(
    'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
  ),
  'group_limit?': type('number.integer').describe(
    'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
  ),
  'group_missing_values?': type('boolean').describe(
    'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
  ),
  'group_max_candidates?': type('number.integer').describe(
    'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
  ),
  'include_fields?': type('string').describe(
    'List of fields from the document to include in the search result',
  ),
  'exclude_fields?': type('string').describe(
    'List of fields from the document to exclude in the search result',
  ),
  'highlight_full_fields?': type('string').describe(
    'List of fields which should be highlighted fully without snippeting',
  ),
  'highlight_affix_num_tokens?': type('number.integer').describe(
    'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
  ),
  'highlight_start_tag?': type('string').describe(
    'The start tag used for the highlighted snippets. Default: `<mark>`\n',
  ),
  'highlight_end_tag?': type('string').describe(
    'The end tag used for the highlighted snippets. Default: `</mark>`\n',
  ),
  'enable_highlight_v1?': type('boolean').describe(
    'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
  ),
  'snippet_threshold?': type('number.integer').describe(
    'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
  ),
  'drop_tokens_threshold?': type('number.integer').describe(
    'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
  ),
  'drop_tokens_mode?': DropTokensModeSchema,
  'typo_tokens_threshold?': type('number.integer').describe(
    'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
  ),
  'enable_typos_for_alpha_numerical_tokens?': type('boolean').describe(
    'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
  ),
  'filter_curated_hits?': type('boolean').describe(
    'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
  ),
  'enable_synonyms?': type('boolean').describe(
    'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
  ),
  'synonym_sets?': type('string').describe(
    'List of synonym set names to associate with this search query',
  ),
  'enable_analytics?': type('boolean').describe(
    'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
  ),
  'analytics_tag?': type('string').describe(
    'A tag recorded with the analytics events this search query generates.\n',
  ),
  'synonym_prefix?': type('boolean').describe(
    'Allow synonym resolution on word prefixes in the query. Default: false\n',
  ),
  'demote_synonym_match?': type('boolean').describe(
    'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
  ),
  'synonym_num_typos?': type('number.integer').describe(
    'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
  ),
  'pinned_hits?': type('string').describe(
    "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
  ),
  'hidden_hits?': type('string').describe(
    "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
  ),
  'curation_tags?': type('string').describe(
    'Comma separated list of tags to trigger the curations rules that match the tags.',
  ),
  'highlight_fields?': type('string').describe(
    "A list of custom fields that must be highlighted even if you don't query for them\n",
  ),
  'rerank_hybrid_matches?': type('boolean').describe(
    'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
  ),
  'split_join_tokens?': type('string').describe(
    'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
  ),
  'pre_segmented_query?': type('boolean').describe(
    'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
  ),
  'preset?': type('string').describe(
    'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
  ),
  'enable_curations?': type('boolean').describe(
    'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
  ),
  'prioritize_exact_match?': type('boolean').describe(
    'Set this parameter to true to ensure that an exact match is ranked above the others\n',
  ),
  'max_candidates?': type('number.integer').describe(
    'Control the number of words that Typesense considers for typo and prefix searching.\n',
  ),
  'prioritize_token_position?': type('boolean').describe(
    'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
  ),
  'prioritize_num_matching_fields?': type('boolean').describe(
    'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
  ),
  'enable_typos_for_numerical_tokens?': type('boolean').describe(
    'Make Typesense disable typos for numerical tokens.\n',
  ),
  'exhaustive_search?': type('boolean').describe(
    'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
  ),
  'search_cutoff_ms?': type('number.integer').describe(
    'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
  ),
  'limit_hits?': type('number.integer').describe(
    'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
  ),
  'use_cache?': type('boolean').describe(
    'Enable server side caching of search query results. By default, caching is disabled.\n',
  ),
  'cache_ttl?': type('number.integer').describe(
    'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
  ),
  'min_len_1typo?': type('number.integer').describe(
    'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
  ),
  'min_len_2typo?': type('number.integer').describe(
    'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
  ),
  'vector_query?': type('string').describe(
    'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
  ),
  'remote_embedding_timeout_ms?': type('number.integer').describe(
    'Timeout (in milliseconds) for fetching remote embeddings.\n',
  ),
  'remote_embedding_num_tries?': type('number.integer').describe(
    'Number of times to retry fetching remote embeddings.\n',
  ),
  'facet_strategy?': type('string').describe(
    'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
  ),
  'stopwords?': type('string').describe(
    'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
  ),
  'facet_return_parent?': type('string').describe(
    'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
  ),
  'facet_sample_percent?': type('number.integer').describe(
    'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
  ),
  'facet_sample_threshold?': type('number.integer').describe(
    'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
  ),
  'facet_sample_slope?': type('number').describe(
    'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
  ),
  'voice_query?': type('string').describe(
    'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
  ),
  'conversation?': type('boolean').describe('Enable conversational search.\n'),
  'conversation_model_id?': type('string').describe('The Id of Conversation Model to be used.\n'),
  'conversation_id?': type('string').describe(
    'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
  ),
  'conversation_stream?': type('boolean').describe(
    'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
  ),
  'collection?': type('string').describe(
    "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
  ),
  'limit_multi_searches?': type('number.integer').describe(
    'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
  ),
  'validate_field_names?': type('boolean').describe(
    'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
  ),
  'diversity_lambda?': type('number').describe(
    'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
  ),
}).describe('Parameters for the multi search API.\n')

export type MultiSearchParameters = typeof MultiSearchParametersSchema.infer

export const MultiSearchCollectionParametersSchema = type(MultiSearchParametersSchema).and(
  type({
    'x-typesense-api-key?': type('string').describe(
      'A separate search API key for each search within a multi_search request',
    ),
  }),
)

export type MultiSearchCollectionParameters = typeof MultiSearchCollectionParametersSchema.infer

export const MultiSearchSearchesParameterSchema = type({
  'union?': type('boolean').describe(
    'When true, merges the search results from each search query into a single ordered set of hits.',
  ),
  'remove_duplicates?': type('boolean').describe(
    'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
  ),
  searches: type(MultiSearchCollectionParametersSchema).array(),
})

export type MultiSearchSearchesParameter = typeof MultiSearchSearchesParameterSchema.infer

export const AnalyticsEventCreateResponseSchema = type({ ok: 'boolean' })

export type AnalyticsEventCreateResponse = typeof AnalyticsEventCreateResponseSchema.infer

export const AnalyticsEventSchema = type({
  name: type('string').describe('Name of the analytics rule this event corresponds to'),
  event_type: type('string').describe('Type of event (e.g., click, conversion, query, visit)'),
  data: type({
    'user_id?': 'string',
    'doc_id?': 'string',
    'doc_ids?': 'string[]',
    'q?': 'string',
    'analytics_tag?': 'string',
  }).describe('Event payload'),
})

export type AnalyticsEvent = typeof AnalyticsEventSchema.infer

export const AnalyticsEventsResponseSchema = type({
  events: type(
    type({
      'name?': 'string',
      'event_type?': 'string',
      'collection?': 'string',
      'timestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'user_id?': 'string',
      'doc_id?': 'string',
      'doc_ids?': 'string[]',
      'query?': 'string',
    }),
  ).array(),
})

export type AnalyticsEventsResponse = typeof AnalyticsEventsResponseSchema.infer

export const AnalyticsRuleTypeSchema = type(
  "'popular_queries' | 'nohits_queries' | 'counter' | 'log'",
)

export type AnalyticsRuleType = typeof AnalyticsRuleTypeSchema.infer

export const AnalyticsRuleCreateSchema = type({
  name: 'string',
  type: AnalyticsRuleTypeSchema,
  collection: 'string',
  event_type: 'string',
  'rule_tag?': 'string',
  'params?': type({
    'destination_collection?': 'string',
    'limit?': 'number.integer',
    'capture_search_requests?': 'boolean',
    'meta_fields?': 'string[]',
    'expand_query?': 'boolean',
    'counter_field?': 'string',
    'weight?': 'number.integer',
  }),
})

export type AnalyticsRuleCreate = typeof AnalyticsRuleCreateSchema.infer

export const AnalyticsRuleUpdateSchema = type({
  'name?': 'string',
  'type?': AnalyticsRuleTypeSchema,
  'collection?': type('string').describe(
    "Required when creating the rule. Can't be changed on an existing rule.",
  ),
  'event_type?': type('string').describe(
    "Required when creating the rule. Can't be changed on an existing rule.",
  ),
  'rule_tag?': 'string',
  'params?': type({
    'destination_collection?': 'string',
    'limit?': 'number.integer',
    'capture_search_requests?': 'boolean',
    'meta_fields?': 'string[]',
    'expand_query?': 'boolean',
    'counter_field?': 'string',
    'weight?': 'number.integer',
  }),
}).describe(
  'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
)

export type AnalyticsRuleUpdate = typeof AnalyticsRuleUpdateSchema.infer

export const AnalyticsRuleSchema = type(AnalyticsRuleCreateSchema).and(type({}))

export type AnalyticsRule = typeof AnalyticsRuleSchema.infer

export const AnalyticsStatusSchema = type({
  'popular_prefix_queries?': 'number.integer',
  'nohits_prefix_queries?': 'number.integer',
  'log_prefix_queries?': 'number.integer',
  'query_log_events?': 'number.integer',
  'query_counter_events?': 'number.integer',
  'doc_log_events?': 'number.integer',
  'doc_counter_events?': 'number.integer',
})

export type AnalyticsStatus = typeof AnalyticsStatusSchema.infer

export const APIStatsResponseSchema = type({
  'delete_latency_ms?': 'number',
  'delete_requests_per_second?': 'number',
  'import_latency_ms?': 'number',
  'import_requests_per_second?': 'number',
  'latency_ms?': type({}),
  'overloaded_requests_per_second?': 'number',
  'pending_write_batches?': 'number',
  'requests_per_second?': type({}),
  'search_latency_ms?': 'number',
  'search_requests_per_second?': 'number',
  'total_requests_per_second?': 'number',
  'write_latency_ms?': 'number',
  'write_requests_per_second?': 'number',
})

export type APIStatsResponse = typeof APIStatsResponseSchema.infer

export const StopwordsSetUpsertSchemaSchema = type({ stopwords: 'string[]', 'locale?': 'string' })

export type StopwordsSetUpsertSchema = typeof StopwordsSetUpsertSchemaSchema.infer

export const StopwordsSetSchemaSchema = type({
  id: 'string',
  stopwords: 'string[]',
  'locale?': 'string',
})

export type StopwordsSetSchema = typeof StopwordsSetSchemaSchema.infer

export const StopwordsSetRetrieveSchemaSchema = type({ stopwords: StopwordsSetSchemaSchema })

export type StopwordsSetRetrieveSchema = typeof StopwordsSetRetrieveSchemaSchema.infer

export const StopwordsSetsRetrieveAllSchemaSchema = type({
  stopwords: type(StopwordsSetSchemaSchema).array(),
})

export type StopwordsSetsRetrieveAllSchema = typeof StopwordsSetsRetrieveAllSchemaSchema.infer

export const PresetUpsertSchemaSchema = type({
  value: type(SearchParametersSchema).or(MultiSearchSearchesParameterSchema),
})

export type PresetUpsertSchema = typeof PresetUpsertSchemaSchema.infer

export const PresetSchemaSchema = type(PresetUpsertSchemaSchema).and(type({ name: 'string' }))

export type PresetSchema = typeof PresetSchemaSchema.infer

export const PresetsRetrieveSchemaSchema = type({ presets: type(PresetSchemaSchema).array() })

export type PresetsRetrieveSchema = typeof PresetsRetrieveSchemaSchema.infer

export const PresetDeleteSchemaSchema = type({ name: 'string' })

export type PresetDeleteSchema = typeof PresetDeleteSchemaSchema.infer

export const DirtyValuesSchema = type("'coerce_or_reject' | 'coerce_or_drop' | 'drop' | 'reject'")

export type DirtyValues = typeof DirtyValuesSchema.infer

export const IndexActionSchema = type("'create' | 'update' | 'upsert' | 'emplace'")

export type IndexAction = typeof IndexActionSchema.infer

export const ConversationModelUpdateSchemaSchema = type({
  'id?': type('string').describe(
    'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
  ),
  'model_name?': type('string').describe(
    'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
  ),
  'api_key?': type('string').describe("The LLM service's API Key"),
  'history_collection?': type('string').describe(
    'Typesense collection that stores the historical conversations',
  ),
  'account_id?': type('string').describe(
    "LLM service's account ID (only applicable for Cloudflare)",
  ),
  'system_prompt?': type('string').describe(
    'The system prompt that contains special instructions to the LLM',
  ),
  'ttl?': type('number.integer').describe(
    'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
  ),
  'max_bytes?': type('number.integer').describe(
    "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
  ),
  'vllm_url?': type('string').describe('URL of vLLM service'),
  'openai_url?': type('string').describe(
    'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
  ),
  'openai_path?': type('string').describe(
    'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
  ),
  'url?': type('string').describe(
    'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
  ),
})

export type ConversationModelUpdateSchema = typeof ConversationModelUpdateSchemaSchema.infer

export const ConversationModelCreateSchemaSchema = type(ConversationModelUpdateSchemaSchema).and(
  type({
    model_name: type('string').describe(
      'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
    ),
    max_bytes: type('number.integer').describe(
      "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
    ),
    history_collection: type('string').describe(
      'Typesense collection that stores the historical conversations',
    ),
  }),
)

export type ConversationModelCreateSchema = typeof ConversationModelCreateSchemaSchema.infer

export const ConversationModelSchemaSchema = type(ConversationModelCreateSchemaSchema).and(
  type({
    id: type('string').describe(
      'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
    ),
  }),
)

export type ConversationModelSchema = typeof ConversationModelSchemaSchema.infer

export const StemmingDictionarySchema = type({
  id: type('string').describe('Unique identifier for the dictionary'),
  words: type(
    type({
      word: type('string').describe('The word form to be stemmed'),
      root: type('string').describe('The root form of the word'),
    }),
  )
    .array()
    .describe('List of word mappings in the dictionary'),
})

export type StemmingDictionary = typeof StemmingDictionarySchema.infer

export const NLSearchModelBaseSchema = type({
  'model_name?': type('string').describe('Name of the NL model to use'),
  'api_key?': type('string').describe('API key for the NL model service'),
  'api_url?': type('string').describe('Custom API URL for the NL model service'),
  'url?': type('string').describe(
    'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
  ),
  'max_bytes?': type('number.integer').describe('Maximum number of bytes to process'),
  'temperature?': type('number').describe('Temperature parameter for the NL model'),
  'system_prompt?': type('string').describe('System prompt for the NL model'),
  'top_p?': type('number').describe('Top-p parameter for the NL model (Google-specific)'),
  'top_k?': type('number.integer').describe('Top-k parameter for the NL model (Google-specific)'),
  'stop_sequences?': type('string[]').describe('Stop sequences for the NL model (Google-specific)'),
  'api_version?': type('string').describe('API version for the NL model service'),
  'project_id?': type('string').describe('Project ID for GCP Vertex AI'),
  'access_token?': type('string').describe('Access token for GCP Vertex AI'),
  'refresh_token?': type('string').describe('Refresh token for GCP Vertex AI'),
  'client_id?': type('string').describe('Client ID for GCP Vertex AI'),
  'client_secret?': type('string').describe('Client secret for GCP Vertex AI'),
  'service_account?': type({
    client_email: 'string',
    private_key: 'string',
    'token_uri?': type('string').describe('Default: `https://oauth2.googleapis.com/token`.'),
  }).describe(
    'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
  ),
  'region?': type('string').describe('Region for GCP Vertex AI'),
  'max_output_tokens?': type('number.integer').describe('Maximum output tokens for GCP Vertex AI'),
  'account_id?': type('string').describe('Account ID for Cloudflare-specific models'),
})

export type NLSearchModelBase = typeof NLSearchModelBaseSchema.infer

export const NLSearchModelCreateSchemaSchema = type(NLSearchModelBaseSchema).and(
  type({ 'id?': type('string').describe('Optional ID for the NL search model') }),
)

export type NLSearchModelCreateSchema = typeof NLSearchModelCreateSchemaSchema.infer

export const NLSearchModelSchemaSchema = type(NLSearchModelCreateSchemaSchema).and(
  type({ id: type('string').describe('ID of the NL search model') }),
)

export type NLSearchModelSchema = typeof NLSearchModelSchemaSchema.infer

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export type NLSearchModelUpdateSchema = typeof NLSearchModelUpdateSchemaSchema.infer

export const NLSearchModelDeleteSchemaSchema = type({
  id: type('string').describe('ID of the deleted NL search model'),
})

export type NLSearchModelDeleteSchema = typeof NLSearchModelDeleteSchemaSchema.infer

export const SynonymItemUpsertSchemaSchema = type({
  synonyms: type('string[]').describe('Array of words that should be considered as synonyms'),
  'root?': type('string').describe(
    'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
  ),
  'locale?': type('string').describe(
    'Locale for the synonym, leave blank to use the standard tokenizer',
  ),
  'symbols_to_index?': type('string[]').describe(
    'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
  ),
})

export type SynonymItemUpsertSchema = typeof SynonymItemUpsertSchemaSchema.infer

export const SynonymItemSchemaSchema = type(
  type({ id: type('string').describe('Unique identifier for the synonym item') }),
).and(SynonymItemUpsertSchemaSchema)

export type SynonymItemSchema = typeof SynonymItemSchemaSchema.infer

export const SynonymSetCreateSchemaSchema = type({
  items: type(SynonymItemSchemaSchema).array().describe('Array of synonym items'),
})

export type SynonymSetCreateSchema = typeof SynonymSetCreateSchemaSchema.infer

export const SynonymSetSchemaSchema = type(SynonymSetCreateSchemaSchema).and(
  type({ name: type('string').describe('Name of the synonym set') }),
)

export type SynonymSetSchema = typeof SynonymSetSchemaSchema.infer

export const SynonymSetsRetrieveSchemaSchema = type({
  synonym_sets: type(SynonymSetSchemaSchema).array().describe('Array of synonym sets'),
})

export type SynonymSetsRetrieveSchema = typeof SynonymSetsRetrieveSchemaSchema.infer

export const SynonymSetDeleteSchemaSchema = type({
  name: type('string').describe('Name of the deleted synonym set'),
})

export type SynonymSetDeleteSchema = typeof SynonymSetDeleteSchemaSchema.infer

export const SynonymItemDeleteSchemaSchema = type({
  id: type('string').describe('ID of the deleted synonym item'),
})

export type SynonymItemDeleteSchema = typeof SynonymItemDeleteSchemaSchema.infer

export const CurationRuleSchema = type({
  'tags?': type('string[]').describe('List of tag values to associate with this curation rule.'),
  'query?': type('string').describe('Indicates what search queries should be curated'),
  'match?': type("'exact' | 'contains'").describe(
    'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
  ),
  'filter_by?': type('string').describe(
    'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
  ),
  'synonyms?': type('boolean').describe(
    'Also match search queries that match `query` through synonyms. Default: false.\n',
  ),
  'stem?': type('boolean').describe(
    "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
  ),
  'stemming_dictionary?': type('string').describe(
    'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
  ),
})

export type CurationRule = typeof CurationRuleSchema.infer

export const CurationIncludeSchema = type({
  id: type('string').describe('document id that should be included'),
  position: type('number.integer').describe(
    'position number where document should be included in the search results',
  ),
})

export type CurationInclude = typeof CurationIncludeSchema.infer

export const CurationExcludeSchema = type({
  id: type('string').describe('document id that should be excluded from the search results.'),
})

export type CurationExclude = typeof CurationExcludeSchema.infer

export const CurationItemCreateSchemaSchema = type({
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
})

export type CurationItemCreateSchema = typeof CurationItemCreateSchemaSchema.infer

export const CurationItemSchemaSchema = type(CurationItemCreateSchemaSchema).and(
  type({ id: 'string' }),
)

export type CurationItemSchema = typeof CurationItemSchemaSchema.infer

export const CurationSetCreateSchemaSchema = type({
  items: type(CurationItemCreateSchemaSchema).array().describe('Array of curation items'),
  'description?': type('string').describe('Optional description for the curation set'),
})

export type CurationSetCreateSchema = typeof CurationSetCreateSchemaSchema.infer

export const CurationSetSchemaSchema = type(CurationSetCreateSchemaSchema).and(
  type({ name: 'string' }),
)

export type CurationSetSchema = typeof CurationSetSchemaSchema.infer

export const CurationSetDeleteSchemaSchema = type({
  name: type('string').describe('Name of the deleted curation set'),
})

export type CurationSetDeleteSchema = typeof CurationSetDeleteSchemaSchema.infer

export const CurationItemDeleteSchemaSchema = type({
  id: type('string').describe('ID of the deleted curation item'),
})

export type CurationItemDeleteSchema = typeof CurationItemDeleteSchemaSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'X-TYPESENSE-API-KEY',
  in: 'header',
}

export const getCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'getCollectionsParameters?': type({
        'exclude_fields?': type('string').describe(
          'Comma-separated list of fields from the collection to exclude from the response',
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of collections to fetch. Default: returns all collections.\n'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Identifies the starting point to return collections when paginating.'),
      }),
    })['~standard'],
  },
  response: { '~standard': type(CollectionResponseSchema).array()['~standard'] },
})

export const postCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'src_name?': 'string',
      'copy_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': CollectionSchemaSchema['~standard'] },
  response: { '~standard': CollectionResponseSchema['~standard'] },
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  response: { '~standard': CollectionResponseSchema['~standard'] },
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'compact_store?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseSchema['~standard'] },
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  json: { '~standard': CollectionUpdateSchemaSchema['~standard'] },
  response: { '~standard': CollectionUpdateSchemaSchema['~standard'] },
})

export const postCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'action?': IndexActionSchema,
      'dirty_values?': DirtyValuesSchema,
      'remote_embedding_timeout_ms?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'remote_embedding_num_tries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
  response: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
})

export const deleteCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'deleteDocumentsParameters?': type({
        filter_by: 'string',
        'batch_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
          ),
        'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'truncate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, removes all documents from the collection while preserving the collection and its schema.',
          ),
      }),
    })['~standard'],
  },
  response: { '~standard': type({ num_deleted: 'number.integer' })['~standard'] },
})

export const patchCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'updateDocumentsParameters?': type({ 'filter_by?': 'string' }) })[
      '~standard'
    ],
  },
  json: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
  response: {
    '~standard': type({
      num_updated: type('number.integer').describe(
        'The number of documents that have been updated',
      ),
    })['~standard'],
  },
})

export const getCollectionsCollectionNameDocumentsSearchHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      searchParameters: type({
        'q?': type('string').describe(
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
        ),
        'query_by?': type('string').describe(
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
        ),
        'validate_field_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
          ),
        'nl_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to use natural language processing to parse the query.'),
        'nl_model_id?': type('string').describe('The ID of the natural language model to use.'),
        'nl_query_prompt_cache_ttl?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
          ),
        'query_by_weights?': type('string').describe(
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
        ),
        'text_match_type?': type('string').describe(
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
        ),
        'prefix?': type('string').describe(
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
        ),
        'infix?': type('string').describe(
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
        ),
        'max_extra_prefix?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        'max_extra_suffix?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        'filter_by?': type('string').describe(
          'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
        ),
        'enable_lazy_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
          ),
        'max_filter_by_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
          ),
        'sort_by?': type('string').describe(
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
        ),
        'facet_by?': type('string').describe(
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
        ),
        'max_facet_values?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Maximum number of facet values to be returned.'),
        'facet_query?': type('string').describe(
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
        ),
        'facet_query_num_typos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Controls the fuzziness of the facet query filter. Default: 2.\n'),
        'num_typos?': type('string').describe(
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Results from this specific page number would be fetched.'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of results to fetch per page. Default: 10'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
          ),
        'group_by?': type('string').describe(
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
        ),
        'group_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
          ),
        'group_missing_values?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
          ),
        'group_max_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
          ),
        'include_fields?': type('string').describe(
          'List of fields from the document to include in the search result',
        ),
        'exclude_fields?': type('string').describe(
          'List of fields from the document to exclude in the search result',
        ),
        'highlight_full_fields?': type('string').describe(
          'List of fields which should be highlighted fully without snippeting',
        ),
        'highlight_affix_num_tokens?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
          ),
        'highlight_start_tag?': type('string').describe(
          'The start tag used for the highlighted snippets. Default: `<mark>`\n',
        ),
        'highlight_end_tag?': type('string').describe(
          'The end tag used for the highlighted snippets. Default: `</mark>`\n',
        ),
        'enable_highlight_v1?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
          ),
        'enable_analytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
          ),
        'analytics_tag?': type('string').describe(
          'A tag recorded with the analytics events this search query generates.\n',
        ),
        'snippet_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
          ),
        'synonym_sets?': type('string').describe(
          'List of synonym set names to associate with this search query',
        ),
        'drop_tokens_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
          ),
        'drop_tokens_mode?': DropTokensModeSchema,
        'typo_tokens_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
          ),
        'enable_typos_for_alpha_numerical_tokens?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
          ),
        'filter_curated_hits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
          ),
        'enable_synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
          ),
        'synonym_prefix?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow synonym resolution on word prefixes in the query. Default: false\n'),
        'demote_synonym_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
          ),
        'synonym_num_typos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Allow synonym resolution on typo-corrected words in the query. Default: 0\n'),
        'pinned_hits?': type('string').describe(
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
        'hidden_hits?': type('string').describe(
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
        'curation_tags?': type('string').describe(
          'Comma separated list of tags to trigger the curations rules that match the tags.',
        ),
        'highlight_fields?': type('string').describe(
          "A list of custom fields that must be highlighted even if you don't query for them\n",
        ),
        'rerank_hybrid_matches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
          ),
        'split_join_tokens?': type('string').describe(
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
        ),
        'pre_segmented_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
          ),
        'preset?': type('string').describe(
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
        ),
        'enable_curations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
          ),
        'prioritize_exact_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Set this parameter to true to ensure that an exact match is ranked above the others\n',
          ),
        'max_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Control the number of words that Typesense considers for typo and prefix searching.\n',
          ),
        'prioritize_token_position?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
          ),
        'prioritize_num_matching_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
          ),
        'enable_typos_for_numerical_tokens?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Make Typesense disable typos for numerical tokens.\n'),
        'exhaustive_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
          ),
        'search_cutoff_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
          ),
        'limit_hits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
          ),
        'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable server side caching of search query results. By default, caching is disabled.\n',
          ),
        'cache_ttl?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
          ),
        'min_len_1typo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        'min_len_2typo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        'vector_query?': type('string').describe(
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
        ),
        'remote_embedding_timeout_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Timeout (in milliseconds) for fetching remote embeddings.\n'),
        'remote_embedding_num_tries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of times to retry fetching remote embeddings.\n'),
        'facet_strategy?': type('string').describe(
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
        ),
        'stopwords?': type('string').describe(
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
        ),
        'facet_return_parent?': type('string').describe(
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
        ),
        'facet_sample_percent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
          ),
        'facet_sample_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
          ),
        'facet_sample_slope?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
          ),
        'voice_query?': type('string').describe(
          'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
        ),
        'conversation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable conversational search.\n'),
        'conversation_model_id?': type('string').describe(
          'The Id of Conversation Model to be used.\n',
        ),
        'conversation_id?': type('string').describe(
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
        ),
        'diversity_lambda?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
          ),
      }),
    })['~standard'],
  },
  response: { '~standard': SearchResultSchema['~standard'] },
})

export const getCollectionsCollectionNameDocumentsExportHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'exportDocumentsParameters?': type({
        'filter_by?': type('string').describe(
          'Filter conditions for refining your search results. Separate multiple conditions with &&.',
        ),
        'include_fields?': type('string').describe(
          'List of fields from the document to include in the search result',
        ),
        'exclude_fields?': type('string').describe(
          'List of fields from the document to exclude in the search result',
        ),
      }),
    })['~standard'],
  },
})

export const postCollectionsCollectionNameDocumentsImportHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'importDocumentsParameters?': type({
        'batch_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'return_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
          ),
        'remote_embedding_batch_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'remote_embedding_timeout_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.'),
        'remote_embedding_num_tries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of times to retry fetching remote embeddings. Default: 2.'),
        'return_doc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': IndexActionSchema,
        'dirty_values?': DirtyValuesSchema,
      }),
    })['~standard'],
  },
})

export const getCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string', documentId: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'include_fields?': 'string', 'exclude_fields?': 'string' })['~standard'],
  },
  response: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
})

export const deleteCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string', documentId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ignore_not_found?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
})

export const patchCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: { '~standard': type({ collectionName: 'string', documentId: 'string' })['~standard'] },
  query: { '~standard': type({ 'dirty_values?': DirtyValuesSchema })['~standard'] },
  json: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
  response: { '~standard': type({}).describe('Can be any key-value pair')['~standard'] },
})

export const getSynonymSetsHandler = defineHandler({
  response: { '~standard': type(SynonymSetSchemaSchema).array()['~standard'] },
})

export const getSynonymSetsSynonymSetNameHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string' })['~standard'] },
  response: { '~standard': SynonymSetSchemaSchema['~standard'] },
})

export const putSynonymSetsSynonymSetNameHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string' })['~standard'] },
  json: { '~standard': SynonymSetCreateSchemaSchema['~standard'] },
  response: { '~standard': SynonymSetSchemaSchema['~standard'] },
})

export const deleteSynonymSetsSynonymSetNameHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string' })['~standard'] },
  response: { '~standard': SynonymSetDeleteSchemaSchema['~standard'] },
})

export const getSynonymSetsSynonymSetNameItemsHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string' })['~standard'] },
  response: { '~standard': type(SynonymItemSchemaSchema).array()['~standard'] },
})

export const getSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': SynonymItemSchemaSchema['~standard'] },
})

export const putSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string', itemId: 'string' })['~standard'] },
  json: { '~standard': SynonymItemUpsertSchemaSchema['~standard'] },
  response: { '~standard': SynonymItemSchemaSchema['~standard'] },
})

export const deleteSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ synonymSetName: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': SynonymItemDeleteSchemaSchema['~standard'] },
})

export const getCurationSetsHandler = defineHandler({
  response: { '~standard': type(CurationSetSchemaSchema).array()['~standard'] },
})

export const getCurationSetsCurationSetNameHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string' })['~standard'] },
  response: { '~standard': CurationSetSchemaSchema['~standard'] },
})

export const putCurationSetsCurationSetNameHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string' })['~standard'] },
  json: { '~standard': CurationSetCreateSchemaSchema['~standard'] },
  response: { '~standard': CurationSetSchemaSchema['~standard'] },
})

export const deleteCurationSetsCurationSetNameHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string' })['~standard'] },
  response: { '~standard': CurationSetDeleteSchemaSchema['~standard'] },
})

export const getCurationSetsCurationSetNameItemsHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string' })['~standard'] },
  response: { '~standard': type(CurationItemSchemaSchema).array()['~standard'] },
})

export const getCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': CurationItemSchemaSchema['~standard'] },
})

export const putCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string', itemId: 'string' })['~standard'] },
  json: { '~standard': CurationItemCreateSchemaSchema['~standard'] },
  response: { '~standard': CurationItemSchemaSchema['~standard'] },
})

export const deleteCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: { '~standard': type({ curationSetName: 'string', itemId: 'string' })['~standard'] },
  response: { '~standard': CurationItemDeleteSchemaSchema['~standard'] },
})

export const getConversationsModelsHandler = defineHandler({
  response: { '~standard': type(ConversationModelSchemaSchema).array()['~standard'] },
})

export const postConversationsModelsHandler = defineHandler({
  json: { '~standard': ConversationModelCreateSchemaSchema['~standard'] },
  response: { '~standard': ConversationModelSchemaSchema['~standard'] },
})

export const getConversationsModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': ConversationModelSchemaSchema['~standard'] },
})

export const putConversationsModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  json: { '~standard': ConversationModelUpdateSchemaSchema['~standard'] },
  response: { '~standard': ConversationModelSchemaSchema['~standard'] },
})

export const deleteConversationsModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': ConversationModelSchemaSchema['~standard'] },
})

export const getKeysHandler = defineHandler({
  response: { '~standard': ApiKeysResponseSchema['~standard'] },
})

export const postKeysHandler = defineHandler({
  json: { '~standard': ApiKeySchemaSchema['~standard'] },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const getKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      keyId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiKeySchema['~standard'] },
})

export const deleteKeysKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      keyId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyDeleteResponseSchema['~standard'] },
})

export const getAliasesHandler = defineHandler({
  response: { '~standard': CollectionAliasesResponseSchema['~standard'] },
})

export const getAliasesAliasNameHandler = defineHandler({
  param: { '~standard': type({ aliasName: 'string' })['~standard'] },
  response: { '~standard': CollectionAliasSchema['~standard'] },
})

export const putAliasesAliasNameHandler = defineHandler({
  param: { '~standard': type({ aliasName: 'string' })['~standard'] },
  json: { '~standard': CollectionAliasSchemaSchema['~standard'] },
  response: { '~standard': CollectionAliasSchema['~standard'] },
})

export const deleteAliasesAliasNameHandler = defineHandler({
  param: { '~standard': type({ aliasName: 'string' })['~standard'] },
  response: { '~standard': CollectionAliasSchema['~standard'] },
})

export const getDebugHandler = defineHandler({
  response: { '~standard': type({ 'version?': 'string' })['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthStatusSchema['~standard'] },
})

export const getOperationsSchemaChangesHandler = defineHandler({
  response: { '~standard': type(SchemaChangeStatusSchema).array()['~standard'] },
})

export const postOperationsSnapshotHandler = defineHandler({
  query: { '~standard': type({ snapshot_path: 'string' })['~standard'] },
  response: { '~standard': SuccessStatusSchema['~standard'] },
})

export const postOperationsVoteHandler = defineHandler({
  response: { '~standard': SuccessStatusSchema['~standard'] },
})

export const postOperationsCacheClearHandler = defineHandler({
  response: { '~standard': SuccessStatusSchema['~standard'] },
})

export const postOperationsDbCompactHandler = defineHandler({
  response: { '~standard': SuccessStatusSchema['~standard'] },
})

export const postConfigHandler = defineHandler({
  json: { '~standard': type({ 'log-slow-requests-time-ms': 'number.integer' })['~standard'] },
  response: { '~standard': SuccessStatusSchema['~standard'] },
})

export const postMultiSearchHandler = defineHandler({
  query: {
    '~standard': type({
      multiSearchParameters: type({
        'q?': type('string').describe(
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
        ),
        'query_by?': type('string').describe(
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
        ),
        'nl_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to use natural language processing to parse the query.'),
        'nl_model_id?': type('string').describe('The ID of the natural language model to use.'),
        'nl_query_prompt_cache_ttl?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
          ),
        'query_by_weights?': type('string').describe(
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
        ),
        'text_match_type?': type('string').describe(
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
        ),
        'prefix?': type('string').describe(
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
        ),
        'infix?': type('string').describe(
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
        ),
        'max_extra_prefix?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        'max_extra_suffix?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        'filter_by?': type('string').describe(
          'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
        ),
        'enable_lazy_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
          ),
        'max_filter_by_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
          ),
        'sort_by?': type('string').describe(
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
        ),
        'facet_by?': type('string').describe(
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
        ),
        'max_facet_values?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Maximum number of facet values to be returned.'),
        'facet_query?': type('string').describe(
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
        ),
        'facet_query_num_typos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Controls the fuzziness of the facet query filter. Default: 2.\n'),
        'num_typos?': type('string').describe(
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Results from this specific page number would be fetched.'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of results to fetch per page. Default: 10'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
          ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
          ),
        'group_by?': type('string').describe(
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
        ),
        'group_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
          ),
        'group_missing_values?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
          ),
        'group_max_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
          ),
        'include_fields?': type('string').describe(
          'List of fields from the document to include in the search result',
        ),
        'exclude_fields?': type('string').describe(
          'List of fields from the document to exclude in the search result',
        ),
        'highlight_full_fields?': type('string').describe(
          'List of fields which should be highlighted fully without snippeting',
        ),
        'highlight_affix_num_tokens?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
          ),
        'highlight_start_tag?': type('string').describe(
          'The start tag used for the highlighted snippets. Default: `<mark>`\n',
        ),
        'highlight_end_tag?': type('string').describe(
          'The end tag used for the highlighted snippets. Default: `</mark>`\n',
        ),
        'enable_highlight_v1?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
          ),
        'snippet_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
          ),
        'drop_tokens_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
          ),
        'drop_tokens_mode?': DropTokensModeSchema,
        'typo_tokens_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
          ),
        'enable_typos_for_alpha_numerical_tokens?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
          ),
        'filter_curated_hits?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
          ),
        'enable_synonyms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
          ),
        'synonym_sets?': type('string').describe(
          'List of synonym set names to associate with this search query',
        ),
        'enable_analytics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
          ),
        'analytics_tag?': type('string').describe(
          'A tag recorded with the analytics events this search query generates.\n',
        ),
        'synonym_prefix?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow synonym resolution on word prefixes in the query. Default: false\n'),
        'demote_synonym_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
          ),
        'synonym_num_typos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Allow synonym resolution on typo-corrected words in the query. Default: 0\n'),
        'pinned_hits?': type('string').describe(
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
        'hidden_hits?': type('string').describe(
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
        'curation_tags?': type('string').describe(
          'Comma separated list of tags to trigger the curations rules that match the tags.',
        ),
        'highlight_fields?': type('string').describe(
          "A list of custom fields that must be highlighted even if you don't query for them\n",
        ),
        'rerank_hybrid_matches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
          ),
        'split_join_tokens?': type('string').describe(
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
        ),
        'pre_segmented_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
          ),
        'preset?': type('string').describe(
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
        ),
        'enable_curations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
          ),
        'prioritize_exact_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Set this parameter to true to ensure that an exact match is ranked above the others\n',
          ),
        'max_candidates?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Control the number of words that Typesense considers for typo and prefix searching.\n',
          ),
        'prioritize_token_position?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
          ),
        'prioritize_num_matching_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
          ),
        'enable_typos_for_numerical_tokens?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Make Typesense disable typos for numerical tokens.\n'),
        'exhaustive_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
          ),
        'search_cutoff_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
          ),
        'limit_hits?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
          ),
        'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable server side caching of search query results. By default, caching is disabled.\n',
          ),
        'cache_ttl?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
          ),
        'min_len_1typo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        'min_len_2typo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        'vector_query?': type('string').describe(
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
        ),
        'remote_embedding_timeout_ms?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Timeout (in milliseconds) for fetching remote embeddings.\n'),
        'remote_embedding_num_tries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of times to retry fetching remote embeddings.\n'),
        'facet_strategy?': type('string').describe(
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
        ),
        'stopwords?': type('string').describe(
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
        ),
        'facet_return_parent?': type('string').describe(
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
        ),
        'facet_sample_percent?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
          ),
        'facet_sample_threshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
          ),
        'facet_sample_slope?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
          ),
        'voice_query?': type('string').describe(
          'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
        ),
        'conversation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable conversational search.\n'),
        'conversation_model_id?': type('string').describe(
          'The Id of Conversation Model to be used.\n',
        ),
        'conversation_id?': type('string').describe(
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
        ),
        'conversation_stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
          ),
        'collection?': type('string').describe(
          "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
        ),
        'limit_multi_searches?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
          ),
        'validate_field_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
          ),
        'diversity_lambda?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe(
            'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
          ),
      }).describe('Parameters for the multi search API.\n'),
    })['~standard'],
  },
  json: { '~standard': MultiSearchSearchesParameterSchema['~standard'] },
  response: { '~standard': MultiSearchResultSchema['~standard'] },
})

export const getAnalyticsEventsHandler = defineHandler({
  query: {
    '~standard': type({
      user_id: 'string',
      name: 'string',
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AnalyticsEventsResponseSchema['~standard'] },
})

export const postAnalyticsEventsHandler = defineHandler({
  json: { '~standard': AnalyticsEventSchema['~standard'] },
  response: { '~standard': AnalyticsEventCreateResponseSchema['~standard'] },
})

export const postAnalyticsFlushHandler = defineHandler({
  response: { '~standard': AnalyticsEventCreateResponseSchema['~standard'] },
})

export const getAnalyticsStatusHandler = defineHandler({
  response: { '~standard': AnalyticsStatusSchema['~standard'] },
})

export const getAnalyticsRulesHandler = defineHandler({
  query: { '~standard': type({ 'rule_tag?': 'string' })['~standard'] },
  response: { '~standard': type(AnalyticsRuleSchema).array()['~standard'] },
})

export const postAnalyticsRulesHandler = defineHandler({
  json: {
    '~standard': type(AnalyticsRuleCreateSchema).or(type(AnalyticsRuleCreateSchema).array())[
      '~standard'
    ],
  },
  response: {
    '~standard': type(AnalyticsRuleSchema).or(
      type(type(AnalyticsRuleSchema).or(type({ 'error?': 'string' }))).array(),
    )['~standard'],
  },
})

export const getAnalyticsRulesRuleNameHandler = defineHandler({
  param: { '~standard': type({ ruleName: 'string' })['~standard'] },
  response: { '~standard': AnalyticsRuleSchema['~standard'] },
})

export const putAnalyticsRulesRuleNameHandler = defineHandler({
  param: { '~standard': type({ ruleName: 'string' })['~standard'] },
  json: { '~standard': AnalyticsRuleUpdateSchema['~standard'] },
  response: { '~standard': AnalyticsRuleSchema['~standard'] },
})

export const deleteAnalyticsRulesRuleNameHandler = defineHandler({
  param: { '~standard': type({ ruleName: 'string' })['~standard'] },
  response: { '~standard': AnalyticsRuleSchema['~standard'] },
})

export const getMetricsJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getStatsJsonHandler = defineHandler({
  response: { '~standard': APIStatsResponseSchema['~standard'] },
})

export const getStopwordsHandler = defineHandler({
  response: { '~standard': StopwordsSetsRetrieveAllSchemaSchema['~standard'] },
})

export const getStopwordsSetIdHandler = defineHandler({
  param: { '~standard': type({ setId: 'string' })['~standard'] },
  response: { '~standard': StopwordsSetRetrieveSchemaSchema['~standard'] },
})

export const putStopwordsSetIdHandler = defineHandler({
  param: { '~standard': type({ setId: 'string' })['~standard'] },
  json: { '~standard': StopwordsSetUpsertSchemaSchema['~standard'] },
  response: { '~standard': StopwordsSetSchemaSchema['~standard'] },
})

export const deleteStopwordsSetIdHandler = defineHandler({
  param: { '~standard': type({ setId: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getPresetsHandler = defineHandler({
  response: { '~standard': PresetsRetrieveSchemaSchema['~standard'] },
})

export const getPresetsPresetIdHandler = defineHandler({
  param: { '~standard': type({ presetId: 'string' })['~standard'] },
  response: { '~standard': PresetSchemaSchema['~standard'] },
})

export const putPresetsPresetIdHandler = defineHandler({
  param: { '~standard': type({ presetId: 'string' })['~standard'] },
  json: { '~standard': PresetUpsertSchemaSchema['~standard'] },
  response: { '~standard': PresetSchemaSchema['~standard'] },
})

export const deletePresetsPresetIdHandler = defineHandler({
  param: { '~standard': type({ presetId: 'string' })['~standard'] },
  response: { '~standard': PresetDeleteSchemaSchema['~standard'] },
})

export const getStemmingDictionariesHandler = defineHandler({
  response: { '~standard': type({ 'dictionaries?': 'string[]' })['~standard'] },
})

export const getStemmingDictionariesDictionaryIdHandler = defineHandler({
  param: { '~standard': type({ dictionaryId: 'string' })['~standard'] },
  response: { '~standard': StemmingDictionarySchema['~standard'] },
})

export const postStemmingDictionariesImportHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type('string')['~standard'] },
})

export const getNlSearchModelsHandler = defineHandler({
  response: { '~standard': type(NLSearchModelSchemaSchema).array()['~standard'] },
})

export const postNlSearchModelsHandler = defineHandler({
  json: { '~standard': NLSearchModelCreateSchemaSchema['~standard'] },
  response: { '~standard': NLSearchModelSchemaSchema['~standard'] },
})

export const getNlSearchModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': NLSearchModelSchemaSchema['~standard'] },
})

export const putNlSearchModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  json: { '~standard': NLSearchModelCreateSchemaSchema['~standard'] },
  response: { '~standard': NLSearchModelSchemaSchema['~standard'] },
})

export const deleteNlSearchModelsModelIdHandler = defineHandler({
  param: { '~standard': type({ modelId: 'string' })['~standard'] },
  response: { '~standard': NLSearchModelDeleteSchemaSchema['~standard'] },
})

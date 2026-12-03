import { Type, type Static } from 'typebox'

export const FieldSchema = Type.Object(
  {
    name: Type.String({ examples: ['company_name'] }),
    type: Type.String({ examples: ['string'] }),
    optional: Type.Optional(Type.Boolean({ examples: [true] })),
    facet: Type.Optional(Type.Boolean({ examples: [false] })),
    index: Type.Optional(Type.Boolean({ examples: [true], default: true })),
    locale: Type.Optional(Type.String({ examples: ['el'] })),
    sort: Type.Optional(Type.Boolean({ examples: [true] })),
    infix: Type.Optional(Type.Boolean({ examples: [true], default: false })),
    reference: Type.Optional(
      Type.String({
        description:
          'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
      }),
    ),
    async_reference: Type.Optional(
      Type.Boolean({
        description:
          "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
      }),
    ),
    cascade_delete: Type.Optional(
      Type.Boolean({
        description:
          'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
      }),
    ),
    num_dim: Type.Optional(Type.Integer({ examples: [256] })),
    hnsw_params: Type.Optional(
      Type.Object(
        {
          ef_construction: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'Size of the candidate list while building the index. Default: 200.',
            }),
          ),
          M: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'Number of connections each node keeps in the index. Default: 16.',
            }),
          ),
        },
        { description: 'Parameters of the HNSW index built for a vector field.' },
      ),
    ),
    drop: Type.Optional(Type.Boolean({ examples: [true] })),
    store: Type.Optional(
      Type.Boolean({
        description:
          'When set to false, the field value will not be stored on disk. Default: true.\n',
      }),
    ),
    vec_dist: Type.Optional(
      Type.String({
        description:
          'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
      }),
    ),
    range_index: Type.Optional(
      Type.Boolean({
        description:
          'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
      }),
    ),
    stem: Type.Optional(
      Type.Boolean({
        description: 'Values are stemmed before indexing in-memory. Default: false.\n',
      }),
    ),
    stem_dictionary: Type.Optional(
      Type.String({
        description: 'Name of the stemming dictionary to use for this field',
        examples: ['irregular-plurals'],
      }),
    ),
    truncate_len: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
      }),
    ),
    token_separators: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1 }), {
        description:
          'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
        default: [],
      }),
    ),
    symbols_to_index: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1 }), {
        description: 'List of symbols or special characters to be indexed.\n',
        default: [],
      }),
    ),
    embed: Type.Optional(
      Type.Object({
        from: Type.Array(Type.String()),
        model_config: Type.Object({
          model_name: Type.String(),
          api_key: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
          access_token: Type.Optional(Type.String()),
          refresh_token: Type.Optional(Type.String()),
          client_id: Type.Optional(Type.String()),
          client_secret: Type.Optional(Type.String()),
          project_id: Type.Optional(Type.String()),
          region: Type.Optional(
            Type.String({
              description: 'GCP region of the Vertex AI model. Default: `us-central1`.',
            }),
          ),
          service_account: Type.Optional(
            Type.Object(
              {
                client_email: Type.String(),
                private_key: Type.String(),
                token_uri: Type.Optional(
                  Type.String({ description: 'Default: `https://oauth2.googleapis.com/token`.' }),
                ),
              },
              {
                description:
                  'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
              },
            ),
          ),
          document_task: Type.Optional(
            Type.String({
              description:
                'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
            }),
          ),
          query_task: Type.Optional(
            Type.String({
              description: 'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
            }),
          ),
          indexing_prefix: Type.Optional(Type.String()),
          query_prefix: Type.Optional(Type.String()),
        }),
      }),
    ),
  },
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const VoiceQueryModelCollectionConfigSchema = Type.Object(
  { model_name: Type.Optional(Type.String({ examples: ['ts/whisper/base.en'] })) },
  {
    ref: 'VoiceQueryModelCollectionConfig',
    description: 'Configuration for the voice query model\n',
  },
)

export type VoiceQueryModelCollectionConfig = Static<typeof VoiceQueryModelCollectionConfigSchema>

export const CollectionSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the collection', examples: ['companies'] }),
    fields: Type.Array(FieldSchema, {
      description: 'A list of fields for querying, filtering and faceting',
      examples: [
        [
          { name: 'num_employees', type: 'int32', facet: false },
          { name: 'company_name', type: 'string', facet: false },
          { name: 'country', type: 'string', facet: true },
        ],
      ],
    }),
    default_sorting_field: Type.Optional(
      Type.String({
        description:
          'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
        examples: ['num_employees'],
        default: '',
      }),
    ),
    token_separators: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1 }), {
        description:
          'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
        default: [],
      }),
    ),
    synonym_sets: Type.Optional(
      Type.Array(Type.String({ examples: ['synonym_set_1'] }), {
        description: 'List of synonym set names to associate with this collection',
      }),
    ),
    enable_nested_fields: Type.Optional(
      Type.Boolean({
        description:
          'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
        examples: [true],
        default: false,
      }),
    ),
    symbols_to_index: Type.Optional(
      Type.Array(Type.String({ minLength: 1, maxLength: 1 }), {
        description: 'List of symbols or special characters to be indexed.\n',
        default: [],
      }),
    ),
    curation_sets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of curation set names to associate with this collection',
      }),
    ),
    voice_query_model: Type.Optional(VoiceQueryModelCollectionConfigSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        },
      ),
    ),
  },
  { ref: 'CollectionSchema' },
)

export type CollectionSchema = Static<typeof CollectionSchemaSchema>

export const CollectionUpdateSchemaSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldSchema, {
        description: 'A list of fields for querying, filtering and faceting',
        examples: [
          [
            { name: 'company_name', type: 'string', facet: false },
            { name: 'num_employees', type: 'int32', facet: false },
            { name: 'country', type: 'string', facet: true },
          ],
        ],
      }),
    ),
    synonym_sets: Type.Optional(
      Type.Array(Type.String({ examples: ['synonym_set_1'] }), {
        description: 'List of synonym set names to associate with this collection',
      }),
    ),
    curation_sets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of curation set names to associate with this collection',
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        },
      ),
    ),
  },
  { ref: 'CollectionUpdateSchema', minProperties: 1 },
)

export type CollectionUpdateSchema = Static<typeof CollectionUpdateSchemaSchema>

export const CollectionResponseSchema = Type.Intersect(
  [
    CollectionSchemaSchema,
    Type.Object({
      num_documents: Type.Integer({
        description: 'Number of documents in the collection',
        readOnly: true,
      }),
      created_at: Type.Integer({
        description: 'Timestamp of when the collection was created (Unix epoch in seconds)',
        readOnly: true,
      }),
    }),
  ],
  { ref: 'CollectionResponse' },
)

export type CollectionResponse = Static<typeof CollectionResponseSchema>

export const CollectionAliasSchemaSchema = Type.Object(
  {
    collection_name: Type.String({
      description: 'Name of the collection you wish to map the alias to',
    }),
  },
  { ref: 'CollectionAliasSchema' },
)

export type CollectionAliasSchema = Static<typeof CollectionAliasSchemaSchema>

export const CollectionAliasSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the collection alias', readOnly: true }),
    collection_name: Type.String({ description: 'Name of the collection the alias mapped to' }),
  },
  { ref: 'CollectionAlias' },
)

export type CollectionAlias = Static<typeof CollectionAliasSchema>

export const CollectionAliasesResponseSchema = Type.Object(
  { aliases: Type.Array(CollectionAliasSchema) },
  { ref: 'CollectionAliasesResponse' },
)

export type CollectionAliasesResponse = Static<typeof CollectionAliasesResponseSchema>

export const FacetCountsSchema = Type.Object(
  {
    counts: Type.Optional(
      Type.Array(
        Type.Object({
          count: Type.Optional(Type.Integer()),
          highlighted: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
          parent: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    field_name: Type.Optional(Type.String()),
    sampled: Type.Optional(Type.Boolean()),
    stats: Type.Optional(
      Type.Object({
        max: Type.Optional(Type.Number()),
        min: Type.Optional(Type.Number()),
        sum: Type.Optional(Type.Number()),
        total_values: Type.Optional(Type.Integer()),
        avg: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'FacetCounts' },
)

export type FacetCounts = Static<typeof FacetCountsSchema>

export const SearchHighlightSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ examples: ['company_name'] })),
    snippet: Type.Optional(
      Type.String({
        description: 'Present only for (non-array) string fields',
        examples: ['<mark>Stark</mark> Industries'],
      }),
    ),
    snippets: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Present only for (array) string[] fields',
        examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'Full field value with highlighting, present only for (non-array) string fields',
        examples: ['<mark>Stark</mark> Industries is a major supplier of space equipment.'],
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Full field value with highlighting, present only for (array) string[] fields',
        examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
      }),
    ),
    indices: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
        examples: [1],
      }),
    ),
    matched_tokens: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'SearchHighlight' },
)

export type SearchHighlight = Static<typeof SearchHighlightSchema>

export const SearchResultHitSchema = Type.Object(
  {
    highlights: Type.Optional(
      Type.Array(SearchHighlightSchema, {
        description: '(Deprecated) Contains highlighted portions of the search fields',
      }),
    ),
    highlight: Type.Optional(
      Type.Any({ description: 'Highlighted version of the matching document' }),
    ),
    document: Type.Optional(
      Type.Record(Type.String(), Type.Object({}), { description: 'Can be any key-value pair' }),
    ),
    text_match: Type.Optional(Type.Integer()),
    text_match_info: Type.Optional(
      Type.Object({
        best_field_score: Type.Optional(Type.String()),
        best_field_weight: Type.Optional(Type.Integer()),
        fields_matched: Type.Optional(Type.Integer()),
        num_tokens_dropped: Type.Optional(Type.Integer()),
        score: Type.Optional(Type.String()),
        tokens_matched: Type.Optional(Type.Integer()),
        typo_prefix_score: Type.Optional(Type.Integer()),
      }),
    ),
    geo_distance_meters: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), { description: 'Can be any key-value pair' }),
    ),
    vector_distance: Type.Optional(
      Type.Number({
        description: "Distance between the query vector and matching document's vector value",
      }),
    ),
    hybrid_search_info: Type.Optional(
      Type.Object(
        {
          rank_fusion_score: Type.Optional(
            Type.Number({
              description: 'Combined score from rank fusion of text and vector search',
            }),
          ),
        },
        { description: 'Information about hybrid search scoring' },
      ),
    ),
    search_index: Type.Optional(
      Type.Integer({
        description:
          'Returned only for union query response. Indicates the index of the query which this document matched to.',
      }),
    ),
  },
  {
    ref: 'SearchResultHit',
    examples: [
      {
        highlights: {
          company_name: { field: 'company_name', snippet: '<mark>Stark</mark> Industries' },
        },
        document: {
          id: '124',
          company_name: 'Stark Industries',
          num_employees: 5215,
          country: 'USA',
        },
        text_match: 1234556,
      },
    ],
  },
)

export type SearchResultHit = Static<typeof SearchResultHitSchema>

export const SearchGroupedHitSchema = Type.Object(
  {
    found: Type.Optional(Type.Integer()),
    group_key: Type.Array(Type.Any()),
    hits: Type.Array(SearchResultHitSchema, {
      description: 'The documents that matched the search query',
    }),
  },
  { ref: 'SearchGroupedHit' },
)

export type SearchGroupedHit = Static<typeof SearchGroupedHitSchema>

export const SearchRequestParamsSchema = Type.Object(
  {
    collection_name: Type.String(),
    first_q: Type.Optional(Type.String()),
    q: Type.String(),
    per_page: Type.Integer(),
    voice_query: Type.Optional(Type.Object({ transcribed_query: Type.Optional(Type.String()) })),
  },
  { ref: 'SearchRequestParams' },
)

export type SearchRequestParams = Static<typeof SearchRequestParamsSchema>

export const SearchResultConversationSchema = Type.Object(
  {
    answer: Type.String(),
    conversation_history: Type.Array(Type.Object({})),
    conversation_id: Type.String(),
    query: Type.String(),
  },
  { ref: 'SearchResultConversation' },
)

export type SearchResultConversation = Static<typeof SearchResultConversationSchema>

export const SearchResultSchema = Type.Object(
  {
    facet_counts: Type.Optional(Type.Array(FacetCountsSchema)),
    found: Type.Optional(Type.Integer({ description: 'The number of documents found' })),
    found_docs: Type.Optional(Type.Integer()),
    search_time_ms: Type.Optional(
      Type.Integer({ description: 'The number of milliseconds the search took' }),
    ),
    out_of: Type.Optional(
      Type.Integer({ description: 'The total number of documents in the collection' }),
    ),
    search_cutoff: Type.Optional(Type.Boolean({ description: 'Whether the search was cut off' })),
    page: Type.Optional(Type.Integer({ description: 'The search result page number' })),
    grouped_hits: Type.Optional(Type.Array(SearchGroupedHitSchema)),
    hits: Type.Optional(
      Type.Array(SearchResultHitSchema, {
        description: 'The documents that matched the search query',
      }),
    ),
    request_params: Type.Optional(SearchRequestParamsSchema),
    conversation: Type.Optional(SearchResultConversationSchema),
    union_request_params: Type.Optional(
      Type.Array(SearchRequestParamsSchema, {
        description: 'Returned only for union query response.',
      }),
    ),
    metadata: Type.Optional(
      Type.Any({ description: 'Custom JSON object that can be returned in the search response' }),
    ),
  },
  { ref: 'SearchResult' },
)

export type SearchResult = Static<typeof SearchResultSchema>

export const SearchSynonymSchemaSchema = Type.Object(
  {
    root: Type.Optional(
      Type.String({
        description:
          'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
      }),
    ),
    synonyms: Type.Array(Type.String(), {
      description: 'Array of words that should be considered as synonyms.',
    }),
    locale: Type.Optional(
      Type.String({
        description: 'Locale for the synonym, leave blank to use the standard tokenizer.',
      }),
    ),
    symbols_to_index: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
      }),
    ),
  },
  { ref: 'SearchSynonymSchema' },
)

export type SearchSynonymSchema = Static<typeof SearchSynonymSchemaSchema>

export const SearchSynonymSchema = Type.Intersect(
  [SearchSynonymSchemaSchema, Type.Object({ id: Type.String({ readOnly: true }) })],
  { ref: 'SearchSynonym' },
)

export type SearchSynonym = Static<typeof SearchSynonymSchema>

export const SearchSynonymDeleteResponseSchema = Type.Object(
  { id: Type.String({ description: 'The id of the synonym that was deleted' }) },
  { ref: 'SearchSynonymDeleteResponse' },
)

export type SearchSynonymDeleteResponse = Static<typeof SearchSynonymDeleteResponseSchema>

export const SearchSynonymsResponseSchema = Type.Object(
  { synonyms: Type.Array(SearchSynonymSchema) },
  { ref: 'SearchSynonymsResponse' },
)

export type SearchSynonymsResponse = Static<typeof SearchSynonymsResponseSchema>

export const HealthStatusSchema = Type.Object({ ok: Type.Boolean() }, { ref: 'HealthStatus' })

export type HealthStatus = Static<typeof HealthStatusSchema>

export const SchemaChangeStatusSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({ description: 'Name of the collection being modified' }),
    ),
    validated_docs: Type.Optional(
      Type.Integer({ description: 'Number of documents that have been validated' }),
    ),
    altered_docs: Type.Optional(
      Type.Integer({ description: 'Number of documents that have been altered' }),
    ),
  },
  { ref: 'SchemaChangeStatus' },
)

export type SchemaChangeStatus = Static<typeof SchemaChangeStatusSchema>

export const SuccessStatusSchema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'SuccessStatus' },
)

export type SuccessStatus = Static<typeof SuccessStatusSchema>

export const ApiResponseSchema = Type.Object({ message: Type.String() }, { ref: 'ApiResponse' })

export type ApiResponse = Static<typeof ApiResponseSchema>

export const ApiKeySchemaSchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    description: Type.String(),
    actions: Type.Array(Type.String()),
    collections: Type.Array(Type.String()),
    expires_at: Type.Optional(Type.Integer()),
    autodelete: Type.Optional(
      Type.Boolean({
        description:
          'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
      }),
    ),
  },
  { ref: 'ApiKeySchema' },
)

export type ApiKeySchema = Static<typeof ApiKeySchemaSchema>

export const ApiKeySchema = Type.Intersect(
  [
    ApiKeySchemaSchema,
    Type.Object({
      id: Type.Optional(Type.Integer({ readOnly: true })),
      value_prefix: Type.Optional(Type.String({ readOnly: true })),
    }),
  ],
  { ref: 'ApiKey' },
)

export type ApiKey = Static<typeof ApiKeySchema>

export const ApiKeyDeleteResponseSchema = Type.Object(
  { id: Type.Integer({ description: 'The id of the API key that was deleted' }) },
  { ref: 'ApiKeyDeleteResponse' },
)

export type ApiKeyDeleteResponse = Static<typeof ApiKeyDeleteResponseSchema>

export const ApiKeysResponseSchema = Type.Object(
  { keys: Type.Array(ApiKeySchema) },
  { ref: 'ApiKeysResponse' },
)

export type ApiKeysResponse = Static<typeof ApiKeysResponseSchema>

export const MultiSearchResultItemSchema = Type.Intersect(
  [
    SearchResultSchema,
    Type.Object({
      code: Type.Optional(Type.Integer({ description: 'HTTP error code' })),
      error: Type.Optional(Type.String({ description: 'Error description' })),
    }),
  ],
  { ref: 'MultiSearchResultItem' },
)

export type MultiSearchResultItem = Static<typeof MultiSearchResultItemSchema>

export const MultiSearchResultSchema = Type.Object(
  {
    results: Type.Array(MultiSearchResultItemSchema),
    conversation: Type.Optional(SearchResultConversationSchema),
  },
  { ref: 'MultiSearchResult' },
)

export type MultiSearchResult = Static<typeof MultiSearchResultSchema>

export const DropTokensModeSchema = Type.Union(
  [Type.Literal('right_to_left'), Type.Literal('left_to_right'), Type.Literal('both_sides:3')],
  {
    ref: 'DropTokensMode',
    description:
      'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
  },
)

export type DropTokensMode = Static<typeof DropTokensModeSchema>

export const SearchParametersSchema = Type.Object(
  {
    q: Type.Optional(
      Type.String({
        description:
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      }),
    ),
    query_by: Type.Optional(
      Type.String({
        description:
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      }),
    ),
    validate_field_names: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      }),
    ),
    nl_query: Type.Optional(
      Type.Boolean({
        description: 'Whether to use natural language processing to parse the query.',
      }),
    ),
    nl_model_id: Type.Optional(
      Type.String({ description: 'The ID of the natural language model to use.' }),
    ),
    nl_query_prompt_cache_ttl: Type.Optional(
      Type.Integer({
        description:
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      }),
    ),
    query_by_weights: Type.Optional(
      Type.String({
        description:
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      }),
    ),
    text_match_type: Type.Optional(
      Type.String({
        description:
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      }),
    ),
    infix: Type.Optional(
      Type.String({
        description:
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      }),
    ),
    max_extra_prefix: Type.Optional(
      Type.Integer({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    max_extra_suffix: Type.Optional(
      Type.Integer({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    filter_by: Type.Optional(
      Type.String({
        description:
          'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
        examples: ['num_employees:>100 && country: [USA, UK]'],
      }),
    ),
    enable_lazy_filter: Type.Optional(
      Type.Boolean({
        description:
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      }),
    ),
    max_filter_by_candidates: Type.Optional(
      Type.Integer({
        description:
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      }),
    ),
    sort_by: Type.Optional(
      Type.String({
        description:
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
        examples: ['num_employees:desc'],
      }),
    ),
    facet_by: Type.Optional(
      Type.String({
        description:
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      }),
    ),
    max_facet_values: Type.Optional(
      Type.Integer({ description: 'Maximum number of facet values to be returned.' }),
    ),
    facet_query: Type.Optional(
      Type.String({
        description:
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      }),
    ),
    facet_query_num_typos: Type.Optional(
      Type.Integer({
        description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
      }),
    ),
    num_typos: Type.Optional(
      Type.String({
        description:
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      }),
    ),
    page: Type.Optional(
      Type.Integer({ description: 'Results from this specific page number would be fetched.' }),
    ),
    per_page: Type.Optional(
      Type.Integer({ description: 'Number of results to fetch per page. Default: 10' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      }),
    ),
    group_by: Type.Optional(
      Type.String({
        description:
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      }),
    ),
    group_limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      }),
    ),
    group_missing_values: Type.Optional(
      Type.Boolean({
        description:
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      }),
    ),
    group_max_candidates: Type.Optional(
      Type.Integer({
        description:
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      }),
    ),
    include_fields: Type.Optional(
      Type.String({
        description: 'List of fields from the document to include in the search result',
      }),
    ),
    exclude_fields: Type.Optional(
      Type.String({
        description: 'List of fields from the document to exclude in the search result',
      }),
    ),
    highlight_full_fields: Type.Optional(
      Type.String({
        description: 'List of fields which should be highlighted fully without snippeting',
      }),
    ),
    highlight_affix_num_tokens: Type.Optional(
      Type.Integer({
        description:
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      }),
    ),
    highlight_start_tag: Type.Optional(
      Type.String({
        description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
      }),
    ),
    highlight_end_tag: Type.Optional(
      Type.String({
        description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
      }),
    ),
    enable_highlight_v1: Type.Optional(
      Type.Boolean({
        description:
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
        default: true,
      }),
    ),
    enable_analytics: Type.Optional(
      Type.Boolean({
        description:
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
        default: true,
      }),
    ),
    analytics_tag: Type.Optional(
      Type.String({
        description: 'A tag recorded with the analytics events this search query generates.\n',
      }),
    ),
    snippet_threshold: Type.Optional(
      Type.Integer({
        description:
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      }),
    ),
    synonym_sets: Type.Optional(
      Type.String({
        description: 'List of synonym set names to associate with this search query',
        examples: ['synonym_set_1,synonym_set_2'],
      }),
    ),
    drop_tokens_threshold: Type.Optional(
      Type.Integer({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      }),
    ),
    drop_tokens_mode: Type.Optional(DropTokensModeSchema),
    typo_tokens_threshold: Type.Optional(
      Type.Integer({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      }),
    ),
    enable_typos_for_alpha_numerical_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      }),
    ),
    filter_curated_hits: Type.Optional(
      Type.Boolean({
        description:
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      }),
    ),
    enable_synonyms: Type.Optional(
      Type.Boolean({
        description:
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      }),
    ),
    synonym_prefix: Type.Optional(
      Type.Boolean({
        description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
      }),
    ),
    demote_synonym_match: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      }),
    ),
    synonym_num_typos: Type.Optional(
      Type.Integer({
        description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
      }),
    ),
    pinned_hits: Type.Optional(
      Type.String({
        description:
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    hidden_hits: Type.Optional(
      Type.String({
        description:
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    curation_tags: Type.Optional(
      Type.String({
        description:
          'Comma separated list of tags to trigger the curations rules that match the tags.',
      }),
    ),
    highlight_fields: Type.Optional(
      Type.String({
        description:
          "A list of custom fields that must be highlighted even if you don't query for them\n",
      }),
    ),
    rerank_hybrid_matches: Type.Optional(
      Type.Boolean({
        description:
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
        default: false,
      }),
    ),
    split_join_tokens: Type.Optional(
      Type.String({
        description:
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      }),
    ),
    pre_segmented_query: Type.Optional(
      Type.Boolean({
        description:
          'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
      }),
    ),
    preset: Type.Optional(
      Type.String({
        description:
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      }),
    ),
    enable_curations: Type.Optional(
      Type.Boolean({
        description:
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
        default: false,
      }),
    ),
    prioritize_exact_match: Type.Optional(
      Type.Boolean({
        description:
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
        default: true,
      }),
    ),
    max_candidates: Type.Optional(
      Type.Integer({
        description:
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
      }),
    ),
    prioritize_token_position: Type.Optional(
      Type.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
        default: false,
      }),
    ),
    prioritize_num_matching_fields: Type.Optional(
      Type.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
        default: true,
      }),
    ),
    enable_typos_for_numerical_tokens: Type.Optional(
      Type.Boolean({
        description: 'Make Typesense disable typos for numerical tokens.\n',
        default: true,
      }),
    ),
    exhaustive_search: Type.Optional(
      Type.Boolean({
        description:
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      }),
    ),
    search_cutoff_ms: Type.Optional(
      Type.Integer({
        description:
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      }),
    ),
    limit_hits: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      }),
    ),
    use_cache: Type.Optional(
      Type.Boolean({
        description:
          'Enable server side caching of search query results. By default, caching is disabled.\n',
      }),
    ),
    cache_ttl: Type.Optional(
      Type.Integer({
        description:
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      }),
    ),
    min_len_1typo: Type.Optional(
      Type.Integer({
        description:
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    min_len_2typo: Type.Optional(
      Type.Integer({
        description:
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    vector_query: Type.Optional(
      Type.String({
        description:
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      }),
    ),
    remote_embedding_timeout_ms: Type.Optional(
      Type.Integer({ description: 'Timeout (in milliseconds) for fetching remote embeddings.\n' }),
    ),
    remote_embedding_num_tries: Type.Optional(
      Type.Integer({ description: 'Number of times to retry fetching remote embeddings.\n' }),
    ),
    facet_strategy: Type.Optional(
      Type.String({
        description:
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      }),
    ),
    stopwords: Type.Optional(
      Type.String({
        description:
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      }),
    ),
    facet_return_parent: Type.Optional(
      Type.String({
        description:
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      }),
    ),
    facet_sample_percent: Type.Optional(
      Type.Integer({
        description:
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      }),
    ),
    facet_sample_threshold: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      }),
    ),
    facet_sample_slope: Type.Optional(
      Type.Number({
        description:
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      }),
    ),
    voice_query: Type.Optional(
      Type.String({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' }),
    ),
    conversation: Type.Optional(Type.Boolean({ description: 'Enable conversational search.\n' })),
    conversation_model_id: Type.Optional(
      Type.String({ description: 'The Id of Conversation Model to be used.\n' }),
    ),
    conversation_id: Type.Optional(
      Type.String({
        description:
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      }),
    ),
    diversity_lambda: Type.Optional(
      Type.Number({
        description:
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      }),
    ),
  },
  { ref: 'SearchParameters' },
)

export type SearchParameters = Static<typeof SearchParametersSchema>

export const MultiSearchParametersSchema = Type.Object(
  {
    q: Type.Optional(
      Type.String({
        description:
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      }),
    ),
    query_by: Type.Optional(
      Type.String({
        description:
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      }),
    ),
    nl_query: Type.Optional(
      Type.Boolean({
        description: 'Whether to use natural language processing to parse the query.',
      }),
    ),
    nl_model_id: Type.Optional(
      Type.String({ description: 'The ID of the natural language model to use.' }),
    ),
    nl_query_prompt_cache_ttl: Type.Optional(
      Type.Integer({
        description:
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      }),
    ),
    query_by_weights: Type.Optional(
      Type.String({
        description:
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      }),
    ),
    text_match_type: Type.Optional(
      Type.String({
        description:
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      }),
    ),
    infix: Type.Optional(
      Type.String({
        description:
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      }),
    ),
    max_extra_prefix: Type.Optional(
      Type.Integer({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    max_extra_suffix: Type.Optional(
      Type.Integer({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    filter_by: Type.Optional(
      Type.String({
        description:
          'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
        examples: ['num_employees:>100 && country: [USA, UK]'],
      }),
    ),
    enable_lazy_filter: Type.Optional(
      Type.Boolean({
        description:
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      }),
    ),
    max_filter_by_candidates: Type.Optional(
      Type.Integer({
        description:
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      }),
    ),
    sort_by: Type.Optional(
      Type.String({
        description:
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
      }),
    ),
    facet_by: Type.Optional(
      Type.String({
        description:
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      }),
    ),
    max_facet_values: Type.Optional(
      Type.Integer({ description: 'Maximum number of facet values to be returned.' }),
    ),
    facet_query: Type.Optional(
      Type.String({
        description:
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      }),
    ),
    facet_query_num_typos: Type.Optional(
      Type.Integer({
        description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
      }),
    ),
    num_typos: Type.Optional(
      Type.String({
        description:
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      }),
    ),
    page: Type.Optional(
      Type.Integer({ description: 'Results from this specific page number would be fetched.' }),
    ),
    per_page: Type.Optional(
      Type.Integer({ description: 'Number of results to fetch per page. Default: 10' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      }),
    ),
    group_by: Type.Optional(
      Type.String({
        description:
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      }),
    ),
    group_limit: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      }),
    ),
    group_missing_values: Type.Optional(
      Type.Boolean({
        description:
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      }),
    ),
    group_max_candidates: Type.Optional(
      Type.Integer({
        description:
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      }),
    ),
    include_fields: Type.Optional(
      Type.String({
        description: 'List of fields from the document to include in the search result',
      }),
    ),
    exclude_fields: Type.Optional(
      Type.String({
        description: 'List of fields from the document to exclude in the search result',
      }),
    ),
    highlight_full_fields: Type.Optional(
      Type.String({
        description: 'List of fields which should be highlighted fully without snippeting',
      }),
    ),
    highlight_affix_num_tokens: Type.Optional(
      Type.Integer({
        description:
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      }),
    ),
    highlight_start_tag: Type.Optional(
      Type.String({
        description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
      }),
    ),
    highlight_end_tag: Type.Optional(
      Type.String({
        description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
      }),
    ),
    enable_highlight_v1: Type.Optional(
      Type.Boolean({
        description:
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
        default: true,
      }),
    ),
    snippet_threshold: Type.Optional(
      Type.Integer({
        description:
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      }),
    ),
    drop_tokens_threshold: Type.Optional(
      Type.Integer({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      }),
    ),
    drop_tokens_mode: Type.Optional(DropTokensModeSchema),
    typo_tokens_threshold: Type.Optional(
      Type.Integer({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      }),
    ),
    enable_typos_for_alpha_numerical_tokens: Type.Optional(
      Type.Boolean({
        description:
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      }),
    ),
    filter_curated_hits: Type.Optional(
      Type.Boolean({
        description:
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      }),
    ),
    enable_synonyms: Type.Optional(
      Type.Boolean({
        description:
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      }),
    ),
    synonym_sets: Type.Optional(
      Type.String({
        description: 'List of synonym set names to associate with this search query',
        examples: ['synonym_set_1,synonym_set_2'],
      }),
    ),
    enable_analytics: Type.Optional(
      Type.Boolean({
        description:
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
        default: true,
      }),
    ),
    analytics_tag: Type.Optional(
      Type.String({
        description: 'A tag recorded with the analytics events this search query generates.\n',
      }),
    ),
    synonym_prefix: Type.Optional(
      Type.Boolean({
        description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
      }),
    ),
    demote_synonym_match: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      }),
    ),
    synonym_num_typos: Type.Optional(
      Type.Integer({
        description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
      }),
    ),
    pinned_hits: Type.Optional(
      Type.String({
        description:
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    hidden_hits: Type.Optional(
      Type.String({
        description:
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    curation_tags: Type.Optional(
      Type.String({
        description:
          'Comma separated list of tags to trigger the curations rules that match the tags.',
      }),
    ),
    highlight_fields: Type.Optional(
      Type.String({
        description:
          "A list of custom fields that must be highlighted even if you don't query for them\n",
      }),
    ),
    rerank_hybrid_matches: Type.Optional(
      Type.Boolean({
        description:
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
        default: false,
      }),
    ),
    split_join_tokens: Type.Optional(
      Type.String({
        description:
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      }),
    ),
    pre_segmented_query: Type.Optional(
      Type.Boolean({
        description:
          'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
        default: false,
      }),
    ),
    preset: Type.Optional(
      Type.String({
        description:
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      }),
    ),
    enable_curations: Type.Optional(
      Type.Boolean({
        description:
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
        default: false,
      }),
    ),
    prioritize_exact_match: Type.Optional(
      Type.Boolean({
        description:
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
        default: true,
      }),
    ),
    max_candidates: Type.Optional(
      Type.Integer({
        description:
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
      }),
    ),
    prioritize_token_position: Type.Optional(
      Type.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
        default: false,
      }),
    ),
    prioritize_num_matching_fields: Type.Optional(
      Type.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
        default: true,
      }),
    ),
    enable_typos_for_numerical_tokens: Type.Optional(
      Type.Boolean({
        description: 'Make Typesense disable typos for numerical tokens.\n',
        default: true,
      }),
    ),
    exhaustive_search: Type.Optional(
      Type.Boolean({
        description:
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      }),
    ),
    search_cutoff_ms: Type.Optional(
      Type.Integer({
        description:
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      }),
    ),
    limit_hits: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      }),
    ),
    use_cache: Type.Optional(
      Type.Boolean({
        description:
          'Enable server side caching of search query results. By default, caching is disabled.\n',
      }),
    ),
    cache_ttl: Type.Optional(
      Type.Integer({
        description:
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      }),
    ),
    min_len_1typo: Type.Optional(
      Type.Integer({
        description:
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    min_len_2typo: Type.Optional(
      Type.Integer({
        description:
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    vector_query: Type.Optional(
      Type.String({
        description:
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      }),
    ),
    remote_embedding_timeout_ms: Type.Optional(
      Type.Integer({ description: 'Timeout (in milliseconds) for fetching remote embeddings.\n' }),
    ),
    remote_embedding_num_tries: Type.Optional(
      Type.Integer({ description: 'Number of times to retry fetching remote embeddings.\n' }),
    ),
    facet_strategy: Type.Optional(
      Type.String({
        description:
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      }),
    ),
    stopwords: Type.Optional(
      Type.String({
        description:
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      }),
    ),
    facet_return_parent: Type.Optional(
      Type.String({
        description:
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      }),
    ),
    facet_sample_percent: Type.Optional(
      Type.Integer({
        description:
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      }),
    ),
    facet_sample_threshold: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      }),
    ),
    facet_sample_slope: Type.Optional(
      Type.Number({
        description:
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      }),
    ),
    voice_query: Type.Optional(
      Type.String({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' }),
    ),
    conversation: Type.Optional(Type.Boolean({ description: 'Enable conversational search.\n' })),
    conversation_model_id: Type.Optional(
      Type.String({ description: 'The Id of Conversation Model to be used.\n' }),
    ),
    conversation_id: Type.Optional(
      Type.String({
        description:
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      }),
    ),
    conversation_stream: Type.Optional(
      Type.Boolean({
        description:
          'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
      }),
    ),
    collection: Type.Optional(
      Type.String({
        description:
          "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
      }),
    ),
    limit_multi_searches: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
      }),
    ),
    validate_field_names: Type.Optional(
      Type.Boolean({
        description:
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      }),
    ),
    diversity_lambda: Type.Optional(
      Type.Number({
        description:
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      }),
    ),
  },
  { ref: 'MultiSearchParameters', description: 'Parameters for the multi search API.\n' },
)

export type MultiSearchParameters = Static<typeof MultiSearchParametersSchema>

export const MultiSearchCollectionParametersSchema = Type.Intersect(
  [
    MultiSearchParametersSchema,
    Type.Object({
      'x-typesense-api-key': Type.Optional(
        Type.String({
          description: 'A separate search API key for each search within a multi_search request',
        }),
      ),
    }),
  ],
  { ref: 'MultiSearchCollectionParameters' },
)

export type MultiSearchCollectionParameters = Static<typeof MultiSearchCollectionParametersSchema>

export const MultiSearchSearchesParameterSchema = Type.Object(
  {
    union: Type.Optional(
      Type.Boolean({
        description:
          'When true, merges the search results from each search query into a single ordered set of hits.',
        default: false,
      }),
    ),
    remove_duplicates: Type.Optional(
      Type.Boolean({
        description:
          'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
        default: true,
      }),
    ),
    searches: Type.Array(MultiSearchCollectionParametersSchema),
  },
  { ref: 'MultiSearchSearchesParameter' },
)

export type MultiSearchSearchesParameter = Static<typeof MultiSearchSearchesParameterSchema>

export const AnalyticsEventCreateResponseSchema = Type.Object(
  { ok: Type.Boolean() },
  { ref: 'AnalyticsEventCreateResponse' },
)

export type AnalyticsEventCreateResponse = Static<typeof AnalyticsEventCreateResponseSchema>

export const AnalyticsEventSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the analytics rule this event corresponds to' }),
    event_type: Type.String({
      description: 'Type of event (e.g., click, conversion, query, visit)',
    }),
    data: Type.Object(
      {
        user_id: Type.Optional(Type.String()),
        doc_id: Type.Optional(Type.String()),
        doc_ids: Type.Optional(Type.Array(Type.String())),
        q: Type.Optional(Type.String()),
        analytics_tag: Type.Optional(Type.String()),
      },
      { description: 'Event payload' },
    ),
  },
  { ref: 'AnalyticsEvent' },
)

export type AnalyticsEvent = Static<typeof AnalyticsEventSchema>

export const AnalyticsEventsResponseSchema = Type.Object(
  {
    events: Type.Array(
      Type.Object({
        name: Type.Optional(Type.String()),
        event_type: Type.Optional(Type.String()),
        collection: Type.Optional(Type.String()),
        timestamp: Type.Optional(Type.Integer()),
        user_id: Type.Optional(Type.String()),
        doc_id: Type.Optional(Type.String()),
        doc_ids: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'AnalyticsEventsResponse' },
)

export type AnalyticsEventsResponse = Static<typeof AnalyticsEventsResponseSchema>

export const AnalyticsRuleTypeSchema = Type.Union(
  [
    Type.Literal('popular_queries'),
    Type.Literal('nohits_queries'),
    Type.Literal('counter'),
    Type.Literal('log'),
  ],
  { ref: 'AnalyticsRuleType' },
)

export type AnalyticsRuleType = Static<typeof AnalyticsRuleTypeSchema>

export const AnalyticsRuleCreateSchema = Type.Object(
  {
    name: Type.String(),
    type: AnalyticsRuleTypeSchema,
    collection: Type.String(),
    event_type: Type.String(),
    rule_tag: Type.Optional(Type.String()),
    params: Type.Optional(
      Type.Object({
        destination_collection: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Integer()),
        capture_search_requests: Type.Optional(Type.Boolean()),
        meta_fields: Type.Optional(Type.Array(Type.String())),
        expand_query: Type.Optional(Type.Boolean()),
        counter_field: Type.Optional(Type.String()),
        weight: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'AnalyticsRuleCreate' },
)

export type AnalyticsRuleCreate = Static<typeof AnalyticsRuleCreateSchema>

export const AnalyticsRuleUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    type: Type.Optional(AnalyticsRuleTypeSchema),
    collection: Type.Optional(
      Type.String({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      }),
    ),
    event_type: Type.Optional(
      Type.String({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      }),
    ),
    rule_tag: Type.Optional(Type.String()),
    params: Type.Optional(
      Type.Object({
        destination_collection: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Integer()),
        capture_search_requests: Type.Optional(Type.Boolean()),
        meta_fields: Type.Optional(Type.Array(Type.String())),
        expand_query: Type.Optional(Type.Boolean()),
        counter_field: Type.Optional(Type.String()),
        weight: Type.Optional(Type.Integer()),
      }),
    ),
  },
  {
    ref: 'AnalyticsRuleUpdate',
    description:
      'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
  },
)

export type AnalyticsRuleUpdate = Static<typeof AnalyticsRuleUpdateSchema>

export const AnalyticsRuleSchema = Type.Intersect([AnalyticsRuleCreateSchema, Type.Object({})], {
  ref: 'AnalyticsRule',
})

export type AnalyticsRule = Static<typeof AnalyticsRuleSchema>

export const AnalyticsStatusSchema = Type.Object(
  {
    popular_prefix_queries: Type.Optional(Type.Integer()),
    nohits_prefix_queries: Type.Optional(Type.Integer()),
    log_prefix_queries: Type.Optional(Type.Integer()),
    query_log_events: Type.Optional(Type.Integer()),
    query_counter_events: Type.Optional(Type.Integer()),
    doc_log_events: Type.Optional(Type.Integer()),
    doc_counter_events: Type.Optional(Type.Integer()),
  },
  { ref: 'AnalyticsStatus' },
)

export type AnalyticsStatus = Static<typeof AnalyticsStatusSchema>

export const APIStatsResponseSchema = Type.Object(
  {
    delete_latency_ms: Type.Optional(Type.Number()),
    delete_requests_per_second: Type.Optional(Type.Number()),
    import_latency_ms: Type.Optional(Type.Number()),
    import_requests_per_second: Type.Optional(Type.Number()),
    latency_ms: Type.Optional(Type.Object({})),
    overloaded_requests_per_second: Type.Optional(Type.Number()),
    pending_write_batches: Type.Optional(Type.Number()),
    requests_per_second: Type.Optional(Type.Object({})),
    search_latency_ms: Type.Optional(Type.Number()),
    search_requests_per_second: Type.Optional(Type.Number()),
    total_requests_per_second: Type.Optional(Type.Number()),
    write_latency_ms: Type.Optional(Type.Number()),
    write_requests_per_second: Type.Optional(Type.Number()),
  },
  { ref: 'APIStatsResponse' },
)

export type APIStatsResponse = Static<typeof APIStatsResponseSchema>

export const StopwordsSetUpsertSchemaSchema = Type.Object(
  { stopwords: Type.Array(Type.String()), locale: Type.Optional(Type.String()) },
  {
    ref: 'StopwordsSetUpsertSchema',
    examples: ['{"stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n'],
  },
)

export type StopwordsSetUpsertSchema = Static<typeof StopwordsSetUpsertSchemaSchema>

export const StopwordsSetSchemaSchema = Type.Object(
  { id: Type.String(), stopwords: Type.Array(Type.String()), locale: Type.Optional(Type.String()) },
  {
    ref: 'StopwordsSetSchema',
    examples: [
      '{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n',
    ],
  },
)

export type StopwordsSetSchema = Static<typeof StopwordsSetSchemaSchema>

export const StopwordsSetRetrieveSchemaSchema = Type.Object(
  { stopwords: StopwordsSetSchemaSchema },
  {
    ref: 'StopwordsSetRetrieveSchema',
    examples: [
      '{"stopwords": {"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}}\n',
    ],
  },
)

export type StopwordsSetRetrieveSchema = Static<typeof StopwordsSetRetrieveSchemaSchema>

export const StopwordsSetsRetrieveAllSchemaSchema = Type.Object(
  { stopwords: Type.Array(StopwordsSetSchemaSchema) },
  {
    ref: 'StopwordsSetsRetrieveAllSchema',
    examples: [
      '{"stopwords": [{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}]}\n',
    ],
  },
)

export type StopwordsSetsRetrieveAllSchema = Static<typeof StopwordsSetsRetrieveAllSchemaSchema>

export const PresetUpsertSchemaSchema = Type.Object(
  { value: Type.Union([SearchParametersSchema, MultiSearchSearchesParameterSchema]) },
  { ref: 'PresetUpsertSchema' },
)

export type PresetUpsertSchema = Static<typeof PresetUpsertSchemaSchema>

export const PresetSchemaSchema = Type.Intersect(
  [PresetUpsertSchemaSchema, Type.Object({ name: Type.String() })],
  { ref: 'PresetSchema' },
)

export type PresetSchema = Static<typeof PresetSchemaSchema>

export const PresetsRetrieveSchemaSchema = Type.Object(
  { presets: Type.Array(PresetSchemaSchema) },
  { ref: 'PresetsRetrieveSchema' },
)

export type PresetsRetrieveSchema = Static<typeof PresetsRetrieveSchemaSchema>

export const PresetDeleteSchemaSchema = Type.Object(
  { name: Type.String() },
  { ref: 'PresetDeleteSchema' },
)

export type PresetDeleteSchema = Static<typeof PresetDeleteSchemaSchema>

export const DirtyValuesSchema = Type.Union(
  [
    Type.Literal('coerce_or_reject'),
    Type.Literal('coerce_or_drop'),
    Type.Literal('drop'),
    Type.Literal('reject'),
  ],
  { ref: 'DirtyValues' },
)

export type DirtyValues = Static<typeof DirtyValuesSchema>

export const IndexActionSchema = Type.Union(
  [Type.Literal('create'), Type.Literal('update'), Type.Literal('upsert'), Type.Literal('emplace')],
  { ref: 'IndexAction' },
)

export type IndexAction = Static<typeof IndexActionSchema>

export const ConversationModelUpdateSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
      }),
    ),
    model_name: Type.Optional(
      Type.String({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' }),
    ),
    api_key: Type.Optional(Type.String({ description: "The LLM service's API Key" })),
    history_collection: Type.Optional(
      Type.String({ description: 'Typesense collection that stores the historical conversations' }),
    ),
    account_id: Type.Optional(
      Type.String({ description: "LLM service's account ID (only applicable for Cloudflare)" }),
    ),
    system_prompt: Type.Optional(
      Type.String({
        description: 'The system prompt that contains special instructions to the LLM',
      }),
    ),
    ttl: Type.Optional(
      Type.Integer({
        description:
          'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
      }),
    ),
    max_bytes: Type.Optional(
      Type.Integer({
        description:
          "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
      }),
    ),
    vllm_url: Type.Optional(Type.String({ description: 'URL of vLLM service' })),
    openai_url: Type.Optional(
      Type.String({
        description:
          'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
      }),
    ),
    openai_path: Type.Optional(
      Type.String({
        description:
          'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
      }),
    ),
  },
  { ref: 'ConversationModelUpdateSchema' },
)

export type ConversationModelUpdateSchema = Static<typeof ConversationModelUpdateSchemaSchema>

export const ConversationModelCreateSchemaSchema = Type.Intersect(
  [
    ConversationModelUpdateSchemaSchema,
    Type.Object({
      model_name: Type.String({
        description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
      }),
      max_bytes: Type.Integer({
        description:
          "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
      }),
      history_collection: Type.String({
        description: 'Typesense collection that stores the historical conversations',
      }),
    }),
  ],
  { ref: 'ConversationModelCreateSchema' },
)

export type ConversationModelCreateSchema = Static<typeof ConversationModelCreateSchemaSchema>

export const ConversationModelSchemaSchema = Type.Intersect(
  [
    ConversationModelCreateSchemaSchema,
    Type.Object({
      id: Type.String({
        description:
          'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
      }),
    }),
  ],
  { ref: 'ConversationModelSchema' },
)

export type ConversationModelSchema = Static<typeof ConversationModelSchemaSchema>

export const StemmingDictionarySchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the dictionary',
      examples: ['irregular-plurals'],
    }),
    words: Type.Array(
      Type.Object({
        word: Type.String({ description: 'The word form to be stemmed', examples: ['people'] }),
        root: Type.String({ description: 'The root form of the word', examples: ['person'] }),
      }),
      { description: 'List of word mappings in the dictionary' },
    ),
  },
  { ref: 'StemmingDictionary' },
)

export type StemmingDictionary = Static<typeof StemmingDictionarySchema>

export const NLSearchModelBaseSchema = Type.Object(
  {
    model_name: Type.Optional(Type.String({ description: 'Name of the NL model to use' })),
    api_key: Type.Optional(Type.String({ description: 'API key for the NL model service' })),
    api_url: Type.Optional(Type.String({ description: 'Custom API URL for the NL model service' })),
    url: Type.Optional(
      Type.String({
        description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
      }),
    ),
    max_bytes: Type.Optional(Type.Integer({ description: 'Maximum number of bytes to process' })),
    temperature: Type.Optional(
      Type.Number({ description: 'Temperature parameter for the NL model' }),
    ),
    system_prompt: Type.Optional(Type.String({ description: 'System prompt for the NL model' })),
    top_p: Type.Optional(
      Type.Number({ description: 'Top-p parameter for the NL model (Google-specific)' }),
    ),
    top_k: Type.Optional(
      Type.Integer({ description: 'Top-k parameter for the NL model (Google-specific)' }),
    ),
    stop_sequences: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Stop sequences for the NL model (Google-specific)',
      }),
    ),
    api_version: Type.Optional(
      Type.String({ description: 'API version for the NL model service' }),
    ),
    project_id: Type.Optional(Type.String({ description: 'Project ID for GCP Vertex AI' })),
    access_token: Type.Optional(Type.String({ description: 'Access token for GCP Vertex AI' })),
    refresh_token: Type.Optional(Type.String({ description: 'Refresh token for GCP Vertex AI' })),
    client_id: Type.Optional(Type.String({ description: 'Client ID for GCP Vertex AI' })),
    client_secret: Type.Optional(Type.String({ description: 'Client secret for GCP Vertex AI' })),
    service_account: Type.Optional(
      Type.Object(
        {
          client_email: Type.String(),
          private_key: Type.String(),
          token_uri: Type.Optional(
            Type.String({ description: 'Default: `https://oauth2.googleapis.com/token`.' }),
          ),
        },
        {
          description:
            'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
        },
      ),
    ),
    region: Type.Optional(Type.String({ description: 'Region for GCP Vertex AI' })),
    max_output_tokens: Type.Optional(
      Type.Integer({ description: 'Maximum output tokens for GCP Vertex AI' }),
    ),
    account_id: Type.Optional(
      Type.String({ description: 'Account ID for Cloudflare-specific models' }),
    ),
  },
  { ref: 'NLSearchModelBase' },
)

export type NLSearchModelBase = Static<typeof NLSearchModelBaseSchema>

export const NLSearchModelCreateSchemaSchema = Type.Intersect(
  [
    NLSearchModelBaseSchema,
    Type.Object({
      id: Type.Optional(Type.String({ description: 'Optional ID for the NL search model' })),
    }),
  ],
  { ref: 'NLSearchModelCreateSchema' },
)

export type NLSearchModelCreateSchema = Static<typeof NLSearchModelCreateSchemaSchema>

export const NLSearchModelSchemaSchema = Type.Intersect(
  [
    NLSearchModelCreateSchemaSchema,
    Type.Object({ id: Type.String({ description: 'ID of the NL search model' }) }),
  ],
  { ref: 'NLSearchModelSchema' },
)

export type NLSearchModelSchema = Static<typeof NLSearchModelSchemaSchema>

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export type NLSearchModelUpdateSchema = Static<typeof NLSearchModelUpdateSchemaSchema>

export const NLSearchModelDeleteSchemaSchema = Type.Object(
  { id: Type.String({ description: 'ID of the deleted NL search model' }) },
  { ref: 'NLSearchModelDeleteSchema' },
)

export type NLSearchModelDeleteSchema = Static<typeof NLSearchModelDeleteSchemaSchema>

export const SynonymItemUpsertSchemaSchema = Type.Object(
  {
    synonyms: Type.Array(Type.String(), {
      description: 'Array of words that should be considered as synonyms',
    }),
    root: Type.Optional(
      Type.String({
        description:
          'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'Locale for the synonym, leave blank to use the standard tokenizer',
      }),
    ),
    symbols_to_index: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
      }),
    ),
  },
  { ref: 'SynonymItemUpsertSchema' },
)

export type SynonymItemUpsertSchema = Static<typeof SynonymItemUpsertSchemaSchema>

export const SynonymItemSchemaSchema = Type.Intersect(
  [
    Type.Object({ id: Type.String({ description: 'Unique identifier for the synonym item' }) }),
    SynonymItemUpsertSchemaSchema,
  ],
  { ref: 'SynonymItemSchema' },
)

export type SynonymItemSchema = Static<typeof SynonymItemSchemaSchema>

export const SynonymSetCreateSchemaSchema = Type.Object(
  { items: Type.Array(SynonymItemSchemaSchema, { description: 'Array of synonym items' }) },
  { ref: 'SynonymSetCreateSchema' },
)

export type SynonymSetCreateSchema = Static<typeof SynonymSetCreateSchemaSchema>

export const SynonymSetSchemaSchema = Type.Intersect(
  [
    SynonymSetCreateSchemaSchema,
    Type.Object({ name: Type.String({ description: 'Name of the synonym set' }) }),
  ],
  { ref: 'SynonymSetSchema' },
)

export type SynonymSetSchema = Static<typeof SynonymSetSchemaSchema>

export const SynonymSetsRetrieveSchemaSchema = Type.Object(
  { synonym_sets: Type.Array(SynonymSetSchemaSchema, { description: 'Array of synonym sets' }) },
  { ref: 'SynonymSetsRetrieveSchema' },
)

export type SynonymSetsRetrieveSchema = Static<typeof SynonymSetsRetrieveSchemaSchema>

export const SynonymSetDeleteSchemaSchema = Type.Object(
  { name: Type.String({ description: 'Name of the deleted synonym set' }) },
  { ref: 'SynonymSetDeleteSchema' },
)

export type SynonymSetDeleteSchema = Static<typeof SynonymSetDeleteSchemaSchema>

export const SynonymItemDeleteSchemaSchema = Type.Object(
  { id: Type.String({ description: 'ID of the deleted synonym item' }) },
  { ref: 'SynonymItemDeleteSchema' },
)

export type SynonymItemDeleteSchema = Static<typeof SynonymItemDeleteSchemaSchema>

export const CurationRuleSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of tag values to associate with this curation rule.',
      }),
    ),
    query: Type.Optional(
      Type.String({ description: 'Indicates what search queries should be curated' }),
    ),
    match: Type.Optional(
      Type.Union([Type.Literal('exact'), Type.Literal('contains')], {
        description:
          'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
      }),
    ),
    filter_by: Type.Optional(
      Type.String({
        description:
          'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
      }),
    ),
    synonyms: Type.Optional(
      Type.Boolean({
        description:
          'Also match search queries that match `query` through synonyms. Default: false.\n',
      }),
    ),
    stem: Type.Optional(
      Type.Boolean({
        description:
          "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
      }),
    ),
    stemming_dictionary: Type.Optional(
      Type.String({
        description:
          'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
      }),
    ),
  },
  { ref: 'CurationRule' },
)

export type CurationRule = Static<typeof CurationRuleSchema>

export const CurationIncludeSchema = Type.Object(
  {
    id: Type.String({ description: 'document id that should be included' }),
    position: Type.Integer({
      description: 'position number where document should be included in the search results',
    }),
  },
  { ref: 'CurationInclude' },
)

export type CurationInclude = Static<typeof CurationIncludeSchema>

export const CurationExcludeSchema = Type.Object(
  {
    id: Type.String({
      description: 'document id that should be excluded from the search results.',
    }),
  },
  { ref: 'CurationExclude' },
)

export type CurationExclude = Static<typeof CurationExcludeSchema>

export const CurationItemCreateSchemaSchema = Type.Object(
  {
    rule: CurationRuleSchema,
    includes: Type.Optional(
      Type.Array(CurationIncludeSchema, {
        description:
          'List of document `id`s that should be included in the search results with their corresponding `position`s.',
      }),
    ),
    excludes: Type.Optional(
      Type.Array(CurationExcludeSchema, {
        description: 'List of document `id`s that should be excluded from the search results.',
      }),
    ),
    filter_by: Type.Optional(
      Type.String({
        description:
          'A filter by clause that is applied to any search query that matches the curation rule.\n',
      }),
    ),
    remove_matched_tokens: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
      }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
        },
      ),
    ),
    sort_by: Type.Optional(
      Type.String({
        description:
          'A sort by clause that is applied to any search query that matches the curation rule.\n',
      }),
    ),
    replace_query: Type.Optional(
      Type.String({
        description:
          'Replaces the current search query with this value, when the search query matches the curation rule.\n',
      }),
    ),
    filter_curated_hits: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
      }),
    ),
    effective_from_ts: Type.Optional(
      Type.Integer({
        description:
          'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
      }),
    ),
    effective_to_ts: Type.Optional(
      Type.Integer({
        description:
          'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
      }),
    ),
    stop_processing: Type.Optional(
      Type.Boolean({
        description:
          'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the curation item' })),
    diversity: Type.Optional(
      Type.Object(
        {
          similarity_metric: Type.Optional(
            Type.Array(
              Type.Object({
                field: Type.String({ description: 'The field to compare.' }),
                method: Type.Union(
                  [
                    Type.Literal('equality'),
                    Type.Literal('jaccard'),
                    Type.Literal('vector_distance'),
                  ],
                  { description: "How the field's values are compared (case-insensitive)." },
                ),
                weight: Type.Optional(
                  Type.Number({
                    description: 'Weight of this measure in the combined similarity. Default: 1.',
                  }),
                ),
              }),
              {
                minItems: 1,
                description: 'The measures that are combined to score how similar two hits are.',
              },
            ),
          ),
        },
        {
          description:
            'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
        },
      ),
    ),
  },
  { ref: 'CurationItemCreateSchema' },
)

export type CurationItemCreateSchema = Static<typeof CurationItemCreateSchemaSchema>

export const CurationItemSchemaSchema = Type.Intersect(
  [CurationItemCreateSchemaSchema, Type.Object({ id: Type.String() })],
  { ref: 'CurationItemSchema' },
)

export type CurationItemSchema = Static<typeof CurationItemSchemaSchema>

export const CurationSetCreateSchemaSchema = Type.Object(
  {
    items: Type.Array(CurationItemCreateSchemaSchema, { description: 'Array of curation items' }),
    description: Type.Optional(
      Type.String({ description: 'Optional description for the curation set' }),
    ),
  },
  { ref: 'CurationSetCreateSchema' },
)

export type CurationSetCreateSchema = Static<typeof CurationSetCreateSchemaSchema>

export const CurationSetSchemaSchema = Type.Intersect(
  [CurationSetCreateSchemaSchema, Type.Object({ name: Type.String() })],
  { ref: 'CurationSetSchema' },
)

export type CurationSetSchema = Static<typeof CurationSetSchemaSchema>

export const CurationSetDeleteSchemaSchema = Type.Object(
  { name: Type.String({ description: 'Name of the deleted curation set' }) },
  { ref: 'CurationSetDeleteSchema' },
)

export type CurationSetDeleteSchema = Static<typeof CurationSetDeleteSchemaSchema>

export const CurationItemDeleteSchemaSchema = Type.Object(
  { id: Type.String({ description: 'ID of the deleted curation item' }) },
  { ref: 'CurationItemDeleteSchema' },
)

export type CurationItemDeleteSchema = Static<typeof CurationItemDeleteSchemaSchema>

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'X-TYPESENSE-API-KEY',
  in: 'header',
}

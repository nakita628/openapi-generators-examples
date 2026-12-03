import * as z from 'zod'

export const FieldSchema = z
  .object({
    name: z.string().meta({ examples: ['company_name'] }),
    type: z.string().meta({ examples: ['string'] }),
    optional: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    facet: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    index: z
      .boolean()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ examples: ['el'] })
      .exactOptional(),
    sort: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    infix: z
      .boolean()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
      })
      .exactOptional(),
    async_reference: z
      .boolean()
      .meta({
        description:
          "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
      })
      .exactOptional(),
    cascade_delete: z
      .boolean()
      .meta({
        description:
          'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
      })
      .exactOptional(),
    num_dim: z
      .int()
      .meta({ examples: [256] })
      .exactOptional(),
    hnsw_params: z
      .object({
        ef_construction: z
          .int()
          .min(1)
          .meta({
            description: 'Size of the candidate list while building the index. Default: 200.',
          })
          .exactOptional(),
        M: z
          .int()
          .min(1)
          .meta({ description: 'Number of connections each node keeps in the index. Default: 16.' })
          .exactOptional(),
      })
      .meta({ description: 'Parameters of the HNSW index built for a vector field.' })
      .exactOptional(),
    drop: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    store: z
      .boolean()
      .meta({
        description:
          'When set to false, the field value will not be stored on disk. Default: true.\n',
      })
      .exactOptional(),
    vec_dist: z
      .string()
      .meta({
        description:
          'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
      })
      .exactOptional(),
    range_index: z
      .boolean()
      .meta({
        description:
          'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
      })
      .exactOptional(),
    stem: z
      .boolean()
      .meta({ description: 'Values are stemmed before indexing in-memory. Default: false.\n' })
      .exactOptional(),
    stem_dictionary: z
      .string()
      .meta({
        description: 'Name of the stemming dictionary to use for this field',
        examples: ['irregular-plurals'],
      })
      .exactOptional(),
    truncate_len: z
      .int()
      .min(0)
      .meta({
        description:
          'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
      })
      .exactOptional(),
    token_separators: z
      .array(z.string().length(1))
      .default([])
      .meta({
        description:
          'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
      })
      .exactOptional(),
    symbols_to_index: z
      .array(z.string().length(1))
      .default([])
      .meta({ description: 'List of symbols or special characters to be indexed.\n' })
      .exactOptional(),
    embed: z
      .object({
        from: z.array(z.string()),
        model_config: z.object({
          model_name: z.string(),
          api_key: z.string().exactOptional(),
          url: z.string().exactOptional(),
          access_token: z.string().exactOptional(),
          refresh_token: z.string().exactOptional(),
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          project_id: z.string().exactOptional(),
          region: z
            .string()
            .meta({ description: 'GCP region of the Vertex AI model. Default: `us-central1`.' })
            .exactOptional(),
          service_account: z
            .object({
              client_email: z.string(),
              private_key: z.string(),
              token_uri: z
                .string()
                .meta({ description: 'Default: `https://oauth2.googleapis.com/token`.' })
                .exactOptional(),
            })
            .meta({
              description:
                'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
            })
            .exactOptional(),
          document_task: z
            .string()
            .meta({
              description:
                'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
            })
            .exactOptional(),
          query_task: z
            .string()
            .meta({
              description: 'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
            })
            .exactOptional(),
          indexing_prefix: z.string().exactOptional(),
          query_prefix: z.string().exactOptional(),
        }),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const VoiceQueryModelCollectionConfigSchema = z
  .object({
    model_name: z
      .string()
      .meta({ examples: ['ts/whisper/base.en'] })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for the voice query model\n' })
  .meta({ ref: 'VoiceQueryModelCollectionConfig' })

export type VoiceQueryModelCollectionConfig = z.infer<typeof VoiceQueryModelCollectionConfigSchema>

export const CollectionSchemaSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the collection', examples: ['companies'] }),
    fields: z.array(FieldSchema).meta({
      description: 'A list of fields for querying, filtering and faceting',
      examples: [
        [
          { name: 'num_employees', type: 'int32', facet: false },
          { name: 'company_name', type: 'string', facet: false },
          { name: 'country', type: 'string', facet: true },
        ],
      ],
    }),
    default_sorting_field: z
      .string()
      .default('')
      .meta({
        description:
          'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
        examples: ['num_employees'],
      })
      .exactOptional(),
    token_separators: z
      .array(z.string().length(1))
      .default([])
      .meta({
        description:
          'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
      })
      .exactOptional(),
    synonym_sets: z
      .array(z.string().meta({ examples: ['synonym_set_1'] }))
      .meta({ description: 'List of synonym set names to associate with this collection' })
      .exactOptional(),
    enable_nested_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
        examples: [true],
      })
      .exactOptional(),
    symbols_to_index: z
      .array(z.string().length(1))
      .default([])
      .meta({ description: 'List of symbols or special characters to be indexed.\n' })
      .exactOptional(),
    curation_sets: z
      .array(z.string())
      .meta({ description: 'List of curation set names to associate with this collection' })
      .exactOptional(),
    voice_query_model: VoiceQueryModelCollectionConfigSchema.exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CollectionSchema' })

export type CollectionSchema = z.infer<typeof CollectionSchemaSchema>

export const CollectionUpdateSchemaSchema = z
  .looseObject({
    fields: z
      .array(FieldSchema)
      .meta({
        description: 'A list of fields for querying, filtering and faceting',
        examples: [
          [
            { name: 'company_name', type: 'string', facet: false },
            { name: 'num_employees', type: 'int32', facet: false },
            { name: 'country', type: 'string', facet: true },
          ],
        ],
      })
      .exactOptional(),
    synonym_sets: z
      .array(z.string().meta({ examples: ['synonym_set_1'] }))
      .meta({ description: 'List of synonym set names to associate with this collection' })
      .exactOptional(),
    curation_sets: z
      .array(z.string())
      .meta({ description: 'List of curation set names to associate with this collection' })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ ref: 'CollectionUpdateSchema' })

export type CollectionUpdateSchema = z.infer<typeof CollectionUpdateSchemaSchema>

export const CollectionResponseSchema = z
  .intersection(
    CollectionSchemaSchema,
    z.object({
      num_documents: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of documents in the collection', readOnly: true }),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Timestamp of when the collection was created (Unix epoch in seconds)',
          readOnly: true,
        }),
    }),
  )
  .meta({ ref: 'CollectionResponse' })

export type CollectionResponse = z.infer<typeof CollectionResponseSchema>

export const CollectionAliasSchemaSchema = z
  .object({
    collection_name: z
      .string()
      .meta({ description: 'Name of the collection you wish to map the alias to' }),
  })
  .meta({ ref: 'CollectionAliasSchema' })

export type CollectionAliasSchema = z.infer<typeof CollectionAliasSchemaSchema>

export const CollectionAliasSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the collection alias', readOnly: true }),
    collection_name: z.string().meta({ description: 'Name of the collection the alias mapped to' }),
  })
  .meta({ ref: 'CollectionAlias' })

export type CollectionAlias = z.infer<typeof CollectionAliasSchema>

export const CollectionAliasesResponseSchema = z
  .object({ aliases: z.array(CollectionAliasSchema) })
  .meta({ ref: 'CollectionAliasesResponse' })

export type CollectionAliasesResponse = z.infer<typeof CollectionAliasesResponseSchema>

export const FacetCountsSchema = z
  .object({
    counts: z
      .array(
        z.object({
          count: z.int().exactOptional(),
          highlighted: z.string().exactOptional(),
          value: z.string().exactOptional(),
          parent: z.object({}).exactOptional(),
        }),
      )
      .exactOptional(),
    field_name: z.string().exactOptional(),
    sampled: z.boolean().exactOptional(),
    stats: z
      .object({
        max: z.number().exactOptional(),
        min: z.number().exactOptional(),
        sum: z.number().exactOptional(),
        total_values: z.int().exactOptional(),
        avg: z.number().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'FacetCounts' })

export type FacetCounts = z.infer<typeof FacetCountsSchema>

export const SearchHighlightSchema = z
  .object({
    field: z
      .string()
      .meta({ examples: ['company_name'] })
      .exactOptional(),
    snippet: z
      .string()
      .meta({
        description: 'Present only for (non-array) string fields',
        examples: ['<mark>Stark</mark> Industries'],
      })
      .exactOptional(),
    snippets: z
      .array(z.string())
      .meta({
        description: 'Present only for (array) string[] fields',
        examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'Full field value with highlighting, present only for (non-array) string fields',
        examples: ['<mark>Stark</mark> Industries is a major supplier of space equipment.'],
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description: 'Full field value with highlighting, present only for (array) string[] fields',
        examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
      })
      .exactOptional(),
    indices: z
      .array(z.int())
      .meta({
        description:
          'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
        examples: [1],
      })
      .exactOptional(),
    matched_tokens: z.array(z.object({})).exactOptional(),
  })
  .meta({ ref: 'SearchHighlight' })

export type SearchHighlight = z.infer<typeof SearchHighlightSchema>

export const SearchResultHitSchema = z
  .object({
    highlights: z
      .array(SearchHighlightSchema)
      .meta({ description: '(Deprecated) Contains highlighted portions of the search fields' })
      .exactOptional(),
    highlight: z
      .any()
      .meta({ description: 'Highlighted version of the matching document' })
      .exactOptional(),
    document: z
      .record(z.string(), z.object({}))
      .meta({ description: 'Can be any key-value pair' })
      .exactOptional(),
    text_match: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    text_match_info: z
      .object({
        best_field_score: z.string().exactOptional(),
        best_field_weight: z.int().exactOptional(),
        fields_matched: z.int().exactOptional(),
        num_tokens_dropped: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        score: z.string().exactOptional(),
        tokens_matched: z.int().exactOptional(),
        typo_prefix_score: z.int().exactOptional(),
      })
      .exactOptional(),
    geo_distance_meters: z
      .record(z.string(), z.int())
      .meta({ description: 'Can be any key-value pair' })
      .exactOptional(),
    vector_distance: z
      .float32()
      .meta({
        description: "Distance between the query vector and matching document's vector value",
      })
      .exactOptional(),
    hybrid_search_info: z
      .object({
        rank_fusion_score: z
          .float32()
          .meta({ description: 'Combined score from rank fusion of text and vector search' })
          .exactOptional(),
      })
      .meta({ description: 'Information about hybrid search scoring' })
      .exactOptional(),
    search_index: z
      .int()
      .meta({
        description:
          'Returned only for union query response. Indicates the index of the query which this document matched to.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'SearchResultHit' })

export type SearchResultHit = z.infer<typeof SearchResultHitSchema>

export const SearchGroupedHitSchema = z
  .object({
    found: z.int().exactOptional(),
    group_key: z.array(z.any()),
    hits: z
      .array(SearchResultHitSchema)
      .meta({ description: 'The documents that matched the search query' }),
  })
  .meta({ ref: 'SearchGroupedHit' })

export type SearchGroupedHit = z.infer<typeof SearchGroupedHitSchema>

export const SearchRequestParamsSchema = z
  .object({
    collection_name: z.string(),
    first_q: z.string().exactOptional(),
    q: z.string(),
    per_page: z.int(),
    voice_query: z.object({ transcribed_query: z.string().exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'SearchRequestParams' })

export type SearchRequestParams = z.infer<typeof SearchRequestParamsSchema>

export const SearchResultConversationSchema = z
  .object({
    answer: z.string(),
    conversation_history: z.array(z.object({})),
    conversation_id: z.string(),
    query: z.string(),
  })
  .meta({ ref: 'SearchResultConversation' })

export type SearchResultConversation = z.infer<typeof SearchResultConversationSchema>

export const SearchResultSchema = z
  .object({
    facet_counts: z.array(FacetCountsSchema).exactOptional(),
    found: z.int().meta({ description: 'The number of documents found' }).exactOptional(),
    found_docs: z.int().exactOptional(),
    search_time_ms: z
      .int()
      .meta({ description: 'The number of milliseconds the search took' })
      .exactOptional(),
    out_of: z
      .int()
      .meta({ description: 'The total number of documents in the collection' })
      .exactOptional(),
    search_cutoff: z
      .boolean()
      .meta({ description: 'Whether the search was cut off' })
      .exactOptional(),
    page: z.int().meta({ description: 'The search result page number' }).exactOptional(),
    grouped_hits: z.array(SearchGroupedHitSchema).exactOptional(),
    hits: z
      .array(SearchResultHitSchema)
      .meta({ description: 'The documents that matched the search query' })
      .exactOptional(),
    request_params: SearchRequestParamsSchema.exactOptional(),
    conversation: SearchResultConversationSchema.exactOptional(),
    union_request_params: z
      .array(SearchRequestParamsSchema)
      .meta({ description: 'Returned only for union query response.' })
      .exactOptional(),
    metadata: z
      .any()
      .meta({ description: 'Custom JSON object that can be returned in the search response' })
      .exactOptional(),
  })
  .meta({ ref: 'SearchResult' })

export type SearchResult = z.infer<typeof SearchResultSchema>

export const SearchSynonymSchemaSchema = z
  .object({
    root: z
      .string()
      .meta({
        description:
          'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
      })
      .exactOptional(),
    synonyms: z
      .array(z.string())
      .meta({ description: 'Array of words that should be considered as synonyms.' }),
    locale: z
      .string()
      .meta({ description: 'Locale for the synonym, leave blank to use the standard tokenizer.' })
      .exactOptional(),
    symbols_to_index: z
      .array(z.string())
      .meta({
        description:
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SearchSynonymSchema' })

export type SearchSynonymSchema = z.infer<typeof SearchSynonymSchemaSchema>

export const SearchSynonymSchema = z
  .intersection(SearchSynonymSchemaSchema, z.object({ id: z.string().meta({ readOnly: true }) }))
  .meta({ ref: 'SearchSynonym' })

export type SearchSynonym = z.infer<typeof SearchSynonymSchema>

export const SearchSynonymDeleteResponseSchema = z
  .object({ id: z.string().meta({ description: 'The id of the synonym that was deleted' }) })
  .meta({ ref: 'SearchSynonymDeleteResponse' })

export type SearchSynonymDeleteResponse = z.infer<typeof SearchSynonymDeleteResponseSchema>

export const SearchSynonymsResponseSchema = z
  .object({ synonyms: z.array(SearchSynonymSchema) })
  .meta({ ref: 'SearchSynonymsResponse' })

export type SearchSynonymsResponse = z.infer<typeof SearchSynonymsResponseSchema>

export const HealthStatusSchema = z.object({ ok: z.boolean() }).meta({ ref: 'HealthStatus' })

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const SchemaChangeStatusSchema = z
  .object({
    collection: z
      .string()
      .meta({ description: 'Name of the collection being modified' })
      .exactOptional(),
    validated_docs: z
      .int()
      .meta({ description: 'Number of documents that have been validated' })
      .exactOptional(),
    altered_docs: z
      .int()
      .meta({ description: 'Number of documents that have been altered' })
      .exactOptional(),
  })
  .meta({ ref: 'SchemaChangeStatus' })

export type SchemaChangeStatus = z.infer<typeof SchemaChangeStatusSchema>

export const SuccessStatusSchema = z.object({ success: z.boolean() }).meta({ ref: 'SuccessStatus' })

export type SuccessStatus = z.infer<typeof SuccessStatusSchema>

export const ApiResponseSchema = z.object({ message: z.string() }).meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const ApiKeySchemaSchema = z
  .object({
    value: z.string().exactOptional(),
    description: z.string(),
    actions: z.array(z.string()),
    collections: z.array(z.string()),
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    autodelete: z
      .boolean()
      .meta({
        description:
          'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ApiKeySchema' })

export type ApiKeySchema = z.infer<typeof ApiKeySchemaSchema>

export const ApiKeySchema = z
  .intersection(
    ApiKeySchemaSchema,
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ readOnly: true })
        .exactOptional(),
      value_prefix: z.string().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .meta({ ref: 'ApiKey' })

export type ApiKey = z.infer<typeof ApiKeySchema>

export const ApiKeyDeleteResponseSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The id of the API key that was deleted' }),
  })
  .meta({ ref: 'ApiKeyDeleteResponse' })

export type ApiKeyDeleteResponse = z.infer<typeof ApiKeyDeleteResponseSchema>

export const ApiKeysResponseSchema = z
  .object({ keys: z.array(ApiKeySchema) })
  .meta({ ref: 'ApiKeysResponse' })

export type ApiKeysResponse = z.infer<typeof ApiKeysResponseSchema>

export const MultiSearchResultItemSchema = z
  .intersection(
    SearchResultSchema,
    z.object({
      code: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'HTTP error code' })
        .exactOptional(),
      error: z.string().meta({ description: 'Error description' }).exactOptional(),
    }),
  )
  .meta({ ref: 'MultiSearchResultItem' })

export type MultiSearchResultItem = z.infer<typeof MultiSearchResultItemSchema>

export const MultiSearchResultSchema = z
  .object({
    results: z.array(MultiSearchResultItemSchema),
    conversation: SearchResultConversationSchema.exactOptional(),
  })
  .meta({ ref: 'MultiSearchResult' })

export type MultiSearchResult = z.infer<typeof MultiSearchResultSchema>

export const DropTokensModeSchema = z
  .enum(['right_to_left', 'left_to_right', 'both_sides:3'])
  .meta({
    description:
      'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
  })
  .meta({ ref: 'DropTokensMode' })

export type DropTokensMode = z.infer<typeof DropTokensModeSchema>

export const SearchParametersSchema = z
  .object({
    q: z
      .string()
      .meta({
        description:
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      })
      .exactOptional(),
    query_by: z
      .string()
      .meta({
        description:
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      })
      .exactOptional(),
    validate_field_names: z
      .boolean()
      .meta({
        description:
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      })
      .exactOptional(),
    nl_query: z
      .boolean()
      .meta({ description: 'Whether to use natural language processing to parse the query.' })
      .exactOptional(),
    nl_model_id: z
      .string()
      .meta({ description: 'The ID of the natural language model to use.' })
      .exactOptional(),
    nl_query_prompt_cache_ttl: z
      .int()
      .meta({
        description:
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      })
      .exactOptional(),
    query_by_weights: z
      .string()
      .meta({
        description:
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      })
      .exactOptional(),
    text_match_type: z
      .string()
      .meta({
        description:
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      })
      .exactOptional(),
    infix: z
      .string()
      .meta({
        description:
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      })
      .exactOptional(),
    max_extra_prefix: z
      .int()
      .meta({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      })
      .exactOptional(),
    max_extra_suffix: z
      .int()
      .meta({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      })
      .exactOptional(),
    filter_by: z
      .string()
      .meta({
        description:
          'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
        examples: ['num_employees:>100 && country: [USA, UK]'],
      })
      .exactOptional(),
    enable_lazy_filter: z
      .boolean()
      .meta({
        description:
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      })
      .exactOptional(),
    max_filter_by_candidates: z
      .int()
      .meta({
        description:
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      })
      .exactOptional(),
    sort_by: z
      .string()
      .meta({
        description:
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
        examples: ['num_employees:desc'],
      })
      .exactOptional(),
    facet_by: z
      .string()
      .meta({
        description:
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      })
      .exactOptional(),
    max_facet_values: z
      .int()
      .meta({ description: 'Maximum number of facet values to be returned.' })
      .exactOptional(),
    facet_query: z
      .string()
      .meta({
        description:
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      })
      .exactOptional(),
    facet_query_num_typos: z
      .int()
      .meta({ description: 'Controls the fuzziness of the facet query filter. Default: 2.\n' })
      .exactOptional(),
    num_typos: z
      .string()
      .meta({
        description:
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'Results from this specific page number would be fetched.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'Number of results to fetch per page. Default: 10' })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      })
      .exactOptional(),
    offset: z
      .int()
      .meta({
        description:
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      })
      .exactOptional(),
    group_by: z
      .string()
      .meta({
        description:
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      })
      .exactOptional(),
    group_limit: z
      .int()
      .meta({
        description:
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      })
      .exactOptional(),
    group_missing_values: z
      .boolean()
      .meta({
        description:
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      })
      .exactOptional(),
    group_max_candidates: z
      .int()
      .meta({
        description:
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      })
      .exactOptional(),
    include_fields: z
      .string()
      .meta({ description: 'List of fields from the document to include in the search result' })
      .exactOptional(),
    exclude_fields: z
      .string()
      .meta({ description: 'List of fields from the document to exclude in the search result' })
      .exactOptional(),
    highlight_full_fields: z
      .string()
      .meta({ description: 'List of fields which should be highlighted fully without snippeting' })
      .exactOptional(),
    highlight_affix_num_tokens: z
      .int()
      .meta({
        description:
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      })
      .exactOptional(),
    highlight_start_tag: z
      .string()
      .meta({ description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n' })
      .exactOptional(),
    highlight_end_tag: z
      .string()
      .meta({ description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n' })
      .exactOptional(),
    enable_highlight_v1: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
      })
      .exactOptional(),
    enable_analytics: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
      })
      .exactOptional(),
    analytics_tag: z
      .string()
      .meta({
        description: 'A tag recorded with the analytics events this search query generates.\n',
      })
      .exactOptional(),
    snippet_threshold: z
      .int()
      .meta({
        description:
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      })
      .exactOptional(),
    synonym_sets: z
      .string()
      .meta({
        description: 'List of synonym set names to associate with this search query',
        examples: ['synonym_set_1,synonym_set_2'],
      })
      .exactOptional(),
    drop_tokens_threshold: z
      .int()
      .meta({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      })
      .exactOptional(),
    drop_tokens_mode: DropTokensModeSchema.exactOptional(),
    typo_tokens_threshold: z
      .int()
      .meta({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      })
      .exactOptional(),
    enable_typos_for_alpha_numerical_tokens: z
      .boolean()
      .meta({
        description:
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      })
      .exactOptional(),
    filter_curated_hits: z
      .boolean()
      .meta({
        description:
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      })
      .exactOptional(),
    enable_synonyms: z
      .boolean()
      .meta({
        description:
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      })
      .exactOptional(),
    synonym_prefix: z
      .boolean()
      .meta({
        description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
      })
      .exactOptional(),
    demote_synonym_match: z
      .boolean()
      .meta({
        description:
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      })
      .exactOptional(),
    synonym_num_typos: z
      .int()
      .meta({
        description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
      })
      .exactOptional(),
    pinned_hits: z
      .string()
      .meta({
        description:
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      })
      .exactOptional(),
    hidden_hits: z
      .string()
      .meta({
        description:
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      })
      .exactOptional(),
    curation_tags: z
      .string()
      .meta({
        description:
          'Comma separated list of tags to trigger the curations rules that match the tags.',
      })
      .exactOptional(),
    highlight_fields: z
      .string()
      .meta({
        description:
          "A list of custom fields that must be highlighted even if you don't query for them\n",
      })
      .exactOptional(),
    rerank_hybrid_matches: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
      })
      .exactOptional(),
    split_join_tokens: z
      .string()
      .meta({
        description:
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      })
      .exactOptional(),
    pre_segmented_query: z
      .boolean()
      .meta({
        description:
          'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
      })
      .exactOptional(),
    preset: z
      .string()
      .meta({
        description:
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      })
      .exactOptional(),
    enable_curations: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
      })
      .exactOptional(),
    prioritize_exact_match: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
      })
      .exactOptional(),
    max_candidates: z
      .int()
      .meta({
        description:
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
      })
      .exactOptional(),
    prioritize_token_position: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
      })
      .exactOptional(),
    prioritize_num_matching_fields: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
      })
      .exactOptional(),
    enable_typos_for_numerical_tokens: z
      .boolean()
      .default(true)
      .meta({ description: 'Make Typesense disable typos for numerical tokens.\n' })
      .exactOptional(),
    exhaustive_search: z
      .boolean()
      .meta({
        description:
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      })
      .exactOptional(),
    search_cutoff_ms: z
      .int()
      .meta({
        description:
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      })
      .exactOptional(),
    limit_hits: z
      .int()
      .meta({
        description:
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      })
      .exactOptional(),
    use_cache: z
      .boolean()
      .meta({
        description:
          'Enable server side caching of search query results. By default, caching is disabled.\n',
      })
      .exactOptional(),
    cache_ttl: z
      .int()
      .meta({
        description:
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      })
      .exactOptional(),
    min_len_1typo: z
      .int()
      .meta({
        description:
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      })
      .exactOptional(),
    min_len_2typo: z
      .int()
      .meta({
        description:
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      })
      .exactOptional(),
    vector_query: z
      .string()
      .meta({
        description:
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      })
      .exactOptional(),
    remote_embedding_timeout_ms: z
      .int()
      .meta({ description: 'Timeout (in milliseconds) for fetching remote embeddings.\n' })
      .exactOptional(),
    remote_embedding_num_tries: z
      .int()
      .meta({ description: 'Number of times to retry fetching remote embeddings.\n' })
      .exactOptional(),
    facet_strategy: z
      .string()
      .meta({
        description:
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      })
      .exactOptional(),
    stopwords: z
      .string()
      .meta({
        description:
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      })
      .exactOptional(),
    facet_return_parent: z
      .string()
      .meta({
        description:
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      })
      .exactOptional(),
    facet_sample_percent: z
      .int()
      .meta({
        description:
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      })
      .exactOptional(),
    facet_sample_threshold: z
      .int()
      .meta({
        description:
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      })
      .exactOptional(),
    facet_sample_slope: z
      .number()
      .meta({
        description:
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      })
      .exactOptional(),
    voice_query: z
      .string()
      .meta({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' })
      .exactOptional(),
    conversation: z
      .boolean()
      .meta({ description: 'Enable conversational search.\n' })
      .exactOptional(),
    conversation_model_id: z
      .string()
      .meta({ description: 'The Id of Conversation Model to be used.\n' })
      .exactOptional(),
    conversation_id: z
      .string()
      .meta({
        description:
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      })
      .exactOptional(),
    diversity_lambda: z
      .number()
      .meta({
        description:
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SearchParameters' })

export type SearchParameters = z.infer<typeof SearchParametersSchema>

export const MultiSearchParametersSchema = z
  .object({
    q: z
      .string()
      .meta({
        description:
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      })
      .exactOptional(),
    query_by: z
      .string()
      .meta({
        description:
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      })
      .exactOptional(),
    nl_query: z
      .boolean()
      .meta({ description: 'Whether to use natural language processing to parse the query.' })
      .exactOptional(),
    nl_model_id: z
      .string()
      .meta({ description: 'The ID of the natural language model to use.' })
      .exactOptional(),
    nl_query_prompt_cache_ttl: z
      .int()
      .meta({
        description:
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      })
      .exactOptional(),
    query_by_weights: z
      .string()
      .meta({
        description:
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      })
      .exactOptional(),
    text_match_type: z
      .string()
      .meta({
        description:
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      })
      .exactOptional(),
    infix: z
      .string()
      .meta({
        description:
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      })
      .exactOptional(),
    max_extra_prefix: z
      .int()
      .meta({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      })
      .exactOptional(),
    max_extra_suffix: z
      .int()
      .meta({
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      })
      .exactOptional(),
    filter_by: z
      .string()
      .meta({
        description:
          'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
        examples: ['num_employees:>100 && country: [USA, UK]'],
      })
      .exactOptional(),
    enable_lazy_filter: z
      .boolean()
      .meta({
        description:
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      })
      .exactOptional(),
    max_filter_by_candidates: z
      .int()
      .meta({
        description:
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      })
      .exactOptional(),
    sort_by: z
      .string()
      .meta({
        description:
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
      })
      .exactOptional(),
    facet_by: z
      .string()
      .meta({
        description:
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      })
      .exactOptional(),
    max_facet_values: z
      .int()
      .meta({ description: 'Maximum number of facet values to be returned.' })
      .exactOptional(),
    facet_query: z
      .string()
      .meta({
        description:
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      })
      .exactOptional(),
    facet_query_num_typos: z
      .int()
      .meta({ description: 'Controls the fuzziness of the facet query filter. Default: 2.\n' })
      .exactOptional(),
    num_typos: z
      .string()
      .meta({
        description:
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({ description: 'Results from this specific page number would be fetched.' })
      .exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'Number of results to fetch per page. Default: 10' })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      })
      .exactOptional(),
    offset: z
      .int()
      .meta({
        description:
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      })
      .exactOptional(),
    group_by: z
      .string()
      .meta({
        description:
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      })
      .exactOptional(),
    group_limit: z
      .int()
      .meta({
        description:
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      })
      .exactOptional(),
    group_missing_values: z
      .boolean()
      .meta({
        description:
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      })
      .exactOptional(),
    group_max_candidates: z
      .int()
      .meta({
        description:
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      })
      .exactOptional(),
    include_fields: z
      .string()
      .meta({ description: 'List of fields from the document to include in the search result' })
      .exactOptional(),
    exclude_fields: z
      .string()
      .meta({ description: 'List of fields from the document to exclude in the search result' })
      .exactOptional(),
    highlight_full_fields: z
      .string()
      .meta({ description: 'List of fields which should be highlighted fully without snippeting' })
      .exactOptional(),
    highlight_affix_num_tokens: z
      .int()
      .meta({
        description:
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      })
      .exactOptional(),
    highlight_start_tag: z
      .string()
      .meta({ description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n' })
      .exactOptional(),
    highlight_end_tag: z
      .string()
      .meta({ description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n' })
      .exactOptional(),
    enable_highlight_v1: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
      })
      .exactOptional(),
    snippet_threshold: z
      .int()
      .meta({
        description:
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      })
      .exactOptional(),
    drop_tokens_threshold: z
      .int()
      .meta({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      })
      .exactOptional(),
    drop_tokens_mode: DropTokensModeSchema.exactOptional(),
    typo_tokens_threshold: z
      .int()
      .meta({
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      })
      .exactOptional(),
    enable_typos_for_alpha_numerical_tokens: z
      .boolean()
      .meta({
        description:
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      })
      .exactOptional(),
    filter_curated_hits: z
      .boolean()
      .meta({
        description:
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      })
      .exactOptional(),
    enable_synonyms: z
      .boolean()
      .meta({
        description:
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      })
      .exactOptional(),
    synonym_sets: z
      .string()
      .meta({
        description: 'List of synonym set names to associate with this search query',
        examples: ['synonym_set_1,synonym_set_2'],
      })
      .exactOptional(),
    enable_analytics: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
      })
      .exactOptional(),
    analytics_tag: z
      .string()
      .meta({
        description: 'A tag recorded with the analytics events this search query generates.\n',
      })
      .exactOptional(),
    synonym_prefix: z
      .boolean()
      .meta({
        description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
      })
      .exactOptional(),
    demote_synonym_match: z
      .boolean()
      .meta({
        description:
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      })
      .exactOptional(),
    synonym_num_typos: z
      .int()
      .meta({
        description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
      })
      .exactOptional(),
    pinned_hits: z
      .string()
      .meta({
        description:
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      })
      .exactOptional(),
    hidden_hits: z
      .string()
      .meta({
        description:
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      })
      .exactOptional(),
    curation_tags: z
      .string()
      .meta({
        description:
          'Comma separated list of tags to trigger the curations rules that match the tags.',
      })
      .exactOptional(),
    highlight_fields: z
      .string()
      .meta({
        description:
          "A list of custom fields that must be highlighted even if you don't query for them\n",
      })
      .exactOptional(),
    rerank_hybrid_matches: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
      })
      .exactOptional(),
    split_join_tokens: z
      .string()
      .meta({
        description:
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      })
      .exactOptional(),
    pre_segmented_query: z
      .boolean()
      .default(false)
      .meta({
        description:
          'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
      })
      .exactOptional(),
    preset: z
      .string()
      .meta({
        description:
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      })
      .exactOptional(),
    enable_curations: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
      })
      .exactOptional(),
    prioritize_exact_match: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
      })
      .exactOptional(),
    max_candidates: z
      .int()
      .meta({
        description:
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
      })
      .exactOptional(),
    prioritize_token_position: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
      })
      .exactOptional(),
    prioritize_num_matching_fields: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
      })
      .exactOptional(),
    enable_typos_for_numerical_tokens: z
      .boolean()
      .default(true)
      .meta({ description: 'Make Typesense disable typos for numerical tokens.\n' })
      .exactOptional(),
    exhaustive_search: z
      .boolean()
      .meta({
        description:
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      })
      .exactOptional(),
    search_cutoff_ms: z
      .int()
      .meta({
        description:
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      })
      .exactOptional(),
    limit_hits: z
      .int()
      .meta({
        description:
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      })
      .exactOptional(),
    use_cache: z
      .boolean()
      .meta({
        description:
          'Enable server side caching of search query results. By default, caching is disabled.\n',
      })
      .exactOptional(),
    cache_ttl: z
      .int()
      .meta({
        description:
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      })
      .exactOptional(),
    min_len_1typo: z
      .int()
      .meta({
        description:
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      })
      .exactOptional(),
    min_len_2typo: z
      .int()
      .meta({
        description:
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      })
      .exactOptional(),
    vector_query: z
      .string()
      .meta({
        description:
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      })
      .exactOptional(),
    remote_embedding_timeout_ms: z
      .int()
      .meta({ description: 'Timeout (in milliseconds) for fetching remote embeddings.\n' })
      .exactOptional(),
    remote_embedding_num_tries: z
      .int()
      .meta({ description: 'Number of times to retry fetching remote embeddings.\n' })
      .exactOptional(),
    facet_strategy: z
      .string()
      .meta({
        description:
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      })
      .exactOptional(),
    stopwords: z
      .string()
      .meta({
        description:
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      })
      .exactOptional(),
    facet_return_parent: z
      .string()
      .meta({
        description:
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      })
      .exactOptional(),
    facet_sample_percent: z
      .int()
      .meta({
        description:
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      })
      .exactOptional(),
    facet_sample_threshold: z
      .int()
      .meta({
        description:
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      })
      .exactOptional(),
    facet_sample_slope: z
      .number()
      .meta({
        description:
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      })
      .exactOptional(),
    voice_query: z
      .string()
      .meta({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' })
      .exactOptional(),
    conversation: z
      .boolean()
      .meta({ description: 'Enable conversational search.\n' })
      .exactOptional(),
    conversation_model_id: z
      .string()
      .meta({ description: 'The Id of Conversation Model to be used.\n' })
      .exactOptional(),
    conversation_id: z
      .string()
      .meta({
        description:
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      })
      .exactOptional(),
    conversation_stream: z
      .boolean()
      .meta({
        description:
          'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
      })
      .exactOptional(),
    collection: z
      .string()
      .meta({
        description:
          "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
      })
      .exactOptional(),
    limit_multi_searches: z
      .int()
      .meta({
        description:
          'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
      })
      .exactOptional(),
    validate_field_names: z
      .boolean()
      .meta({
        description:
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      })
      .exactOptional(),
    diversity_lambda: z
      .number()
      .meta({
        description:
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters for the multi search API.\n' })
  .meta({ ref: 'MultiSearchParameters' })

export type MultiSearchParameters = z.infer<typeof MultiSearchParametersSchema>

export const MultiSearchCollectionParametersSchema = z
  .intersection(
    MultiSearchParametersSchema,
    z.object({
      'x-typesense-api-key': z
        .string()
        .meta({
          description: 'A separate search API key for each search within a multi_search request',
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'MultiSearchCollectionParameters' })

export type MultiSearchCollectionParameters = z.infer<typeof MultiSearchCollectionParametersSchema>

export const MultiSearchSearchesParameterSchema = z
  .object({
    union: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, merges the search results from each search query into a single ordered set of hits.',
      })
      .exactOptional(),
    remove_duplicates: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
      })
      .exactOptional(),
    searches: z.array(MultiSearchCollectionParametersSchema),
  })
  .meta({ ref: 'MultiSearchSearchesParameter' })

export type MultiSearchSearchesParameter = z.infer<typeof MultiSearchSearchesParameterSchema>

export const AnalyticsEventCreateResponseSchema = z
  .object({ ok: z.boolean() })
  .meta({ ref: 'AnalyticsEventCreateResponse' })

export type AnalyticsEventCreateResponse = z.infer<typeof AnalyticsEventCreateResponseSchema>

export const AnalyticsEventSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the analytics rule this event corresponds to' }),
    event_type: z
      .string()
      .meta({ description: 'Type of event (e.g., click, conversion, query, visit)' }),
    data: z
      .object({
        user_id: z.string().exactOptional(),
        doc_id: z.string().exactOptional(),
        doc_ids: z.array(z.string()).exactOptional(),
        q: z.string().exactOptional(),
        analytics_tag: z.string().exactOptional(),
      })
      .meta({ description: 'Event payload' }),
  })
  .meta({ ref: 'AnalyticsEvent' })

export type AnalyticsEvent = z.infer<typeof AnalyticsEventSchema>

export const AnalyticsEventsResponseSchema = z
  .object({
    events: z.array(
      z.object({
        name: z.string().exactOptional(),
        event_type: z.string().exactOptional(),
        collection: z.string().exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        user_id: z.string().exactOptional(),
        doc_id: z.string().exactOptional(),
        doc_ids: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'AnalyticsEventsResponse' })

export type AnalyticsEventsResponse = z.infer<typeof AnalyticsEventsResponseSchema>

export const AnalyticsRuleTypeSchema = z
  .enum(['popular_queries', 'nohits_queries', 'counter', 'log'])
  .meta({ ref: 'AnalyticsRuleType' })

export type AnalyticsRuleType = z.infer<typeof AnalyticsRuleTypeSchema>

export const AnalyticsRuleCreateSchema = z
  .object({
    name: z.string(),
    type: AnalyticsRuleTypeSchema,
    collection: z.string(),
    event_type: z.string(),
    rule_tag: z.string().exactOptional(),
    params: z
      .object({
        destination_collection: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        capture_search_requests: z.boolean().exactOptional(),
        meta_fields: z.array(z.string()).exactOptional(),
        expand_query: z.boolean().exactOptional(),
        counter_field: z.string().exactOptional(),
        weight: z.int().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsRuleCreate' })

export type AnalyticsRuleCreate = z.infer<typeof AnalyticsRuleCreateSchema>

export const AnalyticsRuleUpdateSchema = z
  .object({
    name: z.string().exactOptional(),
    type: AnalyticsRuleTypeSchema.exactOptional(),
    collection: z
      .string()
      .meta({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      })
      .exactOptional(),
    event_type: z
      .string()
      .meta({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      })
      .exactOptional(),
    rule_tag: z.string().exactOptional(),
    params: z
      .object({
        destination_collection: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        capture_search_requests: z.boolean().exactOptional(),
        meta_fields: z.array(z.string()).exactOptional(),
        expand_query: z.boolean().exactOptional(),
        counter_field: z.string().exactOptional(),
        weight: z.int().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
  })
  .meta({ ref: 'AnalyticsRuleUpdate' })

export type AnalyticsRuleUpdate = z.infer<typeof AnalyticsRuleUpdateSchema>

export const AnalyticsRuleSchema = z
  .intersection(AnalyticsRuleCreateSchema, z.object({}))
  .meta({ ref: 'AnalyticsRule' })

export type AnalyticsRule = z.infer<typeof AnalyticsRuleSchema>

export const AnalyticsStatusSchema = z
  .object({
    popular_prefix_queries: z.int().exactOptional(),
    nohits_prefix_queries: z.int().exactOptional(),
    log_prefix_queries: z.int().exactOptional(),
    query_log_events: z.int().exactOptional(),
    query_counter_events: z.int().exactOptional(),
    doc_log_events: z.int().exactOptional(),
    doc_counter_events: z.int().exactOptional(),
  })
  .meta({ ref: 'AnalyticsStatus' })

export type AnalyticsStatus = z.infer<typeof AnalyticsStatusSchema>

export const APIStatsResponseSchema = z
  .object({
    delete_latency_ms: z.number().exactOptional(),
    delete_requests_per_second: z.number().exactOptional(),
    import_latency_ms: z.number().exactOptional(),
    import_requests_per_second: z.number().exactOptional(),
    latency_ms: z.object({}).exactOptional(),
    overloaded_requests_per_second: z.number().exactOptional(),
    pending_write_batches: z.number().exactOptional(),
    requests_per_second: z.object({}).exactOptional(),
    search_latency_ms: z.number().exactOptional(),
    search_requests_per_second: z.number().exactOptional(),
    total_requests_per_second: z.number().exactOptional(),
    write_latency_ms: z.number().exactOptional(),
    write_requests_per_second: z.number().exactOptional(),
  })
  .meta({ ref: 'APIStatsResponse' })

export type APIStatsResponse = z.infer<typeof APIStatsResponseSchema>

export const StopwordsSetUpsertSchemaSchema = z
  .object({ stopwords: z.array(z.string()), locale: z.string().exactOptional() })
  .meta({ examples: ['{"stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n'] })
  .meta({ ref: 'StopwordsSetUpsertSchema' })

export type StopwordsSetUpsertSchema = z.infer<typeof StopwordsSetUpsertSchemaSchema>

export const StopwordsSetSchemaSchema = z
  .object({ id: z.string(), stopwords: z.array(z.string()), locale: z.string().exactOptional() })
  .meta({
    examples: [
      '{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n',
    ],
  })
  .meta({ ref: 'StopwordsSetSchema' })

export type StopwordsSetSchema = z.infer<typeof StopwordsSetSchemaSchema>

export const StopwordsSetRetrieveSchemaSchema = z
  .object({ stopwords: StopwordsSetSchemaSchema })
  .meta({
    examples: [
      '{"stopwords": {"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}}\n',
    ],
  })
  .meta({ ref: 'StopwordsSetRetrieveSchema' })

export type StopwordsSetRetrieveSchema = z.infer<typeof StopwordsSetRetrieveSchemaSchema>

export const StopwordsSetsRetrieveAllSchemaSchema = z
  .object({ stopwords: z.array(StopwordsSetSchemaSchema) })
  .meta({
    examples: [
      '{"stopwords": [{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}]}\n',
    ],
  })
  .meta({ ref: 'StopwordsSetsRetrieveAllSchema' })

export type StopwordsSetsRetrieveAllSchema = z.infer<typeof StopwordsSetsRetrieveAllSchemaSchema>

export const PresetUpsertSchemaSchema = z
  .object({ value: z.xor([SearchParametersSchema, MultiSearchSearchesParameterSchema]) })
  .meta({ ref: 'PresetUpsertSchema' })

export type PresetUpsertSchema = z.infer<typeof PresetUpsertSchemaSchema>

export const PresetSchemaSchema = z
  .intersection(PresetUpsertSchemaSchema, z.object({ name: z.string() }))
  .meta({ ref: 'PresetSchema' })

export type PresetSchema = z.infer<typeof PresetSchemaSchema>

export const PresetsRetrieveSchemaSchema = z
  .object({ presets: z.array(PresetSchemaSchema) })
  .meta({ ref: 'PresetsRetrieveSchema' })

export type PresetsRetrieveSchema = z.infer<typeof PresetsRetrieveSchemaSchema>

export const PresetDeleteSchemaSchema = z
  .object({ name: z.string() })
  .meta({ ref: 'PresetDeleteSchema' })

export type PresetDeleteSchema = z.infer<typeof PresetDeleteSchemaSchema>

export const DirtyValuesSchema = z
  .enum(['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'])
  .meta({ ref: 'DirtyValues' })

export type DirtyValues = z.infer<typeof DirtyValuesSchema>

export const IndexActionSchema = z
  .enum(['create', 'update', 'upsert', 'emplace'])
  .meta({ ref: 'IndexAction' })

export type IndexAction = z.infer<typeof IndexActionSchema>

export const ConversationModelUpdateSchemaSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
      })
      .exactOptional(),
    model_name: z
      .string()
      .meta({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' })
      .exactOptional(),
    api_key: z.string().meta({ description: "The LLM service's API Key" }).exactOptional(),
    history_collection: z
      .string()
      .meta({ description: 'Typesense collection that stores the historical conversations' })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: "LLM service's account ID (only applicable for Cloudflare)" })
      .exactOptional(),
    system_prompt: z
      .string()
      .meta({ description: 'The system prompt that contains special instructions to the LLM' })
      .exactOptional(),
    ttl: z
      .int()
      .meta({
        description:
          'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
      })
      .exactOptional(),
    max_bytes: z
      .int()
      .meta({
        description:
          "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
      })
      .exactOptional(),
    vllm_url: z.string().meta({ description: 'URL of vLLM service' }).exactOptional(),
    openai_url: z
      .string()
      .meta({
        description:
          'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
      })
      .exactOptional(),
    openai_path: z
      .string()
      .meta({
        description:
          'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ConversationModelUpdateSchema' })

export type ConversationModelUpdateSchema = z.infer<typeof ConversationModelUpdateSchemaSchema>

export const ConversationModelCreateSchemaSchema = z
  .intersection(
    ConversationModelUpdateSchemaSchema,
    z.object({
      model_name: z
        .string()
        .meta({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' }),
      max_bytes: z
        .int()
        .meta({
          description:
            "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
        }),
      history_collection: z
        .string()
        .meta({ description: 'Typesense collection that stores the historical conversations' }),
    }),
  )
  .meta({ ref: 'ConversationModelCreateSchema' })

export type ConversationModelCreateSchema = z.infer<typeof ConversationModelCreateSchemaSchema>

export const ConversationModelSchemaSchema = z
  .intersection(
    ConversationModelCreateSchemaSchema,
    z.object({
      id: z
        .string()
        .meta({
          description:
            'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
        }),
    }),
  )
  .meta({ ref: 'ConversationModelSchema' })

export type ConversationModelSchema = z.infer<typeof ConversationModelSchemaSchema>

export const StemmingDictionarySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the dictionary',
        examples: ['irregular-plurals'],
      }),
    words: z
      .array(
        z.object({
          word: z
            .string()
            .meta({ description: 'The word form to be stemmed', examples: ['people'] }),
          root: z.string().meta({ description: 'The root form of the word', examples: ['person'] }),
        }),
      )
      .meta({ description: 'List of word mappings in the dictionary' }),
  })
  .meta({ ref: 'StemmingDictionary' })

export type StemmingDictionary = z.infer<typeof StemmingDictionarySchema>

export const NLSearchModelBaseSchema = z
  .object({
    model_name: z.string().meta({ description: 'Name of the NL model to use' }).exactOptional(),
    api_key: z.string().meta({ description: 'API key for the NL model service' }).exactOptional(),
    api_url: z
      .string()
      .meta({ description: 'Custom API URL for the NL model service' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
      })
      .exactOptional(),
    max_bytes: z.int().meta({ description: 'Maximum number of bytes to process' }).exactOptional(),
    temperature: z
      .number()
      .meta({ description: 'Temperature parameter for the NL model' })
      .exactOptional(),
    system_prompt: z
      .string()
      .meta({ description: 'System prompt for the NL model' })
      .exactOptional(),
    top_p: z
      .number()
      .meta({ description: 'Top-p parameter for the NL model (Google-specific)' })
      .exactOptional(),
    top_k: z
      .int()
      .meta({ description: 'Top-k parameter for the NL model (Google-specific)' })
      .exactOptional(),
    stop_sequences: z
      .array(z.string())
      .meta({ description: 'Stop sequences for the NL model (Google-specific)' })
      .exactOptional(),
    api_version: z
      .string()
      .meta({ description: 'API version for the NL model service' })
      .exactOptional(),
    project_id: z.string().meta({ description: 'Project ID for GCP Vertex AI' }).exactOptional(),
    access_token: z
      .string()
      .meta({ description: 'Access token for GCP Vertex AI' })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({ description: 'Refresh token for GCP Vertex AI' })
      .exactOptional(),
    client_id: z.string().meta({ description: 'Client ID for GCP Vertex AI' }).exactOptional(),
    client_secret: z
      .string()
      .meta({ description: 'Client secret for GCP Vertex AI' })
      .exactOptional(),
    service_account: z
      .object({
        client_email: z.string(),
        private_key: z.string(),
        token_uri: z
          .string()
          .meta({ description: 'Default: `https://oauth2.googleapis.com/token`.' })
          .exactOptional(),
      })
      .meta({
        description:
          'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
      })
      .exactOptional(),
    region: z.string().meta({ description: 'Region for GCP Vertex AI' }).exactOptional(),
    max_output_tokens: z
      .int()
      .meta({ description: 'Maximum output tokens for GCP Vertex AI' })
      .exactOptional(),
    account_id: z
      .string()
      .meta({ description: 'Account ID for Cloudflare-specific models' })
      .exactOptional(),
  })
  .meta({ ref: 'NLSearchModelBase' })

export type NLSearchModelBase = z.infer<typeof NLSearchModelBaseSchema>

export const NLSearchModelCreateSchemaSchema = z
  .intersection(
    NLSearchModelBaseSchema,
    z.object({
      id: z.string().meta({ description: 'Optional ID for the NL search model' }).exactOptional(),
    }),
  )
  .meta({ ref: 'NLSearchModelCreateSchema' })

export type NLSearchModelCreateSchema = z.infer<typeof NLSearchModelCreateSchemaSchema>

export const NLSearchModelSchemaSchema = z
  .intersection(
    NLSearchModelCreateSchemaSchema,
    z.object({ id: z.string().meta({ description: 'ID of the NL search model' }) }),
  )
  .meta({ ref: 'NLSearchModelSchema' })

export type NLSearchModelSchema = z.infer<typeof NLSearchModelSchemaSchema>

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export type NLSearchModelUpdateSchema = z.infer<typeof NLSearchModelUpdateSchemaSchema>

export const NLSearchModelDeleteSchemaSchema = z
  .object({ id: z.string().meta({ description: 'ID of the deleted NL search model' }) })
  .meta({ ref: 'NLSearchModelDeleteSchema' })

export type NLSearchModelDeleteSchema = z.infer<typeof NLSearchModelDeleteSchemaSchema>

export const SynonymItemUpsertSchemaSchema = z
  .object({
    synonyms: z
      .array(z.string())
      .meta({ description: 'Array of words that should be considered as synonyms' }),
    root: z
      .string()
      .meta({
        description:
          'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
      })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale for the synonym, leave blank to use the standard tokenizer' })
      .exactOptional(),
    symbols_to_index: z
      .array(z.string())
      .meta({
        description:
          'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SynonymItemUpsertSchema' })

export type SynonymItemUpsertSchema = z.infer<typeof SynonymItemUpsertSchemaSchema>

export const SynonymItemSchemaSchema = z
  .intersection(
    z.object({ id: z.string().meta({ description: 'Unique identifier for the synonym item' }) }),
    SynonymItemUpsertSchemaSchema,
  )
  .meta({ ref: 'SynonymItemSchema' })

export type SynonymItemSchema = z.infer<typeof SynonymItemSchemaSchema>

export const SynonymSetCreateSchemaSchema = z
  .object({
    items: z.array(SynonymItemSchemaSchema).meta({ description: 'Array of synonym items' }),
  })
  .meta({ ref: 'SynonymSetCreateSchema' })

export type SynonymSetCreateSchema = z.infer<typeof SynonymSetCreateSchemaSchema>

export const SynonymSetSchemaSchema = z
  .intersection(
    SynonymSetCreateSchemaSchema,
    z.object({ name: z.string().meta({ description: 'Name of the synonym set' }) }),
  )
  .meta({ ref: 'SynonymSetSchema' })

export type SynonymSetSchema = z.infer<typeof SynonymSetSchemaSchema>

export const SynonymSetsRetrieveSchemaSchema = z
  .object({
    synonym_sets: z.array(SynonymSetSchemaSchema).meta({ description: 'Array of synonym sets' }),
  })
  .meta({ ref: 'SynonymSetsRetrieveSchema' })

export type SynonymSetsRetrieveSchema = z.infer<typeof SynonymSetsRetrieveSchemaSchema>

export const SynonymSetDeleteSchemaSchema = z
  .object({ name: z.string().meta({ description: 'Name of the deleted synonym set' }) })
  .meta({ ref: 'SynonymSetDeleteSchema' })

export type SynonymSetDeleteSchema = z.infer<typeof SynonymSetDeleteSchemaSchema>

export const SynonymItemDeleteSchemaSchema = z
  .object({ id: z.string().meta({ description: 'ID of the deleted synonym item' }) })
  .meta({ ref: 'SynonymItemDeleteSchema' })

export type SynonymItemDeleteSchema = z.infer<typeof SynonymItemDeleteSchemaSchema>

export const CurationRuleSchema = z
  .object({
    tags: z
      .array(z.string())
      .meta({ description: 'List of tag values to associate with this curation rule.' })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'Indicates what search queries should be curated' })
      .exactOptional(),
    match: z
      .enum(['exact', 'contains'])
      .meta({
        description:
          'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
      })
      .exactOptional(),
    filter_by: z
      .string()
      .meta({
        description:
          'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
      })
      .exactOptional(),
    synonyms: z
      .boolean()
      .meta({
        description:
          'Also match search queries that match `query` through synonyms. Default: false.\n',
      })
      .exactOptional(),
    stem: z
      .boolean()
      .meta({
        description:
          "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
      })
      .exactOptional(),
    stemming_dictionary: z
      .string()
      .meta({
        description:
          'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurationRule' })

export type CurationRule = z.infer<typeof CurationRuleSchema>

export const CurationIncludeSchema = z
  .object({
    id: z.string().meta({ description: 'document id that should be included' }),
    position: z
      .int()
      .meta({
        description: 'position number where document should be included in the search results',
      }),
  })
  .meta({ ref: 'CurationInclude' })

export type CurationInclude = z.infer<typeof CurationIncludeSchema>

export const CurationExcludeSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'document id that should be excluded from the search results.' }),
  })
  .meta({ ref: 'CurationExclude' })

export type CurationExclude = z.infer<typeof CurationExcludeSchema>

export const CurationItemCreateSchemaSchema = z
  .object({
    rule: CurationRuleSchema,
    includes: z
      .array(CurationIncludeSchema)
      .meta({
        description:
          'List of document `id`s that should be included in the search results with their corresponding `position`s.',
      })
      .exactOptional(),
    excludes: z
      .array(CurationExcludeSchema)
      .meta({
        description: 'List of document `id`s that should be excluded from the search results.',
      })
      .exactOptional(),
    filter_by: z
      .string()
      .meta({
        description:
          'A filter by clause that is applied to any search query that matches the curation rule.\n',
      })
      .exactOptional(),
    remove_matched_tokens: z
      .boolean()
      .meta({
        description:
          "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
      })
      .exactOptional(),
    metadata: z
      .object({})
      .meta({
        description:
          'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
      })
      .exactOptional(),
    sort_by: z
      .string()
      .meta({
        description:
          'A sort by clause that is applied to any search query that matches the curation rule.\n',
      })
      .exactOptional(),
    replace_query: z
      .string()
      .meta({
        description:
          'Replaces the current search query with this value, when the search query matches the curation rule.\n',
      })
      .exactOptional(),
    filter_curated_hits: z
      .boolean()
      .meta({
        description:
          'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
      })
      .exactOptional(),
    effective_from_ts: z
      .int()
      .meta({
        description:
          'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
      })
      .exactOptional(),
    effective_to_ts: z
      .int()
      .meta({
        description:
          'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
      })
      .exactOptional(),
    stop_processing: z
      .boolean()
      .meta({
        description:
          'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the curation item' }).exactOptional(),
    diversity: z
      .object({
        similarity_metric: z
          .array(
            z.object({
              field: z.string().meta({ description: 'The field to compare.' }),
              method: z
                .enum(['equality', 'jaccard', 'vector_distance'])
                .meta({ description: "How the field's values are compared (case-insensitive)." }),
              weight: z
                .number()
                .meta({
                  description: 'Weight of this measure in the combined similarity. Default: 1.',
                })
                .exactOptional(),
            }),
          )
          .min(1)
          .meta({
            description: 'The measures that are combined to score how similar two hits are.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurationItemCreateSchema' })

export type CurationItemCreateSchema = z.infer<typeof CurationItemCreateSchemaSchema>

export const CurationItemSchemaSchema = z
  .intersection(CurationItemCreateSchemaSchema, z.object({ id: z.string() }))
  .meta({ ref: 'CurationItemSchema' })

export type CurationItemSchema = z.infer<typeof CurationItemSchemaSchema>

export const CurationSetCreateSchemaSchema = z
  .object({
    items: z.array(CurationItemCreateSchemaSchema).meta({ description: 'Array of curation items' }),
    description: z
      .string()
      .meta({ description: 'Optional description for the curation set' })
      .exactOptional(),
  })
  .meta({ ref: 'CurationSetCreateSchema' })

export type CurationSetCreateSchema = z.infer<typeof CurationSetCreateSchemaSchema>

export const CurationSetSchemaSchema = z
  .intersection(CurationSetCreateSchemaSchema, z.object({ name: z.string() }))
  .meta({ ref: 'CurationSetSchema' })

export type CurationSetSchema = z.infer<typeof CurationSetSchemaSchema>

export const CurationSetDeleteSchemaSchema = z
  .object({ name: z.string().meta({ description: 'Name of the deleted curation set' }) })
  .meta({ ref: 'CurationSetDeleteSchema' })

export type CurationSetDeleteSchema = z.infer<typeof CurationSetDeleteSchemaSchema>

export const CurationItemDeleteSchemaSchema = z
  .object({ id: z.string().meta({ description: 'ID of the deleted curation item' }) })
  .meta({ ref: 'CurationItemDeleteSchema' })

export type CurationItemDeleteSchema = z.infer<typeof CurationItemDeleteSchemaSchema>

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'X-TYPESENSE-API-KEY',
  in: 'header',
}

import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FieldSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['company_name'] })),
  type: v.pipe(v.string(), v.metadata({ examples: ['string'] })),
  optional: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  facet: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  index: v.pipe(v.optional(v.boolean(), true), v.metadata({ examples: [true] })),
  locale: v.optional(v.pipe(v.string(), v.metadata({ examples: ['el'] }))),
  sort: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  infix: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
      ),
    ),
  ),
  async_reference: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
      ),
    ),
  ),
  cascade_delete: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
      ),
    ),
  ),
  num_dim: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [256] }))),
  hnsw_params: v.optional(
    v.pipe(
      v.partial(
        v.object({
          ef_construction: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Size of the candidate list while building the index. Default: 200.'),
          ),
          M: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Number of connections each node keeps in the index. Default: 16.'),
          ),
        }),
      ),
      v.description('Parameters of the HNSW index built for a vector field.'),
    ),
  ),
  drop: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  store: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to false, the field value will not be stored on disk. Default: true.\n',
      ),
    ),
  ),
  vec_dist: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
      ),
    ),
  ),
  range_index: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
      ),
    ),
  ),
  stem: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Values are stemmed before indexing in-memory. Default: false.\n'),
    ),
  ),
  stem_dictionary: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the stemming dictionary to use for this field'),
      v.metadata({ examples: ['irregular-plurals'] }),
    ),
  ),
  truncate_len: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
      ),
    ),
  ),
  token_separators: v.pipe(
    v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
    v.description(
      'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    ),
  ),
  symbols_to_index: v.pipe(
    v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
    v.description('List of symbols or special characters to be indexed.\n'),
  ),
  embed: v.optional(
    v.object({
      from: v.array(v.string()),
      model_config: v.object({
        model_name: v.string(),
        api_key: v.optional(v.string()),
        url: v.optional(v.string()),
        access_token: v.optional(v.string()),
        refresh_token: v.optional(v.string()),
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        project_id: v.optional(v.string()),
        region: v.optional(
          v.pipe(
            v.string(),
            v.description('GCP region of the Vertex AI model. Default: `us-central1`.'),
          ),
        ),
        service_account: v.optional(
          v.pipe(
            v.object({
              client_email: v.string(),
              private_key: v.string(),
              token_uri: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Default: `https://oauth2.googleapis.com/token`.'),
                ),
              ),
            }),
            v.description(
              'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
            ),
          ),
        ),
        document_task: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
            ),
          ),
        ),
        query_task: v.optional(
          v.pipe(
            v.string(),
            v.description('GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.'),
          ),
        ),
        indexing_prefix: v.optional(v.string()),
        query_prefix: v.optional(v.string()),
      }),
    }),
  ),
})

export type Field = v.InferOutput<typeof FieldSchema>

export const VoiceQueryModelCollectionConfigSchema = v.pipe(
  v.partial(
    v.object({ model_name: v.pipe(v.string(), v.metadata({ examples: ['ts/whisper/base.en'] })) }),
  ),
  v.description('Configuration for the voice query model\n'),
)

export type VoiceQueryModelCollectionConfig = v.InferOutput<
  typeof VoiceQueryModelCollectionConfigSchema
>

export const CollectionSchemaSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the collection'),
    v.metadata({ examples: ['companies'] }),
  ),
  fields: v.pipe(
    v.array(FieldSchema),
    v.description('A list of fields for querying, filtering and faceting'),
    v.metadata({
      examples: [
        [
          { name: 'num_employees', type: 'int32', facet: false },
          { name: 'company_name', type: 'string', facet: false },
          { name: 'country', type: 'string', facet: true },
        ],
      ],
    }),
  ),
  default_sorting_field: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
    ),
    v.metadata({ examples: ['num_employees'] }),
  ),
  token_separators: v.pipe(
    v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
    v.description(
      'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    ),
  ),
  synonym_sets: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['synonym_set_1'] }))),
      v.description('List of synonym set names to associate with this collection'),
    ),
  ),
  enable_nested_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
    ),
    v.metadata({ examples: [true] }),
  ),
  symbols_to_index: v.pipe(
    v.optional(v.array(v.pipe(v.string(), v.codePoints(1))), []),
    v.description('List of symbols or special characters to be indexed.\n'),
  ),
  curation_sets: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('List of curation set names to associate with this collection'),
    ),
  ),
  voice_query_model: v.optional(VoiceQueryModelCollectionConfigSchema),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Optional details about the collection, e.g., when it was created, who created it etc.\n',
      ),
    ),
  ),
})

export type CollectionSchema = v.InferOutput<typeof CollectionSchemaSchema>

export const CollectionUpdateSchemaSchema = v.pipe(
  v.partial(
    v.looseObject({
      fields: v.pipe(
        v.array(FieldSchema),
        v.description('A list of fields for querying, filtering and faceting'),
        v.metadata({
          examples: [
            [
              { name: 'company_name', type: 'string', facet: false },
              { name: 'num_employees', type: 'int32', facet: false },
              { name: 'country', type: 'string', facet: true },
            ],
          ],
        }),
      ),
      synonym_sets: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['synonym_set_1'] }))),
        v.description('List of synonym set names to associate with this collection'),
      ),
      curation_sets: v.pipe(
        v.array(v.string()),
        v.description('List of curation set names to associate with this collection'),
      ),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        ),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type CollectionUpdateSchema = v.InferOutput<typeof CollectionUpdateSchemaSchema>

export const CollectionResponseSchema = v.intersect([
  CollectionSchemaSchema,
  v.object({
    num_documents: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of documents in the collection'),
      v.metadata({ readOnly: true }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Timestamp of when the collection was created (Unix epoch in seconds)'),
      v.metadata({ readOnly: true }),
    ),
  }),
])

export type CollectionResponse = v.InferOutput<typeof CollectionResponseSchema>

export const CollectionAliasSchemaSchema = v.object({
  collection_name: v.pipe(
    v.string(),
    v.description('Name of the collection you wish to map the alias to'),
  ),
})

export type CollectionAliasSchema = v.InferOutput<typeof CollectionAliasSchemaSchema>

export const CollectionAliasSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the collection alias'),
    v.metadata({ readOnly: true }),
  ),
  collection_name: v.pipe(v.string(), v.description('Name of the collection the alias mapped to')),
})

export type CollectionAlias = v.InferOutput<typeof CollectionAliasSchema>

export const CollectionAliasesResponseSchema = v.object({ aliases: v.array(CollectionAliasSchema) })

export type CollectionAliasesResponse = v.InferOutput<typeof CollectionAliasesResponseSchema>

export const FacetCountsSchema = v.partial(
  v.object({
    counts: v.array(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          highlighted: v.string(),
          value: v.string(),
          parent: v.object({}),
        }),
      ),
    ),
    field_name: v.string(),
    sampled: v.boolean(),
    stats: v.partial(
      v.object({
        max: v.number(),
        min: v.number(),
        sum: v.number(),
        total_values: v.pipe(v.number(), v.integer()),
        avg: v.number(),
      }),
    ),
  }),
)

export type FacetCounts = v.InferOutput<typeof FacetCountsSchema>

export const SearchHighlightSchema = v.partial(
  v.object({
    field: v.pipe(v.string(), v.metadata({ examples: ['company_name'] })),
    snippet: v.pipe(
      v.string(),
      v.description('Present only for (non-array) string fields'),
      v.metadata({ examples: ['<mark>Stark</mark> Industries'] }),
    ),
    snippets: v.pipe(
      v.array(v.string()),
      v.description('Present only for (array) string[] fields'),
      v.metadata({ examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'Full field value with highlighting, present only for (non-array) string fields',
      ),
      v.metadata({
        examples: ['<mark>Stark</mark> Industries is a major supplier of space equipment.'],
      }),
    ),
    values: v.pipe(
      v.array(v.string()),
      v.description('Full field value with highlighting, present only for (array) string[] fields'),
      v.metadata({ examples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']] }),
    ),
    indices: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description(
        'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
      ),
      v.metadata({ examples: [1] }),
    ),
    matched_tokens: v.array(v.object({})),
  }),
)

export type SearchHighlight = v.InferOutput<typeof SearchHighlightSchema>

export const SearchResultHitSchema = v.pipe(
  v.partial(
    v.object({
      highlights: v.pipe(
        v.array(SearchHighlightSchema),
        v.description('(Deprecated) Contains highlighted portions of the search fields'),
      ),
      highlight: v.pipe(v.any(), v.description('Highlighted version of the matching document')),
      document: v.pipe(
        v.record(v.string(), v.object({})),
        v.description('Can be any key-value pair'),
      ),
      text_match: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      text_match_info: v.partial(
        v.object({
          best_field_score: v.string(),
          best_field_weight: v.pipe(v.number(), v.integer()),
          fields_matched: v.pipe(v.number(), v.integer()),
          num_tokens_dropped: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          score: v.string(),
          tokens_matched: v.pipe(v.number(), v.integer()),
          typo_prefix_score: v.pipe(v.number(), v.integer()),
        }),
      ),
      geo_distance_meters: v.pipe(
        v.record(v.string(), v.pipe(v.number(), v.integer())),
        v.description('Can be any key-value pair'),
      ),
      vector_distance: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description("Distance between the query vector and matching document's vector value"),
      ),
      hybrid_search_info: v.pipe(
        v.partial(
          v.object({
            rank_fusion_score: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Combined score from rank fusion of text and vector search'),
            ),
          }),
        ),
        v.description('Information about hybrid search scoring'),
      ),
      search_index: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Returned only for union query response. Indicates the index of the query which this document matched to.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type SearchResultHit = v.InferOutput<typeof SearchResultHitSchema>

export const SearchGroupedHitSchema = v.object({
  found: v.optional(v.pipe(v.number(), v.integer())),
  group_key: v.array(v.any()),
  hits: v.pipe(
    v.array(SearchResultHitSchema),
    v.description('The documents that matched the search query'),
  ),
})

export type SearchGroupedHit = v.InferOutput<typeof SearchGroupedHitSchema>

export const SearchRequestParamsSchema = v.object({
  collection_name: v.string(),
  first_q: v.optional(v.string()),
  q: v.string(),
  per_page: v.pipe(v.number(), v.integer()),
  voice_query: v.optional(v.partial(v.object({ transcribed_query: v.string() }))),
})

export type SearchRequestParams = v.InferOutput<typeof SearchRequestParamsSchema>

export const SearchResultConversationSchema = v.object({
  answer: v.string(),
  conversation_history: v.array(v.object({})),
  conversation_id: v.string(),
  query: v.string(),
})

export type SearchResultConversation = v.InferOutput<typeof SearchResultConversationSchema>

export const SearchResultSchema = v.partial(
  v.object({
    facet_counts: v.array(FacetCountsSchema),
    found: v.pipe(v.pipe(v.number(), v.integer()), v.description('The number of documents found')),
    found_docs: v.pipe(v.number(), v.integer()),
    search_time_ms: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of milliseconds the search took'),
    ),
    out_of: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of documents in the collection'),
    ),
    search_cutoff: v.pipe(v.boolean(), v.description('Whether the search was cut off')),
    page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The search result page number')),
    grouped_hits: v.array(SearchGroupedHitSchema),
    hits: v.pipe(
      v.array(SearchResultHitSchema),
      v.description('The documents that matched the search query'),
    ),
    request_params: SearchRequestParamsSchema,
    conversation: SearchResultConversationSchema,
    union_request_params: v.pipe(
      v.array(SearchRequestParamsSchema),
      v.description('Returned only for union query response.'),
    ),
    metadata: v.pipe(
      v.any(),
      v.description('Custom JSON object that can be returned in the search response'),
    ),
  }),
)

export type SearchResult = v.InferOutput<typeof SearchResultSchema>

export const SearchSynonymSchemaSchema = v.object({
  root: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
      ),
    ),
  ),
  synonyms: v.pipe(
    v.array(v.string()),
    v.description('Array of words that should be considered as synonyms.'),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description('Locale for the synonym, leave blank to use the standard tokenizer.'),
    ),
  ),
  symbols_to_index: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
      ),
    ),
  ),
})

export type SearchSynonymSchema = v.InferOutput<typeof SearchSynonymSchemaSchema>

export const SearchSynonymSchema = v.intersect([
  SearchSynonymSchemaSchema,
  v.object({ id: v.pipe(v.string(), v.metadata({ readOnly: true })) }),
])

export type SearchSynonym = v.InferOutput<typeof SearchSynonymSchema>

export const SearchSynonymDeleteResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('The id of the synonym that was deleted')),
})

export type SearchSynonymDeleteResponse = v.InferOutput<typeof SearchSynonymDeleteResponseSchema>

export const SearchSynonymsResponseSchema = v.object({ synonyms: v.array(SearchSynonymSchema) })

export type SearchSynonymsResponse = v.InferOutput<typeof SearchSynonymsResponseSchema>

export const HealthStatusSchema = v.object({ ok: v.boolean() })

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const SchemaChangeStatusSchema = v.partial(
  v.object({
    collection: v.pipe(v.string(), v.description('Name of the collection being modified')),
    validated_docs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of documents that have been validated'),
    ),
    altered_docs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of documents that have been altered'),
    ),
  }),
)

export type SchemaChangeStatus = v.InferOutput<typeof SchemaChangeStatusSchema>

export const SuccessStatusSchema = v.object({ success: v.boolean() })

export type SuccessStatus = v.InferOutput<typeof SuccessStatusSchema>

export const ApiResponseSchema = v.object({ message: v.string() })

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const ApiKeySchemaSchema = v.object({
  value: v.optional(v.string()),
  description: v.string(),
  actions: v.array(v.string()),
  collections: v.array(v.string()),
  expires_at: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  autodelete: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
      ),
    ),
  ),
})

export type ApiKeySchema = v.InferOutput<typeof ApiKeySchemaSchema>

export const ApiKeySchema = v.intersect([
  ApiKeySchemaSchema,
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ readOnly: true }),
      ),
      value_prefix: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
])

export type ApiKey = v.InferOutput<typeof ApiKeySchema>

export const ApiKeyDeleteResponseSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The id of the API key that was deleted'),
  ),
})

export type ApiKeyDeleteResponse = v.InferOutput<typeof ApiKeyDeleteResponseSchema>

export const ApiKeysResponseSchema = v.object({ keys: v.array(ApiKeySchema) })

export type ApiKeysResponse = v.InferOutput<typeof ApiKeysResponseSchema>

export const MultiSearchResultItemSchema = v.intersect([
  SearchResultSchema,
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('HTTP error code'),
      ),
      error: v.pipe(v.string(), v.description('Error description')),
    }),
  ),
])

export type MultiSearchResultItem = v.InferOutput<typeof MultiSearchResultItemSchema>

export const MultiSearchResultSchema = v.object({
  results: v.array(MultiSearchResultItemSchema),
  conversation: v.optional(SearchResultConversationSchema),
})

export type MultiSearchResult = v.InferOutput<typeof MultiSearchResultSchema>

export const DropTokensModeSchema = v.pipe(
  v.picklist(['right_to_left', 'left_to_right', 'both_sides:3']),
  v.description(
    'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
  ),
)

export type DropTokensMode = v.InferOutput<typeof DropTokensModeSchema>

export const SearchParametersSchema = v.object({
  q: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      ),
    ),
  ),
  query_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      ),
    ),
  ),
  validate_field_names: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      ),
    ),
  ),
  nl_query: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether to use natural language processing to parse the query.'),
    ),
  ),
  nl_model_id: v.optional(
    v.pipe(v.string(), v.description('The ID of the natural language model to use.')),
  ),
  nl_query_prompt_cache_ttl: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      ),
    ),
  ),
  query_by_weights: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      ),
    ),
  ),
  text_match_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      ),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      ),
    ),
  ),
  infix: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      ),
    ),
  ),
  max_extra_prefix: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      ),
    ),
  ),
  max_extra_suffix: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      ),
    ),
  ),
  filter_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
      ),
      v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
    ),
  ),
  enable_lazy_filter: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      ),
    ),
  ),
  max_filter_by_candidates: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      ),
    ),
  ),
  sort_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
      ),
      v.metadata({ examples: ['num_employees:desc'] }),
    ),
  ),
  facet_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      ),
    ),
  ),
  max_facet_values: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of facet values to be returned.'),
    ),
  ),
  facet_query: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      ),
    ),
  ),
  facet_query_num_typos: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Controls the fuzziness of the facet query filter. Default: 2.\n'),
    ),
  ),
  num_typos: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      ),
    ),
  ),
  page: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Results from this specific page number would be fetched.'),
    ),
  ),
  per_page: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of results to fetch per page. Default: 10'),
    ),
  ),
  limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      ),
    ),
  ),
  offset: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      ),
    ),
  ),
  group_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      ),
    ),
  ),
  group_limit: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      ),
    ),
  ),
  group_missing_values: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      ),
    ),
  ),
  group_max_candidates: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      ),
    ),
  ),
  include_fields: v.optional(
    v.pipe(
      v.string(),
      v.description('List of fields from the document to include in the search result'),
    ),
  ),
  exclude_fields: v.optional(
    v.pipe(
      v.string(),
      v.description('List of fields from the document to exclude in the search result'),
    ),
  ),
  highlight_full_fields: v.optional(
    v.pipe(
      v.string(),
      v.description('List of fields which should be highlighted fully without snippeting'),
    ),
  ),
  highlight_affix_num_tokens: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      ),
    ),
  ),
  highlight_start_tag: v.optional(
    v.pipe(
      v.string(),
      v.description('The start tag used for the highlighted snippets. Default: `<mark>`\n'),
    ),
  ),
  highlight_end_tag: v.optional(
    v.pipe(
      v.string(),
      v.description('The end tag used for the highlighted snippets. Default: `</mark>`\n'),
    ),
  ),
  enable_highlight_v1: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
    ),
  ),
  enable_analytics: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
    ),
  ),
  analytics_tag: v.optional(
    v.pipe(
      v.string(),
      v.description('A tag recorded with the analytics events this search query generates.\n'),
    ),
  ),
  snippet_threshold: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      ),
    ),
  ),
  synonym_sets: v.optional(
    v.pipe(
      v.string(),
      v.description('List of synonym set names to associate with this search query'),
      v.metadata({ examples: ['synonym_set_1,synonym_set_2'] }),
    ),
  ),
  drop_tokens_threshold: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      ),
    ),
  ),
  drop_tokens_mode: v.optional(DropTokensModeSchema),
  typo_tokens_threshold: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      ),
    ),
  ),
  enable_typos_for_alpha_numerical_tokens: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      ),
    ),
  ),
  filter_curated_hits: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      ),
    ),
  ),
  enable_synonyms: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      ),
    ),
  ),
  synonym_prefix: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Allow synonym resolution on word prefixes in the query. Default: false\n'),
    ),
  ),
  demote_synonym_match: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      ),
    ),
  ),
  synonym_num_typos: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Allow synonym resolution on typo-corrected words in the query. Default: 0\n'),
    ),
  ),
  pinned_hits: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      ),
    ),
  ),
  hidden_hits: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      ),
    ),
  ),
  curation_tags: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comma separated list of tags to trigger the curations rules that match the tags.',
      ),
    ),
  ),
  highlight_fields: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A list of custom fields that must be highlighted even if you don't query for them\n",
      ),
    ),
  ),
  rerank_hybrid_matches: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
    ),
  ),
  split_join_tokens: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      ),
    ),
  ),
  pre_segmented_query: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
      ),
    ),
  ),
  preset: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      ),
    ),
  ),
  enable_curations: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
    ),
  ),
  prioritize_exact_match: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Set this parameter to true to ensure that an exact match is ranked above the others\n',
    ),
  ),
  max_candidates: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Control the number of words that Typesense considers for typo and prefix searching.\n',
      ),
    ),
  ),
  prioritize_token_position: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
    ),
  ),
  prioritize_num_matching_fields: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
    ),
  ),
  enable_typos_for_numerical_tokens: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Make Typesense disable typos for numerical tokens.\n'),
  ),
  exhaustive_search: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      ),
    ),
  ),
  search_cutoff_ms: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      ),
    ),
  ),
  limit_hits: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      ),
    ),
  ),
  use_cache: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Enable server side caching of search query results. By default, caching is disabled.\n',
      ),
    ),
  ),
  cache_ttl: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      ),
    ),
  ),
  min_len_1typo: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      ),
    ),
  ),
  min_len_2typo: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      ),
    ),
  ),
  vector_query: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      ),
    ),
  ),
  remote_embedding_timeout_ms: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timeout (in milliseconds) for fetching remote embeddings.\n'),
    ),
  ),
  remote_embedding_num_tries: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of times to retry fetching remote embeddings.\n'),
    ),
  ),
  facet_strategy: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      ),
    ),
  ),
  stopwords: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      ),
    ),
  ),
  facet_return_parent: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      ),
    ),
  ),
  facet_sample_percent: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      ),
    ),
  ),
  facet_sample_threshold: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      ),
    ),
  ),
  facet_sample_slope: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      ),
    ),
  ),
  voice_query: v.optional(
    v.pipe(
      v.string(),
      v.description('The base64 encoded audio file in 16 khz 16-bit WAV format.\n'),
    ),
  ),
  conversation: v.optional(v.pipe(v.boolean(), v.description('Enable conversational search.\n'))),
  conversation_model_id: v.optional(
    v.pipe(v.string(), v.description('The Id of Conversation Model to be used.\n')),
  ),
  conversation_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      ),
    ),
  ),
  diversity_lambda: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      ),
    ),
  ),
})

export type SearchParameters = v.InferOutput<typeof SearchParametersSchema>

export const MultiSearchParametersSchema = v.pipe(
  v.object({
    q: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
        ),
      ),
    ),
    query_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
        ),
      ),
    ),
    nl_query: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to use natural language processing to parse the query.'),
      ),
    ),
    nl_model_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the natural language model to use.')),
    ),
    nl_query_prompt_cache_ttl: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
        ),
      ),
    ),
    query_by_weights: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
        ),
      ),
    ),
    text_match_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
        ),
      ),
    ),
    prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
        ),
      ),
    ),
    infix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
        ),
      ),
    ),
    max_extra_prefix: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
        ),
      ),
    ),
    max_extra_suffix: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
        ),
      ),
    ),
    filter_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
        ),
        v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
      ),
    ),
    enable_lazy_filter: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
        ),
      ),
    ),
    max_filter_by_candidates: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
        ),
      ),
    ),
    sort_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
        ),
      ),
    ),
    facet_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
        ),
      ),
    ),
    max_facet_values: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of facet values to be returned.'),
      ),
    ),
    facet_query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
        ),
      ),
    ),
    facet_query_num_typos: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Controls the fuzziness of the facet query filter. Default: 2.\n'),
      ),
    ),
    num_typos: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
        ),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Results from this specific page number would be fetched.'),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results to fetch per page. Default: 10'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
        ),
      ),
    ),
    offset: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
        ),
      ),
    ),
    group_by: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
        ),
      ),
    ),
    group_limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
        ),
      ),
    ),
    group_missing_values: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
        ),
      ),
    ),
    group_max_candidates: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
        ),
      ),
    ),
    include_fields: v.optional(
      v.pipe(
        v.string(),
        v.description('List of fields from the document to include in the search result'),
      ),
    ),
    exclude_fields: v.optional(
      v.pipe(
        v.string(),
        v.description('List of fields from the document to exclude in the search result'),
      ),
    ),
    highlight_full_fields: v.optional(
      v.pipe(
        v.string(),
        v.description('List of fields which should be highlighted fully without snippeting'),
      ),
    ),
    highlight_affix_num_tokens: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
        ),
      ),
    ),
    highlight_start_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('The start tag used for the highlighted snippets. Default: `<mark>`\n'),
      ),
    ),
    highlight_end_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('The end tag used for the highlighted snippets. Default: `</mark>`\n'),
      ),
    ),
    enable_highlight_v1: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
      ),
    ),
    snippet_threshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
        ),
      ),
    ),
    drop_tokens_threshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
        ),
      ),
    ),
    drop_tokens_mode: v.optional(DropTokensModeSchema),
    typo_tokens_threshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
        ),
      ),
    ),
    enable_typos_for_alpha_numerical_tokens: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
        ),
      ),
    ),
    filter_curated_hits: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
        ),
      ),
    ),
    enable_synonyms: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
        ),
      ),
    ),
    synonym_sets: v.optional(
      v.pipe(
        v.string(),
        v.description('List of synonym set names to associate with this search query'),
        v.metadata({ examples: ['synonym_set_1,synonym_set_2'] }),
      ),
    ),
    enable_analytics: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
      ),
    ),
    analytics_tag: v.optional(
      v.pipe(
        v.string(),
        v.description('A tag recorded with the analytics events this search query generates.\n'),
      ),
    ),
    synonym_prefix: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Allow synonym resolution on word prefixes in the query. Default: false\n'),
      ),
    ),
    demote_synonym_match: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
        ),
      ),
    ),
    synonym_num_typos: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
        ),
      ),
    ),
    pinned_hits: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
      ),
    ),
    hidden_hits: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
        ),
      ),
    ),
    curation_tags: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Comma separated list of tags to trigger the curations rules that match the tags.',
        ),
      ),
    ),
    highlight_fields: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "A list of custom fields that must be highlighted even if you don't query for them\n",
        ),
      ),
    ),
    rerank_hybrid_matches: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
      ),
    ),
    split_join_tokens: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
        ),
      ),
    ),
    pre_segmented_query: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
      ),
    ),
    preset: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
        ),
      ),
    ),
    enable_curations: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
      ),
    ),
    prioritize_exact_match: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Set this parameter to true to ensure that an exact match is ranked above the others\n',
      ),
    ),
    max_candidates: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
        ),
      ),
    ),
    prioritize_token_position: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
      ),
    ),
    prioritize_num_matching_fields: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
      ),
    ),
    enable_typos_for_numerical_tokens: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Make Typesense disable typos for numerical tokens.\n'),
    ),
    exhaustive_search: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
        ),
      ),
    ),
    search_cutoff_ms: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
        ),
      ),
    ),
    limit_hits: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
        ),
      ),
    ),
    use_cache: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Enable server side caching of search query results. By default, caching is disabled.\n',
        ),
      ),
    ),
    cache_ttl: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
        ),
      ),
    ),
    min_len_1typo: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
        ),
      ),
    ),
    min_len_2typo: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
        ),
      ),
    ),
    vector_query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
        ),
      ),
    ),
    remote_embedding_timeout_ms: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timeout (in milliseconds) for fetching remote embeddings.\n'),
      ),
    ),
    remote_embedding_num_tries: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of times to retry fetching remote embeddings.\n'),
      ),
    ),
    facet_strategy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
        ),
      ),
    ),
    stopwords: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
        ),
      ),
    ),
    facet_return_parent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
        ),
      ),
    ),
    facet_sample_percent: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
        ),
      ),
    ),
    facet_sample_threshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
        ),
      ),
    ),
    facet_sample_slope: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
        ),
      ),
    ),
    voice_query: v.optional(
      v.pipe(
        v.string(),
        v.description('The base64 encoded audio file in 16 khz 16-bit WAV format.\n'),
      ),
    ),
    conversation: v.optional(v.pipe(v.boolean(), v.description('Enable conversational search.\n'))),
    conversation_model_id: v.optional(
      v.pipe(v.string(), v.description('The Id of Conversation Model to be used.\n')),
    ),
    conversation_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
        ),
      ),
    ),
    conversation_stream: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
        ),
      ),
    ),
    collection: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
        ),
      ),
    ),
    limit_multi_searches: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
        ),
      ),
    ),
    validate_field_names: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
        ),
      ),
    ),
    diversity_lambda: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
        ),
      ),
    ),
  }),
  v.description('Parameters for the multi search API.\n'),
)

export type MultiSearchParameters = v.InferOutput<typeof MultiSearchParametersSchema>

export const MultiSearchCollectionParametersSchema = v.intersect([
  MultiSearchParametersSchema,
  v.partial(
    v.object({
      'x-typesense-api-key': v.pipe(
        v.string(),
        v.description('A separate search API key for each search within a multi_search request'),
      ),
    }),
  ),
])

export type MultiSearchCollectionParameters = v.InferOutput<
  typeof MultiSearchCollectionParametersSchema
>

export const MultiSearchSearchesParameterSchema = v.object({
  union: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When true, merges the search results from each search query into a single ordered set of hits.',
    ),
  ),
  remove_duplicates: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
    ),
  ),
  searches: v.array(MultiSearchCollectionParametersSchema),
})

export type MultiSearchSearchesParameter = v.InferOutput<typeof MultiSearchSearchesParameterSchema>

export const AnalyticsEventCreateResponseSchema = v.object({ ok: v.boolean() })

export type AnalyticsEventCreateResponse = v.InferOutput<typeof AnalyticsEventCreateResponseSchema>

export const AnalyticsEventSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the analytics rule this event corresponds to')),
  event_type: v.pipe(
    v.string(),
    v.description('Type of event (e.g., click, conversion, query, visit)'),
  ),
  data: v.pipe(
    v.partial(
      v.object({
        user_id: v.string(),
        doc_id: v.string(),
        doc_ids: v.array(v.string()),
        q: v.string(),
        analytics_tag: v.string(),
      }),
    ),
    v.description('Event payload'),
  ),
})

export type AnalyticsEvent = v.InferOutput<typeof AnalyticsEventSchema>

export const AnalyticsEventsResponseSchema = v.object({
  events: v.array(
    v.partial(
      v.object({
        name: v.string(),
        event_type: v.string(),
        collection: v.string(),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_id: v.string(),
        doc_id: v.string(),
        doc_ids: v.array(v.string()),
        query: v.string(),
      }),
    ),
  ),
})

export type AnalyticsEventsResponse = v.InferOutput<typeof AnalyticsEventsResponseSchema>

export const AnalyticsRuleTypeSchema = v.picklist([
  'popular_queries',
  'nohits_queries',
  'counter',
  'log',
])

export type AnalyticsRuleType = v.InferOutput<typeof AnalyticsRuleTypeSchema>

export const AnalyticsRuleCreateSchema = v.object({
  name: v.string(),
  type: AnalyticsRuleTypeSchema,
  collection: v.string(),
  event_type: v.string(),
  rule_tag: v.optional(v.string()),
  params: v.optional(
    v.partial(
      v.object({
        destination_collection: v.string(),
        limit: v.pipe(v.number(), v.integer()),
        capture_search_requests: v.boolean(),
        meta_fields: v.array(v.string()),
        expand_query: v.boolean(),
        counter_field: v.string(),
        weight: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
})

export type AnalyticsRuleCreate = v.InferOutput<typeof AnalyticsRuleCreateSchema>

export const AnalyticsRuleUpdateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      type: AnalyticsRuleTypeSchema,
      collection: v.pipe(
        v.string(),
        v.description("Required when creating the rule. Can't be changed on an existing rule."),
      ),
      event_type: v.pipe(
        v.string(),
        v.description("Required when creating the rule. Can't be changed on an existing rule."),
      ),
      rule_tag: v.string(),
      params: v.partial(
        v.object({
          destination_collection: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          capture_search_requests: v.boolean(),
          meta_fields: v.array(v.string()),
          expand_query: v.boolean(),
          counter_field: v.string(),
          weight: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  ),
  v.description(
    'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
  ),
)

export type AnalyticsRuleUpdate = v.InferOutput<typeof AnalyticsRuleUpdateSchema>

export const AnalyticsRuleSchema = v.intersect([AnalyticsRuleCreateSchema, v.object({})])

export type AnalyticsRule = v.InferOutput<typeof AnalyticsRuleSchema>

export const AnalyticsStatusSchema = v.partial(
  v.object({
    popular_prefix_queries: v.pipe(v.number(), v.integer()),
    nohits_prefix_queries: v.pipe(v.number(), v.integer()),
    log_prefix_queries: v.pipe(v.number(), v.integer()),
    query_log_events: v.pipe(v.number(), v.integer()),
    query_counter_events: v.pipe(v.number(), v.integer()),
    doc_log_events: v.pipe(v.number(), v.integer()),
    doc_counter_events: v.pipe(v.number(), v.integer()),
  }),
)

export type AnalyticsStatus = v.InferOutput<typeof AnalyticsStatusSchema>

export const APIStatsResponseSchema = v.partial(
  v.object({
    delete_latency_ms: v.number(),
    delete_requests_per_second: v.number(),
    import_latency_ms: v.number(),
    import_requests_per_second: v.number(),
    latency_ms: v.object({}),
    overloaded_requests_per_second: v.number(),
    pending_write_batches: v.number(),
    requests_per_second: v.object({}),
    search_latency_ms: v.number(),
    search_requests_per_second: v.number(),
    total_requests_per_second: v.number(),
    write_latency_ms: v.number(),
    write_requests_per_second: v.number(),
  }),
)

export type APIStatsResponse = v.InferOutput<typeof APIStatsResponseSchema>

export const StopwordsSetUpsertSchemaSchema = v.pipe(
  v.object({ stopwords: v.array(v.string()), locale: v.optional(v.string()) }),
  v.metadata({ examples: ['{"stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n'] }),
)

export type StopwordsSetUpsertSchema = v.InferOutput<typeof StopwordsSetUpsertSchemaSchema>

export const StopwordsSetSchemaSchema = v.pipe(
  v.object({ id: v.string(), stopwords: v.array(v.string()), locale: v.optional(v.string()) }),
  v.metadata({
    examples: [
      '{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n',
    ],
  }),
)

export type StopwordsSetSchema = v.InferOutput<typeof StopwordsSetSchemaSchema>

export const StopwordsSetRetrieveSchemaSchema = v.pipe(
  v.object({ stopwords: StopwordsSetSchemaSchema }),
  v.metadata({
    examples: [
      '{"stopwords": {"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}}\n',
    ],
  }),
)

export type StopwordsSetRetrieveSchema = v.InferOutput<typeof StopwordsSetRetrieveSchemaSchema>

export const StopwordsSetsRetrieveAllSchemaSchema = v.pipe(
  v.object({ stopwords: v.array(StopwordsSetSchemaSchema) }),
  v.metadata({
    examples: [
      '{"stopwords": [{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}]}\n',
    ],
  }),
)

export type StopwordsSetsRetrieveAllSchema = v.InferOutput<
  typeof StopwordsSetsRetrieveAllSchemaSchema
>

export const PresetUpsertSchemaSchema = v.object({
  value: v.union([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
})

export type PresetUpsertSchema = v.InferOutput<typeof PresetUpsertSchemaSchema>

export const PresetSchemaSchema = v.intersect([
  PresetUpsertSchemaSchema,
  v.object({ name: v.string() }),
])

export type PresetSchema = v.InferOutput<typeof PresetSchemaSchema>

export const PresetsRetrieveSchemaSchema = v.object({ presets: v.array(PresetSchemaSchema) })

export type PresetsRetrieveSchema = v.InferOutput<typeof PresetsRetrieveSchemaSchema>

export const PresetDeleteSchemaSchema = v.object({ name: v.string() })

export type PresetDeleteSchema = v.InferOutput<typeof PresetDeleteSchemaSchema>

export const DirtyValuesSchema = v.picklist([
  'coerce_or_reject',
  'coerce_or_drop',
  'drop',
  'reject',
])

export type DirtyValues = v.InferOutput<typeof DirtyValuesSchema>

export const IndexActionSchema = v.picklist(['create', 'update', 'upsert', 'emplace'])

export type IndexAction = v.InferOutput<typeof IndexActionSchema>

export const ConversationModelUpdateSchemaSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
      ),
    ),
    model_name: v.pipe(
      v.string(),
      v.description('Name of the LLM model offered by OpenAI, Cloudflare or vLLM'),
    ),
    api_key: v.pipe(v.string(), v.description("The LLM service's API Key")),
    history_collection: v.pipe(
      v.string(),
      v.description('Typesense collection that stores the historical conversations'),
    ),
    account_id: v.pipe(
      v.string(),
      v.description("LLM service's account ID (only applicable for Cloudflare)"),
    ),
    system_prompt: v.pipe(
      v.string(),
      v.description('The system prompt that contains special instructions to the LLM'),
    ),
    ttl: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
      ),
    ),
    max_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
      ),
    ),
    vllm_url: v.pipe(v.string(), v.description('URL of vLLM service')),
    openai_url: v.pipe(
      v.string(),
      v.description(
        'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
      ),
    ),
    openai_path: v.pipe(
      v.string(),
      v.description(
        'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.'),
    ),
  }),
)

export type ConversationModelUpdateSchema = v.InferOutput<
  typeof ConversationModelUpdateSchemaSchema
>

export const ConversationModelCreateSchemaSchema = v.intersect([
  ConversationModelUpdateSchemaSchema,
  v.object({
    model_name: v.pipe(
      v.string(),
      v.description('Name of the LLM model offered by OpenAI, Cloudflare or vLLM'),
    ),
    max_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
      ),
    ),
    history_collection: v.pipe(
      v.string(),
      v.description('Typesense collection that stores the historical conversations'),
    ),
  }),
])

export type ConversationModelCreateSchema = v.InferOutput<
  typeof ConversationModelCreateSchemaSchema
>

export const ConversationModelSchemaSchema = v.intersect([
  ConversationModelCreateSchemaSchema,
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
      ),
    ),
  }),
])

export type ConversationModelSchema = v.InferOutput<typeof ConversationModelSchemaSchema>

export const StemmingDictionarySchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique identifier for the dictionary'),
    v.metadata({ examples: ['irregular-plurals'] }),
  ),
  words: v.pipe(
    v.array(
      v.object({
        word: v.pipe(
          v.string(),
          v.description('The word form to be stemmed'),
          v.metadata({ examples: ['people'] }),
        ),
        root: v.pipe(
          v.string(),
          v.description('The root form of the word'),
          v.metadata({ examples: ['person'] }),
        ),
      }),
    ),
    v.description('List of word mappings in the dictionary'),
  ),
})

export type StemmingDictionary = v.InferOutput<typeof StemmingDictionarySchema>

export const NLSearchModelBaseSchema = v.partial(
  v.object({
    model_name: v.pipe(v.string(), v.description('Name of the NL model to use')),
    api_key: v.pipe(v.string(), v.description('API key for the NL model service')),
    api_url: v.pipe(v.string(), v.description('Custom API URL for the NL model service')),
    url: v.pipe(
      v.string(),
      v.description('Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.'),
    ),
    max_bytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of bytes to process'),
    ),
    temperature: v.pipe(v.number(), v.description('Temperature parameter for the NL model')),
    system_prompt: v.pipe(v.string(), v.description('System prompt for the NL model')),
    top_p: v.pipe(v.number(), v.description('Top-p parameter for the NL model (Google-specific)')),
    top_k: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Top-k parameter for the NL model (Google-specific)'),
    ),
    stop_sequences: v.pipe(
      v.array(v.string()),
      v.description('Stop sequences for the NL model (Google-specific)'),
    ),
    api_version: v.pipe(v.string(), v.description('API version for the NL model service')),
    project_id: v.pipe(v.string(), v.description('Project ID for GCP Vertex AI')),
    access_token: v.pipe(v.string(), v.description('Access token for GCP Vertex AI')),
    refresh_token: v.pipe(v.string(), v.description('Refresh token for GCP Vertex AI')),
    client_id: v.pipe(v.string(), v.description('Client ID for GCP Vertex AI')),
    client_secret: v.pipe(v.string(), v.description('Client secret for GCP Vertex AI')),
    service_account: v.pipe(
      v.object({
        client_email: v.string(),
        private_key: v.string(),
        token_uri: v.optional(
          v.pipe(v.string(), v.description('Default: `https://oauth2.googleapis.com/token`.')),
        ),
      }),
      v.description(
        'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
      ),
    ),
    region: v.pipe(v.string(), v.description('Region for GCP Vertex AI')),
    max_output_tokens: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum output tokens for GCP Vertex AI'),
    ),
    account_id: v.pipe(v.string(), v.description('Account ID for Cloudflare-specific models')),
  }),
)

export type NLSearchModelBase = v.InferOutput<typeof NLSearchModelBaseSchema>

export const NLSearchModelCreateSchemaSchema = v.intersect([
  NLSearchModelBaseSchema,
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('Optional ID for the NL search model')) }),
  ),
])

export type NLSearchModelCreateSchema = v.InferOutput<typeof NLSearchModelCreateSchemaSchema>

export const NLSearchModelSchemaSchema = v.intersect([
  NLSearchModelCreateSchemaSchema,
  v.object({ id: v.pipe(v.string(), v.description('ID of the NL search model')) }),
])

export type NLSearchModelSchema = v.InferOutput<typeof NLSearchModelSchemaSchema>

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export type NLSearchModelUpdateSchema = v.InferOutput<typeof NLSearchModelUpdateSchemaSchema>

export const NLSearchModelDeleteSchemaSchema = v.object({
  id: v.pipe(v.string(), v.description('ID of the deleted NL search model')),
})

export type NLSearchModelDeleteSchema = v.InferOutput<typeof NLSearchModelDeleteSchemaSchema>

export const SynonymItemUpsertSchemaSchema = v.object({
  synonyms: v.pipe(
    v.array(v.string()),
    v.description('Array of words that should be considered as synonyms'),
  ),
  root: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
      ),
    ),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description('Locale for the synonym, leave blank to use the standard tokenizer'),
    ),
  ),
  symbols_to_index: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
      ),
    ),
  ),
})

export type SynonymItemUpsertSchema = v.InferOutput<typeof SynonymItemUpsertSchemaSchema>

export const SynonymItemSchemaSchema = v.intersect([
  v.object({ id: v.pipe(v.string(), v.description('Unique identifier for the synonym item')) }),
  SynonymItemUpsertSchemaSchema,
])

export type SynonymItemSchema = v.InferOutput<typeof SynonymItemSchemaSchema>

export const SynonymSetCreateSchemaSchema = v.object({
  items: v.pipe(v.array(SynonymItemSchemaSchema), v.description('Array of synonym items')),
})

export type SynonymSetCreateSchema = v.InferOutput<typeof SynonymSetCreateSchemaSchema>

export const SynonymSetSchemaSchema = v.intersect([
  SynonymSetCreateSchemaSchema,
  v.object({ name: v.pipe(v.string(), v.description('Name of the synonym set')) }),
])

export type SynonymSetSchema = v.InferOutput<typeof SynonymSetSchemaSchema>

export const SynonymSetsRetrieveSchemaSchema = v.object({
  synonym_sets: v.pipe(v.array(SynonymSetSchemaSchema), v.description('Array of synonym sets')),
})

export type SynonymSetsRetrieveSchema = v.InferOutput<typeof SynonymSetsRetrieveSchemaSchema>

export const SynonymSetDeleteSchemaSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the deleted synonym set')),
})

export type SynonymSetDeleteSchema = v.InferOutput<typeof SynonymSetDeleteSchemaSchema>

export const SynonymItemDeleteSchemaSchema = v.object({
  id: v.pipe(v.string(), v.description('ID of the deleted synonym item')),
})

export type SynonymItemDeleteSchema = v.InferOutput<typeof SynonymItemDeleteSchemaSchema>

export const CurationRuleSchema = v.partial(
  v.object({
    tags: v.pipe(
      v.array(v.string()),
      v.description('List of tag values to associate with this curation rule.'),
    ),
    query: v.pipe(v.string(), v.description('Indicates what search queries should be curated')),
    match: v.pipe(
      v.picklist(['exact', 'contains']),
      v.description(
        'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
      ),
    ),
    filter_by: v.pipe(
      v.string(),
      v.description(
        'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
      ),
    ),
    synonyms: v.pipe(
      v.boolean(),
      v.description(
        'Also match search queries that match `query` through synonyms. Default: false.\n',
      ),
    ),
    stem: v.pipe(
      v.boolean(),
      v.description(
        "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
      ),
    ),
    stemming_dictionary: v.pipe(
      v.string(),
      v.description(
        'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
      ),
    ),
  }),
)

export type CurationRule = v.InferOutput<typeof CurationRuleSchema>

export const CurationIncludeSchema = v.object({
  id: v.pipe(v.string(), v.description('document id that should be included')),
  position: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('position number where document should be included in the search results'),
  ),
})

export type CurationInclude = v.InferOutput<typeof CurationIncludeSchema>

export const CurationExcludeSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('document id that should be excluded from the search results.'),
  ),
})

export type CurationExclude = v.InferOutput<typeof CurationExcludeSchema>

export const CurationItemCreateSchemaSchema = v.object({
  rule: CurationRuleSchema,
  includes: v.optional(
    v.pipe(
      v.array(CurationIncludeSchema),
      v.description(
        'List of document `id`s that should be included in the search results with their corresponding `position`s.',
      ),
    ),
  ),
  excludes: v.optional(
    v.pipe(
      v.array(CurationExcludeSchema),
      v.description('List of document `id`s that should be excluded from the search results.'),
    ),
  ),
  filter_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A filter by clause that is applied to any search query that matches the curation rule.\n',
      ),
    ),
  ),
  remove_matched_tokens: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
      ),
    ),
  ),
  sort_by: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A sort by clause that is applied to any search query that matches the curation rule.\n',
      ),
    ),
  ),
  replace_query: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Replaces the current search query with this value, when the search query matches the curation rule.\n',
      ),
    ),
  ),
  filter_curated_hits: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
      ),
    ),
  ),
  effective_from_ts: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
      ),
    ),
  ),
  effective_to_ts: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
      ),
    ),
  ),
  stop_processing: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
      ),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('ID of the curation item'))),
  diversity: v.optional(
    v.pipe(
      v.partial(
        v.object({
          similarity_metric: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  field: v.pipe(v.string(), v.description('The field to compare.')),
                  method: v.pipe(
                    v.picklist(['equality', 'jaccard', 'vector_distance']),
                    v.description("How the field's values are compared (case-insensitive)."),
                  ),
                  weight: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'Weight of this measure in the combined similarity. Default: 1.',
                      ),
                    ),
                  ),
                }),
              ),
              v.minLength(1),
            ),
            v.description('The measures that are combined to score how similar two hits are.'),
          ),
        }),
      ),
      v.description(
        'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
      ),
    ),
  ),
})

export type CurationItemCreateSchema = v.InferOutput<typeof CurationItemCreateSchemaSchema>

export const CurationItemSchemaSchema = v.intersect([
  CurationItemCreateSchemaSchema,
  v.object({ id: v.string() }),
])

export type CurationItemSchema = v.InferOutput<typeof CurationItemSchemaSchema>

export const CurationSetCreateSchemaSchema = v.object({
  items: v.pipe(v.array(CurationItemCreateSchemaSchema), v.description('Array of curation items')),
  description: v.optional(
    v.pipe(v.string(), v.description('Optional description for the curation set')),
  ),
})

export type CurationSetCreateSchema = v.InferOutput<typeof CurationSetCreateSchemaSchema>

export const CurationSetSchemaSchema = v.intersect([
  CurationSetCreateSchemaSchema,
  v.object({ name: v.string() }),
])

export type CurationSetSchema = v.InferOutput<typeof CurationSetSchemaSchema>

export const CurationSetDeleteSchemaSchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the deleted curation set')),
})

export type CurationSetDeleteSchema = v.InferOutput<typeof CurationSetDeleteSchemaSchema>

export const CurationItemDeleteSchemaSchema = v.object({
  id: v.pipe(v.string(), v.description('ID of the deleted curation item')),
})

export type CurationItemDeleteSchema = v.InferOutput<typeof CurationItemDeleteSchemaSchema>

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'X-TYPESENSE-API-KEY',
  in: 'header',
}

export const getCollectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      getCollectionsParameters: v.partial(
        v.object({
          exclude_fields: v.pipe(
            v.string(),
            v.description(
              'Comma-separated list of fields from the collection to exclude from the response',
            ),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of collections to fetch. Default: returns all collections.\n'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Identifies the starting point to return collections when paginating.'),
          ),
        }),
      ),
    }),
  ),
  response: v.array(CollectionResponseSchema),
})

export const postCollectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      src_name: v.string(),
      copy_documents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: CollectionSchemaSchema,
  response: CollectionResponseSchema,
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  response: CollectionResponseSchema,
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      compact_store: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CollectionResponseSchema,
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  json: CollectionUpdateSchemaSchema,
  response: CollectionUpdateSchemaSchema,
})

export const postCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      action: v.pipe(IndexActionSchema, v.metadata({ examples: ['upsert'] })),
      dirty_values: DirtyValuesSchema,
      remote_embedding_timeout_ms: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      remote_embedding_num_tries: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: v.pipe(v.object({}), v.description('Can be any key-value pair')),
  response: v.pipe(v.object({}), v.description('Can be any key-value pair')),
})

export const deleteCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      deleteDocumentsParameters: v.object({
        filter_by: v.pipe(
          v.string(),
          v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
        ),
        batch_size: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
            ),
          ),
        ),
        ignore_not_found: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        truncate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When true, removes all documents from the collection while preserving the collection and its schema.',
            ),
          ),
        ),
      }),
    }),
  ),
  response: v.object({ num_deleted: v.pipe(v.number(), v.integer()) }),
})

export const patchCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      updateDocumentsParameters: v.partial(
        v.object({
          filter_by: v.pipe(
            v.string(),
            v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
          ),
        }),
      ),
    }),
  ),
  json: v.pipe(v.object({}), v.description('Can be any key-value pair')),
  response: v.object({
    num_updated: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of documents that have been updated'),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getCollectionsCollectionNameDocumentsSearchHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.object({
    searchParameters: v.object({
      q: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
          ),
        ),
      ),
      query_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
          ),
        ),
      ),
      validate_field_names: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
          ),
        ),
      ),
      nl_query: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to use natural language processing to parse the query.'),
        ),
      ),
      nl_model_id: v.optional(
        v.pipe(v.string(), v.description('The ID of the natural language model to use.')),
      ),
      nl_query_prompt_cache_ttl: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
          ),
        ),
      ),
      query_by_weights: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
          ),
        ),
      ),
      text_match_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
          ),
        ),
      ),
      prefix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
          ),
        ),
      ),
      infix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
          ),
        ),
      ),
      max_extra_prefix: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        ),
      ),
      max_extra_suffix: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
          ),
        ),
      ),
      filter_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
          ),
          v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
        ),
      ),
      enable_lazy_filter: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
          ),
        ),
      ),
      max_filter_by_candidates: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
          ),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
          ),
          v.metadata({ examples: ['num_employees:desc'] }),
        ),
      ),
      facet_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
          ),
        ),
      ),
      max_facet_values: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Maximum number of facet values to be returned.'),
        ),
      ),
      facet_query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
          ),
        ),
      ),
      facet_query_num_typos: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Controls the fuzziness of the facet query filter. Default: 2.\n'),
        ),
      ),
      num_typos: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Results from this specific page number would be fetched.'),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Number of results to fetch per page. Default: 10'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
          ),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
          ),
        ),
      ),
      group_by: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
          ),
        ),
      ),
      group_limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
          ),
        ),
      ),
      group_missing_values: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
          ),
        ),
      ),
      group_max_candidates: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
          ),
        ),
      ),
      include_fields: v.optional(
        v.pipe(
          v.string(),
          v.description('List of fields from the document to include in the search result'),
        ),
      ),
      exclude_fields: v.optional(
        v.pipe(
          v.string(),
          v.description('List of fields from the document to exclude in the search result'),
        ),
      ),
      highlight_full_fields: v.optional(
        v.pipe(
          v.string(),
          v.description('List of fields which should be highlighted fully without snippeting'),
        ),
      ),
      highlight_affix_num_tokens: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
          ),
        ),
      ),
      highlight_start_tag: v.optional(
        v.pipe(
          v.string(),
          v.description('The start tag used for the highlighted snippets. Default: `<mark>`\n'),
        ),
      ),
      highlight_end_tag: v.optional(
        v.pipe(
          v.string(),
          v.description('The end tag used for the highlighted snippets. Default: `</mark>`\n'),
        ),
      ),
      enable_highlight_v1: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
        ),
      ),
      enable_analytics: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
        ),
      ),
      analytics_tag: v.optional(
        v.pipe(
          v.string(),
          v.description('A tag recorded with the analytics events this search query generates.\n'),
        ),
      ),
      snippet_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
          ),
        ),
      ),
      synonym_sets: v.optional(
        v.pipe(
          v.string(),
          v.description('List of synonym set names to associate with this search query'),
          v.metadata({ examples: ['synonym_set_1,synonym_set_2'] }),
        ),
      ),
      drop_tokens_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
          ),
        ),
      ),
      drop_tokens_mode: v.optional(DropTokensModeSchema),
      typo_tokens_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
          ),
        ),
      ),
      enable_typos_for_alpha_numerical_tokens: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
          ),
        ),
      ),
      filter_curated_hits: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
          ),
        ),
      ),
      enable_synonyms: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
          ),
        ),
      ),
      synonym_prefix: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Allow synonym resolution on word prefixes in the query. Default: false\n'),
        ),
      ),
      demote_synonym_match: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
          ),
        ),
      ),
      synonym_num_typos: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
          ),
        ),
      ),
      pinned_hits: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          ),
        ),
      ),
      hidden_hits: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          ),
        ),
      ),
      curation_tags: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Comma separated list of tags to trigger the curations rules that match the tags.',
          ),
        ),
      ),
      highlight_fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A list of custom fields that must be highlighted even if you don't query for them\n",
          ),
        ),
      ),
      rerank_hybrid_matches: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
        ),
      ),
      split_join_tokens: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
          ),
        ),
      ),
      pre_segmented_query: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
          ),
        ),
      ),
      preset: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
          ),
        ),
      ),
      enable_curations: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
        ),
      ),
      prioritize_exact_match: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
        ),
      ),
      max_candidates: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Control the number of words that Typesense considers for typo and prefix searching.\n',
          ),
        ),
      ),
      prioritize_token_position: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
        ),
      ),
      prioritize_num_matching_fields: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
        ),
      ),
      enable_typos_for_numerical_tokens: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description('Make Typesense disable typos for numerical tokens.\n'),
      ),
      exhaustive_search: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
          ),
        ),
      ),
      search_cutoff_ms: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
          ),
        ),
      ),
      limit_hits: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
          ),
        ),
      ),
      use_cache: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Enable server side caching of search query results. By default, caching is disabled.\n',
          ),
        ),
      ),
      cache_ttl: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
          ),
        ),
      ),
      min_len_1typo: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        ),
      ),
      min_len_2typo: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
          ),
        ),
      ),
      vector_query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
          ),
        ),
      ),
      remote_embedding_timeout_ms: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Timeout (in milliseconds) for fetching remote embeddings.\n'),
        ),
      ),
      remote_embedding_num_tries: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Number of times to retry fetching remote embeddings.\n'),
        ),
      ),
      facet_strategy: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
          ),
        ),
      ),
      stopwords: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
          ),
        ),
      ),
      facet_return_parent: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
          ),
        ),
      ),
      facet_sample_percent: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
          ),
        ),
      ),
      facet_sample_threshold: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
          ),
        ),
      ),
      facet_sample_slope: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
          ),
        ),
      ),
      voice_query: v.optional(
        v.pipe(
          v.string(),
          v.description('The base64 encoded audio file in 16 khz 16-bit WAV format.\n'),
        ),
      ),
      conversation: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Enable conversational search.\n'),
        ),
      ),
      conversation_model_id: v.optional(
        v.pipe(v.string(), v.description('The Id of Conversation Model to be used.\n')),
      ),
      conversation_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
          ),
        ),
      ),
      diversity_lambda: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
          ),
        ),
      ),
    }),
  }),
  response: SearchResultSchema,
})

export const getCollectionsCollectionNameDocumentsExportHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      exportDocumentsParameters: v.partial(
        v.object({
          filter_by: v.pipe(
            v.string(),
            v.description(
              'Filter conditions for refining your search results. Separate multiple conditions with &&.',
            ),
          ),
          include_fields: v.pipe(
            v.string(),
            v.description('List of fields from the document to include in the search result'),
          ),
          exclude_fields: v.pipe(
            v.string(),
            v.description('List of fields from the document to exclude in the search result'),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsCollectionNameDocumentsImportHandler = defineHandler({
  param: v.object({ collectionName: v.string() }),
  query: v.partial(
    v.object({
      importDocumentsParameters: v.partial(
        v.object({
          batch_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          return_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
            ),
          ),
          remote_embedding_batch_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          remote_embedding_timeout_ms: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
            ),
          ),
          remote_embedding_num_tries: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of times to retry fetching remote embeddings. Default: 2.'),
          ),
          return_doc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          action: IndexActionSchema,
          dirty_values: DirtyValuesSchema,
        }),
      ),
    }),
  ),
})

export const getCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ collectionName: v.string(), documentId: v.string() }),
  query: v.partial(v.object({ include_fields: v.string(), exclude_fields: v.string() })),
  response: v.pipe(v.object({}), v.description('Can be any key-value pair')),
})

export const deleteCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ collectionName: v.string(), documentId: v.string() }),
  query: v.partial(
    v.object({
      ignore_not_found: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(v.object({}), v.description('Can be any key-value pair')),
})

export const patchCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: v.object({ collectionName: v.string(), documentId: v.string() }),
  query: v.partial(v.object({ dirty_values: DirtyValuesSchema })),
  json: v.pipe(v.object({}), v.description('Can be any key-value pair')),
  response: v.pipe(v.object({}), v.description('Can be any key-value pair')),
})

export const getSynonymSetsHandler = defineHandler({ response: v.array(SynonymSetSchemaSchema) })

export const getSynonymSetsSynonymSetNameHandler = defineHandler({
  param: v.object({ synonymSetName: v.string() }),
  response: SynonymSetSchemaSchema,
})

export const putSynonymSetsSynonymSetNameHandler = defineHandler({
  param: v.object({ synonymSetName: v.string() }),
  json: SynonymSetCreateSchemaSchema,
  response: SynonymSetSchemaSchema,
})

export const deleteSynonymSetsSynonymSetNameHandler = defineHandler({
  param: v.object({ synonymSetName: v.string() }),
  response: SynonymSetDeleteSchemaSchema,
})

export const getSynonymSetsSynonymSetNameItemsHandler = defineHandler({
  param: v.object({ synonymSetName: v.string() }),
  response: v.array(SynonymItemSchemaSchema),
})

export const getSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ synonymSetName: v.string(), itemId: v.string() }),
  response: SynonymItemSchemaSchema,
})

export const putSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ synonymSetName: v.string(), itemId: v.string() }),
  json: SynonymItemUpsertSchemaSchema,
  response: SynonymItemSchemaSchema,
})

export const deleteSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ synonymSetName: v.string(), itemId: v.string() }),
  response: SynonymItemDeleteSchemaSchema,
})

export const getCurationSetsHandler = defineHandler({ response: v.array(CurationSetSchemaSchema) })

export const getCurationSetsCurationSetNameHandler = defineHandler({
  param: v.object({ curationSetName: v.string() }),
  response: CurationSetSchemaSchema,
})

export const putCurationSetsCurationSetNameHandler = defineHandler({
  param: v.object({ curationSetName: v.string() }),
  json: CurationSetCreateSchemaSchema,
  response: CurationSetSchemaSchema,
})

export const deleteCurationSetsCurationSetNameHandler = defineHandler({
  param: v.object({ curationSetName: v.string() }),
  response: CurationSetDeleteSchemaSchema,
})

export const getCurationSetsCurationSetNameItemsHandler = defineHandler({
  param: v.object({ curationSetName: v.string() }),
  response: v.array(CurationItemSchemaSchema),
})

export const getCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ curationSetName: v.string(), itemId: v.string() }),
  response: CurationItemSchemaSchema,
})

export const putCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ curationSetName: v.string(), itemId: v.string() }),
  json: CurationItemCreateSchemaSchema,
  response: CurationItemSchemaSchema,
})

export const deleteCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: v.object({ curationSetName: v.string(), itemId: v.string() }),
  response: CurationItemDeleteSchemaSchema,
})

export const getConversationsModelsHandler = defineHandler({
  response: v.array(ConversationModelSchemaSchema),
})

export const postConversationsModelsHandler = defineHandler({
  json: ConversationModelCreateSchemaSchema,
  response: ConversationModelSchemaSchema,
})

export const getConversationsModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: ConversationModelSchemaSchema,
})

export const putConversationsModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  json: ConversationModelUpdateSchemaSchema,
  response: ConversationModelSchemaSchema,
})

export const deleteConversationsModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: ConversationModelSchemaSchema,
})

export const getKeysHandler = defineHandler({ response: ApiKeysResponseSchema })

export const postKeysHandler = defineHandler({ json: ApiKeySchemaSchema, response: ApiKeySchema })

export const getKeysKeyIdHandler = defineHandler({
  param: v.object({
    keyId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiKeySchema,
})

export const deleteKeysKeyIdHandler = defineHandler({
  param: v.object({
    keyId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ApiKeyDeleteResponseSchema,
})

export const getAliasesHandler = defineHandler({ response: CollectionAliasesResponseSchema })

export const getAliasesAliasNameHandler = defineHandler({
  param: v.object({ aliasName: v.string() }),
  response: CollectionAliasSchema,
})

export const putAliasesAliasNameHandler = defineHandler({
  param: v.object({ aliasName: v.string() }),
  json: CollectionAliasSchemaSchema,
  response: CollectionAliasSchema,
})

export const deleteAliasesAliasNameHandler = defineHandler({
  param: v.object({ aliasName: v.string() }),
  response: CollectionAliasSchema,
})

export const getDebugHandler = defineHandler({
  response: v.partial(v.object({ version: v.string() })),
})

export const getHealthHandler = defineHandler({ response: HealthStatusSchema })

export const getOperationsSchemaChangesHandler = defineHandler({
  response: v.array(SchemaChangeStatusSchema),
})

export const postOperationsSnapshotHandler = defineHandler({
  query: v.object({ snapshot_path: v.string() }),
  response: SuccessStatusSchema,
})

export const postOperationsVoteHandler = defineHandler({ response: SuccessStatusSchema })

export const postOperationsCacheClearHandler = defineHandler({ response: SuccessStatusSchema })

export const postOperationsDbCompactHandler = defineHandler({ response: SuccessStatusSchema })

export const postConfigHandler = defineHandler({
  json: v.pipe(
    v.object({ 'log-slow-requests-time-ms': v.pipe(v.number(), v.integer()) }),
    v.metadata({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
  ),
  response: SuccessStatusSchema,
})

export const postMultiSearchHandler = defineHandler({
  query: v.object({
    multiSearchParameters: v.pipe(
      v.object({
        q: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
            ),
          ),
        ),
        query_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
            ),
          ),
        ),
        nl_query: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether to use natural language processing to parse the query.'),
          ),
        ),
        nl_model_id: v.optional(
          v.pipe(v.string(), v.description('The ID of the natural language model to use.')),
        ),
        nl_query_prompt_cache_ttl: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
            ),
          ),
        ),
        query_by_weights: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
            ),
          ),
        ),
        text_match_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
            ),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
            ),
          ),
        ),
        infix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
            ),
          ),
        ),
        max_extra_prefix: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            ),
          ),
        ),
        max_extra_suffix: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            ),
          ),
        ),
        filter_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
            ),
            v.metadata({ examples: ['num_employees:>100 && country: [USA, UK]'] }),
          ),
        ),
        enable_lazy_filter: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
            ),
          ),
        ),
        max_filter_by_candidates: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
            ),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
            ),
          ),
        ),
        facet_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
            ),
          ),
        ),
        max_facet_values: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Maximum number of facet values to be returned.'),
          ),
        ),
        facet_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
            ),
          ),
        ),
        facet_query_num_typos: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Controls the fuzziness of the facet query filter. Default: 2.\n'),
          ),
        ),
        num_typos: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Results from this specific page number would be fetched.'),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of results to fetch per page. Default: 10'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
            ),
          ),
        ),
        group_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
            ),
          ),
        ),
        group_limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
            ),
          ),
        ),
        group_missing_values: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
            ),
          ),
        ),
        group_max_candidates: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
            ),
          ),
        ),
        include_fields: v.optional(
          v.pipe(
            v.string(),
            v.description('List of fields from the document to include in the search result'),
          ),
        ),
        exclude_fields: v.optional(
          v.pipe(
            v.string(),
            v.description('List of fields from the document to exclude in the search result'),
          ),
        ),
        highlight_full_fields: v.optional(
          v.pipe(
            v.string(),
            v.description('List of fields which should be highlighted fully without snippeting'),
          ),
        ),
        highlight_affix_num_tokens: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
            ),
          ),
        ),
        highlight_start_tag: v.optional(
          v.pipe(
            v.string(),
            v.description('The start tag used for the highlighted snippets. Default: `<mark>`\n'),
          ),
        ),
        highlight_end_tag: v.optional(
          v.pipe(
            v.string(),
            v.description('The end tag used for the highlighted snippets. Default: `</mark>`\n'),
          ),
        ),
        enable_highlight_v1: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
          ),
        ),
        snippet_threshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
            ),
          ),
        ),
        drop_tokens_threshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
            ),
          ),
        ),
        drop_tokens_mode: v.optional(DropTokensModeSchema),
        typo_tokens_threshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
            ),
          ),
        ),
        enable_typos_for_alpha_numerical_tokens: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
            ),
          ),
        ),
        filter_curated_hits: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
            ),
          ),
        ),
        enable_synonyms: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
            ),
          ),
        ),
        synonym_sets: v.optional(
          v.pipe(
            v.string(),
            v.description('List of synonym set names to associate with this search query'),
            v.metadata({ examples: ['synonym_set_1,synonym_set_2'] }),
          ),
        ),
        enable_analytics: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
          ),
        ),
        analytics_tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A tag recorded with the analytics events this search query generates.\n',
            ),
          ),
        ),
        synonym_prefix: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Allow synonym resolution on word prefixes in the query. Default: false\n',
            ),
          ),
        ),
        demote_synonym_match: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
            ),
          ),
        ),
        synonym_num_typos: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
            ),
          ),
        ),
        pinned_hits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
            ),
          ),
        ),
        hidden_hits: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
            ),
          ),
        ),
        curation_tags: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated list of tags to trigger the curations rules that match the tags.',
            ),
          ),
        ),
        highlight_fields: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A list of custom fields that must be highlighted even if you don't query for them\n",
            ),
          ),
        ),
        rerank_hybrid_matches: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
          ),
        ),
        split_join_tokens: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
            ),
          ),
        ),
        pre_segmented_query: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
          ),
        ),
        preset: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
            ),
          ),
        ),
        enable_curations: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
          ),
        ),
        prioritize_exact_match: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Set this parameter to true to ensure that an exact match is ranked above the others\n',
          ),
        ),
        max_candidates: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Control the number of words that Typesense considers for typo and prefix searching.\n',
            ),
          ),
        ),
        prioritize_token_position: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
          ),
        ),
        prioritize_num_matching_fields: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
          ),
        ),
        enable_typos_for_numerical_tokens: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Make Typesense disable typos for numerical tokens.\n'),
        ),
        exhaustive_search: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
            ),
          ),
        ),
        search_cutoff_ms: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
            ),
          ),
        ),
        limit_hits: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
            ),
          ),
        ),
        use_cache: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Enable server side caching of search query results. By default, caching is disabled.\n',
            ),
          ),
        ),
        cache_ttl: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
            ),
          ),
        ),
        min_len_1typo: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            ),
          ),
        ),
        min_len_2typo: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            ),
          ),
        ),
        vector_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
            ),
          ),
        ),
        remote_embedding_timeout_ms: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Timeout (in milliseconds) for fetching remote embeddings.\n'),
          ),
        ),
        remote_embedding_num_tries: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of times to retry fetching remote embeddings.\n'),
          ),
        ),
        facet_strategy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
            ),
          ),
        ),
        stopwords: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
            ),
          ),
        ),
        facet_return_parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
            ),
          ),
        ),
        facet_sample_percent: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
            ),
          ),
        ),
        facet_sample_threshold: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
            ),
          ),
        ),
        facet_sample_slope: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
            ),
          ),
        ),
        voice_query: v.optional(
          v.pipe(
            v.string(),
            v.description('The base64 encoded audio file in 16 khz 16-bit WAV format.\n'),
          ),
        ),
        conversation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable conversational search.\n'),
          ),
        ),
        conversation_model_id: v.optional(
          v.pipe(v.string(), v.description('The Id of Conversation Model to be used.\n')),
        ),
        conversation_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
            ),
          ),
        ),
        conversation_stream: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
            ),
          ),
        ),
        collection: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
            ),
          ),
        ),
        limit_multi_searches: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
            ),
          ),
        ),
        validate_field_names: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
            ),
          ),
        ),
        diversity_lambda: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
            ),
          ),
        ),
      }),
      v.description('Parameters for the multi search API.\n'),
    ),
  }),
  json: MultiSearchSearchesParameterSchema,
  response: MultiSearchResultSchema,
})

export const getAnalyticsEventsHandler = defineHandler({
  query: v.object({
    user_id: v.string(),
    name: v.string(),
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AnalyticsEventsResponseSchema,
})

export const postAnalyticsEventsHandler = defineHandler({
  json: AnalyticsEventSchema,
  response: AnalyticsEventCreateResponseSchema,
})

export const postAnalyticsFlushHandler = defineHandler({
  response: AnalyticsEventCreateResponseSchema,
})

export const getAnalyticsStatusHandler = defineHandler({ response: AnalyticsStatusSchema })

export const getAnalyticsRulesHandler = defineHandler({
  query: v.partial(v.object({ rule_tag: v.string() })),
  response: v.array(AnalyticsRuleSchema),
})

export const postAnalyticsRulesHandler = defineHandler({
  json: v.union([AnalyticsRuleCreateSchema, v.array(AnalyticsRuleCreateSchema)]),
  response: v.union([
    AnalyticsRuleSchema,
    v.array(v.union([AnalyticsRuleSchema, v.partial(v.object({ error: v.string() }))])),
  ]),
})

export const getAnalyticsRulesRuleNameHandler = defineHandler({
  param: v.object({ ruleName: v.string() }),
  response: AnalyticsRuleSchema,
})

export const putAnalyticsRulesRuleNameHandler = defineHandler({
  param: v.object({ ruleName: v.string() }),
  json: AnalyticsRuleUpdateSchema,
  response: AnalyticsRuleSchema,
})

export const deleteAnalyticsRulesRuleNameHandler = defineHandler({
  param: v.object({ ruleName: v.string() }),
  response: AnalyticsRuleSchema,
})

export const getMetricsJsonHandler = defineHandler({ response: v.object({}) })

export const getStatsJsonHandler = defineHandler({ response: APIStatsResponseSchema })

export const getStopwordsHandler = defineHandler({ response: StopwordsSetsRetrieveAllSchemaSchema })

export const getStopwordsSetIdHandler = defineHandler({
  param: v.object({ setId: v.string() }),
  response: StopwordsSetRetrieveSchemaSchema,
})

export const putStopwordsSetIdHandler = defineHandler({
  param: v.object({ setId: v.string() }),
  json: StopwordsSetUpsertSchemaSchema,
  response: StopwordsSetSchemaSchema,
})

export const deleteStopwordsSetIdHandler = defineHandler({
  param: v.object({ setId: v.string() }),
  response: v.pipe(
    v.object({ id: v.string() }),
    v.metadata({ examples: ['{"id": "countries"}\n'] }),
  ),
})

export const getPresetsHandler = defineHandler({ response: PresetsRetrieveSchemaSchema })

export const getPresetsPresetIdHandler = defineHandler({
  param: v.object({ presetId: v.string() }),
  response: PresetSchemaSchema,
})

export const putPresetsPresetIdHandler = defineHandler({
  param: v.object({ presetId: v.string() }),
  json: PresetUpsertSchemaSchema,
  response: PresetSchemaSchema,
})

export const deletePresetsPresetIdHandler = defineHandler({
  param: v.object({ presetId: v.string() }),
  response: PresetDeleteSchemaSchema,
})

export const getStemmingDictionariesHandler = defineHandler({
  response: v.partial(
    v.object({
      dictionaries: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['irregular-plurals', 'company-terms']] }),
      ),
    }),
  ),
})

export const getStemmingDictionariesDictionaryIdHandler = defineHandler({
  param: v.object({ dictionaryId: v.string() }),
  response: StemmingDictionarySchema,
})

export const postStemmingDictionariesImportHandler = defineHandler({
  query: v.object({ id: v.string() }),
  json: v.pipe(
    v.string(),
    v.metadata({
      examples: ['{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n'],
    }),
  ),
})

export const getNlSearchModelsHandler = defineHandler({
  response: v.array(NLSearchModelSchemaSchema),
})

export const postNlSearchModelsHandler = defineHandler({
  json: NLSearchModelCreateSchemaSchema,
  response: NLSearchModelSchemaSchema,
})

export const getNlSearchModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: NLSearchModelSchemaSchema,
})

export const putNlSearchModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  json: NLSearchModelCreateSchemaSchema,
  response: NLSearchModelSchemaSchema,
})

export const deleteNlSearchModelsModelIdHandler = defineHandler({
  param: v.object({ modelId: v.string() }),
  response: NLSearchModelDeleteSchemaSchema,
})

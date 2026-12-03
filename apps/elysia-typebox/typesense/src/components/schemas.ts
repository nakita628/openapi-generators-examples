import { t } from 'elysia'

export const FieldSchema = t.Object({
  name: t.String({ example: 'company_name' }),
  type: t.String({ example: 'string' }),
  optional: t.Optional(t.Boolean({ example: true })),
  facet: t.Optional(t.Boolean({ example: false })),
  index: t.Optional(t.Boolean({ example: true, default: true })),
  locale: t.Optional(t.String({ example: 'el' })),
  sort: t.Optional(t.Boolean({ example: true })),
  infix: t.Optional(t.Boolean({ example: true, default: false })),
  reference: t.Optional(
    t.String({
      description:
        'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
    }),
  ),
  async_reference: t.Optional(
    t.Boolean({
      description:
        "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
    }),
  ),
  cascade_delete: t.Optional(
    t.Boolean({
      description:
        'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
    }),
  ),
  num_dim: t.Optional(t.Integer({ maximum: 9007199254740991, example: 256 })),
  hnsw_params: t.Optional(
    t.Object(
      {
        ef_construction: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            description: 'Size of the candidate list while building the index. Default: 200.',
          }),
        ),
        M: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            description: 'Number of connections each node keeps in the index. Default: 16.',
          }),
        ),
      },
      { description: 'Parameters of the HNSW index built for a vector field.' },
    ),
  ),
  drop: t.Optional(t.Boolean({ example: true })),
  store: t.Optional(
    t.Boolean({
      description:
        'When set to false, the field value will not be stored on disk. Default: true.\n',
    }),
  ),
  vec_dist: t.Optional(
    t.String({
      description:
        'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
    }),
  ),
  range_index: t.Optional(
    t.Boolean({
      description:
        'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
    }),
  ),
  stem: t.Optional(
    t.Boolean({ description: 'Values are stemmed before indexing in-memory. Default: false.\n' }),
  ),
  stem_dictionary: t.Optional(
    t.String({
      example: 'irregular-plurals',
      description: 'Name of the stemming dictionary to use for this field',
    }),
  ),
  truncate_len: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
    }),
  ),
  token_separators: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 1 }), {
      description:
        'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
      default: [],
    }),
  ),
  symbols_to_index: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 1 }), {
      description: 'List of symbols or special characters to be indexed.\n',
      default: [],
    }),
  ),
  embed: t.Optional(
    t.Object({
      from: t.Array(t.String()),
      model_config: t.Object({
        model_name: t.String(),
        api_key: t.Optional(t.String()),
        url: t.Optional(t.String()),
        access_token: t.Optional(t.String()),
        refresh_token: t.Optional(t.String()),
        client_id: t.Optional(t.String()),
        client_secret: t.Optional(t.String()),
        project_id: t.Optional(t.String()),
        region: t.Optional(
          t.String({ description: 'GCP region of the Vertex AI model. Default: `us-central1`.' }),
        ),
        service_account: t.Optional(
          t.Object(
            {
              client_email: t.String(),
              private_key: t.String(),
              token_uri: t.Optional(
                t.String({ description: 'Default: `https://oauth2.googleapis.com/token`.' }),
              ),
            },
            {
              description:
                'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
            },
          ),
        ),
        document_task: t.Optional(
          t.String({
            description:
              'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
          }),
        ),
        query_task: t.Optional(
          t.String({
            description: 'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
          }),
        ),
        indexing_prefix: t.Optional(t.String()),
        query_prefix: t.Optional(t.String()),
      }),
    }),
  ),
})

export const VoiceQueryModelCollectionConfigSchema = t.Object(
  { model_name: t.Optional(t.String({ example: 'ts/whisper/base.en' })) },
  { description: 'Configuration for the voice query model\n' },
)

export const CollectionSchemaSchema = t.Object({
  name: t.String({ example: 'companies', description: 'Name of the collection' }),
  fields: t.Array(FieldSchema, {
    example: [
      { name: 'num_employees', type: 'int32', facet: false },
      { name: 'company_name', type: 'string', facet: false },
      { name: 'country', type: 'string', facet: true },
    ],
    description: 'A list of fields for querying, filtering and faceting',
  }),
  default_sorting_field: t.Optional(
    t.String({
      example: 'num_employees',
      description:
        'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
      default: '',
    }),
  ),
  token_separators: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 1 }), {
      description:
        'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
      default: [],
    }),
  ),
  synonym_sets: t.Optional(
    t.Array(t.String({ example: 'synonym_set_1' }), {
      description: 'List of synonym set names to associate with this collection',
    }),
  ),
  enable_nested_fields: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
      default: false,
    }),
  ),
  symbols_to_index: t.Optional(
    t.Array(t.String({ minLength: 1, maxLength: 1 }), {
      description: 'List of symbols or special characters to be indexed.\n',
      default: [],
    }),
  ),
  curation_sets: t.Optional(
    t.Array(t.String(), {
      description: 'List of curation set names to associate with this collection',
    }),
  ),
  voice_query_model: t.Optional(VoiceQueryModelCollectionConfigSchema),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
      },
    ),
  ),
})

export const CollectionUpdateSchemaSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(FieldSchema, {
        example: [
          { name: 'company_name', type: 'string', facet: false },
          { name: 'num_employees', type: 'int32', facet: false },
          { name: 'country', type: 'string', facet: true },
        ],
        description: 'A list of fields for querying, filtering and faceting',
      }),
    ),
    synonym_sets: t.Optional(
      t.Array(t.String({ example: 'synonym_set_1' }), {
        description: 'List of synonym set names to associate with this collection',
      }),
    ),
    curation_sets: t.Optional(
      t.Array(t.String(), {
        description: 'List of curation set names to associate with this collection',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            'Optional details about the collection, e.g., when it was created, who created it etc.\n',
        },
      ),
    ),
  },
  { minProperties: 1 },
)

export const CollectionResponseSchema = t.Intersect([
  CollectionSchemaSchema,
  t.Object({
    num_documents: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of documents in the collection',
        readOnly: true,
      }),
    ),
    created_at: t.Readonly(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Timestamp of when the collection was created (Unix epoch in seconds)',
        readOnly: true,
      }),
    ),
  }),
])

export const CollectionAliasSchemaSchema = t.Object({
  collection_name: t.String({ description: 'Name of the collection you wish to map the alias to' }),
})

export const CollectionAliasSchema = t.Object({
  name: t.Readonly(t.String({ description: 'Name of the collection alias', readOnly: true })),
  collection_name: t.String({ description: 'Name of the collection the alias mapped to' }),
})

export const CollectionAliasesResponseSchema = t.Object({ aliases: t.Array(CollectionAliasSchema) })

export const FacetCountsSchema = t.Object({
  counts: t.Optional(
    t.Array(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        highlighted: t.Optional(t.String()),
        value: t.Optional(t.String()),
        parent: t.Optional(t.Object({})),
      }),
    ),
  ),
  field_name: t.Optional(t.String()),
  sampled: t.Optional(t.Boolean()),
  stats: t.Optional(
    t.Object({
      max: t.Optional(t.Number({ format: 'double' })),
      min: t.Optional(t.Number({ format: 'double' })),
      sum: t.Optional(t.Number({ format: 'double' })),
      total_values: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      avg: t.Optional(t.Number({ format: 'double' })),
    }),
  ),
})

export const SearchHighlightSchema = t.Object({
  field: t.Optional(t.String({ example: 'company_name' })),
  snippet: t.Optional(
    t.String({
      example: '<mark>Stark</mark> Industries',
      description: 'Present only for (non-array) string fields',
    }),
  ),
  snippets: t.Optional(
    t.Array(t.String(), {
      example: ['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp'],
      description: 'Present only for (array) string[] fields',
    }),
  ),
  value: t.Optional(
    t.String({
      example: '<mark>Stark</mark> Industries is a major supplier of space equipment.',
      description: 'Full field value with highlighting, present only for (non-array) string fields',
    }),
  ),
  values: t.Optional(
    t.Array(t.String(), {
      example: ['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp'],
      description: 'Full field value with highlighting, present only for (array) string[] fields',
    }),
  ),
  indices: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      example: 1,
      description:
        'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
    }),
  ),
  matched_tokens: t.Optional(t.Array(t.Object({}))),
})

export const SearchResultHitSchema = t.Object(
  {
    highlights: t.Optional(
      t.Array(SearchHighlightSchema, {
        description: '(Deprecated) Contains highlighted portions of the search fields',
      }),
    ),
    highlight: t.Optional(
      t.Object({}, { description: 'Highlighted version of the matching document' }),
    ),
    document: t.Optional(
      t.Record(t.String(), t.Object({}), { description: 'Can be any key-value pair' }),
    ),
    text_match: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    text_match_info: t.Optional(
      t.Object({
        best_field_score: t.Optional(t.String()),
        best_field_weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        fields_matched: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        num_tokens_dropped: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        score: t.Optional(t.String()),
        tokens_matched: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        typo_prefix_score: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    geo_distance_meters: t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
        description: 'Can be any key-value pair',
      }),
    ),
    vector_distance: t.Optional(
      t.Number({
        format: 'float',
        description: "Distance between the query vector and matching document's vector value",
      }),
    ),
    hybrid_search_info: t.Optional(
      t.Object(
        {
          rank_fusion_score: t.Optional(
            t.Number({
              format: 'float',
              description: 'Combined score from rank fusion of text and vector search',
            }),
          ),
        },
        { description: 'Information about hybrid search scoring' },
      ),
    ),
    search_index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Returned only for union query response. Indicates the index of the query which this document matched to.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const SearchGroupedHitSchema = t.Object({
  found: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  group_key: t.Array(t.Unknown()),
  hits: t.Array(SearchResultHitSchema, {
    description: 'The documents that matched the search query',
  }),
})

export const SearchRequestParamsSchema = t.Object({
  collection_name: t.String(),
  first_q: t.Optional(t.String()),
  q: t.String(),
  per_page: t.Integer({ maximum: 9007199254740991 }),
  voice_query: t.Optional(t.Object({ transcribed_query: t.Optional(t.String()) })),
})

export const SearchResultConversationSchema = t.Object({
  answer: t.String(),
  conversation_history: t.Array(t.Object({})),
  conversation_id: t.String(),
  query: t.String(),
})

export const SearchResultSchema = t.Object({
  facet_counts: t.Optional(t.Array(FacetCountsSchema)),
  found: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of documents found' }),
  ),
  found_docs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  search_time_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of milliseconds the search took',
    }),
  ),
  out_of: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of documents in the collection',
    }),
  ),
  search_cutoff: t.Optional(t.Boolean({ description: 'Whether the search was cut off' })),
  page: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The search result page number' }),
  ),
  grouped_hits: t.Optional(t.Array(SearchGroupedHitSchema)),
  hits: t.Optional(
    t.Array(SearchResultHitSchema, { description: 'The documents that matched the search query' }),
  ),
  request_params: t.Optional(SearchRequestParamsSchema),
  conversation: t.Optional(SearchResultConversationSchema),
  union_request_params: t.Optional(
    t.Array(SearchRequestParamsSchema, { description: 'Returned only for union query response.' }),
  ),
  metadata: t.Optional(
    t.Object({}, { description: 'Custom JSON object that can be returned in the search response' }),
  ),
})

export const SearchSynonymSchemaSchema = t.Object({
  root: t.Optional(
    t.String({
      description:
        'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
    }),
  ),
  synonyms: t.Array(t.String(), {
    description: 'Array of words that should be considered as synonyms.',
  }),
  locale: t.Optional(
    t.String({ description: 'Locale for the synonym, leave blank to use the standard tokenizer.' }),
  ),
  symbols_to_index: t.Optional(
    t.Array(t.String(), {
      description:
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
    }),
  ),
})

export const SearchSynonymSchema = t.Intersect([
  SearchSynonymSchemaSchema,
  t.Object({ id: t.Readonly(t.String({ readOnly: true })) }),
])

export const SearchSynonymDeleteResponseSchema = t.Object({
  id: t.String({ description: 'The id of the synonym that was deleted' }),
})

export const SearchSynonymsResponseSchema = t.Object({ synonyms: t.Array(SearchSynonymSchema) })

export const HealthStatusSchema = t.Object({ ok: t.Boolean() })

export const SchemaChangeStatusSchema = t.Object({
  collection: t.Optional(t.String({ description: 'Name of the collection being modified' })),
  validated_docs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of documents that have been validated',
    }),
  ),
  altered_docs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of documents that have been altered',
    }),
  ),
})

export const SuccessStatusSchema = t.Object({ success: t.Boolean() })

export const ApiResponseSchema = t.Object({ message: t.String() })

export const ApiKeySchemaSchema = t.Object({
  value: t.Optional(t.String()),
  description: t.String(),
  actions: t.Array(t.String()),
  collections: t.Array(t.String()),
  expires_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  autodelete: t.Optional(
    t.Boolean({
      description:
        'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
    }),
  ),
})

export const ApiKeySchema = t.Intersect([
  ApiKeySchemaSchema,
  t.Object({
    id: t.ReadonlyOptional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
    ),
    value_prefix: t.ReadonlyOptional(t.String({ readOnly: true })),
  }),
])

export const ApiKeyDeleteResponseSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The id of the API key that was deleted',
  }),
})

export const ApiKeysResponseSchema = t.Object({ keys: t.Array(ApiKeySchema) })

export const MultiSearchResultItemSchema = t.Intersect([
  SearchResultSchema,
  t.Object({
    code: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'HTTP error code' }),
    ),
    error: t.Optional(t.String({ description: 'Error description' })),
  }),
])

export const MultiSearchResultSchema = t.Object({
  results: t.Array(MultiSearchResultItemSchema),
  conversation: t.Optional(SearchResultConversationSchema),
})

export const DropTokensModeSchema = t.UnionEnum(
  ['right_to_left', 'left_to_right', 'both_sides:3'],
  {
    description:
      'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
    default: undefined,
  },
)

export const SearchParametersSchema = t.Object({
  q: t.Optional(
    t.String({
      description:
        'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
    }),
  ),
  query_by: t.Optional(
    t.String({
      description:
        'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
    }),
  ),
  validate_field_names: t.Optional(
    t.Boolean({
      description:
        'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
    }),
  ),
  nl_query: t.Optional(
    t.Boolean({ description: 'Whether to use natural language processing to parse the query.' }),
  ),
  nl_model_id: t.Optional(
    t.String({ description: 'The ID of the natural language model to use.' }),
  ),
  nl_query_prompt_cache_ttl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
    }),
  ),
  query_by_weights: t.Optional(
    t.String({
      description:
        'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
    }),
  ),
  text_match_type: t.Optional(
    t.String({
      description:
        'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
    }),
  ),
  infix: t.Optional(
    t.String({
      description:
        'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
    }),
  ),
  max_extra_prefix: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  max_extra_suffix: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  filter_by: t.Optional(
    t.String({
      example: 'num_employees:>100 && country: [USA, UK]',
      description:
        'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
    }),
  ),
  enable_lazy_filter: t.Optional(
    t.Boolean({
      description:
        'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
    }),
  ),
  max_filter_by_candidates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
    }),
  ),
  sort_by: t.Optional(
    t.String({
      example: 'num_employees:desc',
      description:
        'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
    }),
  ),
  facet_by: t.Optional(
    t.String({
      description:
        'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
    }),
  ),
  max_facet_values: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of facet values to be returned.',
    }),
  ),
  facet_query: t.Optional(
    t.String({
      description:
        'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
    }),
  ),
  facet_query_num_typos: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
    }),
  ),
  num_typos: t.Optional(
    t.String({
      description:
        'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
    }),
  ),
  page: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Results from this specific page number would be fetched.',
    }),
  ),
  per_page: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of results to fetch per page. Default: 10',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
    }),
  ),
  offset: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
    }),
  ),
  group_by: t.Optional(
    t.String({
      description:
        'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
    }),
  ),
  group_limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
    }),
  ),
  group_missing_values: t.Optional(
    t.Boolean({
      description:
        'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
    }),
  ),
  group_max_candidates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
    }),
  ),
  include_fields: t.Optional(
    t.String({ description: 'List of fields from the document to include in the search result' }),
  ),
  exclude_fields: t.Optional(
    t.String({ description: 'List of fields from the document to exclude in the search result' }),
  ),
  highlight_full_fields: t.Optional(
    t.String({
      description: 'List of fields which should be highlighted fully without snippeting',
    }),
  ),
  highlight_affix_num_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
    }),
  ),
  highlight_start_tag: t.Optional(
    t.String({
      description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
    }),
  ),
  highlight_end_tag: t.Optional(
    t.String({
      description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
    }),
  ),
  enable_highlight_v1: t.Optional(
    t.Boolean({
      description:
        'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
      default: true,
    }),
  ),
  enable_analytics: t.Optional(
    t.Boolean({
      description:
        'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
      default: true,
    }),
  ),
  analytics_tag: t.Optional(
    t.String({
      description: 'A tag recorded with the analytics events this search query generates.\n',
    }),
  ),
  snippet_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
    }),
  ),
  synonym_sets: t.Optional(
    t.String({
      example: 'synonym_set_1,synonym_set_2',
      description: 'List of synonym set names to associate with this search query',
    }),
  ),
  drop_tokens_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
    }),
  ),
  drop_tokens_mode: t.Optional(DropTokensModeSchema),
  typo_tokens_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
    }),
  ),
  enable_typos_for_alpha_numerical_tokens: t.Optional(
    t.Boolean({
      description:
        'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
    }),
  ),
  filter_curated_hits: t.Optional(
    t.Boolean({
      description:
        'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
    }),
  ),
  enable_synonyms: t.Optional(
    t.Boolean({
      description:
        'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
    }),
  ),
  synonym_prefix: t.Optional(
    t.Boolean({
      description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
    }),
  ),
  demote_synonym_match: t.Optional(
    t.Boolean({
      description:
        'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
    }),
  ),
  synonym_num_typos: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
    }),
  ),
  pinned_hits: t.Optional(
    t.String({
      description:
        "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  hidden_hits: t.Optional(
    t.String({
      description:
        "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  curation_tags: t.Optional(
    t.String({
      description:
        'Comma separated list of tags to trigger the curations rules that match the tags.',
    }),
  ),
  highlight_fields: t.Optional(
    t.String({
      description:
        "A list of custom fields that must be highlighted even if you don't query for them\n",
    }),
  ),
  rerank_hybrid_matches: t.Optional(
    t.Boolean({
      description:
        'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
      default: false,
    }),
  ),
  split_join_tokens: t.Optional(
    t.String({
      description:
        'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
    }),
  ),
  pre_segmented_query: t.Optional(
    t.Boolean({
      description:
        'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
    }),
  ),
  preset: t.Optional(
    t.String({
      description:
        'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
    }),
  ),
  enable_curations: t.Optional(
    t.Boolean({
      description:
        'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
      default: false,
    }),
  ),
  prioritize_exact_match: t.Optional(
    t.Boolean({
      description:
        'Set this parameter to true to ensure that an exact match is ranked above the others\n',
      default: true,
    }),
  ),
  max_candidates: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Control the number of words that Typesense considers for typo and prefix searching.\n',
    }),
  ),
  prioritize_token_position: t.Optional(
    t.Boolean({
      description:
        'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
      default: false,
    }),
  ),
  prioritize_num_matching_fields: t.Optional(
    t.Boolean({
      description:
        'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
      default: true,
    }),
  ),
  enable_typos_for_numerical_tokens: t.Optional(
    t.Boolean({
      description: 'Make Typesense disable typos for numerical tokens.\n',
      default: true,
    }),
  ),
  exhaustive_search: t.Optional(
    t.Boolean({
      description:
        'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
    }),
  ),
  search_cutoff_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
    }),
  ),
  limit_hits: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
    }),
  ),
  use_cache: t.Optional(
    t.Boolean({
      description:
        'Enable server side caching of search query results. By default, caching is disabled.\n',
    }),
  ),
  cache_ttl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
    }),
  ),
  min_len_1typo: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  min_len_2typo: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  vector_query: t.Optional(
    t.String({
      description:
        'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
    }),
  ),
  remote_embedding_timeout_ms: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
    }),
  ),
  remote_embedding_num_tries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of times to retry fetching remote embeddings.\n',
    }),
  ),
  facet_strategy: t.Optional(
    t.String({
      description:
        'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
    }),
  ),
  stopwords: t.Optional(
    t.String({
      description:
        'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
    }),
  ),
  facet_return_parent: t.Optional(
    t.String({
      description:
        'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
    }),
  ),
  facet_sample_percent: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
    }),
  ),
  facet_sample_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
    }),
  ),
  facet_sample_slope: t.Optional(
    t.Number({
      description:
        'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
    }),
  ),
  voice_query: t.Optional(
    t.String({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' }),
  ),
  conversation: t.Optional(t.Boolean({ description: 'Enable conversational search.\n' })),
  conversation_model_id: t.Optional(
    t.String({ description: 'The Id of Conversation Model to be used.\n' }),
  ),
  conversation_id: t.Optional(
    t.String({
      description:
        'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
    }),
  ),
  diversity_lambda: t.Optional(
    t.Number({
      description:
        'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
    }),
  ),
})

export const MultiSearchParametersSchema = t.Object(
  {
    q: t.Optional(
      t.String({
        description:
          'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
      }),
    ),
    query_by: t.Optional(
      t.String({
        description:
          'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
      }),
    ),
    nl_query: t.Optional(
      t.Boolean({ description: 'Whether to use natural language processing to parse the query.' }),
    ),
    nl_model_id: t.Optional(
      t.String({ description: 'The ID of the natural language model to use.' }),
    ),
    nl_query_prompt_cache_ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
      }),
    ),
    query_by_weights: t.Optional(
      t.String({
        description:
          'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
      }),
    ),
    text_match_type: t.Optional(
      t.String({
        description:
          'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        description:
          'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
      }),
    ),
    infix: t.Optional(
      t.String({
        description:
          'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
      }),
    ),
    max_extra_prefix: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    max_extra_suffix: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
      }),
    ),
    filter_by: t.Optional(
      t.String({
        example: 'num_employees:>100 && country: [USA, UK]',
        description:
          'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
      }),
    ),
    enable_lazy_filter: t.Optional(
      t.Boolean({
        description:
          'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
      }),
    ),
    max_filter_by_candidates: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
      }),
    ),
    sort_by: t.Optional(
      t.String({
        description:
          'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
      }),
    ),
    facet_by: t.Optional(
      t.String({
        description:
          'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
      }),
    ),
    max_facet_values: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of facet values to be returned.',
      }),
    ),
    facet_query: t.Optional(
      t.String({
        description:
          'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
      }),
    ),
    facet_query_num_typos: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
      }),
    ),
    num_typos: t.Optional(
      t.String({
        description:
          'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Results from this specific page number would be fetched.',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of results to fetch per page. Default: 10',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
      }),
    ),
    group_by: t.Optional(
      t.String({
        description:
          'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
      }),
    ),
    group_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
      }),
    ),
    group_missing_values: t.Optional(
      t.Boolean({
        description:
          'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
      }),
    ),
    group_max_candidates: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
      }),
    ),
    include_fields: t.Optional(
      t.String({ description: 'List of fields from the document to include in the search result' }),
    ),
    exclude_fields: t.Optional(
      t.String({ description: 'List of fields from the document to exclude in the search result' }),
    ),
    highlight_full_fields: t.Optional(
      t.String({
        description: 'List of fields which should be highlighted fully without snippeting',
      }),
    ),
    highlight_affix_num_tokens: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
      }),
    ),
    highlight_start_tag: t.Optional(
      t.String({
        description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
      }),
    ),
    highlight_end_tag: t.Optional(
      t.String({
        description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
      }),
    ),
    enable_highlight_v1: t.Optional(
      t.Boolean({
        description:
          'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
        default: true,
      }),
    ),
    snippet_threshold: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
      }),
    ),
    drop_tokens_threshold: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
      }),
    ),
    drop_tokens_mode: t.Optional(DropTokensModeSchema),
    typo_tokens_threshold: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
      }),
    ),
    enable_typos_for_alpha_numerical_tokens: t.Optional(
      t.Boolean({
        description:
          'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
      }),
    ),
    filter_curated_hits: t.Optional(
      t.Boolean({
        description:
          'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
      }),
    ),
    enable_synonyms: t.Optional(
      t.Boolean({
        description:
          'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
      }),
    ),
    synonym_sets: t.Optional(
      t.String({
        example: 'synonym_set_1,synonym_set_2',
        description: 'List of synonym set names to associate with this search query',
      }),
    ),
    enable_analytics: t.Optional(
      t.Boolean({
        description:
          'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
        default: true,
      }),
    ),
    analytics_tag: t.Optional(
      t.String({
        description: 'A tag recorded with the analytics events this search query generates.\n',
      }),
    ),
    synonym_prefix: t.Optional(
      t.Boolean({
        description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
      }),
    ),
    demote_synonym_match: t.Optional(
      t.Boolean({
        description:
          'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
      }),
    ),
    synonym_num_typos: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
      }),
    ),
    pinned_hits: t.Optional(
      t.String({
        description:
          "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    hidden_hits: t.Optional(
      t.String({
        description:
          "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
      }),
    ),
    curation_tags: t.Optional(
      t.String({
        description:
          'Comma separated list of tags to trigger the curations rules that match the tags.',
      }),
    ),
    highlight_fields: t.Optional(
      t.String({
        description:
          "A list of custom fields that must be highlighted even if you don't query for them\n",
      }),
    ),
    rerank_hybrid_matches: t.Optional(
      t.Boolean({
        description:
          'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
        default: false,
      }),
    ),
    split_join_tokens: t.Optional(
      t.String({
        description:
          'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
      }),
    ),
    pre_segmented_query: t.Optional(
      t.Boolean({
        description:
          'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
        default: false,
      }),
    ),
    preset: t.Optional(
      t.String({
        description:
          'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
      }),
    ),
    enable_curations: t.Optional(
      t.Boolean({
        description:
          'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
        default: false,
      }),
    ),
    prioritize_exact_match: t.Optional(
      t.Boolean({
        description:
          'Set this parameter to true to ensure that an exact match is ranked above the others\n',
        default: true,
      }),
    ),
    max_candidates: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Control the number of words that Typesense considers for typo and prefix searching.\n',
      }),
    ),
    prioritize_token_position: t.Optional(
      t.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
        default: false,
      }),
    ),
    prioritize_num_matching_fields: t.Optional(
      t.Boolean({
        description:
          'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
        default: true,
      }),
    ),
    enable_typos_for_numerical_tokens: t.Optional(
      t.Boolean({
        description: 'Make Typesense disable typos for numerical tokens.\n',
        default: true,
      }),
    ),
    exhaustive_search: t.Optional(
      t.Boolean({
        description:
          'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
      }),
    ),
    search_cutoff_ms: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
      }),
    ),
    limit_hits: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
      }),
    ),
    use_cache: t.Optional(
      t.Boolean({
        description:
          'Enable server side caching of search query results. By default, caching is disabled.\n',
      }),
    ),
    cache_ttl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
      }),
    ),
    min_len_1typo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    min_len_2typo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
      }),
    ),
    vector_query: t.Optional(
      t.String({
        description:
          'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
      }),
    ),
    remote_embedding_timeout_ms: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
      }),
    ),
    remote_embedding_num_tries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of times to retry fetching remote embeddings.\n',
      }),
    ),
    facet_strategy: t.Optional(
      t.String({
        description:
          'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
      }),
    ),
    stopwords: t.Optional(
      t.String({
        description:
          'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
      }),
    ),
    facet_return_parent: t.Optional(
      t.String({
        description:
          'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
      }),
    ),
    facet_sample_percent: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
      }),
    ),
    facet_sample_threshold: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
      }),
    ),
    facet_sample_slope: t.Optional(
      t.Number({
        description:
          'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
      }),
    ),
    voice_query: t.Optional(
      t.String({ description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n' }),
    ),
    conversation: t.Optional(t.Boolean({ description: 'Enable conversational search.\n' })),
    conversation_model_id: t.Optional(
      t.String({ description: 'The Id of Conversation Model to be used.\n' }),
    ),
    conversation_id: t.Optional(
      t.String({
        description:
          'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
      }),
    ),
    conversation_stream: t.Optional(
      t.Boolean({
        description:
          'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
      }),
    ),
    collection: t.Optional(
      t.String({
        description:
          "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
      }),
    ),
    limit_multi_searches: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
      }),
    ),
    validate_field_names: t.Optional(
      t.Boolean({
        description:
          'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
      }),
    ),
    diversity_lambda: t.Optional(
      t.Number({
        description:
          'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
      }),
    ),
  },
  { description: 'Parameters for the multi search API.\n' },
)

export const MultiSearchCollectionParametersSchema = t.Intersect([
  MultiSearchParametersSchema,
  t.Object({
    'x-typesense-api-key': t.Optional(
      t.String({
        description: 'A separate search API key for each search within a multi_search request',
      }),
    ),
  }),
])

export const MultiSearchSearchesParameterSchema = t.Object({
  union: t.Optional(
    t.Boolean({
      description:
        'When true, merges the search results from each search query into a single ordered set of hits.',
      default: false,
    }),
  ),
  remove_duplicates: t.Optional(
    t.Boolean({
      description:
        'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
      default: true,
    }),
  ),
  searches: t.Array(MultiSearchCollectionParametersSchema),
})

export const AnalyticsEventCreateResponseSchema = t.Object({ ok: t.Boolean() })

export const AnalyticsEventSchema = t.Object({
  name: t.String({ description: 'Name of the analytics rule this event corresponds to' }),
  event_type: t.String({ description: 'Type of event (e.g., click, conversion, query, visit)' }),
  data: t.Object(
    {
      user_id: t.Optional(t.String()),
      doc_id: t.Optional(t.String()),
      doc_ids: t.Optional(t.Array(t.String())),
      q: t.Optional(t.String()),
      analytics_tag: t.Optional(t.String()),
    },
    { description: 'Event payload' },
  ),
})

export const AnalyticsEventsResponseSchema = t.Object({
  events: t.Array(
    t.Object({
      name: t.Optional(t.String()),
      event_type: t.Optional(t.String()),
      collection: t.Optional(t.String()),
      timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      user_id: t.Optional(t.String()),
      doc_id: t.Optional(t.String()),
      doc_ids: t.Optional(t.Array(t.String())),
      query: t.Optional(t.String()),
    }),
  ),
})

export const AnalyticsRuleTypeSchema = t.UnionEnum(
  ['popular_queries', 'nohits_queries', 'counter', 'log'],
  { default: undefined },
)

export const AnalyticsRuleCreateSchema = t.Object({
  name: t.String(),
  type: AnalyticsRuleTypeSchema,
  collection: t.String(),
  event_type: t.String(),
  rule_tag: t.Optional(t.String()),
  params: t.Optional(
    t.Object({
      destination_collection: t.Optional(t.String()),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      capture_search_requests: t.Optional(t.Boolean()),
      meta_fields: t.Optional(t.Array(t.String())),
      expand_query: t.Optional(t.Boolean()),
      counter_field: t.Optional(t.String()),
      weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const AnalyticsRuleUpdateSchema = t.Object(
  {
    name: t.Optional(t.String()),
    type: t.Optional(AnalyticsRuleTypeSchema),
    collection: t.Optional(
      t.String({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      }),
    ),
    event_type: t.Optional(
      t.String({
        description: "Required when creating the rule. Can't be changed on an existing rule.",
      }),
    ),
    rule_tag: t.Optional(t.String()),
    params: t.Optional(
      t.Object({
        destination_collection: t.Optional(t.String()),
        limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        capture_search_requests: t.Optional(t.Boolean()),
        meta_fields: t.Optional(t.Array(t.String())),
        expand_query: t.Optional(t.Boolean()),
        counter_field: t.Optional(t.String()),
        weight: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  },
  {
    description:
      'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
  },
)

export const AnalyticsRuleSchema = t.Intersect([AnalyticsRuleCreateSchema, t.Object({})])

export const AnalyticsStatusSchema = t.Object({
  popular_prefix_queries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  nohits_prefix_queries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  log_prefix_queries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  query_log_events: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  query_counter_events: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  doc_log_events: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  doc_counter_events: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const APIStatsResponseSchema = t.Object({
  delete_latency_ms: t.Optional(t.Number({ format: 'double' })),
  delete_requests_per_second: t.Optional(t.Number({ format: 'double' })),
  import_latency_ms: t.Optional(t.Number({ format: 'double' })),
  import_requests_per_second: t.Optional(t.Number({ format: 'double' })),
  latency_ms: t.Optional(t.Object({})),
  overloaded_requests_per_second: t.Optional(t.Number({ format: 'double' })),
  pending_write_batches: t.Optional(t.Number({ format: 'double' })),
  requests_per_second: t.Optional(t.Object({})),
  search_latency_ms: t.Optional(t.Number({ format: 'double' })),
  search_requests_per_second: t.Optional(t.Number({ format: 'double' })),
  total_requests_per_second: t.Optional(t.Number({ format: 'double' })),
  write_latency_ms: t.Optional(t.Number({ format: 'double' })),
  write_requests_per_second: t.Optional(t.Number({ format: 'double' })),
})

export const StopwordsSetUpsertSchemaSchema = t.Object(
  { stopwords: t.Array(t.String()), locale: t.Optional(t.String()) },
  { example: '{"stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n' },
)

export const StopwordsSetSchemaSchema = t.Object(
  { id: t.String(), stopwords: t.Array(t.String()), locale: t.Optional(t.String()) },
  { example: '{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n' },
)

export const StopwordsSetRetrieveSchemaSchema = t.Object(
  { stopwords: StopwordsSetSchemaSchema },
  {
    example:
      '{"stopwords": {"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}}\n',
  },
)

export const StopwordsSetsRetrieveAllSchemaSchema = t.Object(
  { stopwords: t.Array(StopwordsSetSchemaSchema) },
  {
    example:
      '{"stopwords": [{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}]}\n',
  },
)

export const PresetUpsertSchemaSchema = t.Object({
  value: t.Union([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
})

export const PresetSchemaSchema = t.Intersect([
  PresetUpsertSchemaSchema,
  t.Object({ name: t.String() }),
])

export const PresetsRetrieveSchemaSchema = t.Object({ presets: t.Array(PresetSchemaSchema) })

export const PresetDeleteSchemaSchema = t.Object({ name: t.String() })

export const DirtyValuesSchema = t.UnionEnum(
  ['coerce_or_reject', 'coerce_or_drop', 'drop', 'reject'],
  { default: undefined },
)

export const IndexActionSchema = t.UnionEnum(['create', 'update', 'upsert', 'emplace'], {
  default: undefined,
})

export const ConversationModelUpdateSchemaSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
    }),
  ),
  model_name: t.Optional(
    t.String({ description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM' }),
  ),
  api_key: t.Optional(t.String({ description: "The LLM service's API Key" })),
  history_collection: t.Optional(
    t.String({ description: 'Typesense collection that stores the historical conversations' }),
  ),
  account_id: t.Optional(
    t.String({ description: "LLM service's account ID (only applicable for Cloudflare)" }),
  ),
  system_prompt: t.Optional(
    t.String({ description: 'The system prompt that contains special instructions to the LLM' }),
  ),
  ttl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
    }),
  ),
  max_bytes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
    }),
  ),
  vllm_url: t.Optional(t.String({ description: 'URL of vLLM service' })),
  openai_url: t.Optional(
    t.String({
      description:
        'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
    }),
  ),
  openai_path: t.Optional(
    t.String({
      description:
        'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
    }),
  ),
  url: t.Optional(
    t.String({
      description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
    }),
  ),
})

export const ConversationModelCreateSchemaSchema = t.Intersect([
  ConversationModelUpdateSchemaSchema,
  t.Object({
    model_name: t.String({
      description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
    }),
    max_bytes: t.Integer({
      maximum: 9007199254740991,
      description:
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
    }),
    history_collection: t.String({
      description: 'Typesense collection that stores the historical conversations',
    }),
  }),
])

export const ConversationModelSchemaSchema = t.Intersect([
  ConversationModelCreateSchemaSchema,
  t.Object({
    id: t.String({
      description:
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
    }),
  }),
])

export const StemmingDictionarySchema = t.Object({
  id: t.String({
    example: 'irregular-plurals',
    description: 'Unique identifier for the dictionary',
  }),
  words: t.Array(
    t.Object({
      word: t.String({ example: 'people', description: 'The word form to be stemmed' }),
      root: t.String({ example: 'person', description: 'The root form of the word' }),
    }),
    { description: 'List of word mappings in the dictionary' },
  ),
})

export const NLSearchModelBaseSchema = t.Object({
  model_name: t.Optional(t.String({ description: 'Name of the NL model to use' })),
  api_key: t.Optional(t.String({ description: 'API key for the NL model service' })),
  api_url: t.Optional(t.String({ description: 'Custom API URL for the NL model service' })),
  url: t.Optional(
    t.String({
      description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
    }),
  ),
  max_bytes: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Maximum number of bytes to process' }),
  ),
  temperature: t.Optional(t.Number({ description: 'Temperature parameter for the NL model' })),
  system_prompt: t.Optional(t.String({ description: 'System prompt for the NL model' })),
  top_p: t.Optional(
    t.Number({ description: 'Top-p parameter for the NL model (Google-specific)' }),
  ),
  top_k: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Top-k parameter for the NL model (Google-specific)',
    }),
  ),
  stop_sequences: t.Optional(
    t.Array(t.String(), { description: 'Stop sequences for the NL model (Google-specific)' }),
  ),
  api_version: t.Optional(t.String({ description: 'API version for the NL model service' })),
  project_id: t.Optional(t.String({ description: 'Project ID for GCP Vertex AI' })),
  access_token: t.Optional(t.String({ description: 'Access token for GCP Vertex AI' })),
  refresh_token: t.Optional(t.String({ description: 'Refresh token for GCP Vertex AI' })),
  client_id: t.Optional(t.String({ description: 'Client ID for GCP Vertex AI' })),
  client_secret: t.Optional(t.String({ description: 'Client secret for GCP Vertex AI' })),
  service_account: t.Optional(
    t.Object(
      {
        client_email: t.String(),
        private_key: t.String(),
        token_uri: t.Optional(
          t.String({ description: 'Default: `https://oauth2.googleapis.com/token`.' }),
        ),
      },
      {
        description:
          'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
      },
    ),
  ),
  region: t.Optional(t.String({ description: 'Region for GCP Vertex AI' })),
  max_output_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum output tokens for GCP Vertex AI',
    }),
  ),
  account_id: t.Optional(t.String({ description: 'Account ID for Cloudflare-specific models' })),
})

export const NLSearchModelCreateSchemaSchema = t.Intersect([
  NLSearchModelBaseSchema,
  t.Object({ id: t.Optional(t.String({ description: 'Optional ID for the NL search model' })) }),
])

export const NLSearchModelSchemaSchema = t.Intersect([
  NLSearchModelCreateSchemaSchema,
  t.Object({ id: t.String({ description: 'ID of the NL search model' }) }),
])

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export const NLSearchModelDeleteSchemaSchema = t.Object({
  id: t.String({ description: 'ID of the deleted NL search model' }),
})

export const SynonymItemUpsertSchemaSchema = t.Object({
  synonyms: t.Array(t.String(), {
    description: 'Array of words that should be considered as synonyms',
  }),
  root: t.Optional(
    t.String({
      description:
        'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
    }),
  ),
  locale: t.Optional(
    t.String({ description: 'Locale for the synonym, leave blank to use the standard tokenizer' }),
  ),
  symbols_to_index: t.Optional(
    t.Array(t.String(), {
      description:
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
    }),
  ),
})

export const SynonymItemSchemaSchema = t.Intersect([
  t.Object({ id: t.String({ description: 'Unique identifier for the synonym item' }) }),
  SynonymItemUpsertSchemaSchema,
])

export const SynonymSetCreateSchemaSchema = t.Object({
  items: t.Array(SynonymItemSchemaSchema, { description: 'Array of synonym items' }),
})

export const SynonymSetSchemaSchema = t.Intersect([
  SynonymSetCreateSchemaSchema,
  t.Object({ name: t.String({ description: 'Name of the synonym set' }) }),
])

export const SynonymSetsRetrieveSchemaSchema = t.Object({
  synonym_sets: t.Array(SynonymSetSchemaSchema, { description: 'Array of synonym sets' }),
})

export const SynonymSetDeleteSchemaSchema = t.Object({
  name: t.String({ description: 'Name of the deleted synonym set' }),
})

export const SynonymItemDeleteSchemaSchema = t.Object({
  id: t.String({ description: 'ID of the deleted synonym item' }),
})

export const CurationRuleSchema = t.Object({
  tags: t.Optional(
    t.Array(t.String(), {
      description: 'List of tag values to associate with this curation rule.',
    }),
  ),
  query: t.Optional(t.String({ description: 'Indicates what search queries should be curated' })),
  match: t.Optional(
    t.UnionEnum(['exact', 'contains'], {
      description:
        'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
      default: undefined,
    }),
  ),
  filter_by: t.Optional(
    t.String({
      description:
        'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
    }),
  ),
  synonyms: t.Optional(
    t.Boolean({
      description:
        'Also match search queries that match `query` through synonyms. Default: false.\n',
    }),
  ),
  stem: t.Optional(
    t.Boolean({
      description:
        "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
    }),
  ),
  stemming_dictionary: t.Optional(
    t.String({
      description: 'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
    }),
  ),
})

export const CurationIncludeSchema = t.Object({
  id: t.String({ description: 'document id that should be included' }),
  position: t.Integer({
    maximum: 9007199254740991,
    description: 'position number where document should be included in the search results',
  }),
})

export const CurationExcludeSchema = t.Object({
  id: t.String({ description: 'document id that should be excluded from the search results.' }),
})

export const CurationItemCreateSchemaSchema = t.Object({
  rule: CurationRuleSchema,
  includes: t.Optional(
    t.Array(CurationIncludeSchema, {
      description:
        'List of document `id`s that should be included in the search results with their corresponding `position`s.',
    }),
  ),
  excludes: t.Optional(
    t.Array(CurationExcludeSchema, {
      description: 'List of document `id`s that should be excluded from the search results.',
    }),
  ),
  filter_by: t.Optional(
    t.String({
      description:
        'A filter by clause that is applied to any search query that matches the curation rule.\n',
    }),
  ),
  remove_matched_tokens: t.Optional(
    t.Boolean({
      description:
        "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
    }),
  ),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
      },
    ),
  ),
  sort_by: t.Optional(
    t.String({
      description:
        'A sort by clause that is applied to any search query that matches the curation rule.\n',
    }),
  ),
  replace_query: t.Optional(
    t.String({
      description:
        'Replaces the current search query with this value, when the search query matches the curation rule.\n',
    }),
  ),
  filter_curated_hits: t.Optional(
    t.Boolean({
      description:
        'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
    }),
  ),
  effective_from_ts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
    }),
  ),
  effective_to_ts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
    }),
  ),
  stop_processing: t.Optional(
    t.Boolean({
      description:
        'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
    }),
  ),
  id: t.Optional(t.String({ description: 'ID of the curation item' })),
  diversity: t.Optional(
    t.Object(
      {
        similarity_metric: t.Optional(
          t.Array(
            t.Object({
              field: t.String({ description: 'The field to compare.' }),
              method: t.UnionEnum(['equality', 'jaccard', 'vector_distance'], {
                description: "How the field's values are compared (case-insensitive).",
                default: undefined,
              }),
              weight: t.Optional(
                t.Number({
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
})

export const CurationItemSchemaSchema = t.Intersect([
  CurationItemCreateSchemaSchema,
  t.Object({ id: t.String() }),
])

export const CurationSetCreateSchemaSchema = t.Object({
  items: t.Array(CurationItemCreateSchemaSchema, { description: 'Array of curation items' }),
  description: t.Optional(t.String({ description: 'Optional description for the curation set' })),
})

export const CurationSetSchemaSchema = t.Intersect([
  CurationSetCreateSchemaSchema,
  t.Object({ name: t.String() }),
])

export const CurationSetDeleteSchemaSchema = t.Object({
  name: t.String({ description: 'Name of the deleted curation set' }),
})

export const CurationItemDeleteSchemaSchema = t.Object({
  id: t.String({ description: 'ID of the deleted curation item' }),
})

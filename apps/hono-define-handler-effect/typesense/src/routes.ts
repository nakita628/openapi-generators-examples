import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FieldSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['company_name'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['string'] }),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  facet: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  index: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    jsonSchemaExamples: [true],
  }),
  locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['el'] })),
  sort: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  infix: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [true],
  }),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of a field in another collection that should be linked to this collection so that it can be joined during query.\n',
    }),
  ),
  async_reference: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Allow documents to be indexed successfully even when the referenced document doesn't exist yet.\n",
    }),
  ),
  cascade_delete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Delete this document once every document it references is deleted. Can only be false on a `reference` field with `async_reference` set to true. Default: true.\n',
    }),
  ),
  num_dim: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [256] }),
  ),
  hnsw_params: Schema.optionalKey(
    Schema.Struct({
      ef_construction: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'Size of the candidate list while building the index. Default: 200.',
        }),
      ),
      M: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'Number of connections each node keeps in the index. Default: 16.',
        }),
      ),
    }).annotate({ description: 'Parameters of the HNSW index built for a vector field.' }),
  ),
  drop: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  store: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to false, the field value will not be stored on disk. Default: true.\n',
    }),
  ),
  vec_dist: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The distance metric to be used for vector search. Default: `cosine`. You can also use `ip` for inner product.\n',
    }),
  ),
  range_index: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enables an index optimized for range filtering on numerical fields (e.g. rating:>3.5). Default: false.\n',
    }),
  ),
  stem: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Values are stemmed before indexing in-memory. Default: false.\n',
    }),
  ),
  stem_dictionary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the stemming dictionary to use for this field',
      jsonSchemaExamples: ['irregular-plurals'],
    }),
  ),
  truncate_len: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'String tokens longer than this many characters are truncated when indexed and filtered. 0 disables truncation. Default: 100.\n',
    }),
  ),
  token_separators: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    }),
  symbols_to_index: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'List of symbols or special characters to be indexed.\n' }),
  embed: Schema.optionalKey(
    Schema.Struct({
      from: Schema.Array(Schema.String),
      model_config: Schema.Struct({
        model_name: Schema.String,
        api_key: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
        access_token: Schema.optionalKey(Schema.String),
        refresh_token: Schema.optionalKey(Schema.String),
        client_id: Schema.optionalKey(Schema.String),
        client_secret: Schema.optionalKey(Schema.String),
        project_id: Schema.optionalKey(Schema.String),
        region: Schema.optionalKey(
          Schema.String.annotate({
            description: 'GCP region of the Vertex AI model. Default: `us-central1`.',
          }),
        ),
        service_account: Schema.optionalKey(
          Schema.Struct({
            client_email: Schema.String,
            private_key: Schema.String,
            token_uri: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Default: `https://oauth2.googleapis.com/token`.',
              }),
            ),
          }).annotate({
            description:
              'GCP service account credentials, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
          }),
        ),
        document_task: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'GCP task type used when embedding documents. Default: `RETRIEVAL_DOCUMENT`.',
          }),
        ),
        query_task: Schema.optionalKey(
          Schema.String.annotate({
            description: 'GCP task type used when embedding queries. Default: `RETRIEVAL_QUERY`.',
          }),
        ),
        indexing_prefix: Schema.optionalKey(Schema.String),
        query_prefix: Schema.optionalKey(Schema.String),
      }),
    }),
  ),
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const VoiceQueryModelCollectionConfigSchema = Schema.Struct({
  model_name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ts/whisper/base.en'] }),
  ),
}).annotate({ description: 'Configuration for the voice query model\n' })

export type VoiceQueryModelCollectionConfig = Schema.Schema.Type<
  typeof VoiceQueryModelCollectionConfigSchema
>

export const CollectionSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the collection',
    jsonSchemaExamples: ['companies'],
  }),
  fields: Schema.Array(FieldSchema).annotate({
    description: 'A list of fields for querying, filtering and faceting',
    jsonSchemaExamples: [
      [
        { name: 'num_employees', type: 'int32', facet: false },
        { name: 'company_name', type: 'string', facet: false },
        { name: 'country', type: 'string', facet: true },
      ],
    ],
  }),
  default_sorting_field: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('')),
  ).annotate({
    description:
      'The name of an int32 / float field that determines the order in which the search results are ranked when a sort_by clause is not provided during searching. This field must indicate some kind of popularity.',
    jsonSchemaExamples: ['num_employees'],
  }),
  token_separators: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of symbols or special characters to be used for splitting the text into individual words in addition to space and new-line characters.\n',
    }),
  synonym_sets: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['synonym_set_1'] })).annotate({
      description: 'List of synonym set names to associate with this collection',
    }),
  ),
  enable_nested_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Enables experimental support at a collection level for nested object or object array fields. This field is only available if the Typesense server is version `0.24.0.rcn34` or later.',
    jsonSchemaExamples: [true],
  }),
  symbols_to_index: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 1, {
        expected: 'a string of 1 character',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'List of symbols or special characters to be indexed.\n' }),
  curation_sets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of curation set names to associate with this collection',
    }),
  ),
  voice_query_model: Schema.optionalKey(VoiceQueryModelCollectionConfigSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Optional details about the collection, e.g., when it was created, who created it etc.\n',
    }),
  ),
})

export type CollectionSchema = Schema.Schema.Type<typeof CollectionSchemaSchema>

export const CollectionUpdateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.optionalKey(
      Schema.Array(FieldSchema).annotate({
        description: 'A list of fields for querying, filtering and faceting',
        jsonSchemaExamples: [
          [
            { name: 'company_name', type: 'string', facet: false },
            { name: 'num_employees', type: 'int32', facet: false },
            { name: 'country', type: 'string', facet: true },
          ],
        ],
      }),
    ),
    synonym_sets: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['synonym_set_1'] })).annotate({
        description: 'List of synonym set names to associate with this collection',
      }),
    ),
    curation_sets: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of curation set names to associate with this collection',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Optional details about the collection, e.g., when it was created, who created it etc.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length >= 1))

export type CollectionUpdateSchema = Schema.Schema.Type<typeof CollectionUpdateSchemaSchema>

export const CollectionResponseSchema = (() => {
  const M0 = CollectionSchemaSchema
  const M1 = Schema.Struct({
    num_documents: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of documents in the collection', readOnly: true }),
    created_at: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Timestamp of when the collection was created (Unix epoch in seconds)',
        readOnly: true,
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionResponse = Schema.Schema.Type<typeof CollectionResponseSchema>

export const CollectionAliasSchemaSchema = Schema.Struct({
  collection_name: Schema.String.annotate({
    description: 'Name of the collection you wish to map the alias to',
  }),
})

export type CollectionAliasSchema = Schema.Schema.Type<typeof CollectionAliasSchemaSchema>

export const CollectionAliasSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the collection alias', readOnly: true }),
  collection_name: Schema.String.annotate({
    description: 'Name of the collection the alias mapped to',
  }),
})

export type CollectionAlias = Schema.Schema.Type<typeof CollectionAliasSchema>

export const CollectionAliasesResponseSchema = Schema.Struct({
  aliases: Schema.Array(CollectionAliasSchema),
})

export type CollectionAliasesResponse = Schema.Schema.Type<typeof CollectionAliasesResponseSchema>

export const FacetCountsSchema = Schema.Struct({
  counts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        highlighted: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
        parent: Schema.optionalKey(Schema.Struct({})),
      }),
    ),
  ),
  field_name: Schema.optionalKey(Schema.String),
  sampled: Schema.optionalKey(Schema.Boolean),
  stats: Schema.optionalKey(
    Schema.Struct({
      max: Schema.optionalKey(Schema.Number),
      min: Schema.optionalKey(Schema.Number),
      sum: Schema.optionalKey(Schema.Number),
      total_values: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      avg: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type FacetCounts = Schema.Schema.Type<typeof FacetCountsSchema>

export const SearchHighlightSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['company_name'] })),
  snippet: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Present only for (non-array) string fields',
      jsonSchemaExamples: ['<mark>Stark</mark> Industries'],
    }),
  ),
  snippets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Present only for (array) string[] fields',
      jsonSchemaExamples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full field value with highlighting, present only for (non-array) string fields',
      jsonSchemaExamples: ['<mark>Stark</mark> Industries is a major supplier of space equipment.'],
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Full field value with highlighting, present only for (array) string[] fields',
      jsonSchemaExamples: [['<mark>Stark</mark> Industries', '<mark>Stark</mark> Corp']],
    }),
  ),
  indices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The indices property will be present only for string[] fields and will contain the corresponding indices of the snippets in the search field',
      jsonSchemaExamples: [1],
    }),
  ),
  matched_tokens: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type SearchHighlight = Schema.Schema.Type<typeof SearchHighlightSchema>

export const SearchResultHitSchema = Schema.Struct({
  highlights: Schema.optionalKey(
    Schema.Array(SearchHighlightSchema).annotate({
      description: '(Deprecated) Contains highlighted portions of the search fields',
    }),
  ),
  highlight: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Highlighted version of the matching document' }),
  ),
  document: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({})).annotate({
      description: 'Can be any key-value pair',
    }),
  ),
  text_match: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  text_match_info: Schema.optionalKey(
    Schema.Struct({
      best_field_score: Schema.optionalKey(Schema.String),
      best_field_weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      fields_matched: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      num_tokens_dropped: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      score: Schema.optionalKey(Schema.String),
      tokens_matched: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      typo_prefix_score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  geo_distance_meters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description: 'Can be any key-value pair',
    }),
  ),
  vector_distance: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: "Distance between the query vector and matching document's vector value",
    }),
  ),
  hybrid_search_info: Schema.optionalKey(
    Schema.Struct({
      rank_fusion_score: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'Combined score from rank fusion of text and vector search' }),
      ),
    }).annotate({ description: 'Information about hybrid search scoring' }),
  ),
  search_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Returned only for union query response. Indicates the index of the query which this document matched to.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type SearchResultHit = Schema.Schema.Type<typeof SearchResultHitSchema>

export const SearchGroupedHitSchema = Schema.Struct({
  found: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  group_key: Schema.Array(Schema.Unknown),
  hits: Schema.Array(SearchResultHitSchema).annotate({
    description: 'The documents that matched the search query',
  }),
})

export type SearchGroupedHit = Schema.Schema.Type<typeof SearchGroupedHitSchema>

export const SearchRequestParamsSchema = Schema.Struct({
  collection_name: Schema.String,
  first_q: Schema.optionalKey(Schema.String),
  q: Schema.String,
  per_page: Schema.Number.check(Schema.isInt()),
  voice_query: Schema.optionalKey(
    Schema.Struct({ transcribed_query: Schema.optionalKey(Schema.String) }),
  ),
})

export type SearchRequestParams = Schema.Schema.Type<typeof SearchRequestParamsSchema>

export const SearchResultConversationSchema = Schema.Struct({
  answer: Schema.String,
  conversation_history: Schema.Array(Schema.Struct({})),
  conversation_id: Schema.String,
  query: Schema.String,
})

export type SearchResultConversation = Schema.Schema.Type<typeof SearchResultConversationSchema>

export const SearchResultSchema = Schema.Struct({
  facet_counts: Schema.optionalKey(Schema.Array(FacetCountsSchema)),
  found: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of documents found' }),
  ),
  found_docs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  search_time_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of milliseconds the search took',
    }),
  ),
  out_of: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of documents in the collection',
    }),
  ),
  search_cutoff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the search was cut off' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The search result page number' }),
  ),
  grouped_hits: Schema.optionalKey(Schema.Array(SearchGroupedHitSchema)),
  hits: Schema.optionalKey(
    Schema.Array(SearchResultHitSchema).annotate({
      description: 'The documents that matched the search query',
    }),
  ),
  request_params: Schema.optionalKey(SearchRequestParamsSchema),
  conversation: Schema.optionalKey(SearchResultConversationSchema),
  union_request_params: Schema.optionalKey(
    Schema.Array(SearchRequestParamsSchema).annotate({
      description: 'Returned only for union query response.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Custom JSON object that can be returned in the search response',
    }),
  ),
})

export type SearchResult = Schema.Schema.Type<typeof SearchResultSchema>

export const SearchSynonymSchemaSchema = Schema.Struct({
  root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For 1-way synonyms, indicates the root word that words in the `synonyms` parameter map to.',
    }),
  ),
  synonyms: Schema.Array(Schema.String).annotate({
    description: 'Array of words that should be considered as synonyms.',
  }),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Locale for the synonym, leave blank to use the standard tokenizer.',
    }),
  ),
  symbols_to_index: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is.',
    }),
  ),
})

export type SearchSynonymSchema = Schema.Schema.Type<typeof SearchSynonymSchemaSchema>

export const SearchSynonymSchema = (() => {
  const M0 = SearchSynonymSchemaSchema
  const M1 = Schema.Struct({ id: Schema.String.annotate({ readOnly: true }) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SearchSynonym = Schema.Schema.Type<typeof SearchSynonymSchema>

export const SearchSynonymDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The id of the synonym that was deleted' }),
})

export type SearchSynonymDeleteResponse = Schema.Schema.Type<
  typeof SearchSynonymDeleteResponseSchema
>

export const SearchSynonymsResponseSchema = Schema.Struct({
  synonyms: Schema.Array(SearchSynonymSchema),
})

export type SearchSynonymsResponse = Schema.Schema.Type<typeof SearchSynonymsResponseSchema>

export const HealthStatusSchema = Schema.Struct({ ok: Schema.Boolean })

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const SchemaChangeStatusSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the collection being modified' }),
  ),
  validated_docs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of documents that have been validated',
    }),
  ),
  altered_docs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of documents that have been altered',
    }),
  ),
})

export type SchemaChangeStatus = Schema.Schema.Type<typeof SchemaChangeStatusSchema>

export const SuccessStatusSchema = Schema.Struct({ success: Schema.Boolean })

export type SuccessStatus = Schema.Schema.Type<typeof SuccessStatusSchema>

export const ApiResponseSchema = Schema.Struct({ message: Schema.String })

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const ApiKeySchemaSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  description: Schema.String,
  actions: Schema.Array(Schema.String),
  collections: Schema.Array(Schema.String),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  autodelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Delete the key once it has expired, instead of keeping it. Expired keys are purged hourly. Default: false.\n',
    }),
  ),
})

export type ApiKeySchema = Schema.Schema.Type<typeof ApiKeySchemaSchema>

export const ApiKeySchema = (() => {
  const M0 = ApiKeySchemaSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ readOnly: true }),
    ),
    value_prefix: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ApiKey = Schema.Schema.Type<typeof ApiKeySchema>

export const ApiKeyDeleteResponseSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The id of the API key that was deleted' }),
})

export type ApiKeyDeleteResponse = Schema.Schema.Type<typeof ApiKeyDeleteResponseSchema>

export const ApiKeysResponseSchema = Schema.Struct({ keys: Schema.Array(ApiKeySchema) })

export type ApiKeysResponse = Schema.Schema.Type<typeof ApiKeysResponseSchema>

export const MultiSearchResultItemSchema = (() => {
  const M0 = SearchResultSchema
  const M1 = Schema.Struct({
    code: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'HTTP error code' }),
    ),
    error: Schema.optionalKey(Schema.String.annotate({ description: 'Error description' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MultiSearchResultItem = Schema.Schema.Type<typeof MultiSearchResultItemSchema>

export const MultiSearchResultSchema = Schema.Struct({
  results: Schema.Array(MultiSearchResultItemSchema),
  conversation: Schema.optionalKey(SearchResultConversationSchema),
})

export type MultiSearchResult = Schema.Schema.Type<typeof MultiSearchResultSchema>

export const DropTokensModeSchema = Schema.Literals([
  'right_to_left',
  'left_to_right',
  'both_sides:3',
]).annotate({
  description:
    'Dictates the direction in which the words in the query must be dropped when the original words in the query do not appear in any document. Values: right_to_left (default), left_to_right, both_sides:3 A note on both_sides:3 - for queries up to 3 tokens (words) in length, this mode will drop tokens from both sides and exhaustively rank all matching results. If query length is greater than 3 words, Typesense will just fallback to default behavior of right_to_left\n',
})

export type DropTokensMode = Schema.Schema.Type<typeof DropTokensModeSchema>

export const SearchParametersSchema = Schema.Struct({
  q: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
    }),
  ),
  query_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
    }),
  ),
  validate_field_names: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
    }),
  ),
  nl_query: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use natural language processing to parse the query.',
    }),
  ),
  nl_model_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the natural language model to use.' }),
  ),
  nl_query_prompt_cache_ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
    }),
  ),
  query_by_weights: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
    }),
  ),
  text_match_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
    }),
  ),
  infix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
    }),
  ),
  max_extra_prefix: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  max_extra_suffix: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  filter_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
      jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
    }),
  ),
  enable_lazy_filter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
    }),
  ),
  max_filter_by_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
    }),
  ),
  sort_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
      jsonSchemaExamples: ['num_employees:desc'],
    }),
  ),
  facet_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
    }),
  ),
  max_facet_values: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of facet values to be returned.',
    }),
  ),
  facet_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
    }),
  ),
  facet_query_num_typos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
    }),
  ),
  num_typos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Results from this specific page number would be fetched.',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results to fetch per page. Default: 10',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
    }),
  ),
  group_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
    }),
  ),
  group_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
    }),
  ),
  group_missing_values: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
    }),
  ),
  group_max_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
    }),
  ),
  include_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields from the document to include in the search result',
    }),
  ),
  exclude_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields from the document to exclude in the search result',
    }),
  ),
  highlight_full_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields which should be highlighted fully without snippeting',
    }),
  ),
  highlight_affix_num_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
    }),
  ),
  highlight_start_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
    }),
  ),
  highlight_end_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
    }),
  ),
  enable_highlight_v1: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
  }),
  enable_analytics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
  }),
  analytics_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A tag recorded with the analytics events this search query generates.\n',
    }),
  ),
  snippet_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
    }),
  ),
  synonym_sets: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of synonym set names to associate with this search query',
      jsonSchemaExamples: ['synonym_set_1,synonym_set_2'],
    }),
  ),
  drop_tokens_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
    }),
  ),
  drop_tokens_mode: Schema.optionalKey(DropTokensModeSchema),
  typo_tokens_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
    }),
  ),
  enable_typos_for_alpha_numerical_tokens: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
    }),
  ),
  filter_curated_hits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
    }),
  ),
  enable_synonyms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
    }),
  ),
  synonym_prefix: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
    }),
  ),
  demote_synonym_match: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
    }),
  ),
  synonym_num_typos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
    }),
  ),
  pinned_hits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  hidden_hits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  curation_tags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma separated list of tags to trigger the curations rules that match the tags.',
    }),
  ),
  highlight_fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of custom fields that must be highlighted even if you don't query for them\n",
    }),
  ),
  rerank_hybrid_matches: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
  }),
  split_join_tokens: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
    }),
  ),
  pre_segmented_query: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
    }),
  ),
  preset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
    }),
  ),
  enable_curations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
    },
  ),
  prioritize_exact_match: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Set this parameter to true to ensure that an exact match is ranked above the others\n',
  }),
  max_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Control the number of words that Typesense considers for typo and prefix searching.\n',
    }),
  ),
  prioritize_token_position: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
  }),
  prioritize_num_matching_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
  }),
  enable_typos_for_numerical_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Make Typesense disable typos for numerical tokens.\n' }),
  exhaustive_search: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
    }),
  ),
  search_cutoff_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
    }),
  ),
  limit_hits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
    }),
  ),
  use_cache: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable server side caching of search query results. By default, caching is disabled.\n',
    }),
  ),
  cache_ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
    }),
  ),
  min_len_1typo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  min_len_2typo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  vector_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
    }),
  ),
  remote_embedding_timeout_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
    }),
  ),
  remote_embedding_num_tries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of times to retry fetching remote embeddings.\n',
    }),
  ),
  facet_strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
    }),
  ),
  stopwords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
    }),
  ),
  facet_return_parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
    }),
  ),
  facet_sample_percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
    }),
  ),
  facet_sample_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
    }),
  ),
  facet_sample_slope: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
    }),
  ),
  voice_query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
    }),
  ),
  conversation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable conversational search.\n' }),
  ),
  conversation_model_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of Conversation Model to be used.\n' }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
    }),
  ),
  diversity_lambda: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
    }),
  ),
})

export type SearchParameters = Schema.Schema.Type<typeof SearchParametersSchema>

export const MultiSearchParametersSchema = Schema.Struct({
  q: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
    }),
  ),
  query_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
    }),
  ),
  nl_query: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to use natural language processing to parse the query.',
    }),
  ),
  nl_model_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the natural language model to use.' }),
  ),
  nl_query_prompt_cache_ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
    }),
  ),
  query_by_weights: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
    }),
  ),
  text_match_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
    }),
  ),
  infix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
    }),
  ),
  max_extra_prefix: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  max_extra_suffix: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
    }),
  ),
  filter_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
      jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
    }),
  ),
  enable_lazy_filter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
    }),
  ),
  max_filter_by_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
    }),
  ),
  sort_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
    }),
  ),
  facet_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
    }),
  ),
  max_facet_values: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of facet values to be returned.',
    }),
  ),
  facet_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
    }),
  ),
  facet_query_num_typos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
    }),
  ),
  num_typos: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Results from this specific page number would be fetched.',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results to fetch per page. Default: 10',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
    }),
  ),
  group_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
    }),
  ),
  group_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
    }),
  ),
  group_missing_values: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
    }),
  ),
  group_max_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
    }),
  ),
  include_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields from the document to include in the search result',
    }),
  ),
  exclude_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields from the document to exclude in the search result',
    }),
  ),
  highlight_full_fields: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of fields which should be highlighted fully without snippeting',
    }),
  ),
  highlight_affix_num_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
    }),
  ),
  highlight_start_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
    }),
  ),
  highlight_end_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
    }),
  ),
  enable_highlight_v1: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
  }),
  snippet_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
    }),
  ),
  drop_tokens_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
    }),
  ),
  drop_tokens_mode: Schema.optionalKey(DropTokensModeSchema),
  typo_tokens_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
    }),
  ),
  enable_typos_for_alpha_numerical_tokens: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
    }),
  ),
  filter_curated_hits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
    }),
  ),
  enable_synonyms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
    }),
  ),
  synonym_sets: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of synonym set names to associate with this search query',
      jsonSchemaExamples: ['synonym_set_1,synonym_set_2'],
    }),
  ),
  enable_analytics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
  }),
  analytics_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A tag recorded with the analytics events this search query generates.\n',
    }),
  ),
  synonym_prefix: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow synonym resolution on word prefixes in the query. Default: false\n',
    }),
  ),
  demote_synonym_match: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
    }),
  ),
  synonym_num_typos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
    }),
  ),
  pinned_hits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  hidden_hits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
    }),
  ),
  curation_tags: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma separated list of tags to trigger the curations rules that match the tags.',
    }),
  ),
  highlight_fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A list of custom fields that must be highlighted even if you don't query for them\n",
    }),
  ),
  rerank_hybrid_matches: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
  }),
  split_join_tokens: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
    }),
  ),
  pre_segmented_query: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
  }),
  preset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
    }),
  ),
  enable_curations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
    },
  ),
  prioritize_exact_match: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Set this parameter to true to ensure that an exact match is ranked above the others\n',
  }),
  max_candidates: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Control the number of words that Typesense considers for typo and prefix searching.\n',
    }),
  ),
  prioritize_token_position: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
  }),
  prioritize_num_matching_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
  }),
  enable_typos_for_numerical_tokens: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Make Typesense disable typos for numerical tokens.\n' }),
  exhaustive_search: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
    }),
  ),
  search_cutoff_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
    }),
  ),
  limit_hits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
    }),
  ),
  use_cache: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable server side caching of search query results. By default, caching is disabled.\n',
    }),
  ),
  cache_ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
    }),
  ),
  min_len_1typo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  min_len_2typo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
    }),
  ),
  vector_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
    }),
  ),
  remote_embedding_timeout_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
    }),
  ),
  remote_embedding_num_tries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of times to retry fetching remote embeddings.\n',
    }),
  ),
  facet_strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
    }),
  ),
  stopwords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
    }),
  ),
  facet_return_parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
    }),
  ),
  facet_sample_percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
    }),
  ),
  facet_sample_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
    }),
  ),
  facet_sample_slope: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
    }),
  ),
  voice_query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
    }),
  ),
  conversation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable conversational search.\n' }),
  ),
  conversation_model_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of Conversation Model to be used.\n' }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
    }),
  ),
  conversation_stream: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
    }),
  ),
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
    }),
  ),
  limit_multi_searches: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
    }),
  ),
  validate_field_names: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
    }),
  ),
  diversity_lambda: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
    }),
  ),
}).annotate({ description: 'Parameters for the multi search API.\n' })

export type MultiSearchParameters = Schema.Schema.Type<typeof MultiSearchParametersSchema>

export const MultiSearchCollectionParametersSchema = (() => {
  const M0 = MultiSearchParametersSchema
  const M1 = Schema.Struct({
    'x-typesense-api-key': Schema.optionalKey(
      Schema.String.annotate({
        description: 'A separate search API key for each search within a multi_search request',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MultiSearchCollectionParameters = Schema.Schema.Type<
  typeof MultiSearchCollectionParametersSchema
>

export const MultiSearchSearchesParameterSchema = Schema.Struct({
  union: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'When true, merges the search results from each search query into a single ordered set of hits.',
  }),
  remove_duplicates: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'When `union` is true, keeps only the highest-ranked hit of a document that more than one search returns. Ignored when the searches use `group_by`.\n',
    },
  ),
  searches: Schema.Array(MultiSearchCollectionParametersSchema),
})

export type MultiSearchSearchesParameter = Schema.Schema.Type<
  typeof MultiSearchSearchesParameterSchema
>

export const AnalyticsEventCreateResponseSchema = Schema.Struct({ ok: Schema.Boolean })

export type AnalyticsEventCreateResponse = Schema.Schema.Type<
  typeof AnalyticsEventCreateResponseSchema
>

export const AnalyticsEventSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the analytics rule this event corresponds to',
  }),
  event_type: Schema.String.annotate({
    description: 'Type of event (e.g., click, conversion, query, visit)',
  }),
  data: Schema.Struct({
    user_id: Schema.optionalKey(Schema.String),
    doc_id: Schema.optionalKey(Schema.String),
    doc_ids: Schema.optionalKey(Schema.Array(Schema.String)),
    q: Schema.optionalKey(Schema.String),
    analytics_tag: Schema.optionalKey(Schema.String),
  }).annotate({ description: 'Event payload' }),
})

export type AnalyticsEvent = Schema.Schema.Type<typeof AnalyticsEventSchema>

export const AnalyticsEventsResponseSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      event_type: Schema.optionalKey(Schema.String),
      collection: Schema.optionalKey(Schema.String),
      timestamp: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      user_id: Schema.optionalKey(Schema.String),
      doc_id: Schema.optionalKey(Schema.String),
      doc_ids: Schema.optionalKey(Schema.Array(Schema.String)),
      query: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type AnalyticsEventsResponse = Schema.Schema.Type<typeof AnalyticsEventsResponseSchema>

export const AnalyticsRuleTypeSchema = Schema.Literals([
  'popular_queries',
  'nohits_queries',
  'counter',
  'log',
])

export type AnalyticsRuleType = Schema.Schema.Type<typeof AnalyticsRuleTypeSchema>

export const AnalyticsRuleCreateSchema = Schema.Struct({
  name: Schema.String,
  type: AnalyticsRuleTypeSchema,
  collection: Schema.String,
  event_type: Schema.String,
  rule_tag: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(
    Schema.Struct({
      destination_collection: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      capture_search_requests: Schema.optionalKey(Schema.Boolean),
      meta_fields: Schema.optionalKey(Schema.Array(Schema.String)),
      expand_query: Schema.optionalKey(Schema.Boolean),
      counter_field: Schema.optionalKey(Schema.String),
      weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export type AnalyticsRuleCreate = Schema.Schema.Type<typeof AnalyticsRuleCreateSchema>

export const AnalyticsRuleUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(AnalyticsRuleTypeSchema),
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required when creating the rule. Can't be changed on an existing rule.",
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required when creating the rule. Can't be changed on an existing rule.",
    }),
  ),
  rule_tag: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(
    Schema.Struct({
      destination_collection: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      capture_search_requests: Schema.optionalKey(Schema.Boolean),
      meta_fields: Schema.optionalKey(Schema.Array(Schema.String)),
      expand_query: Schema.optionalKey(Schema.Boolean),
      counter_field: Schema.optionalKey(Schema.String),
      weight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({
  description:
    'Fields allowed to update on an analytics rule. When no rule has this name, the rule is created, and `type`, `collection` and `event_type` are required.\n',
})

export type AnalyticsRuleUpdate = Schema.Schema.Type<typeof AnalyticsRuleUpdateSchema>

export const AnalyticsRuleSchema = (() => {
  const M0 = AnalyticsRuleCreateSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalyticsRule = Schema.Schema.Type<typeof AnalyticsRuleSchema>

export const AnalyticsStatusSchema = Schema.Struct({
  popular_prefix_queries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nohits_prefix_queries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_prefix_queries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  query_log_events: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  query_counter_events: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  doc_log_events: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  doc_counter_events: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AnalyticsStatus = Schema.Schema.Type<typeof AnalyticsStatusSchema>

export const APIStatsResponseSchema = Schema.Struct({
  delete_latency_ms: Schema.optionalKey(Schema.Number),
  delete_requests_per_second: Schema.optionalKey(Schema.Number),
  import_latency_ms: Schema.optionalKey(Schema.Number),
  import_requests_per_second: Schema.optionalKey(Schema.Number),
  latency_ms: Schema.optionalKey(Schema.Struct({})),
  overloaded_requests_per_second: Schema.optionalKey(Schema.Number),
  pending_write_batches: Schema.optionalKey(Schema.Number),
  requests_per_second: Schema.optionalKey(Schema.Struct({})),
  search_latency_ms: Schema.optionalKey(Schema.Number),
  search_requests_per_second: Schema.optionalKey(Schema.Number),
  total_requests_per_second: Schema.optionalKey(Schema.Number),
  write_latency_ms: Schema.optionalKey(Schema.Number),
  write_requests_per_second: Schema.optionalKey(Schema.Number),
})

export type APIStatsResponse = Schema.Schema.Type<typeof APIStatsResponseSchema>

export const StopwordsSetUpsertSchemaSchema = Schema.Struct({
  stopwords: Schema.Array(Schema.String),
  locale: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: ['{"stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n'],
})

export type StopwordsSetUpsertSchema = Schema.Schema.Type<typeof StopwordsSetUpsertSchemaSchema>

export const StopwordsSetSchemaSchema = Schema.Struct({
  id: Schema.String,
  stopwords: Schema.Array(Schema.String),
  locale: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    '{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}\n',
  ],
})

export type StopwordsSetSchema = Schema.Schema.Type<typeof StopwordsSetSchemaSchema>

export const StopwordsSetRetrieveSchemaSchema = Schema.Struct({
  stopwords: StopwordsSetSchemaSchema,
}).annotate({
  jsonSchemaExamples: [
    '{"stopwords": {"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}}\n',
  ],
})

export type StopwordsSetRetrieveSchema = Schema.Schema.Type<typeof StopwordsSetRetrieveSchemaSchema>

export const StopwordsSetsRetrieveAllSchemaSchema = Schema.Struct({
  stopwords: Schema.Array(StopwordsSetSchemaSchema),
}).annotate({
  jsonSchemaExamples: [
    '{"stopwords": [{"id": "countries", "stopwords": ["Germany", "France", "Italy"], "locale": "en"}]}\n',
  ],
})

export type StopwordsSetsRetrieveAllSchema = Schema.Schema.Type<
  typeof StopwordsSetsRetrieveAllSchemaSchema
>

export const PresetUpsertSchemaSchema = Schema.Struct({
  value: Schema.Union([SearchParametersSchema, MultiSearchSearchesParameterSchema]),
})

export type PresetUpsertSchema = Schema.Schema.Type<typeof PresetUpsertSchemaSchema>

export const PresetSchemaSchema = (() => {
  const M0 = PresetUpsertSchemaSchema
  const M1 = Schema.Struct({ name: Schema.String })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PresetSchema = Schema.Schema.Type<typeof PresetSchemaSchema>

export const PresetsRetrieveSchemaSchema = Schema.Struct({
  presets: Schema.Array(PresetSchemaSchema),
})

export type PresetsRetrieveSchema = Schema.Schema.Type<typeof PresetsRetrieveSchemaSchema>

export const PresetDeleteSchemaSchema = Schema.Struct({ name: Schema.String })

export type PresetDeleteSchema = Schema.Schema.Type<typeof PresetDeleteSchemaSchema>

export const DirtyValuesSchema = Schema.Literals([
  'coerce_or_reject',
  'coerce_or_drop',
  'drop',
  'reject',
])

export type DirtyValues = Schema.Schema.Type<typeof DirtyValuesSchema>

export const IndexActionSchema = Schema.Literals(['create', 'update', 'upsert', 'emplace'])

export type IndexAction = Schema.Schema.Type<typeof IndexActionSchema>

export const ConversationModelUpdateSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
    }),
  ),
  model_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
    }),
  ),
  api_key: Schema.optionalKey(Schema.String.annotate({ description: "The LLM service's API Key" })),
  history_collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Typesense collection that stores the historical conversations',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "LLM service's account ID (only applicable for Cloudflare)",
    }),
  ),
  system_prompt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The system prompt that contains special instructions to the LLM',
    }),
  ),
  ttl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
    }),
  ),
  max_bytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
    }),
  ),
  vllm_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of vLLM service' })),
  openai_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
    }),
  ),
  openai_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
    }),
  ),
})

export type ConversationModelUpdateSchema = Schema.Schema.Type<
  typeof ConversationModelUpdateSchemaSchema
>

export const ConversationModelCreateSchemaSchema = (() => {
  const M0 = ConversationModelUpdateSchemaSchema
  const M1 = Schema.Struct({
    model_name: Schema.String.annotate({
      description: 'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
    }),
    max_bytes: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
    }),
    history_collection: Schema.String.annotate({
      description: 'Typesense collection that stores the historical conversations',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationModelCreateSchema = Schema.Schema.Type<
  typeof ConversationModelCreateSchemaSchema
>

export const ConversationModelSchemaSchema = (() => {
  const M0 = ConversationModelCreateSchemaSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({
      description:
        'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationModelSchema = Schema.Schema.Type<typeof ConversationModelSchemaSchema>

export const StemmingDictionarySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the dictionary',
    jsonSchemaExamples: ['irregular-plurals'],
  }),
  words: Schema.Array(
    Schema.Struct({
      word: Schema.String.annotate({
        description: 'The word form to be stemmed',
        jsonSchemaExamples: ['people'],
      }),
      root: Schema.String.annotate({
        description: 'The root form of the word',
        jsonSchemaExamples: ['person'],
      }),
    }),
  ).annotate({ description: 'List of word mappings in the dictionary' }),
})

export type StemmingDictionary = Schema.Schema.Type<typeof StemmingDictionarySchema>

export const NLSearchModelBaseSchema = Schema.Struct({
  model_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the NL model to use' }),
  ),
  api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'API key for the NL model service' }),
  ),
  api_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom API URL for the NL model service' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
    }),
  ),
  max_bytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of bytes to process',
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Temperature parameter for the NL model' }),
  ),
  system_prompt: Schema.optionalKey(
    Schema.String.annotate({ description: 'System prompt for the NL model' }),
  ),
  top_p: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Top-p parameter for the NL model (Google-specific)' }),
  ),
  top_k: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Top-k parameter for the NL model (Google-specific)',
    }),
  ),
  stop_sequences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Stop sequences for the NL model (Google-specific)',
    }),
  ),
  api_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'API version for the NL model service' }),
  ),
  project_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Project ID for GCP Vertex AI' }),
  ),
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access token for GCP Vertex AI' }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Refresh token for GCP Vertex AI' }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID for GCP Vertex AI' }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client secret for GCP Vertex AI' }),
  ),
  service_account: Schema.optionalKey(
    Schema.Struct({
      client_email: Schema.String,
      private_key: Schema.String,
      token_uri: Schema.optionalKey(
        Schema.String.annotate({ description: 'Default: `https://oauth2.googleapis.com/token`.' }),
      ),
    }).annotate({
      description:
        'GCP service account credentials for Vertex AI, used instead of `access_token`, `refresh_token`, `client_id` and `client_secret`.\n',
    }),
  ),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Region for GCP Vertex AI' })),
  max_output_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum output tokens for GCP Vertex AI',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID for Cloudflare-specific models' }),
  ),
})

export type NLSearchModelBase = Schema.Schema.Type<typeof NLSearchModelBaseSchema>

export const NLSearchModelCreateSchemaSchema = (() => {
  const M0 = NLSearchModelBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional ID for the NL search model' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NLSearchModelCreateSchema = Schema.Schema.Type<typeof NLSearchModelCreateSchemaSchema>

export const NLSearchModelSchemaSchema = (() => {
  const M0 = NLSearchModelCreateSchemaSchema
  const M1 = Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the NL search model' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NLSearchModelSchema = Schema.Schema.Type<typeof NLSearchModelSchemaSchema>

export const NLSearchModelUpdateSchemaSchema = NLSearchModelCreateSchemaSchema

export type NLSearchModelUpdateSchema = Schema.Schema.Type<typeof NLSearchModelUpdateSchemaSchema>

export const NLSearchModelDeleteSchemaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the deleted NL search model' }),
})

export type NLSearchModelDeleteSchema = Schema.Schema.Type<typeof NLSearchModelDeleteSchemaSchema>

export const SynonymItemUpsertSchemaSchema = Schema.Struct({
  synonyms: Schema.Array(Schema.String).annotate({
    description: 'Array of words that should be considered as synonyms',
  }),
  root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For 1-way synonyms, indicates the root word that words in the synonyms parameter map to',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Locale for the synonym, leave blank to use the standard tokenizer',
    }),
  ),
  symbols_to_index: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'By default, special characters are dropped from synonyms. Use this attribute to specify which special characters should be indexed as is',
    }),
  ),
})

export type SynonymItemUpsertSchema = Schema.Schema.Type<typeof SynonymItemUpsertSchemaSchema>

export const SynonymItemSchemaSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.String.annotate({ description: 'Unique identifier for the synonym item' }),
  })
  const M1 = SynonymItemUpsertSchemaSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SynonymItemSchema = Schema.Schema.Type<typeof SynonymItemSchemaSchema>

export const SynonymSetCreateSchemaSchema = Schema.Struct({
  items: Schema.Array(SynonymItemSchemaSchema).annotate({ description: 'Array of synonym items' }),
})

export type SynonymSetCreateSchema = Schema.Schema.Type<typeof SynonymSetCreateSchemaSchema>

export const SynonymSetSchemaSchema = (() => {
  const M0 = SynonymSetCreateSchemaSchema
  const M1 = Schema.Struct({
    name: Schema.String.annotate({ description: 'Name of the synonym set' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SynonymSetSchema = Schema.Schema.Type<typeof SynonymSetSchemaSchema>

export const SynonymSetsRetrieveSchemaSchema = Schema.Struct({
  synonym_sets: Schema.Array(SynonymSetSchemaSchema).annotate({
    description: 'Array of synonym sets',
  }),
})

export type SynonymSetsRetrieveSchema = Schema.Schema.Type<typeof SynonymSetsRetrieveSchemaSchema>

export const SynonymSetDeleteSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the deleted synonym set' }),
})

export type SynonymSetDeleteSchema = Schema.Schema.Type<typeof SynonymSetDeleteSchemaSchema>

export const SynonymItemDeleteSchemaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the deleted synonym item' }),
})

export type SynonymItemDeleteSchema = Schema.Schema.Type<typeof SynonymItemDeleteSchemaSchema>

export const CurationRuleSchema = Schema.Struct({
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of tag values to associate with this curation rule.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates what search queries should be curated' }),
  ),
  match: Schema.optionalKey(
    Schema.Literals(['exact', 'contains']).annotate({
      description:
        'Indicates whether the match on the query term should be `exact` or `contains`. If we want to match all queries that contained the word `apple`, we will use the `contains` match instead.\n',
    }),
  ),
  filter_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates that the curation should apply when the filter_by parameter in a search query exactly matches the string specified here (including backticks, spaces, brackets, etc).\n',
    }),
  ),
  synonyms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Also match search queries that match `query` through synonyms. Default: false.\n',
    }),
  ),
  stem: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Stem both the rule's `query` and the search query before matching them. Default: false.\n",
    }),
  ),
  stemming_dictionary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the stemming dictionary to stem with. Only used when `stem` is true.\n',
    }),
  ),
})

export type CurationRule = Schema.Schema.Type<typeof CurationRuleSchema>

export const CurationIncludeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'document id that should be included' }),
  position: Schema.Number.check(Schema.isInt()).annotate({
    description: 'position number where document should be included in the search results',
  }),
})

export type CurationInclude = Schema.Schema.Type<typeof CurationIncludeSchema>

export const CurationExcludeSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'document id that should be excluded from the search results.',
  }),
})

export type CurationExclude = Schema.Schema.Type<typeof CurationExcludeSchema>

export const CurationItemCreateSchemaSchema = Schema.Struct({
  rule: CurationRuleSchema,
  includes: Schema.optionalKey(
    Schema.Array(CurationIncludeSchema).annotate({
      description:
        'List of document `id`s that should be included in the search results with their corresponding `position`s.',
    }),
  ),
  excludes: Schema.optionalKey(
    Schema.Array(CurationExcludeSchema).annotate({
      description: 'List of document `id`s that should be excluded from the search results.',
    }),
  ),
  filter_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A filter by clause that is applied to any search query that matches the curation rule.\n',
    }),
  ),
  remove_matched_tokens: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
    }),
  ),
  sort_by: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A sort by clause that is applied to any search query that matches the curation rule.\n',
    }),
  ),
  replace_query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Replaces the current search query with this value, when the search query matches the curation rule.\n',
    }),
  ),
  filter_curated_hits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
    }),
  ),
  effective_from_ts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
    }),
  ),
  effective_to_ts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
    }),
  ),
  stop_processing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the curation item' })),
  diversity: Schema.optionalKey(
    Schema.Struct({
      similarity_metric: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            field: Schema.String.annotate({ description: 'The field to compare.' }),
            method: Schema.Literals(['equality', 'jaccard', 'vector_distance']).annotate({
              description: "How the field's values are compared (case-insensitive).",
            }),
            weight: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Weight of this measure in the combined similarity. Default: 1.',
              }),
            ),
          }),
        )
          .check(Schema.isMinLength(1))
          .annotate({
            description: 'The measures that are combined to score how similar two hits are.',
          }),
      ),
    }).annotate({
      description:
        'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
    }),
  ),
})

export type CurationItemCreateSchema = Schema.Schema.Type<typeof CurationItemCreateSchemaSchema>

export const CurationItemSchemaSchema = (() => {
  const M0 = CurationItemCreateSchemaSchema
  const M1 = Schema.Struct({ id: Schema.String })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CurationItemSchema = Schema.Schema.Type<typeof CurationItemSchemaSchema>

export const CurationSetCreateSchemaSchema = Schema.Struct({
  items: Schema.Array(CurationItemCreateSchemaSchema).annotate({
    description: 'Array of curation items',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional description for the curation set' }),
  ),
})

export type CurationSetCreateSchema = Schema.Schema.Type<typeof CurationSetCreateSchemaSchema>

export const CurationSetSchemaSchema = (() => {
  const M0 = CurationSetCreateSchemaSchema
  const M1 = Schema.Struct({ name: Schema.String })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CurationSetSchema = Schema.Schema.Type<typeof CurationSetSchemaSchema>

export const CurationSetDeleteSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the deleted curation set' }),
})

export type CurationSetDeleteSchema = Schema.Schema.Type<typeof CurationSetDeleteSchemaSchema>

export const CurationItemDeleteSchemaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the deleted curation item' }),
})

export type CurationItemDeleteSchema = Schema.Schema.Type<typeof CurationItemDeleteSchemaSchema>

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'X-TYPESENSE-API-KEY',
  in: 'header',
}

export const getCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      getCollectionsParameters: Schema.optionalKey(
        Schema.Struct({
          exclude_fields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Comma-separated list of fields from the collection to exclude from the response',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Number of collections to fetch. Default: returns all collections.\n',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Identifies the starting point to return collections when paginating.',
              }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CollectionResponseSchema)),
})

export const postCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      src_name: Schema.optionalKey(Schema.String),
      copy_documents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CollectionSchemaSchema),
  response: Schema.toStandardSchemaV1(CollectionResponseSchema),
})

export const getCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionResponseSchema),
})

export const deleteCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compact_store: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseSchema),
})

export const patchCollectionsCollectionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(CollectionUpdateSchemaSchema),
})

export const postCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(IndexActionSchema.annotate({ jsonSchemaExamples: ['upsert'] })),
      dirty_values: Schema.optionalKey(DirtyValuesSchema),
      remote_embedding_timeout_ms: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      remote_embedding_num_tries: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
})

export const deleteCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleteDocumentsParameters: Schema.optionalKey(
        Schema.Struct({
          filter_by: Schema.String.annotate({
            jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
          }),
          batch_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Batch size parameter controls the number of documents that should be deleted at a time. A larger value will speed up deletions, but will impact performance of other operations running on the server.',
              }),
          ),
          ignore_not_found: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          truncate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'When true, removes all documents from the collection while preserving the collection and its schema.',
              }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ num_deleted: Schema.Number.check(Schema.isInt()) }),
  ),
})

export const patchCollectionsCollectionNameDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updateDocumentsParameters: Schema.optionalKey(
        Schema.Struct({
          filter_by: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
            }),
          ),
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      num_updated: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of documents that have been updated',
        jsonSchemaExamples: [1],
      }),
    }),
  ),
})

export const getCollectionsCollectionNameDocumentsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      searchParameters: Schema.Struct({
        q: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
          }),
        ),
        query_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
          }),
        ),
        validate_field_names: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
            }),
        ),
        nl_query: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Whether to use natural language processing to parse the query.',
            }),
        ),
        nl_model_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the natural language model to use.' }),
        ),
        nl_query_prompt_cache_ttl: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
            }),
        ),
        query_by_weights: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
          }),
        ),
        text_match_type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
          }),
        ),
        prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
          }),
        ),
        infix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
          }),
        ),
        max_extra_prefix: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            }),
        ),
        max_extra_suffix: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            }),
        ),
        filter_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter conditions for refining your open api validator search results. Separate multiple conditions with &&.',
            jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
          }),
        ),
        enable_lazy_filter: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
            }),
        ),
        max_filter_by_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
            }),
        ),
        sort_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
            jsonSchemaExamples: ['num_employees:desc'],
          }),
        ),
        facet_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
          }),
        ),
        max_facet_values: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Maximum number of facet values to be returned.' }),
        ),
        facet_query: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
          }),
        ),
        facet_query_num_typos: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
            }),
        ),
        num_typos: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
          }),
        ),
        page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Results from this specific page number would be fetched.' }),
        ),
        per_page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Number of results to fetch per page. Default: 10' }),
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
            }),
        ),
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
            }),
        ),
        group_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
          }),
        ),
        group_limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
            }),
        ),
        group_missing_values: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
            }),
        ),
        group_max_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
            }),
        ),
        include_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields from the document to include in the search result',
          }),
        ),
        exclude_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields from the document to exclude in the search result',
          }),
        ),
        highlight_full_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields which should be highlighted fully without snippeting',
          }),
        ),
        highlight_affix_num_tokens: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
            }),
        ),
        highlight_start_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
          }),
        ),
        highlight_end_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
          }),
        ),
        enable_highlight_v1: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
          }),
        enable_analytics: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
          }),
        analytics_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A tag recorded with the analytics events this search query generates.\n',
          }),
        ),
        snippet_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
            }),
        ),
        synonym_sets: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of synonym set names to associate with this search query',
            jsonSchemaExamples: ['synonym_set_1,synonym_set_2'],
          }),
        ),
        drop_tokens_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
            }),
        ),
        drop_tokens_mode: Schema.optionalKey(DropTokensModeSchema),
        typo_tokens_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
            }),
        ),
        enable_typos_for_alpha_numerical_tokens: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
            }),
        ),
        filter_curated_hits: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
            }),
        ),
        enable_synonyms: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
            }),
        ),
        synonym_prefix: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Allow synonym resolution on word prefixes in the query. Default: false\n',
            }),
        ),
        demote_synonym_match: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
            }),
        ),
        synonym_num_typos: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
            }),
        ),
        pinned_hits: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          }),
        ),
        hidden_hits: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          }),
        ),
        curation_tags: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comma separated list of tags to trigger the curations rules that match the tags.',
          }),
        ),
        highlight_fields: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of custom fields that must be highlighted even if you don't query for them\n",
          }),
        ),
        rerank_hybrid_matches: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
          }),
        split_join_tokens: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
          }),
        ),
        pre_segmented_query: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
            }),
        ),
        preset: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
          }),
        ),
        enable_curations: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
          }),
        prioritize_exact_match: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Set this parameter to true to ensure that an exact match is ranked above the others\n',
          }),
        max_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Control the number of words that Typesense considers for typo and prefix searching.\n',
            }),
        ),
        prioritize_token_position: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
          }),
        prioritize_num_matching_fields: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
          }),
        enable_typos_for_numerical_tokens: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({ description: 'Make Typesense disable typos for numerical tokens.\n' }),
        exhaustive_search: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
            }),
        ),
        search_cutoff_ms: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
            }),
        ),
        limit_hits: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
            }),
        ),
        use_cache: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Enable server side caching of search query results. By default, caching is disabled.\n',
            }),
        ),
        cache_ttl: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
            }),
        ),
        min_len_1typo: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            }),
        ),
        min_len_2typo: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            }),
        ),
        vector_query: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
          }),
        ),
        remote_embedding_timeout_ms: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
            }),
        ),
        remote_embedding_num_tries: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Number of times to retry fetching remote embeddings.\n' }),
        ),
        facet_strategy: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
          }),
        ),
        stopwords: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
          }),
        ),
        facet_return_parent: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
          }),
        ),
        facet_sample_percent: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
            }),
        ),
        facet_sample_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
            }),
        ),
        facet_sample_slope: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
              description:
                'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
            }),
        ),
        voice_query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
          }),
        ),
        conversation: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Enable conversational search.\n' }),
        ),
        conversation_model_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The Id of Conversation Model to be used.\n' }),
        ),
        conversation_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
          }),
        ),
        diversity_lambda: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
              description:
                'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
            }),
        ),
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResultSchema),
})

export const getCollectionsCollectionNameDocumentsExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      exportDocumentsParameters: Schema.optionalKey(
        Schema.Struct({
          filter_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter conditions for refining your search results. Separate multiple conditions with &&.',
            }),
          ),
          include_fields: Schema.optionalKey(
            Schema.String.annotate({
              description: 'List of fields from the document to include in the search result',
            }),
          ),
          exclude_fields: Schema.optionalKey(
            Schema.String.annotate({
              description: 'List of fields from the document to exclude in the search result',
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsCollectionNameDocumentsImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collectionName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      importDocumentsParameters: Schema.optionalKey(
        Schema.Struct({
          batch_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          return_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "Returning the id of the imported documents. If you want the import response to return the ingested document's id in the response, you can use the return_id parameter.",
              }),
          ),
          remote_embedding_batch_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          remote_embedding_timeout_ms: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'Timeout (in milliseconds) for fetching remote embeddings. Default: 60000.',
              }),
          ),
          remote_embedding_num_tries: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Number of times to retry fetching remote embeddings. Default: 2.',
              }),
          ),
          return_doc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          action: Schema.optionalKey(IndexActionSchema),
          dirty_values: Schema.optionalKey(DirtyValuesSchema),
        }),
      ),
    }),
  ),
})

export const getCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionName: Schema.String, documentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_fields: Schema.optionalKey(Schema.String),
      exclude_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
})

export const deleteCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionName: Schema.String, documentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignore_not_found: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
})

export const patchCollectionsCollectionNameDocumentsDocumentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ collectionName: Schema.String, documentId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ dirty_values: Schema.optionalKey(DirtyValuesSchema) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Can be any key-value pair' }),
  ),
})

export const getSynonymSetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SynonymSetSchemaSchema)),
})

export const getSynonymSetsSynonymSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(SynonymSetSchemaSchema),
})

export const putSynonymSetsSynonymSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
  json: Schema.toStandardSchemaV1(SynonymSetCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(SynonymSetSchemaSchema),
})

export const deleteSynonymSetsSynonymSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(SynonymSetDeleteSchemaSchema),
})

export const getSynonymSetsSynonymSetNameItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ synonymSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(SynonymItemSchemaSchema)),
})

export const getSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SynonymItemSchemaSchema),
})

export const putSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SynonymItemUpsertSchemaSchema),
  response: Schema.toStandardSchemaV1(SynonymItemSchemaSchema),
})

export const deleteSynonymSetsSynonymSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ synonymSetName: Schema.String, itemId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SynonymItemDeleteSchemaSchema),
})

export const getCurationSetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CurationSetSchemaSchema)),
})

export const getCurationSetsCurationSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(CurationSetSchemaSchema),
})

export const putCurationSetsCurationSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
  json: Schema.toStandardSchemaV1(CurationSetCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(CurationSetSchemaSchema),
})

export const deleteCurationSetsCurationSetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(CurationSetDeleteSchemaSchema),
})

export const getCurationSetsCurationSetNameItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(CurationItemSchemaSchema)),
})

export const getCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CurationItemSchemaSchema),
})

export const putCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CurationItemCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(CurationItemSchemaSchema),
})

export const deleteCurationSetsCurationSetNameItemsItemIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CurationItemDeleteSchemaSchema),
})

export const getConversationsModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ConversationModelSchemaSchema)),
})

export const postConversationsModelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConversationModelCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(ConversationModelSchemaSchema),
})

export const getConversationsModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(ConversationModelSchemaSchema),
})

export const putConversationsModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  json: Schema.toStandardSchemaV1(ConversationModelUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(ConversationModelSchemaSchema),
})

export const deleteConversationsModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(ConversationModelSchemaSchema),
})

export const getKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiKeysResponseSchema),
})

export const postKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ApiKeySchemaSchema),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const getKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeySchema),
})

export const deleteKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyDeleteResponseSchema),
})

export const getAliasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionAliasesResponseSchema),
})

export const getAliasesAliasNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionAliasSchema),
})

export const putAliasesAliasNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionAliasSchemaSchema),
  response: Schema.toStandardSchemaV1(CollectionAliasSchema),
})

export const deleteAliasesAliasNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ aliasName: Schema.String })),
  response: Schema.toStandardSchemaV1(CollectionAliasSchema),
})

export const getDebugHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ version: Schema.optionalKey(Schema.String) }),
  ),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthStatusSchema),
})

export const getOperationsSchemaChangesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(SchemaChangeStatusSchema)),
})

export const postOperationsSnapshotHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ snapshot_path: Schema.String })),
  response: Schema.toStandardSchemaV1(SuccessStatusSchema),
})

export const postOperationsVoteHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SuccessStatusSchema),
})

export const postOperationsCacheClearHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SuccessStatusSchema),
})

export const postOperationsDbCompactHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SuccessStatusSchema),
})

export const postConfigHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'log-slow-requests-time-ms': Schema.Number.check(Schema.isInt()) }).annotate({
      jsonSchemaExamples: ['{"log-slow-requests-time-ms": 2000}\n'],
    }),
  ),
  response: Schema.toStandardSchemaV1(SuccessStatusSchema),
})

export const postMultiSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      multiSearchParameters: Schema.Struct({
        q: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The query text to search for in the collection. Use * as the search string to return all documents. This is typically useful when used in conjunction with filter_by.',
          }),
        ),
        query_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of `string` fields that should be queried against. Multiple fields are separated with a comma.',
          }),
        ),
        nl_query: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Whether to use natural language processing to parse the query.',
            }),
        ),
        nl_model_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the natural language model to use.' }),
        ),
        nl_query_prompt_cache_ttl: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'How long (in seconds) the collection schema prompt sent to the natural language model is cached. Default: 86400.\n',
            }),
        ),
        query_by_weights: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The relative weight to give each `query_by` field when ranking results. This can be used to boost fields in priority, when looking for matches. Multiple fields are separated with a comma.',
          }),
        ),
        text_match_type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'In a multi-field matching context, this parameter determines how the representative text match score of a record is calculated. Possible values are max_score (default) or max_weight.',
          }),
        ),
        prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Boolean field to indicate that the last word in the query should be treated as a prefix, and not as a whole word. This is used for building autocomplete and instant search interfaces. Defaults to true.',
          }),
        ),
        infix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If infix index is enabled for this field, infix searching can be done on a per-field basis by sending a comma separated string parameter called infix to the search query. This parameter can have 3 values; `off` infix search is disabled, which is default `always` infix search is performed along with regular search `fallback` infix search is performed if regular search does not produce results',
          }),
        ),
        max_extra_prefix: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            }),
        ),
        max_extra_suffix: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'There are also 2 parameters that allow you to control the extent of infix searching max_extra_prefix and max_extra_suffix which specify the maximum number of symbols before or after the query that can be present in the token. For example query "K2100" has 2 extra symbols in "6PK2100". By default, any number of prefixes/suffixes can be present for a match.',
            }),
        ),
        filter_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter conditions for refining youropen api validator search results. Separate multiple conditions with &&.',
            jsonSchemaExamples: ['num_employees:>100 && country: [USA, UK]'],
          }),
        ),
        enable_lazy_filter: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Applies the filtering operation incrementally / lazily. Set this to true when you are potentially filtering on large values but the tokens in the query are expected to match very few documents. Default: false\n',
            }),
        ),
        max_filter_by_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Controls the number of similar words that Typesense considers during fuzzy search on filter_by values. Useful for controlling prefix matches like company_name:Acm*.',
            }),
        ),
        sort_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of numerical fields and their corresponding sort orders that will be used for ordering your results. Up to 3 sort fields can be specified. The text similarity score is exposed as a special `_text_match` field that you can use in the list of sorting fields. If no `sort_by` parameter is specified, results are sorted by `_text_match:desc,default_sorting_field:desc`',
          }),
        ),
        facet_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A list of fields that will be used for faceting your results on. Separate multiple fields with a comma.',
          }),
        ),
        max_facet_values: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Maximum number of facet values to be returned.' }),
        ),
        facet_query: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Facet values that are returned can now be filtered via this parameter. The matching facet text is also highlighted. For example, when faceting by `category`, you can set `facet_query=category:shoe` to return only facet values that contain the prefix "shoe".',
          }),
        ),
        facet_query_num_typos: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Controls the fuzziness of the facet query filter. Default: 2.\n',
            }),
        ),
        num_typos: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The number of typographical errors (1 or 2) that would be tolerated. Default: 2\n',
          }),
        ),
        page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Results from this specific page number would be fetched.' }),
        ),
        per_page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Number of results to fetch per page. Default: 10' }),
        ),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Number of hits to fetch. Can be used as an alternative to the per_page parameter. Default: 10.\n',
            }),
        ),
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Identifies the starting point to return hits from a result set. Can be used as an alternative to the page parameter.',
            }),
        ),
        group_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'You can aggregate search results into groups or buckets by specify one or more `group_by` fields. Separate multiple fields with a comma. To group on a particular field, it must be a faceted field.',
          }),
        ),
        group_limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Maximum number of hits to be returned for every group. If the `group_limit` is set as `K` then only the top K hits in each group are returned in the response. Default: 3\n',
            }),
        ),
        group_missing_values: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Setting this parameter to true will place all documents that have a null value in the group_by field, into a single group. Setting this parameter to false, will cause each document with a null value in the group_by field to not be grouped with other documents. Default: true\n',
            }),
        ),
        group_max_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Overrides the behavior of group_by queries where found value is an approximation. When group_max_candidates is passed, found will be accurate up until its value.\n',
            }),
        ),
        include_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields from the document to include in the search result',
          }),
        ),
        exclude_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields from the document to exclude in the search result',
          }),
        ),
        highlight_full_fields: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of fields which should be highlighted fully without snippeting',
          }),
        ),
        highlight_affix_num_tokens: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'The number of tokens that should surround the highlighted text on each side. Default: 4\n',
            }),
        ),
        highlight_start_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The start tag used for the highlighted snippets. Default: `<mark>`\n',
          }),
        ),
        highlight_end_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The end tag used for the highlighted snippets. Default: `</mark>`\n',
          }),
        ),
        enable_highlight_v1: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Flag for enabling/disabling the deprecated, old highlight structure in the response. Default: true\n',
          }),
        snippet_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Field values under this length will be fully highlighted, instead of showing a snippet of relevant portion. Default: 30\n',
            }),
        ),
        drop_tokens_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to drop the tokens in the query until enough results are found. Tokens that have the least individual hits are dropped first. Set to 0 to disable. Default: 10\n',
            }),
        ),
        drop_tokens_mode: Schema.optionalKey(DropTokensModeSchema),
        typo_tokens_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'If the number of results found for a specific query is less than this number, Typesense will attempt to look for tokens with more typos until enough results are found. Default: 100\n',
            }),
        ),
        enable_typos_for_alpha_numerical_tokens: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Set this parameter to false to disable typos on alphanumerical query tokens. Default: true.\n',
            }),
        ),
        filter_curated_hits: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Whether the filter_by condition of the search query should be applicable to curated results (curation definitions, pinned hits, hidden hits, etc.). Default: false\n',
            }),
        ),
        enable_synonyms: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'If you have some synonyms defined but want to disable all of them for a particular search query, set enable_synonyms to false. Default: true\n',
            }),
        ),
        synonym_sets: Schema.optionalKey(
          Schema.String.annotate({
            description: 'List of synonym set names to associate with this search query',
            jsonSchemaExamples: ['synonym_set_1,synonym_set_2'],
          }),
        ),
        enable_analytics: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Flag for enabling/disabling analytics aggregation for specific search queries (for e.g. those originating from a test script).\n',
          }),
        analytics_tag: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A tag recorded with the analytics events this search query generates.\n',
          }),
        ),
        synonym_prefix: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Allow synonym resolution on word prefixes in the query. Default: false\n',
            }),
        ),
        demote_synonym_match: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'When set to true, search results that matched via synonyms will be demoted in ranking, appearing below results that have a direct match. Default: false\n',
            }),
        ),
        synonym_num_typos: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Allow synonym resolution on typo-corrected words in the query. Default: 0\n',
            }),
        ),
        pinned_hits: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of records to unconditionally include in the search results at specific positions. An example use case would be to feature or promote certain items on the top of search results. A list of `record_id:hit_position`. Eg: to include a record with ID 123 at Position 1 and another record with ID 456 at Position 5, you'd specify `123:1,456:5`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          }),
        ),
        hidden_hits: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of records to unconditionally hide from search results. A list of `record_id`s to hide. Eg: to hide records with IDs 123 and 456, you'd specify `123,456`.\nYou could also use the Curation feature to override search results based on rules. Curations are applied first, followed by `pinned_hits` and finally `hidden_hits`.\n",
          }),
        ),
        curation_tags: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comma separated list of tags to trigger the curations rules that match the tags.',
          }),
        ),
        highlight_fields: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A list of custom fields that must be highlighted even if you don't query for them\n",
          }),
        ),
        rerank_hybrid_matches: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'When true, computes both text match and vector distance scores for all matches in hybrid search. Documents found only through keyword search will get a vector distance score, and documents found only through vector search will get a text match score.\n',
          }),
        split_join_tokens: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Treat space as typo: search for q=basket ball if q=basketball is not found or vice-versa. Splitting/joining of tokens will only be attempted if the original query produces no results. To always trigger this behavior, set value to `always`. To disable, set value to `off`. Default is `fallback`.\n',
          }),
        ),
        pre_segmented_query: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'You can index content from any logographic language into Typesense if you are able to segment / split the text into space-separated words yourself before indexing and querying.\nSet this parameter to true to do the same\n',
          }),
        preset: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Search using a bunch of search parameters by setting this parameter to the name of the existing Preset.\n',
          }),
        ),
        enable_curations: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'If you have some curation sets defined but want to disable all of them during query time, you can do that by setting this parameter to false\n',
          }),
        prioritize_exact_match: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Set this parameter to true to ensure that an exact match is ranked above the others\n',
          }),
        max_candidates: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Control the number of words that Typesense considers for typo and prefix searching.\n',
            }),
        ),
        prioritize_token_position: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'Make Typesense prioritize documents where the query words appear earlier in the text.\n',
          }),
        prioritize_num_matching_fields: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Make Typesense prioritize documents where the query words appear in more number of fields.\n',
          }),
        enable_typos_for_numerical_tokens: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({ description: 'Make Typesense disable typos for numerical tokens.\n' }),
        exhaustive_search: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Setting this to true will make Typesense consider all prefixes and typo corrections of the words in the query without stopping early when enough results are found (drop_tokens_threshold and typo_tokens_threshold configurations are ignored).\n',
            }),
        ),
        search_cutoff_ms: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Typesense will attempt to return results early if the cutoff time has elapsed. This is not a strict guarantee and facet computation is not bound by this parameter.\n',
            }),
        ),
        limit_hits: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Maximum number of hits that can be fetched from the collection. page * per_page should be less than this number for the search request to return results.\n',
            }),
        ),
        use_cache: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Enable server side caching of search query results. By default, caching is disabled.\n',
            }),
        ),
        cache_ttl: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'The duration (in seconds) that determines how long the search query is cached. This value can be set on a per-query basis. Default: 60.\n',
            }),
        ),
        min_len_1typo: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum word length for 1-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            }),
        ),
        min_len_2typo: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum word length for 2-typo correction to be applied. The value of num_typos is still treated as the maximum allowed typos.\n',
            }),
        ),
        vector_query: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Vector query expression for fetching documents "closest" to a given query/document vector.\n',
          }),
        ),
        remote_embedding_timeout_ms: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'Timeout (in milliseconds) for fetching remote embeddings.\n',
            }),
        ),
        remote_embedding_num_tries: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Number of times to retry fetching remote embeddings.\n' }),
        ),
        facet_strategy: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Choose the underlying faceting strategy used. Comma separated string of allows values: exhaustive, top_values or automatic (default).\n',
          }),
        ),
        stopwords: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Name of the stopwords set to apply for this search, the keywords present in the set will be removed from the search query.\n',
          }),
        ),
        facet_return_parent: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comma separated string of nested facet fields whose parent object should be returned in facet response.\n',
          }),
        ),
        facet_sample_percent: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Percentage of hits that will be used to estimate facet counts. Default: 100.\n',
            }),
        ),
        facet_sample_threshold: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Minimum number of hits above which the facet counts are sampled. Default: 0.\n',
            }),
        ),
        facet_sample_slope: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
              description:
                'Controls how steeply facet_sample_percent falls as the collection grows. facet_sample_threshold should be non-zero for facet_sample_slope to be effective. Default: 0.\n',
            }),
        ),
        voice_query: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The base64 encoded audio file in 16 khz 16-bit WAV format.\n',
          }),
        ),
        conversation: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Enable conversational search.\n' }),
        ),
        conversation_model_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The Id of Conversation Model to be used.\n' }),
        ),
        conversation_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The Id of a previous conversation to continue, this tells Typesense to include prior context when communicating with the LLM.\n',
          }),
        ),
        conversation_stream: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'When `conversation` is true, streams the response as server-sent events. Only read from the query string.\n',
            }),
        ),
        collection: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The collection to search in. In the query string, it applies to each search that doesn't name its own.\n",
          }),
        ),
        limit_multi_searches: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'Maximum number of searches the request may contain. A value embedded in a scoped API key overrides it. Only read from the query string. Default: 50.\n',
            }),
        ),
        validate_field_names: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Controls whether Typesense should validate if the fields exist in the schema. When set to false, Typesense will not throw an error if a field is missing. This is useful for programmatic grouping where not all fields may exist.\n',
            }),
        ),
        diversity_lambda: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
              description:
                'Balances relevance against diversity when a matching curation rule diversifies results: 1 ranks purely by relevance, 0 purely by diversity. Values outside 0 to 1 fall back to the default. Default: 0.5.\n',
            }),
        ),
      }).annotate({ description: 'Parameters for the multi search API.\n' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(MultiSearchSearchesParameterSchema),
  response: Schema.toStandardSchemaV1(MultiSearchResultSchema),
})

export const getAnalyticsEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      name: Schema.String,
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyticsEventsResponseSchema),
})

export const postAnalyticsEventsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnalyticsEventSchema),
  response: Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema),
})

export const postAnalyticsFlushHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema),
})

export const getAnalyticsStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AnalyticsStatusSchema),
})

export const getAnalyticsRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ rule_tag: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AnalyticsRuleSchema)),
})

export const postAnalyticsRulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([AnalyticsRuleCreateSchema, Schema.Array(AnalyticsRuleCreateSchema)]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      AnalyticsRuleSchema,
      Schema.Array(
        Schema.Union([
          AnalyticsRuleSchema,
          Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
        ]),
      ),
    ]),
  ),
})

export const getAnalyticsRulesRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String })),
  response: Schema.toStandardSchemaV1(AnalyticsRuleSchema),
})

export const putAnalyticsRulesRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String })),
  json: Schema.toStandardSchemaV1(AnalyticsRuleUpdateSchema),
  response: Schema.toStandardSchemaV1(AnalyticsRuleSchema),
})

export const deleteAnalyticsRulesRuleNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String })),
  response: Schema.toStandardSchemaV1(AnalyticsRuleSchema),
})

export const getMetricsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getStatsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(APIStatsResponseSchema),
})

export const getStopwordsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StopwordsSetsRetrieveAllSchemaSchema),
})

export const getStopwordsSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String })),
  response: Schema.toStandardSchemaV1(StopwordsSetRetrieveSchemaSchema),
})

export const putStopwordsSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String })),
  json: Schema.toStandardSchemaV1(StopwordsSetUpsertSchemaSchema),
  response: Schema.toStandardSchemaV1(StopwordsSetSchemaSchema),
})

export const deleteStopwordsSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ setId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String }).annotate({
      jsonSchemaExamples: ['{"id": "countries"}\n'],
    }),
  ),
})

export const getPresetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PresetsRetrieveSchemaSchema),
})

export const getPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String })),
  response: Schema.toStandardSchemaV1(PresetSchemaSchema),
})

export const putPresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String })),
  json: Schema.toStandardSchemaV1(PresetUpsertSchemaSchema),
  response: Schema.toStandardSchemaV1(PresetSchemaSchema),
})

export const deletePresetsPresetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ presetId: Schema.String })),
  response: Schema.toStandardSchemaV1(PresetDeleteSchemaSchema),
})

export const getStemmingDictionariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dictionaries: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['irregular-plurals', 'company-terms']],
        }),
      ),
    }),
  ),
})

export const getStemmingDictionariesDictionaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dictionaryId: Schema.String })),
  response: Schema.toStandardSchemaV1(StemmingDictionarySchema),
})

export const postStemmingDictionariesImportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
      ],
    }),
  ),
})

export const getNlSearchModelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NLSearchModelSchemaSchema)),
})

export const postNlSearchModelsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(NLSearchModelSchemaSchema),
})

export const getNlSearchModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(NLSearchModelSchemaSchema),
})

export const putNlSearchModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  json: Schema.toStandardSchemaV1(NLSearchModelCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(NLSearchModelSchemaSchema),
})

export const deleteNlSearchModelsModelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String })),
  response: Schema.toStandardSchemaV1(NLSearchModelDeleteSchemaSchema),
})

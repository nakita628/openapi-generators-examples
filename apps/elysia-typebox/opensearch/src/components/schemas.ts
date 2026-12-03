import { t } from 'elysia'

export const CommonAcknowledgedResponseBaseSchema = t.Object({
  acknowledged: t.Boolean({
    description:
      'For a successful response, this value is always true. On failure, an exception is returned instead.',
  }),
})

export const CommonActionStatusOptionsSchema = t.Union([
  t.Literal('failure', { description: 'The action failed.' }),
  t.Literal('simulated', { description: 'The action was simulated.' }),
  t.Literal('success', { description: 'The action succeeded.' }),
  t.Literal('throttled', { description: 'The action was throttled.' }),
])

export const CommonHostSchema = t.String({ description: 'The hostname or IP address.' })

export const CommonIpSchema = t.String({ description: 'The IP address.' })

export const CommonNameSchema = t.String({
  description: 'The name of a resource or configuration element.',
})

export const CommonNodeRoleSchema = t.Union([
  t.Literal('client', { description: 'The node can act as a client node.' }),
  t.Literal('coordinating_only', { description: 'The node only performs coordination tasks.' }),
  t.Literal('data', { description: 'The node can store data.' }),
  t.Literal('data_cold', { description: 'The node can store cold data.' }),
  t.Literal('data_content', { description: 'The node can store content data.' }),
  t.Literal('data_frozen', { description: 'The node can store frozen data.' }),
  t.Literal('data_hot', { description: 'The node can store hot data.' }),
  t.Literal('data_warm', { description: 'The node can store warm data.' }),
  t.Literal('ingest', { description: 'The node can perform ingest operations.' }),
  t.Literal('ml', { description: 'The node can perform machine learning operations.' }),
  t.Literal('remote_cluster_client', {
    description: 'The node can act as a remote cluster client.',
  }),
  t.Literal('transform', { description: 'The node can perform transform operations.' }),
  t.Literal('voting_only', { description: 'The node can only vote in cluster decisions.' }),
  t.Literal('master', { deprecated: true }),
  t.Literal('cluster_manager', { description: 'The node can act as a cluster manager.' }),
])

export const CommonNodeRolesSchema = t.Array(CommonNodeRoleSchema, {
  description: 'The role assigned to the node.',
})

export const CommonTransportAddressSchema = t.String({
  description: 'The transport address of a node.',
})

export const CommonBaseNodeSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The attributes of the node.' }),
    ),
    host: t.Optional(CommonHostSchema),
    ip: t.Optional(CommonIpSchema),
    name: CommonNameSchema,
    roles: t.Optional(CommonNodeRolesSchema),
    transport_address: t.Optional(CommonTransportAddressSchema),
  },
  { description: 'The base information about a node.' },
)

export const CommonBatchSizeSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The size of a batch operation.',
})

export const CommonBuiltinScriptLanguageSchema = t.UnionEnum(
  ['expression', 'java', 'mustache', 'painless'],
  { default: undefined },
)

export const CommonStringOrStringArraySchema = t.Union([t.String(), t.Array(t.String())])

export const CommonErrorCauseSchema = t.Recursive((Self) =>
  t.Object(
    {
      type: t.String({ description: 'The type of error.' }),
      reason: t.Optional(
        t.String({ description: 'A human-readable explanation of the error, in English.' }),
      ),
      stack_trace: t.Optional(
        t.String({
          description:
            'The server stack trace, present only if the `error_trace=true` parameter was sent with the request.',
        }),
      ),
      caused_by: t.Optional(Self),
      root_cause: t.Optional(t.Array(Self)),
      suppressed: t.Optional(t.Array(Self)),
      header: t.Optional(t.Record(t.String(), CommonStringOrStringArraySchema)),
    },
    { additionalProperties: t.Unknown() },
  ),
)

export const CommonIdSchema = t.String({ description: 'The unique identifier for a resource.' })

export const CommonIndexNameSchema = t.String()

export const CommonBulkItemResponseFailureSchema = t.Object(
  {
    cause: CommonErrorCauseSchema,
    id: t.Optional(CommonIdSchema),
    index: CommonIndexNameSchema,
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { description: 'The details of a bulk item operation failure.' },
)

export const CommonScrollableHitSourceSearchFailureSchema = t.Object(
  {
    index: t.Optional(CommonIndexNameSchema),
    shard: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    node: t.Optional(t.String()),
    status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reason: CommonErrorCauseSchema,
  },
  { description: 'The details of a search failure during scrolling.' },
)

export const CommonBulkByScrollFailureSchema = t.Union([
  CommonBulkItemResponseFailureSchema,
  CommonScrollableHitSourceSearchFailureSchema,
])

export const CommonRetriesSchema = t.Object(
  {
    bulk: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of bulk operation retries.',
    }),
    search: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of search operation retries.',
    }),
  },
  { description: 'The retry statistics for bulk and search operations.' },
)

export const CommonUnitMillisSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The time unit for milliseconds.',
})

export const CommonDurationSchema = t.String({
  pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
  description:
    'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
})

export const CommonBulkByScrollTaskStatusSchema = t.Recursive((Self) =>
  t.Object(
    {
      slice_id: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of documents that were successfully processed.',
      }),
      updated: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The number of documents that were successfully updated after the reindex operation.',
        }),
      ),
      created: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of documents that were successfully created.',
        }),
      ),
      deleted: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of documents that were successfully deleted.',
      }),
      batches: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of scroll responses pulled back by the reindex operation.',
      }),
      version_conflicts: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of version conflicts encountered by the reindex operation.',
      }),
      noops: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of documents that were ignored.',
      }),
      retries: CommonRetriesSchema,
      throttled_millis: CommonUnitMillisSchema,
      throttled: t.Optional(CommonDurationSchema),
      requests_per_second: t.Number({
        format: 'float',
        description:
          'The number of requests per second effectively executed during the reindex operation.',
      }),
      canceled: t.Optional(t.String()),
      throttled_until_millis: CommonUnitMillisSchema,
      throttled_until: t.Optional(CommonDurationSchema),
      slices: t.Optional(t.Array(t.Union([Self, CommonErrorCauseSchema]))),
    },
    { description: 'The status of a bulk by scroll task.' },
  ),
)

export const CommonBulkByScrollTaskStatusOrExceptionSchema = t.Union([
  CommonBulkByScrollTaskStatusSchema,
  CommonErrorCauseSchema,
])

export const CommonBulkByScrollResponseBaseSchema = t.Intersect([
  CommonBulkByScrollTaskStatusSchema,
  t.Object({
    took: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken by the operation in milliseconds.',
    }),
    timed_out: t.Boolean({ description: 'Whether the operation timed out.' }),
    failures: t.Array(CommonBulkByScrollFailureSchema, {
      description: 'The list of failures that occurred during the operation.',
    }),
  }),
])

export const CommonByteSchema = t.Number({ description: 'The byte value.' })

export const CommonByteCountSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The size in bytes.',
})

export const CommonByteUnitSchema = t.Union([
  t.Literal('b', { title: 'bytes' }),
  t.UnionEnum(['kb', 'k'], { title: 'kilo_bytes', default: undefined }),
  t.UnionEnum(['mb', 'm'], { title: 'mega_bytes', default: undefined }),
  t.UnionEnum(['gb', 'g'], { title: 'giga_bytes', default: undefined }),
  t.UnionEnum(['tb', 't'], { title: 'tera_bytes', default: undefined }),
  t.UnionEnum(['pb', 'p'], { title: 'peta_bytes', default: undefined }),
])

export const CommonClusterStatisticsSchema = t.Object({
  skipped: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  successful: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const CommonHumanReadableByteCountSchema = t.String({
  pattern: '(?:(-1)|(0)|\\d+(\\.\\d+)?(b|kb|k|mb|m|gb|g|tb|t|pb|p))',
  description: 'The unique identifier of a node.',
})

export const CommonFieldSizeUsageSchema = t.Object(
  { size: t.Optional(CommonHumanReadableByteCountSchema), size_in_bytes: CommonByteCountSchema },
  { description: 'The memory usage statistics for a field.' },
)

export const CommonCompletionStatsSchema = t.Object({
  size_in_bytes: CommonByteCountSchema,
  size: t.Optional(CommonHumanReadableByteCountSchema),
  fields: t.Optional(
    t.Record(t.String(), CommonFieldSizeUsageSchema, {
      description: 'The per-field completion statistics.',
    }),
  ),
})

export const CommonConflictsSchema = t.Union([
  t.Literal('abort', { description: 'Abort the operation on version conflicts.' }),
  t.Literal('proceed', { description: 'Proceed with the operation on version conflicts.' }),
])

export const CommonCoordsGeoBoundsSchema = t.Object(
  {
    top: t.Number({ format: 'double', description: 'The top boundary latitude.' }),
    bottom: t.Number({ format: 'double', description: 'The bottom boundary latitude.' }),
    left: t.Number({ format: 'double', description: 'The left boundary longitude.' }),
    right: t.Number({ format: 'double', description: 'The right boundary longitude.' }),
  },
  { description: 'The geographical bounds specified using coordinate values.' },
)

export const CommonDataStreamNameSchema = t.String()

export const CommonDataStreamNamesSchema = t.Union([
  CommonDataStreamNameSchema,
  t.Array(CommonDataStreamNameSchema),
])

export const CommonDateFormatSchema = t.String({ description: 'The date format pattern.' })

export const CommonDateMathSchema = t.String()

export const CommonDateTimeSchema = t.Union([t.String(), CommonUnitMillisSchema], {
  description:
    'A date and time, either as a string whose format depends on the context (defaulting to ISO_8601) or the\nnumber of milliseconds since the epoch. OpenSearch accepts both as an input but will generally output a string.\nrepresentation.',
})

export const CommonScriptBaseSchema = t.Object({
  params: t.Optional(
    t.Object(
      {},
      {
        description:
          'Specifies any named parameters that are passed into the script as variables.\nUse parameters instead of hard-coded values to decrease compilation time.',
      },
    ),
  ),
})

export const CommonScriptLanguageSchema = t.Union([
  CommonBuiltinScriptLanguageSchema,
  t.Not(CommonBuiltinScriptLanguageSchema, { title: 'custom' }),
])

export const CommonInlineScriptSchema = t.Union([
  t.String({ title: 'source' }),
  t.Intersect([
    CommonScriptBaseSchema,
    t.Object({
      lang: t.Optional(CommonScriptLanguageSchema),
      options: t.Optional(t.Record(t.String(), t.String())),
      source: t.String({ description: 'The script source.' }),
    }),
  ]),
])

export const CommonStoredScriptIdSchema = t.Intersect([
  CommonScriptBaseSchema,
  t.Object({ id: CommonIdSchema }),
])

export const CommonScriptSchema = t.Union([CommonInlineScriptSchema, CommonStoredScriptIdSchema])

export const CommonDerivedFieldSchema = t.Object({
  name: t.String(),
  type: t.String(),
  script: CommonScriptSchema,
  prefilter_field: t.Optional(t.String()),
  properties: t.Optional(t.Object({})),
  ignore_malformed: t.Optional(t.Boolean()),
  format: t.Optional(t.String()),
})

export const CommonDFIIndependenceMeasureSchema = t.Union([
  t.Literal('chisquared', { description: 'The chi-squared measure of independence.' }),
  t.Literal('saturated', { description: 'The saturated measure of independence.' }),
  t.Literal('standardized', { description: 'The standardized measure of independence.' }),
])

export const CommonDFRAfterEffectSchema = t.Union([
  t.Literal('b', { description: 'The basic after effect.' }),
  t.Literal('l', { description: 'The Laplace after effect.' }),
  t.Literal('no', { description: 'No after effect.' }),
])

export const CommonDFRBasicModelSchema = t.Union([
  t.Literal('be', { description: 'The Bose-Einstein model.' }),
  t.Literal('d', { description: 'The divergence from independence model.' }),
  t.Literal('g', { description: 'The geometric model.' }),
  t.Literal('if', { description: 'The inverse frequency model.' }),
  t.Literal('in', { description: 'The inverse document frequency model.' }),
  t.Literal('ine', { description: 'The inverse expected document frequency model.' }),
  t.Literal('p', { description: 'The Poisson model.' }),
])

export const CommonDistanceSchema = t.String()

export const CommonDistanceUnitSchema = t.Union([
  t.Literal('cm', { title: 'centimeters' }),
  t.Literal('ft', { title: 'feet' }),
  t.Literal('in', { title: 'inches' }),
  t.Literal('km', { title: 'kilometers' }),
  t.Literal('m', { title: 'meters' }),
  t.Literal('mi', { title: 'miles' }),
  t.Literal('mm', { title: 'millimeters' }),
  t.Literal('nmi', { title: 'nautical miles' }),
  t.Literal('yd', { title: 'yards' }),
])

export const CommonDocStatsSchema = t.Object(
  {
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of non-deleted documents across all primary shards assigned to the selected nodes.\nThis number is based on documents in Lucene segments and may include documents from nested fields.',
    }),
    deleted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The total number of deleted documents across all primary shards assigned to the selected nodes.\nThis number is based on the number of documents stored in Lucene segments.\nOpenSearch reclaims the disk space previously occupied by the deleted Lucene documents when a segment is merged.',
      }),
    ),
  },
  { description: 'The document-level statistics.' },
)

export const CommonDocStatusSchema = t.Object(
  {
    '1xx': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of informational responses.',
      }),
    ),
    '2xx': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of successful responses.',
      }),
    ),
    '3xx': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of redirection responses.',
      }),
    ),
    '4xx': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of client error responses.',
      }),
    ),
    '5xx': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of server error responses.',
      }),
    ),
  },
  { description: 'The item level HTTP response status code during indexing.' },
)

export const CommonDurationLargeSchema = t.String({
  description:
    'A date histogram interval, similar to `Duration`, with support for additional units: `w` (week), `M` (month), `q` (quarter), and `y` (year).',
})

export const CommonUnitMicrosSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'Time unit for microseconds.',
})

export const CommonDurationValueUnitMicrosSchema = CommonUnitMicrosSchema

export const CommonDurationValueUnitMillisSchema = CommonUnitMillisSchema

export const CommonUnitNanosSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'Time unit for nanoseconds.',
})

export const CommonDurationValueUnitNanosSchema = CommonUnitNanosSchema

export const CommonEmptyObjectSchema = t.Object(
  {},
  { description: 'An empty object with no properties.' },
)

export const CommonEpochTimeUnitMillisSchema = CommonUnitMillisSchema

export const CommonUnitSecondsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'Time unit for seconds.',
})

export const CommonEpochTimeUnitSecondsSchema = CommonUnitSecondsSchema

export const CommonErrorResponseBaseSchema = t.Object(
  {
    error: CommonErrorCauseSchema,
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP status code.',
    }),
  },
  { description: 'The base structure for error responses.' },
)

export const CommonExpandWildcardSchema = t.Union([
  t.Literal('all', { description: 'Match any index, including hidden ones.' }),
  t.Literal('closed', { description: 'Match closed, non-hidden indexes.' }),
  t.Literal('hidden', {
    description: 'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
  }),
  t.Literal('none', { description: 'Wildcard expressions are not accepted.' }),
  t.Literal('open', { description: 'Match open, non-hidden indexes.' }),
])

export const CommonExpandWildcardsSchema = t.Union(
  [CommonExpandWildcardSchema, t.Array(CommonExpandWildcardSchema)],
  {
    description:
      'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
  },
)

export const CommonFieldSchema = t.String({
  description:
    'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
})

export const CommonFieldMemoryUsageSchema = t.Object(
  {
    memory_size: t.Optional(CommonHumanReadableByteCountSchema),
    memory_size_in_bytes: CommonByteCountSchema,
  },
  { description: 'The memory usage statistics for a field.' },
)

export const CommonFielddataStatsSchema = t.Object(
  {
    evictions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of times field data was evicted from memory.',
      }),
    ),
    memory_size: t.Optional(CommonHumanReadableByteCountSchema),
    memory_size_in_bytes: CommonByteCountSchema,
    fields: t.Optional(t.Record(t.String(), CommonFieldMemoryUsageSchema)),
  },
  { description: 'The statistics about field data memory usage.' },
)

export const CommonFieldsSchema = t.Union([CommonFieldSchema, t.Array(CommonFieldSchema)], {
  description:
    'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
})

export const CommonFieldValueSchema = t.Union([t.Boolean(), t.Null(), t.Number(), t.String()], {
  description: 'A field value.',
})

export const CommonSortModeSchema = t.Union([
  t.Literal('avg', { description: 'Use the average of all values.' }),
  t.Literal('max', { description: 'Use the maximum value.' }),
  t.Literal('median', { description: 'Use the median value.' }),
  t.Literal('min', { description: 'Use the minimum value.' }),
  t.Literal('sum', { description: 'Use the sum of all values.' }),
])

export const CommonQueryDslQueryBaseSchema = t.Object({
  boost: t.Optional(
    t.Number({
      format: 'float',
      description:
        'Floating point number used to decrease or increase the relevance scores of the query.\nBoost values are relative to the default value of 1.0.\nA boost value between 0 and 1.0 decreases the relevance score.\nA value greater than 1.0 increases the relevance score.',
    }),
  ),
  _name: t.Optional(t.String()),
})

export const CommonQueryDslAgenticQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    query_text: t.String({
      description: 'The natural language question to be answered by the agent.',
    }),
    query_fields: t.Optional(
      t.Array(CommonFieldSchema, {
        description:
          'A list of index fields that the agent should consider when generating the search query.',
      }),
    ),
    memory_id: t.Optional(
      t.String({
        description:
          'The memory ID from a previous response, used to continue a conversation with prior context. Applicable for conversational agents only.',
      }),
    ),
  }),
])

export const CommonMinimumShouldMatchSchema = t.Union(
  [t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), t.String()],
  {
    description:
      'The minimum number of terms that should match as an integer, percentage, or range.',
  },
)

export const CommonQueryDslOperatorSchema = t.UnionEnum(['and', 'AND', 'or', 'OR'], {
  default: undefined,
})

export const CommonQueryDslCommonTermsQuerySchema = t.Union([
  t.String({ title: 'query' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      analyzer: t.Optional(t.String()),
      cutoff_frequency: t.Optional(t.Number({ format: 'float' })),
      high_freq_operator: t.Optional(CommonQueryDslOperatorSchema),
      low_freq_operator: t.Optional(CommonQueryDslOperatorSchema),
      minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
      query: t.String(),
    }),
  ]),
])

export const CommonQueryDslCombinedFieldsOperatorSchema = t.UnionEnum(['and', 'or'], {
  default: undefined,
})

export const CommonQueryDslCombinedFieldsZeroTermsSchema = t.UnionEnum(['all', 'none'], {
  default: undefined,
})

export const CommonQueryDslCombinedFieldsQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    fields: t.Array(CommonFieldSchema, {
      description:
        'List of fields to search. Field wildcard patterns are allowed. Only `text` fields are supported, and they must all have the same search `analyzer`.',
    }),
    query: t.String({
      description:
        'Text to search for in the provided `fields`.\nThe `combined_fields` query analyzes the provided text before performing a search.',
    }),
    auto_generate_synonyms_phrase_query: t.Optional(
      t.Boolean({
        description:
          'If `true`, match phrase queries are automatically created for multi-term synonyms.',
      }),
    ),
    operator: t.Optional(CommonQueryDslCombinedFieldsOperatorSchema),
    minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
    zero_terms_query: t.Optional(CommonQueryDslCombinedFieldsZeroTermsSchema),
  }),
])

export const CommonLatLonGeoLocationSchema = t.Object(
  {
    lat: t.Number({ format: 'double', description: 'The latitude coordinate.' }),
    lon: t.Number({ format: 'double', description: 'The longitude coordinate.' }),
  },
  { description: 'The geographical location specified using latitude and longitude.' },
)

export const CommonGeoHashSchema = t.String({
  description: 'The geohash string representation of a geographical location.',
})

export const CommonGeoHashLocationSchema = t.Object(
  { geohash: CommonGeoHashSchema },
  { description: 'The geographical location specified using a geohash.' },
)

export const CommonGeoLocationSchema = t.Union(
  [
    CommonLatLonGeoLocationSchema,
    CommonGeoHashLocationSchema,
    t.Array(t.Number({ format: 'double' }), {
      title: 'coords',
      description: 'The location specified as an array of `[longitude, latitude]`.',
    }),
    t.String({
      title: 'text',
      description: 'The location specified as a string in `lat,lon` or WKT format.',
    }),
  ],
  {
    description:
      'A latitude/longitude as a two-dimensional point. It can be represented in the following ways:\n - As a `{lat, long}` object.\n - As a geohash value.\n - As a `[lon, lat]` array.\n - As a string in `<lat>, <lon>` or WKT point format.',
  },
)

export const CommonQueryDslDistanceFeatureQuerySchema = t.Union([
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      origin: CommonGeoLocationSchema,
      pivot: CommonDistanceSchema,
      field: CommonFieldSchema,
    }),
  ]),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      origin: CommonDateMathSchema,
      pivot: CommonDurationSchema,
      field: CommonFieldSchema,
    }),
  ]),
])

export const CommonQueryDslExistsQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({ field: CommonFieldSchema }),
])

export const CommonQueryDslFunctionBoostModeSchema = t.UnionEnum(
  ['avg', 'max', 'min', 'multiply', 'replace', 'sum'],
  { default: undefined },
)

export const CommonQueryDslMultiValueModeSchema = t.UnionEnum(['avg', 'max', 'min', 'sum'], {
  default: undefined,
})

export const CommonQueryDslDecayFunctionBaseSchema = t.Object({
  multi_value_mode: t.Optional(CommonQueryDslMultiValueModeSchema),
})

export const CommonQueryDslDateDecayPlacementSchema = t.Object({
  decay: t.Optional(t.Number({ format: 'double' })),
  offset: t.Optional(CommonDurationSchema),
  origin: t.Optional(CommonDateTimeSchema),
  scale: CommonDurationSchema,
})

export const CommonQueryDslGeoDecayPlacementSchema = t.Object({
  decay: t.Optional(t.Number({ format: 'double' })),
  offset: t.Optional(CommonDistanceSchema),
  origin: CommonGeoLocationSchema,
  scale: CommonDistanceSchema,
})

export const CommonQueryDslNumericDecayPlacementSchema = t.Object({
  decay: t.Optional(t.Number({ format: 'double' })),
  offset: t.Optional(t.Number({ format: 'double' })),
  origin: t.Number({ format: 'double' }),
  scale: t.Number({ format: 'double' }),
})

export const CommonQueryDslDecayPlacementSchema = t.Union([
  CommonQueryDslDateDecayPlacementSchema,
  CommonQueryDslGeoDecayPlacementSchema,
  CommonQueryDslNumericDecayPlacementSchema,
])

export const CommonQueryDslDecayFunctionSchema = t.Intersect([
  CommonQueryDslDecayFunctionBaseSchema,
  t.Record(t.String(), CommonQueryDslDecayPlacementSchema, { minProperties: 1 }),
])

export const CommonQueryDslFieldValueFactorModifierSchema = t.UnionEnum(
  ['ln', 'ln1p', 'ln2p', 'log', 'log1p', 'log2p', 'none', 'reciprocal', 'sqrt', 'square'],
  { default: undefined },
)

export const CommonQueryDslFieldValueFactorScoreFunctionSchema = t.Object({
  field: CommonFieldSchema,
  factor: t.Optional(
    t.Number({ format: 'float', description: 'Optional factor to multiply the field value with.' }),
  ),
  missing: t.Optional(
    t.Number({
      format: 'double',
      description:
        "Value used if the document doesn't have that field.\nThe modifier and factor are still applied to it as though it were read from the document.",
    }),
  ),
  modifier: t.Optional(CommonQueryDslFieldValueFactorModifierSchema),
})

export const CommonQueryDslRandomScoreFunctionSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  seed: t.Optional(
    t.Union([
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      t.String(),
    ]),
  ),
})

export const CommonQueryDslScriptScoreFunctionSchema = t.Object({ script: CommonScriptSchema })

export const CommonQueryDslFunctionScoreModeSchema = t.UnionEnum(
  ['avg', 'first', 'max', 'min', 'multiply', 'sum'],
  { default: undefined },
)

export const CommonMultiTermQueryRewriteSchema = t.String()

export const CommonFuzzinessSchema = t.Union([
  t.String({ description: 'The fuzziness value as `AUTO`, or a string edit distance.' }),
  t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The fuzziness value as a numeric edit distance.',
  }),
])

export const CommonQueryDslFuzzyQuerySchema = t.Union([
  CommonFieldValueSchema,
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      max_expansions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum number of variations created.',
        }),
      ),
      prefix_length: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of beginning characters left unchanged when creating expansions.',
        }),
      ),
      rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      transpositions: t.Optional(
        t.Boolean({
          description:
            'Indicates whether edits include transpositions of two adjacent characters (for example, `ab` to `ba`).',
        }),
      ),
      fuzziness: t.Optional(CommonFuzzinessSchema),
      value: CommonFieldValueSchema,
    }),
  ]),
])

export const CommonQueryDslGeoExecutionSchema = t.UnionEnum(['indexed', 'memory'], {
  default: undefined,
})

export const CommonQueryDslGeoValidationMethodSchema = t.UnionEnum(
  ['coerce', 'ignore_malformed', 'strict'],
  { default: undefined },
)

export const CommonQueryDslIgnoreUnmappedSchema = t.Boolean({
  description:
    'Set to `true` to ignore an unmapped field and not match any documents for this query.\nSet to `false` to throw an exception if the field is not mapped.',
  default: false,
})

export const CommonTopLeftBottomRightGeoBoundsSchema = t.Object(
  { top_left: CommonGeoLocationSchema, bottom_right: CommonGeoLocationSchema },
  { description: 'The geographical bounds specified using upper-left and lower-right points.' },
)

export const CommonTopRightBottomLeftGeoBoundsSchema = t.Object(
  { top_right: CommonGeoLocationSchema, bottom_left: CommonGeoLocationSchema },
  { description: 'The geographical bounds specified using upper-right and lower-left points.' },
)

export const CommonWktGeoBoundsSchema = t.Object(
  { wkt: t.String({ description: 'The WKT string representation of the geographical bounds.' }) },
  { description: 'The geographical bounds specified using Well-Known Text (WKT) format.' },
)

export const CommonGeoBoundsSchema = t.Union(
  [
    CommonCoordsGeoBoundsSchema,
    CommonTopLeftBottomRightGeoBoundsSchema,
    CommonTopRightBottomLeftGeoBoundsSchema,
    CommonWktGeoBoundsSchema,
  ],
  {
    description:
      'A geo-bounding box. It can be represented in the following ways:\n - As 4 top/bottom/left/right coordinates.\n - As 2 top_left/bottom_right points.\n - As 2 top_right/bottom_left points.\n - As a Well Known Text (WKT) bounding box.',
  },
)

export const CommonQueryDslGeoBoundingBoxQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    {
      type: t.Optional(CommonQueryDslGeoExecutionSchema),
      validation_method: t.Optional(CommonQueryDslGeoValidationMethodSchema),
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
    },
    { minProperties: 1, additionalProperties: CommonGeoBoundsSchema },
  ),
])

export const CommonGeoDistanceTypeSchema = t.Union([
  t.Literal('arc', { description: 'The arc calculation method uses great circle distance.' }),
  t.Literal('plane', {
    description: 'The plane calculation method uses faster but less accurate flat-earth distance.',
  }),
])

export const CommonQueryDslGeoDistanceQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    {
      distance: CommonDistanceSchema,
      distance_type: t.Optional(CommonGeoDistanceTypeSchema),
      validation_method: t.Optional(CommonQueryDslGeoValidationMethodSchema),
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
      unit: t.Optional(CommonDistanceUnitSchema),
    },
    { minProperties: 2, additionalProperties: CommonGeoLocationSchema },
  ),
])

export const CommonQueryDslGeoPolygonPointsSchema = t.Object({
  points: t.Array(CommonGeoLocationSchema),
})

export const CommonQueryDslGeoPolygonQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    {
      validation_method: t.Optional(CommonQueryDslGeoValidationMethodSchema),
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
    },
    { minProperties: 1, additionalProperties: CommonQueryDslGeoPolygonPointsSchema },
  ),
])

export const CommonRoutingSchema = t.String({ description: 'The routing value for the document.' })

export const CommonQueryDslFieldLookupSchema = t.Object({
  id: CommonIdSchema,
  index: t.Optional(CommonIndexNameSchema),
  path: t.Optional(CommonFieldSchema),
  routing: t.Optional(CommonRoutingSchema),
})

export const CommonQueryDslGeoShapeSchema = t.Object({
  type: t.Optional(t.String()),
  coordinates: t.Optional(t.Array(t.Unknown())),
})

export const CommonGeoShapeRelationSchema = t.Union([
  t.Literal('contains', { description: 'The shape contains the query shape.' }),
  t.Literal('disjoint', { description: 'The shape has no points in common with the query shape.' }),
  t.Literal('intersects', {
    description: 'The shape shares any points in common with the query shape.',
  }),
  t.Literal('within', { description: 'The shape is within the query shape.' }),
])

export const CommonQueryDslGeoShapeQueryFieldSchema = t.Object({
  indexed_shape: t.Optional(CommonQueryDslFieldLookupSchema),
  shape: CommonQueryDslGeoShapeSchema,
  relation: t.Optional(CommonGeoShapeRelationSchema),
})

export const CommonQueryDslGeoShapeQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    { ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema) },
    { minProperties: 1, additionalProperties: CommonQueryDslGeoShapeQueryFieldSchema },
  ),
])

export const CommonQueryDslFieldAndFormatSchema = t.Union([
  CommonFieldSchema,
  t.Object({
    field: CommonFieldSchema,
    format: t.Optional(t.String({ description: 'Format in which the values are returned.' })),
  }),
])

export const CoreSearchBuiltinHighlighterTypeSchema = t.Union([
  t.Literal('plain'),
  t.Literal('fvh', { title: 'fast_vector' }),
  t.Literal('unified'),
])

export const CoreSearchHighlighterTypeSchema = t.Union([
  CoreSearchBuiltinHighlighterTypeSchema,
  t.String({ title: 'custom' }),
])

export const CoreSearchBoundaryScannerSchema = t.UnionEnum(['chars', 'sentence', 'word'], {
  default: undefined,
})

export const CoreSearchHighlighterFragmenterSchema = t.UnionEnum(['simple', 'span'], {
  default: undefined,
})

export const CoreSearchHighlighterOrderSchema = t.Literal('score')

export const CoreSearchHighlighterTagsSchemaSchema = t.UnionEnum(['default', 'styled'], {
  default: undefined,
})

export const CoreSearchHighlighterEncoderSchema = t.UnionEnum(['default', 'html'], {
  default: undefined,
})

export const CommonScriptFieldSchema = t.Object(
  {
    script: CommonScriptSchema,
    ignore_failure: t.Optional(
      t.Boolean({ description: 'Whether to ignore failures during script execution.' }),
    ),
  },
  { description: 'The configuration for a script field.' },
)

export const CommonSortOrderSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'The direction of the sort order.',
  default: undefined,
})

export const CommonFieldWithDirectionSchema = t.Record(t.String(), CommonSortOrderSchema)

export const CommonScoreSortSchema = t.Object({ order: t.Optional(CommonSortOrderSchema) })

export const CommonScriptSortTypeSchema = t.Union([
  t.Literal('number', { description: 'The script returns a numeric value.' }),
  t.Literal('string', { description: 'The script returns a string value.' }),
  t.Literal('version', { description: 'The script returns a version value.' }),
])

export const CoreSearchSourceFilterSchema = t.Union([
  CommonFieldsSchema,
  t.Object({ excludes: t.Optional(CommonFieldsSchema), includes: t.Optional(CommonFieldsSchema) }),
])

export const CoreSearchSourceConfigSchema = t.Union(
  [t.Boolean({ title: 'fetch' }), CoreSearchSourceFilterSchema],
  {
    description:
      'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.',
  },
)

export const CommonQueryDslChildScoreModeSchema = t.UnionEnum(
  ['avg', 'max', 'min', 'none', 'sum'],
  { default: undefined },
)

export const CommonRelationNameSchema = t.String({
  description: 'The name of a relation in a join field.',
})

export const CommonIdsSchema = t.Union([CommonIdSchema, t.Array(CommonIdSchema)])

export const CommonQueryDslIdsQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({ values: t.Optional(CommonIdsSchema) }),
])

export const CommonQueryDslIntervalsFuzzySchema = t.Object({
  analyzer: t.Optional(t.String({ description: 'Analyzer used to normalize the term.' })),
  fuzziness: t.Optional(CommonFuzzinessSchema),
  prefix_length: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of beginning characters left unchanged when creating expansions.',
    }),
  ),
  term: t.String({ description: 'The term to match.' }),
  transpositions: t.Optional(
    t.Boolean({
      description:
        'Indicates whether edits include transpositions of two adjacent characters (for example, `ab` to `ba`).',
    }),
  ),
  use_field: t.Optional(CommonFieldSchema),
})

export const CommonQueryDslIntervalsPrefixSchema = t.Object({
  analyzer: t.Optional(t.String({ description: 'Analyzer used to analyze the `prefix`.' })),
  prefix: t.String({
    description: 'Beginning characters of terms you wish to find in the top-level field.',
  }),
  use_field: t.Optional(CommonFieldSchema),
})

export const CommonQueryDslIntervalsWildcardSchema = t.Object({
  analyzer: t.Optional(
    t.String({
      description:
        "Analyzer used to analyze the `pattern`.\nDefaults to the top-level field's analyzer.",
    }),
  ),
  pattern: t.String({ description: 'Wildcard pattern used to find matching terms.' }),
  use_field: t.Optional(CommonFieldSchema),
})

const CommonQueryDslIntervalsMatchModule = t.Module({
  '_common.query_dsl___IntervalsMatch': t.Object({
    analyzer: t.Optional(t.String({ description: 'Analyzer used to analyze terms in the query.' })),
    max_gaps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of positions between the matching terms.\nTerms further apart than this are not considered matches.',
      }),
    ),
    ordered: t.Optional(
      t.Boolean({ description: 'If `true`, matching terms must appear in their specified order.' }),
    ),
    query: t.String({ description: 'Text you wish to find in the provided field.' }),
    use_field: t.Optional(CommonFieldSchema),
    filter: t.Optional(t.Ref('_common.query_dsl___IntervalsFilter')),
  }),
  '_common.query_dsl___IntervalsFilter': t.Object(
    {
      after: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      before: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      contained_by: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      containing: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      not_contained_by: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      not_containing: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      not_overlapping: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      overlapping: t.Optional(t.Ref('_common.query_dsl___IntervalsContainer')),
      script: t.Optional(CommonScriptSchema),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  '_common.query_dsl___IntervalsAnyOf': t.Object({
    intervals: t.Array(t.Ref('_common.query_dsl___IntervalsContainer'), {
      description: 'An array of rules to match.',
    }),
    filter: t.Optional(t.Ref('_common.query_dsl___IntervalsFilter')),
  }),
  '_common.query_dsl___IntervalsContainer': t.Object(
    {
      all_of: t.Optional(t.Ref('_common.query_dsl___IntervalsAllOf')),
      any_of: t.Optional(t.Ref('_common.query_dsl___IntervalsAnyOf')),
      fuzzy: t.Optional(CommonQueryDslIntervalsFuzzySchema),
      match: t.Optional(t.Ref('_common.query_dsl___IntervalsMatch')),
      prefix: t.Optional(CommonQueryDslIntervalsPrefixSchema),
      wildcard: t.Optional(CommonQueryDslIntervalsWildcardSchema),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  '_common.query_dsl___IntervalsAllOf': t.Object({
    intervals: t.Array(t.Ref('_common.query_dsl___IntervalsContainer'), {
      description:
        'An array of rules to combine. All rules must produce a match in a document for the overall source to match.',
    }),
    max_gaps: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of positions between the matching terms.\nIntervals produced by the rules further apart than this are not considered matches.',
      }),
    ),
    ordered: t.Optional(
      t.Boolean({
        description:
          'If `true`, intervals produced by the rules should appear in the order in which they are specified.',
      }),
    ),
    filter: t.Optional(t.Ref('_common.query_dsl___IntervalsFilter')),
  }),
})

export const CommonQueryDslIntervalsMatchSchema = CommonQueryDslIntervalsMatchModule.Import(
  '_common.query_dsl___IntervalsMatch',
)

export const CommonQueryDslIntervalsFilterSchema = CommonQueryDslIntervalsMatchModule.Import(
  '_common.query_dsl___IntervalsFilter',
)

export const CommonQueryDslIntervalsAnyOfSchema = CommonQueryDslIntervalsMatchModule.Import(
  '_common.query_dsl___IntervalsAnyOf',
)

export const CommonQueryDslIntervalsContainerSchema = CommonQueryDslIntervalsMatchModule.Import(
  '_common.query_dsl___IntervalsContainer',
)

export const CommonQueryDslIntervalsAllOfSchema = CommonQueryDslIntervalsMatchModule.Import(
  '_common.query_dsl___IntervalsAllOf',
)

export const CommonQueryDslIntervalsQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    {
      all_of: t.Optional(CommonQueryDslIntervalsAllOfSchema),
      any_of: t.Optional(CommonQueryDslIntervalsAnyOfSchema),
      fuzzy: t.Optional(CommonQueryDslIntervalsFuzzySchema),
      match: t.Optional(CommonQueryDslIntervalsMatchSchema),
      prefix: t.Optional(CommonQueryDslIntervalsPrefixSchema),
      wildcard: t.Optional(CommonQueryDslIntervalsWildcardSchema),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
])

export const CommonQueryDslQueryVectorSchema = t.Array(t.Number({ format: 'float' }))

export const CommonQueryDslRescoreContextSchema = t.Object({
  oversample_factor: t.Optional(t.Number({ format: 'float' })),
})

export const CommonQueryDslKnnQueryRescoreSchema = t.Union([
  t.Boolean({ title: 'enable' }),
  CommonQueryDslRescoreContextSchema,
])

export const CommonQueryDslZeroTermsQuerySchema = t.UnionEnum(['all', 'ALL', 'none', 'NONE'], {
  default: undefined,
})

export const CommonQueryDslMatchQuerySchema = t.Union([
  CommonFieldValueSchema,
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      analyzer: t.Optional(
        t.String({
          description: 'Analyzer used to convert the text in the query value into tokens.',
        }),
      ),
      auto_generate_synonyms_phrase_query: t.Optional(
        t.Boolean({
          description:
            'If `true`, match phrase queries are automatically created for multi-term synonyms.',
        }),
      ),
      cutoff_frequency: t.Optional(t.Number({ format: 'float' })),
      fuzziness: t.Optional(CommonFuzzinessSchema),
      fuzzy_rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      fuzzy_transpositions: t.Optional(
        t.Boolean({
          description:
            'If `true`, edits for fuzzy matching include transpositions of two adjacent characters (for example, `ab` to `ba`).',
        }),
      ),
      lenient: t.Optional(
        t.Boolean({
          description:
            'If `true`, format-based errors, such as providing a text query value for a numeric field, are ignored.',
        }),
      ),
      max_expansions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum number of terms to which the query will expand.',
        }),
      ),
      minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
      operator: t.Optional(CommonQueryDslOperatorSchema),
      prefix_length: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Number of beginning characters left unchanged for fuzzy matching.',
        }),
      ),
      query: CommonFieldValueSchema,
      zero_terms_query: t.Optional(CommonQueryDslZeroTermsQuerySchema),
    }),
  ]),
])

export const CommonQueryDslMatchAllQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({}),
])

export const CommonQueryDslMatchBoolPrefixQuerySchema = t.Union([
  t.String({ title: 'query' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      analyzer: t.Optional(
        t.String({
          description: 'Analyzer used to convert the text in the query value into tokens.',
        }),
      ),
      fuzziness: t.Optional(CommonFuzzinessSchema),
      fuzzy_rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      fuzzy_transpositions: t.Optional(
        t.Boolean({
          description:
            'If `true`, edits for fuzzy matching include transpositions of two adjacent characters (for example, `ab` to `ba`).\nCan be applied to the term subqueries constructed for all terms but the final term.',
        }),
      ),
      max_expansions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of terms to which the query will expand.\nCan be applied to the term subqueries constructed for all terms but the final term.',
        }),
      ),
      minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
      operator: t.Optional(CommonQueryDslOperatorSchema),
      prefix_length: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Number of beginning characters left unchanged for fuzzy matching.\nCan be applied to the term subqueries constructed for all terms but the final term.',
        }),
      ),
      query: t.String({
        description:
          'Terms you wish to find in the provided field.\nThe last term is used in a prefix query.',
      }),
    }),
  ]),
])

export const CommonQueryDslMatchNoneQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({}),
])

export const CommonQueryDslMatchPhraseQuerySchema = t.Union([
  t.String({ title: 'query' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      analyzer: t.Optional(
        t.String({
          description: 'Analyzer used to convert the text in the query value into tokens.',
        }),
      ),
      query: t.String({
        description: 'Query terms that are analyzed and turned into a phrase query.',
      }),
      slop: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum number of positions allowed between matching tokens.',
        }),
      ),
      zero_terms_query: t.Optional(CommonQueryDslZeroTermsQuerySchema),
    }),
  ]),
])

export const CommonQueryDslMatchPhrasePrefixQuerySchema = t.Union([
  t.String({ title: 'query' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      analyzer: t.Optional(
        t.String({ description: 'Analyzer used to convert text in the query value into tokens.' }),
      ),
      max_expansions: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of terms to which the last provided term of the query value will expand.',
        }),
      ),
      query: t.String({ description: 'Text you wish to find in the provided field.' }),
      slop: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum number of positions allowed between matching tokens.',
        }),
      ),
      zero_terms_query: t.Optional(CommonQueryDslZeroTermsQuerySchema),
    }),
  ]),
])

export const CommonTypeSchema = t.String({ description: 'The type of document or resource.' })

export const CommonVersionNumberSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const CommonVersionTypeSchema = t.Union([
  t.Literal('external', {
    description: 'The version number must be greater than the current version.',
  }),
  t.Literal('external_gte', {
    description: 'The version number must be greater than or equal to the current version.',
  }),
  t.Literal('internal', { description: 'The version number is managed internally by OpenSearch.' }),
])

export const CommonQueryDslLikeDocumentSchema = t.Object({
  doc: t.Optional(t.Unknown()),
  fields: t.Optional(t.Array(CommonFieldSchema)),
  _id: t.Optional(CommonIdSchema),
  _index: t.Optional(CommonIndexNameSchema),
  _type: t.Optional(CommonTypeSchema),
  per_field_analyzer: t.Optional(t.Record(t.String(), t.String())),
  routing: t.Optional(CommonRoutingSchema),
  version: t.Optional(CommonVersionNumberSchema),
  version_type: t.Optional(CommonVersionTypeSchema),
})

export const CommonQueryDslLikeSchema = t.Union(
  [t.String({ title: 'text' }), CommonQueryDslLikeDocumentSchema],
  {
    description:
      "Text that we want similar documents for or a lookup to a document's field for the text.",
  },
)

export const CommonAnalysisStopWordsSchema = CommonStringOrStringArraySchema

export const CommonQueryDslMoreLikeThisQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    analyzer: t.Optional(
      t.String({
        description:
          'The analyzer that is used to analyze the free form text.\nDefaults to the analyzer associated with the first field in fields.',
      }),
    ),
    boost_terms: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Each term in the formed query could be further boosted by their tf-idf score.\nThis sets the boost factor to use when using this feature.\nDefaults to deactivated (0).',
      }),
    ),
    fail_on_unsupported_field: t.Optional(
      t.Boolean({
        description:
          'Controls whether the query should fail (throw an exception) if any of the specified fields are not of the supported types (`text` or `keyword`).',
      }),
    ),
    fields: t.Optional(
      t.Array(CommonFieldSchema, {
        description:
          'A list of fields to fetch and analyze the text from.\nDefaults to the `index.query.default_field` index setting, which has a default value of `*`.',
      }),
    ),
    include: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the input documents should also be included in the search results returned.',
      }),
    ),
    like: t.Union([CommonQueryDslLikeSchema, t.Array(CommonQueryDslLikeSchema)], {
      description:
        'Specifies free form text and/or a single or multiple documents for which you want to find similar documents.',
    }),
    max_doc_freq: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum document frequency above which the terms are ignored from the input document.',
      }),
    ),
    max_query_terms: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of query terms that can be selected.',
      }),
    ),
    max_word_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum word length above which the terms are ignored.\nDefaults to unbounded (`0`).',
      }),
    ),
    min_doc_freq: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum document frequency below which the terms are ignored from the input document.',
      }),
    ),
    minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
    min_term_freq: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum term frequency below which the terms are ignored from the input document.',
      }),
    ),
    min_word_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum word length below which the terms are ignored.',
      }),
    ),
    per_field_analyzer: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Overrides the default analyzer.' }),
    ),
    routing: t.Optional(CommonRoutingSchema),
    stop_words: t.Optional(CommonAnalysisStopWordsSchema),
    unlike: t.Optional(
      t.Union([CommonQueryDslLikeSchema, t.Array(CommonQueryDslLikeSchema)], {
        description:
          'Used in combination with `like` to exclude documents that match a set of terms.',
      }),
    ),
    version: t.Optional(CommonVersionNumberSchema),
    version_type: t.Optional(CommonVersionTypeSchema),
  }),
])

export const CommonQueryDslTextQueryTypeSchema = t.UnionEnum(
  ['best_fields', 'bool_prefix', 'cross_fields', 'most_fields', 'phrase', 'phrase_prefix'],
  { default: undefined },
)

export const CommonQueryDslMultiMatchQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    analyzer: t.Optional(
      t.String({
        description: 'Analyzer used to convert the text in the query value into tokens.',
      }),
    ),
    auto_generate_synonyms_phrase_query: t.Optional(
      t.Boolean({
        description:
          'If `true`, match phrase queries are automatically created for multi-term synonyms.',
      }),
    ),
    cutoff_frequency: t.Optional(t.Number({ format: 'float' })),
    fields: t.Optional(CommonFieldsSchema),
    fuzziness: t.Optional(CommonFuzzinessSchema),
    fuzzy_rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
    fuzzy_transpositions: t.Optional(
      t.Boolean({
        description:
          'If `true`, edits for fuzzy matching include transpositions of two adjacent characters (for example, `ab` to `ba`).\nCan be applied to the term subqueries constructed for all terms but the final term.',
      }),
    ),
    lenient: t.Optional(
      t.Boolean({
        description:
          'If `true`, format-based errors, such as providing a text query value for a numeric field, are ignored.',
      }),
    ),
    max_expansions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of terms to which the query will expand.',
      }),
    ),
    minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
    operator: t.Optional(CommonQueryDslOperatorSchema),
    prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of beginning characters left unchanged for fuzzy matching.',
      }),
    ),
    query: t.String({
      description: 'Text, number, Boolean value or date you wish to find in the provided field.',
    }),
    slop: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of positions allowed between matching tokens.',
      }),
    ),
    tie_breaker: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Determines how scores for each per-term blended query and scores across groups are combined.',
      }),
    ),
    type: t.Optional(CommonQueryDslTextQueryTypeSchema),
    zero_terms_query: t.Optional(CommonQueryDslZeroTermsQuerySchema),
  }),
])

export const CommonQueryDslParentIdQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    id: t.Optional(CommonIdSchema),
    ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
    type: t.Optional(CommonRelationNameSchema),
  }),
])

export const CommonQueryDslPercolateQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    document: t.Optional(t.Unknown()),
    documents: t.Optional(
      t.Array(t.Unknown(), {
        description: 'An array of sources of the documents being percolated.',
      }),
    ),
    field: CommonFieldSchema,
    id: t.Optional(CommonIdSchema),
    index: t.Optional(CommonIndexNameSchema),
    name: t.Optional(
      t.String({
        description:
          'The suffix used for the `_percolator_document_slot` field when multiple `percolate` queries are specified.',
      }),
    ),
    preference: t.Optional(
      t.String({ description: 'Preference used to fetch document to percolate.' }),
    ),
    routing: t.Optional(CommonRoutingSchema),
    version: t.Optional(CommonVersionNumberSchema),
  }),
])

export const CommonQueryDslPrefixQuerySchema = t.Union([
  t.String({ title: 'value' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      value: t.String({
        description: 'Beginning characters of terms you wish to find in the provided field.',
      }),
      case_insensitive: t.Optional(
        t.Boolean({
          description:
            "Allows ASCII case insensitive matching of the value with the indexed field values when set to `true`.\nDefault is `false` which means the case sensitivity of matching depends on the underlying field's mapping.",
        }),
      ),
    }),
  ]),
])

export const CommonTimeZoneSchema = t.String({ description: 'The time zone identifier.' })

export const CommonQueryDslQueryStringQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    allow_leading_wildcard: t.Optional(
      t.Boolean({
        description:
          'If `true`, the wildcard characters `*` and `?` are allowed as the first character of the query string.',
      }),
    ),
    analyzer: t.Optional(
      t.String({ description: 'Analyzer used to convert text in the query string into tokens.' }),
    ),
    analyze_wildcard: t.Optional(
      t.Boolean({
        description: 'If `true`, the query attempts to analyze wildcard terms in the query string.',
      }),
    ),
    auto_generate_synonyms_phrase_query: t.Optional(
      t.Boolean({
        description:
          'If `true`, match phrase queries are automatically created for multi-term synonyms.',
      }),
    ),
    default_field: t.Optional(CommonFieldSchema),
    default_operator: t.Optional(CommonQueryDslOperatorSchema),
    enable_position_increments: t.Optional(
      t.Boolean({
        description:
          'If `true`, enable position increments in queries constructed from a `query_string` search.',
      }),
    ),
    escape: t.Optional(t.Boolean()),
    fields: t.Optional(
      t.Array(CommonFieldSchema, {
        description: 'Array of fields to search. Supports wildcards (`*`).',
      }),
    ),
    fuzziness: t.Optional(CommonFuzzinessSchema),
    fuzzy_max_expansions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of terms to which the query expands for fuzzy matching.',
      }),
    ),
    fuzzy_prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of beginning characters left unchanged for fuzzy matching.',
      }),
    ),
    fuzzy_rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
    fuzzy_transpositions: t.Optional(
      t.Boolean({
        description:
          'If `true`, edits for fuzzy matching include transpositions of two adjacent characters (for example, `ab` to `ba`).',
      }),
    ),
    lenient: t.Optional(
      t.Boolean({
        description:
          'If `true`, format-based errors, such as providing a text value for a numeric field, are ignored.',
      }),
    ),
    max_determinized_states: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of automaton states required for the query.',
      }),
    ),
    minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
    phrase_slop: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of positions allowed between matching tokens for phrases.',
      }),
    ),
    query: t.String({ description: 'Query string you wish to parse and use for search.' }),
    quote_analyzer: t.Optional(
      t.String({
        description:
          'Analyzer used to convert quoted text in the query string into tokens.\nFor quoted text, this parameter overrides the analyzer specified in the `analyzer` parameter.',
      }),
    ),
    quote_field_suffix: t.Optional(
      t.String({
        description:
          'Suffix appended to quoted text in the query string.\nYou can use this suffix to use a different analysis method for exact matches.',
      }),
    ),
    rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
    tie_breaker: t.Optional(
      t.Number({
        format: 'float',
        description:
          'How to combine the queries generated from the individual search terms in the resulting `dis_max` query.',
      }),
    ),
    time_zone: t.Optional(CommonTimeZoneSchema),
    type: t.Optional(CommonQueryDslTextQueryTypeSchema),
  }),
])

export const CommonQueryDslRangeRelationSchema = t.UnionEnum(['contains', 'intersects', 'within'], {
  default: undefined,
})

export const CommonQueryDslRangeQueryBaseSchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({ relation: t.Optional(CommonQueryDslRangeRelationSchema) }),
])

export const CommonQueryDslNumberRangeQuerySchema = t.Intersect([
  CommonQueryDslRangeQueryBaseSchema,
  t.Object({
    gt: t.Optional(t.Number({ format: 'double', description: 'Greater than.' })),
    gte: t.Optional(t.Number({ format: 'double', description: 'Greater than or equal to.' })),
    lt: t.Optional(t.Number({ format: 'double', description: 'Less than.' })),
    lte: t.Optional(t.Number({ format: 'double', description: 'Less than or equal to.' })),
    from: t.Optional(t.Union([t.Number({ format: 'double' }), t.String(), t.Null()])),
    to: t.Optional(t.Union([t.Number({ format: 'double' }), t.String(), t.Null()])),
    include_lower: t.Optional(t.Boolean({ description: 'Include the lower bound' })),
    include_upper: t.Optional(t.Boolean({ description: 'Include the upper bound' })),
  }),
])

export const CommonQueryDslDateRangeQuerySchema = t.Intersect([
  CommonQueryDslRangeQueryBaseSchema,
  t.Object({
    gt: t.Optional(CommonDateMathSchema),
    gte: t.Optional(CommonDateMathSchema),
    lt: t.Optional(CommonDateMathSchema),
    lte: t.Optional(CommonDateMathSchema),
    from: t.Optional(t.Union([CommonDateMathSchema, t.Null()])),
    to: t.Optional(t.Union([CommonDateMathSchema, t.Null()])),
    format: t.Optional(CommonDateFormatSchema),
    time_zone: t.Optional(CommonTimeZoneSchema),
    include_lower: t.Optional(t.Boolean({ description: 'Include the lower bound' })),
    include_upper: t.Optional(t.Boolean({ description: 'Include the upper bound' })),
  }),
])

export const CommonQueryDslRangeQuerySchema = t.Union([
  CommonQueryDslNumberRangeQuerySchema,
  CommonQueryDslDateRangeQuerySchema,
])

export const CommonQueryDslRankFeatureFunctionSchema = t.Object({})

export const CommonQueryDslRankFeatureFunctionSaturationSchema = t.Intersect([
  CommonQueryDslRankFeatureFunctionSchema,
  t.Object({
    pivot: t.Optional(
      t.Number({
        format: 'float',
        description: 'Configurable pivot value so that the result will be less than 0.5.',
      }),
    ),
  }),
])

export const CommonQueryDslRankFeatureFunctionLogarithmSchema = t.Intersect([
  CommonQueryDslRankFeatureFunctionSchema,
  t.Object({
    scaling_factor: t.Number({ format: 'float', description: 'Configurable scaling factor.' }),
  }),
])

export const CommonQueryDslRankFeatureFunctionLinearSchema = t.Intersect([
  CommonQueryDslRankFeatureFunctionSchema,
  t.Object({}),
])

export const CommonQueryDslRankFeatureFunctionSigmoidSchema = t.Intersect([
  CommonQueryDslRankFeatureFunctionSchema,
  t.Object({
    pivot: t.Number({
      format: 'float',
      description: 'Configurable pivot value so that the result will be less than 0.5.',
    }),
    exponent: t.Number({ format: 'float', description: 'Configurable Exponent.' }),
  }),
])

export const CommonQueryDslRankFeatureQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    field: CommonFieldSchema,
    saturation: t.Optional(CommonQueryDslRankFeatureFunctionSaturationSchema),
    log: t.Optional(CommonQueryDslRankFeatureFunctionLogarithmSchema),
    linear: t.Optional(CommonQueryDslRankFeatureFunctionLinearSchema),
    sigmoid: t.Optional(CommonQueryDslRankFeatureFunctionSigmoidSchema),
  }),
])

export const CommonQueryDslRegexpQuerySchema = t.Union([
  t.String({ title: 'value' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      case_insensitive: t.Optional(
        t.Boolean({
          description:
            "Allows case insensitive matching of the regular expression value with the indexed field values when set to `true`.\nWhen `false`, case sensitivity of matching depends on the underlying field's mapping.",
        }),
      ),
      flags: t.Optional(
        t.String({ description: 'Enables optional operators for the regular expression.' }),
      ),
      max_determinized_states: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum number of automaton states required for the query.',
        }),
      ),
      rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      value: t.String({
        description: 'Regular expression for terms you wish to find in the provided field.',
      }),
    }),
  ]),
])

export const CommonQueryDslScriptQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({ script: CommonScriptSchema }),
])

export const CommonQueryDslSimpleQueryStringFlagSchema = t.UnionEnum(
  [
    'ALL',
    'AND',
    'ESCAPE',
    'FUZZY',
    'NEAR',
    'NONE',
    'NOT',
    'OR',
    'PHRASE',
    'PRECEDENCE',
    'PREFIX',
    'SLOP',
    'WHITESPACE',
  ],
  { default: undefined },
)

export const CommonQueryDslSimpleQueryStringFlagsSchema = t.Union(
  [CommonQueryDslSimpleQueryStringFlagSchema, t.String({ title: 'multiple' })],
  {
    description:
      'Query flags can be either a single flag or a combination of flags (e.g. `OR|AND|PREFIX`).',
  },
)

export const CommonQueryDslSimpleQueryStringQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    analyzer: t.Optional(
      t.String({ description: 'Analyzer used to convert text in the query string into tokens.' }),
    ),
    analyze_wildcard: t.Optional(
      t.Boolean({
        description: 'If `true`, the query attempts to analyze wildcard terms in the query string.',
      }),
    ),
    auto_generate_synonyms_phrase_query: t.Optional(
      t.Boolean({
        description:
          'If `true`, the parser creates a `match_phrase` query for each multi-position token.',
      }),
    ),
    default_operator: t.Optional(CommonQueryDslOperatorSchema),
    fields: t.Optional(
      t.Array(CommonFieldSchema, {
        description:
          'Array of fields you wish to search.\nAccepts wildcard expressions.\nYou also can boost relevance scores for matches to particular fields using a caret (`^`) notation.\nDefaults to the `index.query.default_field index` setting, which has a default value of `*`.',
      }),
    ),
    flags: t.Optional(CommonQueryDslSimpleQueryStringFlagsSchema),
    fuzzy_max_expansions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum number of terms to which the query expands for fuzzy matching.',
      }),
    ),
    fuzzy_prefix_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of beginning characters left unchanged for fuzzy matching.',
      }),
    ),
    fuzzy_transpositions: t.Optional(
      t.Boolean({
        description:
          'If `true`, edits for fuzzy matching include transpositions of two adjacent characters (for example, `ab` to `ba`).',
      }),
    ),
    lenient: t.Optional(
      t.Boolean({
        description:
          'If `true`, format-based errors, such as providing a text value for a numeric field, are ignored.',
      }),
    ),
    minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
    query: t.String({
      description:
        'Query string in the simple query string syntax you wish to parse and use for search.',
    }),
    quote_field_suffix: t.Optional(
      t.String({ description: 'Suffix appended to quoted text in the query string.' }),
    ),
  }),
])

export const CommonQueryDslSpanGapQuerySchema = t.Record(
  t.String(),
  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'span_width' }),
  {
    minProperties: 1,
    maxProperties: 1,
    description: 'Can only be used as a clause in a `span_near` query.',
  },
)

export const CommonQueryDslSpanTermQuerySchema = t.Union([
  t.String({ title: 'value' }),
  t.Intersect([CommonQueryDslQueryBaseSchema, t.Object({ value: t.String() })]),
])

export const CommonQueryDslTermQuerySchema = t.Union([
  CommonFieldValueSchema,
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      value: CommonFieldValueSchema,
      case_insensitive: t.Optional(
        t.Boolean({
          description:
            "Allows ASCII case insensitive matching of the value with the indexed field values when set to `true`.\nWhen `false`, the case sensitivity of matching depends on the underlying field's mapping.",
        }),
      ),
    }),
  ]),
])

export const CommonQueryDslTermsQueryValueTypeSchema = t.UnionEnum(['bitmap', 'default'], {
  default: undefined,
})

export const CommonQueryDslTermsLookupSchema = t.Object({
  index: CommonIndexNameSchema,
  id: CommonIdSchema,
  path: CommonFieldSchema,
  routing: t.Optional(CommonRoutingSchema),
  store: t.Optional(t.Boolean()),
})

export const CommonQueryDslTermsQueryFieldSchema = t.Union([
  t.Array(CommonFieldValueSchema, { title: 'value' }),
  CommonQueryDslTermsLookupSchema,
])

export const CommonQueryDslTermsQuerySchema = t.Object(
  {
    _name: t.Optional(t.String()),
    boost: t.Optional(t.Number({ format: 'float' })),
    value_type: t.Optional(CommonQueryDslTermsQueryValueTypeSchema),
  },
  { minProperties: 1, additionalProperties: CommonQueryDslTermsQueryFieldSchema },
)

export const CommonQueryDslTermsSetQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    minimum_should_match_field: t.Optional(CommonFieldSchema),
    minimum_should_match_script: t.Optional(CommonScriptSchema),
    terms: t.Array(t.String()),
  }),
])

export const CommonQueryDslTypeQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({ value: t.String() }),
])

export const CommonQueryDslWildcardQuerySchema = t.Union([
  t.String({ title: 'value' }),
  t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      case_insensitive: t.Optional(
        t.Boolean({
          description:
            "Allows case insensitive matching of the pattern with the indexed field values when set to `true`. Default is `false` which means the case sensitivity of matching depends on the underlying field's mapping.",
        }),
      ),
      rewrite: t.Optional(CommonMultiTermQueryRewriteSchema),
      value: t.Optional(
        t.String({
          description:
            'Wildcard pattern for terms you wish to find in the provided field. Required, when wildcard is not set.',
        }),
      ),
      wildcard: t.Optional(
        t.String({
          description:
            'Wildcard pattern for terms you wish to find in the provided field. Required, when value is not set.',
        }),
      ),
    }),
  ]),
])

export const CommonQueryDslWrapperQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object({
    query: t.String({
      description:
        'A base64 encoded query.\nThe binary data format can be any of JSON, YAML, CBOR or SMILE encodings',
    }),
  }),
])

export const CommonQueryDslXyShapeSchema = t.Object({
  type: t.Optional(t.String()),
  coordinates: t.Optional(t.Array(t.Unknown())),
})

export const CommonQueryDslXyShapeQueryFieldSchema = t.Object({
  indexed_shape: t.Optional(CommonQueryDslFieldLookupSchema),
  shape: CommonQueryDslXyShapeSchema,
  relation: t.Optional(CommonGeoShapeRelationSchema),
})

export const CommonQueryDslXyShapeQuerySchema = t.Intersect([
  CommonQueryDslQueryBaseSchema,
  t.Object(
    { ignore_unmapped: t.Optional(t.Boolean()) },
    { minProperties: 1, additionalProperties: CommonQueryDslXyShapeQueryFieldSchema },
  ),
])

export const CommonMappingFieldTypeSchema = t.UnionEnum(
  [
    'aggregate_metric_double',
    'alias',
    'binary',
    'boolean',
    'byte',
    'completion',
    'constant_keyword',
    'date',
    'date_nanos',
    'date_range',
    'double',
    'double_range',
    'flat_object',
    'float',
    'float_range',
    'geo_point',
    'geo_shape',
    'half_float',
    'histogram',
    'icu_collation_keyword',
    'integer',
    'integer_range',
    'ip',
    'ip_range',
    'join',
    'keyword',
    'knn_vector',
    'long',
    'long_range',
    'match_only_text',
    'murmur3',
    'nested',
    'object',
    'percolator',
    'rank_feature',
    'rank_features',
    'scaled_float',
    'search_as_you_type',
    'semantic',
    'short',
    'text',
    'token_count',
    'unsigned_long',
    'version',
    'wildcard',
    'xy_point',
    'xy_shape',
  ],
  { default: undefined },
)

export const CommonFieldSortNumericTypeSchema = t.Union([
  t.Literal('date', { description: 'The field contains date values.' }),
  t.Literal('date_nanos', {
    description: 'The field contains date values with nanosecond precision.',
  }),
  t.Literal('double', {
    description: 'The field contains double-precision floating-point values.',
  }),
  t.Literal('long', { description: 'The field contains long integer values.' }),
])

const CommonQueryDslSpanWithinQueryModule = t.Module({
  '_common.query_dsl___SpanWithinQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      big: t.Ref('_common.query_dsl___SpanQuery'),
      little: t.Ref('_common.query_dsl___SpanQuery'),
    }),
  ]),
  '_common.query_dsl___SpanOrQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      clauses: t.Array(t.Ref('_common.query_dsl___SpanQuery'), {
        description: 'Array of one or more other span type queries.',
      }),
    }),
  ]),
  '_common.query_dsl___SpanNotQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      dist: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of tokens from within the include span that can't have overlap with the exclude span.\nEquivalent to setting both `pre` and `post`.",
        }),
      ),
      exclude: t.Ref('_common.query_dsl___SpanQuery'),
      include: t.Ref('_common.query_dsl___SpanQuery'),
      post: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of tokens after the include span that can't have overlap with the exclude span.",
        }),
      ),
      pre: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "The number of tokens before the include span that can't have overlap with the exclude span.",
        }),
      ),
    }),
  ]),
  '_common.query_dsl___SpanNearQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      clauses: t.Array(t.Ref('_common.query_dsl___SpanQuery'), {
        description: 'Array of one or more other span type queries.',
      }),
      in_order: t.Optional(
        t.Boolean({ description: 'Controls whether matches are required to be in-order.' }),
      ),
      slop: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Controls the maximum number of intervening unmatched positions permitted.',
        }),
      ),
    }),
  ]),
  '_common.query_dsl___SpanMultiTermQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({ match: t.Ref('_common.query_dsl___QueryContainer') }),
  ]),
  '_common.query_dsl___SpanFirstQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      end: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Controls the maximum end position permitted in a match.',
      }),
      match: t.Ref('_common.query_dsl___SpanQuery'),
    }),
  ]),
  '_common.query_dsl___SpanFieldMaskingQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({ field: CommonFieldSchema, query: t.Ref('_common.query_dsl___SpanQuery') }),
  ]),
  '_common.query_dsl___SpanQuery': t.Object(
    {
      span_containing: t.Optional(t.Ref('_common.query_dsl___SpanContainingQuery')),
      field_masking_span: t.Optional(t.Ref('_common.query_dsl___SpanFieldMaskingQuery')),
      span_first: t.Optional(t.Ref('_common.query_dsl___SpanFirstQuery')),
      span_gap: t.Optional(CommonQueryDslSpanGapQuerySchema),
      span_multi: t.Optional(t.Ref('_common.query_dsl___SpanMultiTermQuery')),
      span_near: t.Optional(t.Ref('_common.query_dsl___SpanNearQuery')),
      span_not: t.Optional(t.Ref('_common.query_dsl___SpanNotQuery')),
      span_or: t.Optional(t.Ref('_common.query_dsl___SpanOrQuery')),
      span_term: t.Optional(
        t.Record(t.String(), CommonQueryDslSpanTermQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'The equivalent of the `term` query but for use with other span queries.',
        }),
      ),
      span_within: t.Optional(t.Ref('_common.query_dsl___SpanWithinQuery')),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  '_common.query_dsl___SpanContainingQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      big: t.Ref('_common.query_dsl___SpanQuery'),
      little: t.Ref('_common.query_dsl___SpanQuery'),
    }),
  ]),
  '_common.query_dsl___ScriptScoreQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Documents with a score lower than this floating point number are excluded from the search results.',
        }),
      ),
      query: t.Ref('_common.query_dsl___QueryContainer'),
      script: CommonScriptSchema,
    }),
  ]),
  '_common.query_dsl___NeuralQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      query_text: t.Optional(t.String()),
      query_image: t.Optional(t.String()),
      model_id: t.Optional(t.String()),
      k: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      min_score: t.Optional(t.Number({ format: 'float' })),
      max_distance: t.Optional(t.Number({ format: 'float' })),
      filter: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
    }),
  ]),
  '_common.query_dsl___NestedQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
      inner_hits: t.Optional(t.Ref('_core.search___InnerHits')),
      path: CommonFieldSchema,
      query: t.Ref('_common.query_dsl___QueryContainer'),
      score_mode: t.Optional(CommonQueryDslChildScoreModeSchema),
    }),
  ]),
  '_common.query_dsl___KnnQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      vector: CommonQueryDslQueryVectorSchema,
      k: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'The total number of nearest neighbors to return as top hits.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description:
            'The minimum similarity score required in order for a neighbor to be considered a hit.',
        }),
      ),
      max_distance: t.Optional(
        t.Number({
          format: 'float',
          description:
            'The maximum physical vector space distance required in order for a neighbor to be considered a hit.',
        }),
      ),
      filter: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
      method_parameters: t.Optional(t.Object({})),
      rescore: t.Optional(CommonQueryDslKnnQueryRescoreSchema),
      expand_nested_docs: t.Optional(t.Boolean()),
    }),
  ]),
  '_common.query_dsl___HybridQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      queries: t.Optional(t.Array(t.Ref('_common.query_dsl___QueryContainer'))),
      pagination_depth: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      filter: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
    }),
  ]),
  '_common.query_dsl___HasParentQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
      inner_hits: t.Optional(t.Ref('_core.search___InnerHits')),
      parent_type: CommonRelationNameSchema,
      query: t.Ref('_common.query_dsl___QueryContainer'),
      score: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the relevance score of a matching parent document is aggregated into its child documents.',
        }),
      ),
    }),
  ]),
  _common___ScriptSort: t.Object({
    order: t.Optional(CommonSortOrderSchema),
    script: CommonScriptSchema,
    type: t.Optional(CommonScriptSortTypeSchema),
    mode: t.Optional(CommonSortModeSchema),
    nested: t.Optional(t.Ref('_common___NestedSortValue')),
  }),
  _common___GeoDistanceSort: t.Object(
    {
      mode: t.Optional(CommonSortModeSchema),
      distance_type: t.Optional(CommonGeoDistanceTypeSchema),
      ignore_unmapped: t.Optional(
        t.Boolean({ description: 'Whether to ignore unmapped fields and not sort based on them.' }),
      ),
      nested: t.Optional(t.Ref('_common___NestedSortValue')),
      order: t.Optional(CommonSortOrderSchema),
      unit: t.Optional(CommonDistanceUnitSchema),
      validation_method: t.Optional(CommonQueryDslGeoValidationMethodSchema),
    },
    {
      additionalProperties: t.Array(CommonGeoLocationSchema, {
        title: 'location',
        description: 'The geo points to use for distance calculation.',
      }),
      description: 'The options for sorting by geo distance.',
    },
  ),
  _common___SortOptions: t.Object(
    {
      _score: t.Optional(CommonScoreSortSchema),
      _geo_distance: t.Optional(t.Ref('_common___GeoDistanceSort')),
      _script: t.Optional(t.Ref('_common___ScriptSort')),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  _common___FieldWithOrder: t.Record(t.String(), t.Ref('_common___FieldSort')),
  _common___SortCombinations: t.Union([
    CommonFieldSchema,
    CommonFieldWithDirectionSchema,
    t.Ref('_common___FieldWithOrder'),
    t.Ref('_common___SortOptions'),
  ]),
  _common___Sort: t.Union([
    t.Ref('_common___SortCombinations'),
    t.Array(t.Ref('_common___SortCombinations')),
  ]),
  '_core.search___HighlightField': t.Intersect([
    t.Ref('_core.search___HighlightBase'),
    t.Object({ matched_fields: t.Optional(CommonFieldsSchema) }),
  ]),
  '_core.search___HighlightFields': t.Union([
    t.Record(t.String(), t.Ref('_core.search___HighlightField')),
    t.Array(
      t.Record(t.String(), t.Ref('_core.search___HighlightField'), {
        minProperties: 1,
        maxProperties: 1,
      }),
    ),
  ]),
  '_core.search___HighlightBase': t.Object({
    type: t.Optional(CoreSearchHighlighterTypeSchema),
    boundary_chars: t.Optional(
      t.String({ description: 'A string that contains each boundary character.' }),
    ),
    boundary_max_scan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How far to scan for boundary characters.',
      }),
    ),
    boundary_scanner: t.Optional(CoreSearchBoundaryScannerSchema),
    boundary_scanner_locale: t.Optional(
      t.String({
        description:
          'Controls which locale is used to search for sentence and word boundaries.\nThis parameter takes the form of a language tag, for example, `"en-US"`, `"fr-FR"`, or `"ja-JP"`.',
      }),
    ),
    force_source: t.Optional(t.Boolean()),
    fragmenter: t.Optional(CoreSearchHighlighterFragmenterSchema),
    fragment_offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    fragment_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size of the highlighted fragment in characters.',
      }),
    ),
    highlight_filter: t.Optional(t.Boolean()),
    highlight_query: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
    max_fragment_length: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_analyzer_offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If set to a non-negative value, highlighting stops at this defined maximum limit.\nThe rest of the text is not processed or highlighted, and no error is returned.\nThe `max_analyzer_offset` query setting does not override the `index.highlight.max_analyzed_offset` setting, which takes precedence when it is set to a lower value than the query setting.',
      }),
    ),
    no_match_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The amount of text you want to return from the beginning of the field if there are no matching fragments to highlight.',
      }),
    ),
    number_of_fragments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The maximum number of fragments to return.\nWhen the number of fragments is set to `0`, no fragments are returned.\nInstead, the entirety of a field's contents are highlighted and returned.\nThis is useful when you need to highlight short texts, such as a title or address, in which fragmentation is not required.\nIf `number_of_fragments` is set to `0`, the `fragment_size` is ignored.",
      }),
    ),
    options: t.Optional(t.Record(t.String(), t.Object({}))),
    order: t.Optional(CoreSearchHighlighterOrderSchema),
    phrase_limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Controls the number of matching phrases in a document that are considered.\nThis prevents the `fvh` highlighter from analyzing too many phrases and consuming too much memory.\nWhen using `matched_fields`, phrase-limited phrases per matched field are considered. Raising the limit increases the query time and consumes more memory.\nThis setting is only supported by the `fvh` highlighter.',
      }),
    ),
    post_tags: t.Optional(
      t.Array(t.String(), {
        description:
          'When used in conjunction with `pre_tags`, defines the HTML tags to use for the highlighted text.\nBy default, highlighted text is wrapped in `<em>` and `</em>` tags.',
      }),
    ),
    pre_tags: t.Optional(
      t.Array(t.String(), {
        description:
          'When used in conjunction with `post_tags`, defines the HTML tags to use for the highlighted text.\nBy default, highlighted text is wrapped in `<em>` and `</em>` tags.',
      }),
    ),
    require_field_match: t.Optional(
      t.Boolean({
        description:
          'By default, only fields that contains a query match are highlighted.\nSet to `false` to highlight all fields.',
      }),
    ),
    tags_schema: t.Optional(CoreSearchHighlighterTagsSchemaSchema),
  }),
  '_core.search___Highlight': t.Intersect([
    t.Ref('_core.search___HighlightBase'),
    t.Object({
      encoder: t.Optional(CoreSearchHighlighterEncoderSchema),
      fields: t.Ref('_core.search___HighlightFields'),
    }),
  ]),
  '_core.search___FieldCollapse': t.Object({
    field: CommonFieldSchema,
    inner_hits: t.Optional(
      t.Union([t.Ref('_core.search___InnerHits'), t.Array(t.Ref('_core.search___InnerHits'))], {
        description: 'The number of inner hits and their sort order.',
      }),
    ),
    max_concurrent_group_searches: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of concurrent requests that are allowed to be retrieved by the `inner_hits` parameter per group.',
      }),
    ),
  }),
  '_core.search___InnerHits': t.Object({
    name: t.Optional(CommonNameSchema),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of hits to return per `inner_hits`.',
      }),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The inner hit that initiates document offset.',
      }),
    ),
    collapse: t.Optional(t.Ref('_core.search___FieldCollapse')),
    docvalue_fields: t.Optional(t.Array(CommonQueryDslFieldAndFormatSchema)),
    explain: t.Optional(t.Boolean()),
    highlight: t.Optional(t.Ref('_core.search___Highlight')),
    ignore_unmapped: t.Optional(t.Boolean()),
    script_fields: t.Optional(t.Record(t.String(), CommonScriptFieldSchema)),
    seq_no_primary_term: t.Optional(t.Boolean()),
    fields: t.Optional(t.Array(CommonQueryDslFieldAndFormatSchema)),
    sort: t.Optional(t.Ref('_common___Sort')),
    _source: t.Optional(CoreSearchSourceConfigSchema),
    stored_fields: t.Optional(CommonFieldsSchema),
    track_scores: t.Optional(t.Boolean()),
    version: t.Optional(t.Boolean()),
  }),
  '_common.query_dsl___HasChildQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      ignore_unmapped: t.Optional(CommonQueryDslIgnoreUnmappedSchema),
      inner_hits: t.Optional(t.Ref('_core.search___InnerHits')),
      max_children: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Maximum number of child documents that match the query allowed for a returned parent document.\nIf the parent document exceeds this limit, it is excluded from the search results.',
        }),
      ),
      min_children: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Minimum number of child documents that match the query required to match the query for a returned parent document.\nIf the parent document does not meet this limit, it is excluded from the search results.',
        }),
      ),
      query: t.Ref('_common.query_dsl___QueryContainer'),
      score_mode: t.Optional(CommonQueryDslChildScoreModeSchema),
      type: CommonRelationNameSchema,
    }),
  ]),
  '_common.query_dsl___FunctionScoreContainer': t.Intersect([
    t.Object({
      filter: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
      weight: t.Optional(t.Number({ format: 'float' })),
    }),
    t.Object(
      {
        exp: t.Optional(CommonQueryDslDecayFunctionSchema),
        gauss: t.Optional(CommonQueryDslDecayFunctionSchema),
        linear: t.Optional(CommonQueryDslDecayFunctionSchema),
        field_value_factor: t.Optional(CommonQueryDslFieldValueFactorScoreFunctionSchema),
        random_score: t.Optional(CommonQueryDslRandomScoreFunctionSchema),
        script_score: t.Optional(CommonQueryDslScriptScoreFunctionSchema),
      },
      { minProperties: 0, maxProperties: 1 },
    ),
  ]),
  '_common.query_dsl___FunctionScoreQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      boost_mode: t.Optional(CommonQueryDslFunctionBoostModeSchema),
      functions: t.Optional(
        t.Array(t.Ref('_common.query_dsl___FunctionScoreContainer'), {
          description:
            'One or more functions that compute a new score for each document returned by the query.',
        }),
      ),
      max_boost: t.Optional(
        t.Number({
          format: 'float',
          description: 'Restricts the new score to not exceed the provided limit.',
        }),
      ),
      min_score: t.Optional(
        t.Number({
          format: 'float',
          description: 'Excludes documents that do not meet the provided score threshold.',
        }),
      ),
      query: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
      score_mode: t.Optional(CommonQueryDslFunctionScoreModeSchema),
    }),
  ]),
  '_common.query_dsl___DisMaxQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      queries: t.Array(t.Ref('_common.query_dsl___QueryContainer'), {
        description:
          'One or more query clauses.\nReturned documents must match one or more of these queries.\nIf a document matches multiple queries, OpenSearch uses the highest relevance score.',
      }),
      tie_breaker: t.Optional(
        t.Number({
          format: 'float',
          description:
            'Floating point number between 0 and 1.0 used to increase the relevance scores of documents matching multiple query clauses.',
        }),
      ),
    }),
  ]),
  '_common.query_dsl___ConstantScoreQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({ filter: t.Ref('_common.query_dsl___QueryContainer') }),
  ]),
  '_common.query_dsl___BoostingQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      negative_boost: t.Number({
        format: 'float',
        description:
          'Floating point number between 0 and 1.0 used to decrease the relevance scores of documents matching the `negative` query.',
      }),
      negative: t.Ref('_common.query_dsl___QueryContainer'),
      positive: t.Ref('_common.query_dsl___QueryContainer'),
    }),
  ]),
  '_common.query_dsl___BoolQuery': t.Intersect([
    CommonQueryDslQueryBaseSchema,
    t.Object({
      filter: t.Optional(
        t.Union(
          [
            t.Ref('_common.query_dsl___QueryContainer'),
            t.Array(t.Ref('_common.query_dsl___QueryContainer')),
          ],
          {
            description:
              'The clause (query) must appear in matching documents.\nHowever, unlike `must`, the score of the query will be ignored.',
          },
        ),
      ),
      minimum_should_match: t.Optional(CommonMinimumShouldMatchSchema),
      must: t.Optional(
        t.Union(
          [
            t.Ref('_common.query_dsl___QueryContainer'),
            t.Array(t.Ref('_common.query_dsl___QueryContainer')),
          ],
          {
            description:
              'The clause (query) must appear in matching documents and will contribute to the score.',
          },
        ),
      ),
      must_not: t.Optional(
        t.Union(
          [
            t.Ref('_common.query_dsl___QueryContainer'),
            t.Array(t.Ref('_common.query_dsl___QueryContainer')),
          ],
          {
            description:
              'The clause (query) must not appear in the matching documents.\nBecause scoring is ignored, a score of `0` is returned for all documents.',
          },
        ),
      ),
      should: t.Optional(
        t.Union(
          [
            t.Ref('_common.query_dsl___QueryContainer'),
            t.Array(t.Ref('_common.query_dsl___QueryContainer')),
          ],
          { description: 'The clause (query) should appear in the matching document.' },
        ),
      ),
      adjust_pure_negative: t.Optional(
        t.Boolean({
          description:
            'Ensures correct behavior when a query contains only `must_not` clauses.\nBy default set to true, OpenSearch adds a match-all clause to ensure results are returned from Lucene, with the `must_not` conditions applied as filters.\nIf set to false, the query may return no results, as Lucene typically requires at least one positive condition.',
          default: true,
        }),
      ),
    }),
  ]),
  '_common.query_dsl___QueryContainer': t.Object(
    {
      agentic: t.Optional(CommonQueryDslAgenticQuerySchema),
      bool: t.Optional(t.Ref('_common.query_dsl___BoolQuery')),
      boosting: t.Optional(t.Ref('_common.query_dsl___BoostingQuery')),
      common: t.Optional(
        t.Record(t.String(), CommonQueryDslCommonTermsQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          deprecated: true,
        }),
      ),
      combined_fields: t.Optional(CommonQueryDslCombinedFieldsQuerySchema),
      constant_score: t.Optional(t.Ref('_common.query_dsl___ConstantScoreQuery')),
      dis_max: t.Optional(t.Ref('_common.query_dsl___DisMaxQuery')),
      distance_feature: t.Optional(CommonQueryDslDistanceFeatureQuerySchema),
      exists: t.Optional(CommonQueryDslExistsQuerySchema),
      function_score: t.Optional(t.Ref('_common.query_dsl___FunctionScoreQuery')),
      fuzzy: t.Optional(
        t.Record(t.String(), CommonQueryDslFuzzyQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            'Returns documents that contain terms similar to the search term, as measured by a Levenshtein edit distance.',
        }),
      ),
      geo_bounding_box: t.Optional(CommonQueryDslGeoBoundingBoxQuerySchema),
      geo_distance: t.Optional(CommonQueryDslGeoDistanceQuerySchema),
      geo_polygon: t.Optional(CommonQueryDslGeoPolygonQuerySchema),
      geo_shape: t.Optional(CommonQueryDslGeoShapeQuerySchema),
      has_child: t.Optional(t.Ref('_common.query_dsl___HasChildQuery')),
      has_parent: t.Optional(t.Ref('_common.query_dsl___HasParentQuery')),
      hybrid: t.Optional(t.Ref('_common.query_dsl___HybridQuery')),
      ids: t.Optional(CommonQueryDslIdsQuerySchema),
      intervals: t.Optional(
        t.Record(t.String(), CommonQueryDslIntervalsQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Returns documents based on the order and proximity of matching terms.',
        }),
      ),
      knn: t.Optional(
        t.Record(t.String(), t.Ref('_common.query_dsl___KnnQuery'), {
          minProperties: 1,
          maxProperties: 1,
        }),
      ),
      match: t.Optional(
        t.Record(t.String(), CommonQueryDslMatchQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            'Returns documents that match a provided text, number, date or Boolean value.\nThe provided text is analyzed before matching.',
        }),
      ),
      match_all: t.Optional(CommonQueryDslMatchAllQuerySchema),
      match_bool_prefix: t.Optional(
        t.Record(t.String(), CommonQueryDslMatchBoolPrefixQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            'Analyzes its input and constructs a `bool` query from the terms.\nEach term except the last is used in a `term` query.\nThe last term is used in a prefix query.',
        }),
      ),
      match_none: t.Optional(CommonQueryDslMatchNoneQuerySchema),
      match_phrase: t.Optional(
        t.Record(t.String(), CommonQueryDslMatchPhraseQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Analyzes the text and creates a phrase query out of the analyzed text.',
        }),
      ),
      match_phrase_prefix: t.Optional(
        t.Record(t.String(), CommonQueryDslMatchPhrasePrefixQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            'Returns documents that contain the words of a provided text, in the same order as provided.\nThe last term of the provided text is treated as a prefix, matching any words that begin with that term.',
        }),
      ),
      more_like_this: t.Optional(CommonQueryDslMoreLikeThisQuerySchema),
      multi_match: t.Optional(CommonQueryDslMultiMatchQuerySchema),
      nested: t.Optional(t.Ref('_common.query_dsl___NestedQuery')),
      neural: t.Optional(
        t.Record(t.String(), t.Ref('_common.query_dsl___NeuralQuery'), {
          minProperties: 1,
          maxProperties: 1,
        }),
      ),
      parent_id: t.Optional(CommonQueryDslParentIdQuerySchema),
      percolate: t.Optional(CommonQueryDslPercolateQuerySchema),
      prefix: t.Optional(
        t.Record(t.String(), CommonQueryDslPrefixQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Returns documents that contain a specific prefix in a provided field.',
        }),
      ),
      query_string: t.Optional(CommonQueryDslQueryStringQuerySchema),
      range: t.Optional(
        t.Record(t.String(), CommonQueryDslRangeQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Returns documents that contain terms within a provided range.',
        }),
      ),
      rank_feature: t.Optional(CommonQueryDslRankFeatureQuerySchema),
      regexp: t.Optional(
        t.Record(t.String(), CommonQueryDslRegexpQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Returns documents that contain terms matching a regular expression.',
        }),
      ),
      script: t.Optional(CommonQueryDslScriptQuerySchema),
      script_score: t.Optional(t.Ref('_common.query_dsl___ScriptScoreQuery')),
      simple_query_string: t.Optional(CommonQueryDslSimpleQueryStringQuerySchema),
      span_containing: t.Optional(t.Ref('_common.query_dsl___SpanContainingQuery')),
      field_masking_span: t.Optional(t.Ref('_common.query_dsl___SpanFieldMaskingQuery')),
      span_first: t.Optional(t.Ref('_common.query_dsl___SpanFirstQuery')),
      span_multi: t.Optional(t.Ref('_common.query_dsl___SpanMultiTermQuery')),
      span_near: t.Optional(t.Ref('_common.query_dsl___SpanNearQuery')),
      span_not: t.Optional(t.Ref('_common.query_dsl___SpanNotQuery')),
      span_or: t.Optional(t.Ref('_common.query_dsl___SpanOrQuery')),
      span_term: t.Optional(
        t.Record(t.String(), CommonQueryDslSpanTermQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Matches spans containing a term.',
        }),
      ),
      span_within: t.Optional(t.Ref('_common.query_dsl___SpanWithinQuery')),
      template: t.Optional(
        t.Object(
          {},
          {
            description:
              'Return documents using a template query contains placeholders that are resolved by search request processors during query execution.',
          },
        ),
      ),
      term: t.Optional(
        t.Record(t.String(), CommonQueryDslTermQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            "Returns documents that contain an exact term in a provided field.\nTo return a document, the query term must exactly match the queried field's value, including white space and capitalization.",
        }),
      ),
      terms: t.Optional(CommonQueryDslTermsQuerySchema),
      terms_set: t.Optional(
        t.Record(t.String(), CommonQueryDslTermsSetQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description:
            'Returns documents that contain a minimum number of exact terms in a provided field.\nTo return a document, a required number of terms must exactly match the field values, including white space and capitalization.',
        }),
      ),
      type: t.Optional(CommonQueryDslTypeQuerySchema),
      wildcard: t.Optional(
        t.Record(t.String(), CommonQueryDslWildcardQuerySchema, {
          minProperties: 1,
          maxProperties: 1,
          description: 'Returns documents that contain terms matching a wildcard pattern.',
        }),
      ),
      wrapper: t.Optional(CommonQueryDslWrapperQuerySchema),
      xy_shape: t.Optional(CommonQueryDslXyShapeQuerySchema),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  _common___NestedSortValue: t.Object({
    filter: t.Optional(t.Ref('_common.query_dsl___QueryContainer')),
    max_children: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of children to consider for sorting.',
      }),
    ),
    nested: t.Optional(t.Ref('_common___NestedSortValue')),
    path: CommonFieldSchema,
  }),
  _common___FieldSort: t.Object(
    {
      missing: t.Optional(CommonFieldValueSchema),
      mode: t.Optional(CommonSortModeSchema),
      nested: t.Optional(t.Ref('_common___NestedSortValue')),
      order: t.Optional(CommonSortOrderSchema),
      unmapped_type: t.Optional(CommonMappingFieldTypeSchema),
      numeric_type: t.Optional(CommonFieldSortNumericTypeSchema),
    },
    { description: 'The detailed field sort options.' },
  ),
})

export const CommonQueryDslSpanWithinQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanWithinQuery',
)

export const CommonQueryDslSpanOrQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanOrQuery',
)

export const CommonQueryDslSpanNotQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanNotQuery',
)

export const CommonQueryDslSpanNearQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanNearQuery',
)

export const CommonQueryDslSpanMultiTermQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanMultiTermQuery',
)

export const CommonQueryDslSpanFirstQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanFirstQuery',
)

export const CommonQueryDslSpanFieldMaskingQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanFieldMaskingQuery',
)

export const CommonQueryDslSpanQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanQuery',
)

export const CommonQueryDslSpanContainingQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___SpanContainingQuery',
)

export const CommonQueryDslScriptScoreQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___ScriptScoreQuery',
)

export const CommonQueryDslNeuralQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___NeuralQuery',
)

export const CommonQueryDslNestedQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___NestedQuery',
)

export const CommonQueryDslKnnQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___KnnQuery',
)

export const CommonQueryDslHybridQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___HybridQuery',
)

export const CommonQueryDslHasParentQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___HasParentQuery',
)

export const CommonScriptSortSchema =
  CommonQueryDslSpanWithinQueryModule.Import('_common___ScriptSort')

export const CommonGeoDistanceSortSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common___GeoDistanceSort',
)

export const CommonSortOptionsSchema =
  CommonQueryDslSpanWithinQueryModule.Import('_common___SortOptions')

export const CommonFieldWithOrderSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common___FieldWithOrder',
)

export const CommonSortCombinationsSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common___SortCombinations',
)

export const CommonSortSchema = CommonQueryDslSpanWithinQueryModule.Import('_common___Sort')

export const CoreSearchHighlightFieldSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___HighlightField',
)

export const CoreSearchHighlightFieldsSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___HighlightFields',
)

export const CoreSearchHighlightBaseSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___HighlightBase',
)

export const CoreSearchHighlightSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___Highlight',
)

export const CoreSearchFieldCollapseSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___FieldCollapse',
)

export const CoreSearchInnerHitsSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_core.search___InnerHits',
)

export const CommonQueryDslHasChildQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___HasChildQuery',
)

export const CommonQueryDslFunctionScoreContainerSchema =
  CommonQueryDslSpanWithinQueryModule.Import('_common.query_dsl___FunctionScoreContainer')

export const CommonQueryDslFunctionScoreQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___FunctionScoreQuery',
)

export const CommonQueryDslDisMaxQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___DisMaxQuery',
)

export const CommonQueryDslConstantScoreQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___ConstantScoreQuery',
)

export const CommonQueryDslBoostingQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___BoostingQuery',
)

export const CommonQueryDslBoolQuerySchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___BoolQuery',
)

export const CommonQueryDslQueryContainerSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common.query_dsl___QueryContainer',
)

export const CommonNestedSortValueSchema = CommonQueryDslSpanWithinQueryModule.Import(
  '_common___NestedSortValue',
)

export const CommonFieldSortSchema =
  CommonQueryDslSpanWithinQueryModule.Import('_common___FieldSort')

export const CommonFlushStatsSchema = t.Object(
  {
    periodic: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of periodic flush operations.',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of flush operations.',
    }),
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The statistics about flush operations.' },
)

export const CommonGeoHashPrecisionSchema = t.Union(
  [
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'geohash_length',
      description: 'The geohash precision as a geohash length.',
    }),
    t.String({ title: 'distance', description: 'The geohash precision as a distance measure.' }),
  ],
  {
    description:
      'The level of geohash precision, which can be expressed as a geohash length between 1 and 12 or as a distance measure, such as "1km" or "10m".',
  },
)

export const CommonGeoTileSchema = t.String({
  description: 'A map tile reference, represented as `{zoom}/{x}/{y}`.',
})

export const CommonGeoTilePrecisionSchema = t.Number({
  description: 'The precision level for geo tile calculations.',
})

export const CommonGetStatsSchema = t.Object(
  {
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of get operations.',
    }),
    getTime: t.Optional(CommonDurationSchema),
    time: t.Optional(CommonDurationSchema),
    time_in_millis: CommonUnitMillisSchema,
    exists_total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of successful get operations.',
    }),
    exists_time: t.Optional(CommonDurationSchema),
    exists_time_in_millis: CommonUnitMillisSchema,
    missing_total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of failed get operations due to missing documents.',
    }),
    missing_time: t.Optional(CommonDurationSchema),
    missing_time_in_millis: CommonUnitMillisSchema,
    current: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of current get operations.',
    }),
  },
  { description: 'The statistics about get operations.' },
)

export const CommonHealthStatusSchema = t.Union([
  t.UnionEnum(['green', 'GREEN'], { description: 'All shards are assigned.', default: undefined }),
  t.UnionEnum(['yellow', 'YELLOW'], {
    description:
      'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
    default: undefined,
  }),
  t.UnionEnum(['red', 'RED'], {
    description:
      'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
    default: undefined,
  }),
])

export const CommonHttpHeadersSchema = t.Record(t.String(), CommonStringOrStringArraySchema, {
  description: 'The HTTP headers.',
})

export const CommonIBDistributionSchema = t.Union([
  t.Literal('ll', { description: 'The log-logistic distribution.' }),
  t.Literal('spl', { description: 'The smoothed power-law distribution.' }),
])

export const CommonIBLambdaSchema = t.Union([
  t.Literal('df', { description: 'The document frequency Lambda.' }),
  t.Literal('ttf', { description: 'The total term frequency Lambda.' }),
])

export const CommonIndexAliasSchema = t.String({ description: 'The name of an index alias.' })

export const CommonIndexingStatsSchema = t.Recursive((Self) =>
  t.Object(
    {
      index_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of indexing operations.',
      }),
      index_time: t.Optional(CommonDurationSchema),
      index_time_in_millis: CommonUnitMillisSchema,
      index_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of current indexing operations.',
      }),
      index_failed: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of failed indexing operations.',
      }),
      delete_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of delete operations.',
      }),
      delete_time: t.Optional(CommonDurationSchema),
      delete_time_in_millis: CommonUnitMillisSchema,
      delete_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of current delete operations.',
      }),
      noop_update_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of noop update operations.',
      }),
      is_throttled: t.Boolean({ description: 'Whether indexing is currently throttled.' }),
      throttle_time: t.Optional(CommonDurationSchema),
      throttle_time_in_millis: CommonUnitMillisSchema,
      doc_status: t.Optional(CommonDocStatusSchema),
      types: t.Optional(t.Record(t.String(), Self)),
    },
    { description: 'The statistics about indexing operations.' },
  ),
)

export const CommonIndicesSchema = t.Union(
  [CommonIndexNameSchema, t.Array(CommonIndexNameSchema)],
  {
    description:
      'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
  },
)

export const CommonUintSchema = t.Integer({ maximum: 9007199254740991 })

export const CommonShardSearchFailureSchema = t.Object(
  {
    shard: t.Integer({
      maximum: 9007199254740991,
      description: 'The shard id where the failure occurred.',
    }),
    index: t.Optional(t.String({ description: 'The index name where the failure occurred.' })),
    node: t.Optional(t.String({ description: 'The node id where the failure occurred.' })),
    reason: CommonErrorCauseSchema,
  },
  { description: 'Represents a failure to search on a specific shard. Used in search responses.' },
)

export const CommonShardStatisticsSchema = t.Object({
  failed: CommonUintSchema,
  successful: CommonUintSchema,
  total: CommonUintSchema,
  failures: t.Optional(t.Array(CommonShardSearchFailureSchema)),
  skipped: t.Optional(CommonUintSchema),
})

export const CommonIndicesResponseBaseSchema = t.Intersect([
  CommonAcknowledgedResponseBaseSchema,
  t.Object(
    { _shards: t.Optional(CommonShardStatisticsSchema) },
    { description: 'The base response for index operations.' },
  ),
])

export const CommonSequenceNumberSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'The sequence number of the document.',
})

export const CommonTDocumentSchema = t.Unknown()

export const CommonInlineGetSchema = t.Object(
  {
    fields: t.Optional(t.Object({}, { description: 'The fields retrieved from the document.' })),
    found: t.Boolean({ description: 'Whether the document was found.' }),
    _seq_no: t.Optional(CommonSequenceNumberSchema),
    _primary_term: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The primary term of the document.',
      }),
    ),
    _routing: t.Optional(CommonRoutingSchema),
    _source: t.Optional(CommonTDocumentSchema),
  },
  { description: 'The result of an inline get operation.' },
)

export const CommonInlineGetDictUserDefinedSchema = t.Object(
  {
    fields: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'The fields retrieved from the document.',
      }),
    ),
    found: t.Boolean({ description: 'Whether the document was found.' }),
    _seq_no: t.Optional(CommonSequenceNumberSchema),
    _primary_term: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The primary term of the document.',
      }),
    ),
    _routing: t.Optional(CommonRoutingSchema),
    _source: t.Optional(t.Object({}, { description: 'The source of the document.' })),
  },
  {
    additionalProperties: t.Object({}, { title: 'metadata_fields' }),
    description: 'The inline get operation results for user-defined dictionaries.',
  },
)

export const CommonLevelSchema = t.UnionEnum(['cluster', 'indices', 'shards'], {
  description: 'Specifies the level of detail of the returned information.',
  default: undefined,
})

export const CommonMergesStatsSchema = t.Object(
  {
    current: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of current merge operations.',
    }),
    current_docs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of documents in current merge operations.',
    }),
    current_size: t.Optional(CommonHumanReadableByteCountSchema),
    current_size_in_bytes: CommonByteCountSchema,
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of merge operations.',
    }),
    total_auto_throttle: t.Optional(CommonHumanReadableByteCountSchema),
    total_auto_throttle_in_bytes: CommonByteCountSchema,
    total_docs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of documents that have been merged.',
    }),
    total_size: t.Optional(CommonHumanReadableByteCountSchema),
    total_size_in_bytes: CommonByteCountSchema,
    total_stopped_time: t.Optional(CommonDurationSchema),
    total_stopped_time_in_millis: CommonUnitMillisSchema,
    total_throttled_time: t.Optional(CommonDurationSchema),
    total_throttled_time_in_millis: CommonUnitMillisSchema,
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
    unreferenced_file_cleanups_performed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of unreferenced file cleanups performed.',
      }),
    ),
  },
  { description: 'The statistics about merge operations.' },
)

export const CommonMetadataSchema = t.Object(
  {},
  { description: 'The custom metadata attached to a resource.' },
)

export const CommonNamesSchema = t.Union([CommonNameSchema, t.Array(CommonNameSchema)], {
  description:
    'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
})

export const CommonNodeIdSchema = t.String({ description: 'The unique identifier of a node.' })

export const CommonNodeNameSchema = t.String({ description: 'The name of the node.' })

export const CommonNodeAttributesSchema = t.Object({
  attributes: t.Record(t.String(), t.String(), { description: 'A list of node attributes.' }),
  ephemeral_id: CommonIdSchema,
  id: t.Optional(CommonNodeIdSchema),
  name: CommonNodeNameSchema,
  transport_address: CommonTransportAddressSchema,
  roles: t.Optional(CommonNodeRolesSchema),
  external_id: t.Optional(t.String({ description: 'The roles of the node.' })),
})

export const CommonNodeIdsSchema = t.Union([CommonNodeIdSchema, t.Array(CommonNodeIdSchema)], {
  description:
    'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
})

export const IndicesStatsShardRoutingStateSchema = t.UnionEnum(
  ['INITIALIZING', 'RELOCATING', 'STARTED', 'UNASSIGNED'],
  { description: 'The state of shard routing.', default: undefined },
)

export const ClusterAllocationExplainUnassignedInformationReasonSchema = t.UnionEnum(
  [
    'ALLOCATION_FAILED',
    'CLUSTER_RECOVERED',
    'DANGLING_INDEX_IMPORTED',
    'EXISTING_INDEX_RESTORED',
    'FORCED_EMPTY_PRIMARY',
    'INDEX_CREATED',
    'INDEX_REOPENED',
    'MANUAL_ALLOCATION',
    'NEW_INDEX_RESTORED',
    'NODE_LEFT',
    'PRIMARY_FAILED',
    'REALLOCATED_REPLICA',
    'REINITIALIZED',
    'REPLICA_ADDED',
    'REROUTE_CANCELLED',
  ],
  { default: undefined },
)

export const ClusterAllocationExplainUnassignedInformationSchema = t.Object({
  at: CommonDateTimeSchema,
  last_allocation_status: t.Optional(t.String()),
  reason: ClusterAllocationExplainUnassignedInformationReasonSchema,
  details: t.Optional(t.String()),
  failed_allocation_attempts: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  delayed: t.Optional(t.Boolean()),
  allocation_status: t.Optional(t.String()),
})

export const CommonNodeShardSchema = t.Object(
  {
    state: IndicesStatsShardRoutingStateSchema,
    primary: t.Boolean(),
    node: t.Optional(CommonNodeNameSchema),
    shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    index: CommonIndexNameSchema,
    searchOnly: t.Optional(
      t.Boolean({
        description: 'Indicates if this shard is configured for search operations only',
      }),
    ),
    allocation_id: t.Optional(t.Record(t.String(), CommonIdSchema)),
    recovery_source: t.Optional(
      t.Record(t.String(), CommonIdSchema, {
        description: 'The recovery source information for this shard.',
      }),
    ),
    unassigned_info: t.Optional(ClusterAllocationExplainUnassignedInformationSchema),
    relocating_node: t.Optional(t.Union([CommonNodeIdSchema, t.Null()])),
  },
  { description: 'The information about a shard on a node.' },
)

export const CommonNodeStatisticsSchema = t.Object(
  {
    failures: t.Optional(t.Array(CommonErrorCauseSchema)),
    total: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of nodes selected by the request.',
    }),
    successful: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of nodes that responded successfully to the request.',
    }),
    failed: t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of nodes that rejected the request or failed to respond. If this value is not 0, then a reason for the rejection or failure is included in the response.',
    }),
  },
  { description: 'The statistics about node operations.' },
)

export const CommonVersionStringSchema = t.String()

export const CommonOpenSearchVersionInfoSchema = t.Object(
  {
    build_date: CommonDateTimeSchema,
    build_flavor: t.Optional(t.String({ description: 'The flavor of the build.' })),
    build_hash: t.String({ description: 'The hash of the build.' }),
    build_snapshot: t.Boolean({ description: 'Whether this is a snapshot build.' }),
    build_type: t.String({ description: 'The type of the build.' }),
    distribution: t.String({ description: 'The distribution name.' }),
    lucene_version: CommonVersionStringSchema,
    minimum_index_compatibility_version: CommonVersionStringSchema,
    minimum_wire_compatibility_version: CommonVersionStringSchema,
    number: t.String({ description: 'The version number.' }),
  },
  { description: 'The version information for OpenSearch.' },
)

export const CommonOpTypeSchema = t.Union([
  t.Literal('create', { description: 'Create a new document.' }),
  t.Literal('index', { description: 'Create a new document or replace an existing one.' }),
])

export const CommonPasswordSchema = t.String({ description: 'The password for authentication.' })

export const CommonPercentageNumberSchema = t.Number({
  format: 'double',
  description: 'The percentage value as a number.',
})

export const CommonPercentageStringSchema = t.String({
  pattern: '\\d+(\\.\\d+)?',
  description: 'The percentage value as a string.',
})

export const CommonPhaseTookSchema = t.Object(
  {
    dfs_pre_query: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the distributed frequency search `pre-query` phase.',
    }),
    query: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the `query` phase.',
    }),
    fetch: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the `fetch` phase.',
    }),
    dfs_query: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the distributed frequency search query phase.',
    }),
    expand: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the `expand` phase.',
    }),
    can_match: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The time taken for the `can_match` phase.',
    }),
  },
  { description: 'The time taken by different phases of the search.' },
)

export const CommonPipelineNameSchema = t.String()

export const CommonPluginStatsSchema = t.Object({
  classname: t.String(),
  description: t.String(),
  extended_plugins: t.Array(t.String()),
  has_native_controller: t.Boolean(),
  java_version: CommonVersionStringSchema,
  name: CommonNameSchema,
  version: CommonVersionStringSchema,
  licensed: t.Optional(t.Boolean()),
  custom_foldername: t.Optional(t.Union([t.String(), t.Null()])),
  opensearch_version: CommonVersionStringSchema,
  optional_extended_plugins: t.Optional(t.Array(t.String())),
})

export const CommonQueryCacheStatsSchema = t.Object(
  {
    cache_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of entries added to the query cache across all shards assigned to the selected nodes.\nThis number includes all current and evicted entries.',
    }),
    cache_size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of entries currently stored in the query cache across all shards assigned to the selected nodes.',
    }),
    evictions: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of query cache evictions across all shards assigned to the selected nodes.',
    }),
    hit_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of query cache hits across all shards assigned to the selected nodes.',
    }),
    memory_size: t.Optional(CommonHumanReadableByteCountSchema),
    memory_size_in_bytes: CommonByteCountSchema,
    miss_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of query cache misses across all shards assigned to the selected nodes.',
    }),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of hits and misses stored in the query cache across all shards assigned to the selected nodes.',
    }),
  },
  { description: 'The statistics about query cache usage.' },
)

export const CommonRecoveryStatsSchema = t.Object(
  {
    current_as_source: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of ongoing recoveries for which this node is the source.',
    }),
    current_as_target: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of ongoing recoveries for which this node is the target.',
    }),
    throttle_time: t.Optional(CommonDurationSchema),
    throttle_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The statistics about recovery operations.' },
)

export const CommonRefreshSchema = t.Union([
  t.Boolean({ description: 'Whether to refresh the affected shards immediately.' }),
  t.Literal('false', { description: 'Do not refresh the affected shards.' }),
  t.Literal('true', { description: 'Refresh the affected shards immediately.' }),
  t.Literal('wait_for', { description: 'Wait for the changes to become visible before replying.' }),
])

export const CommonRefreshStatsSchema = t.Object(
  {
    external_total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of external refresh operations.',
    }),
    external_total_time: t.Optional(CommonDurationSchema),
    external_total_time_in_millis: CommonUnitMillisSchema,
    listeners: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of refresh listeners.',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of refresh operations.',
    }),
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The statistics about refresh operations.' },
)

export const CommonRemoteStoreUploadDownloadStatsSchema = t.Object(
  {
    failed: t.Optional(CommonHumanReadableByteCountSchema),
    failed_bytes: CommonByteCountSchema,
    started: t.Optional(CommonHumanReadableByteCountSchema),
    started_bytes: CommonByteCountSchema,
    succeeded: t.Optional(CommonHumanReadableByteCountSchema),
    succeeded_bytes: CommonByteCountSchema,
  },
  {
    description:
      'The amount of data, in bytes, uploaded or downloaded to/from the remote segment store.',
  },
)

export const CommonRemoteStoreDownloadStatsSchema = t.Object(
  {
    total_download_size: CommonRemoteStoreUploadDownloadStatsSchema,
    total_time_spent: t.Optional(CommonDurationSchema),
    total_time_spent_in_millis: CommonUnitMillisSchema,
  },
  { description: 'Any statistics related to downloads to the remote segment store.' },
)

export const CommonRemoteStoreUploadPressureStatsSchema = t.Object(
  {
    total_rejections: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of requests rejected due to segment store upload backpressure.',
    }),
  },
  { description: 'Statistics related to segment store upload backpressure.' },
)

export const CommonRemoteStoreUploadRefreshSizeLagStatsSchema = t.Object(
  {
    max: t.Optional(CommonHumanReadableByteCountSchema),
    max_bytes: CommonByteCountSchema,
    total: t.Optional(CommonHumanReadableByteCountSchema),
    total_bytes: CommonByteCountSchema,
  },
  {
    description:
      'The amount of lag during upload between the remote segment store and the local store.',
  },
)

export const CommonRemoteStoreUploadStatsSchema = t.Object(
  {
    max_refresh_time_lag: t.Optional(CommonDurationSchema),
    max_refresh_time_lag_in_millis: CommonUnitMillisSchema,
    pressure: t.Optional(CommonRemoteStoreUploadPressureStatsSchema),
    refresh_size_lag: CommonRemoteStoreUploadRefreshSizeLagStatsSchema,
    total_time_spent: t.Optional(CommonDurationSchema),
    total_time_spent_in_millis: CommonUnitMillisSchema,
    total_upload_size: CommonRemoteStoreUploadDownloadStatsSchema,
  },
  { description: 'Any statistics related to uploads to the remote segment store.' },
)

export const CommonRemoteStoreStatsSchema = t.Object(
  { upload: CommonRemoteStoreUploadStatsSchema, download: CommonRemoteStoreDownloadStatsSchema },
  { description: 'The statistics related to remote segment store operations.' },
)

export const CommonRemoteStoreTranslogUploadTotalUploadsStatsSchema = t.Object(
  {
    failed: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of failed upload syncs to the remote translog store.',
    }),
    started: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of upload syncs to the remote translog store that have started.',
    }),
    succeeded: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of successful upload syncs to the remote translog store.',
    }),
  },
  { description: 'The number of syncs to the remote translog store.' },
)

export const CommonRemoteStoreTranslogUploadTotalUploadSizeStatsSchema = t.Object(
  {
    failed: t.Optional(CommonHumanReadableByteCountSchema),
    failed_bytes: CommonByteCountSchema,
    started: t.Optional(CommonHumanReadableByteCountSchema),
    started_bytes: CommonByteCountSchema,
    succeeded: t.Optional(CommonHumanReadableByteCountSchema),
    succeeded_bytes: CommonByteCountSchema,
  },
  { description: 'The total amount of data uploaded to the remote translog store.' },
)

export const CommonRemoteStoreTranslogUploadStatsSchema = t.Object(
  {
    total_uploads: CommonRemoteStoreTranslogUploadTotalUploadsStatsSchema,
    total_upload_size: CommonRemoteStoreTranslogUploadTotalUploadSizeStatsSchema,
  },
  { description: 'The statistics related to uploads to the remote translog store.' },
)

export const CommonRemoteStoreTranslogStatsSchema = t.Object(
  { upload: CommonRemoteStoreTranslogUploadStatsSchema },
  { description: 'The statistics related to remote translog operations.' },
)

export const CommonRequestCacheStatsSchema = t.Object(
  {
    evictions: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of request cache evictions.',
    }),
    hit_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of request cache hits.',
    }),
    memory_size: t.Optional(CommonHumanReadableByteCountSchema),
    memory_size_in_bytes: CommonByteCountSchema,
    miss_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of request cache misses.',
    }),
  },
  { description: 'The statistics about request cache operations.' },
)

export const CommonRequestStatsSchema = t.Object(
  {
    time: t.Optional(CommonDurationSchema),
    time_in_millis: t.Optional(CommonUnitMillisSchema),
    current: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of current request operations.',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of request operations.',
      }),
    ),
  },
  { description: 'The statistics about request operations.' },
)

export const CommonResourceStatSchema = t.Object(
  { cpu_time_in_nanos: CommonUnitNanosSchema, memory_in_bytes: CommonByteCountSchema },
  { description: 'Any statistics about CPU and memory usage.' },
)

export const CommonThreadInfoSchema = t.Object(
  {
    thread_executions: t.Number({ description: 'The number of thread executions.' }),
    active_threads: t.Number({ description: 'The number of currently active threads.' }),
  },
  { description: 'The information about thread usage.' },
)

export const CommonResourceStatsSchema = t.Object(
  {
    average: CommonResourceStatSchema,
    total: CommonResourceStatSchema,
    min: CommonResourceStatSchema,
    max: CommonResourceStatSchema,
    thread_info: CommonThreadInfoSchema,
  },
  { description: 'The statistics about resource usage.' },
)

export const CommonResultSchema = t.Union([
  t.Literal('created', { description: 'The document was created.' }),
  t.Literal('deleted', { description: 'The document was deleted.' }),
  t.Literal('noop', { description: "The update operation didn't change anything." }),
  t.Literal('not_found', { description: 'The document was not found.' }),
  t.Literal('updated', { description: 'The document was updated.' }),
])

export const CommonRoutingInQueryStringSchema = CommonStringOrStringArraySchema

export const CommonScrollIdSchema = t.String()

export const CommonScrollIdsSchema = t.Union([
  CommonScrollIdSchema,
  t.Array(CommonScrollIdSchema, { description: 'A list of scroll identifiers.' }),
])

export const CommonSearchStatsSchema = t.Recursive((Self) =>
  t.Object(
    {
      open_contexts: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of open search contexts.',
        }),
      ),
      query_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of currently running shard query operations.',
      }),
      query_time: t.Optional(CommonDurationSchema),
      query_time_in_millis: CommonUnitMillisSchema,
      query_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of shard query operations.',
      }),
      concurrent_query_total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The total number of query operations using concurrent segment search.',
        }),
      ),
      concurrent_query_time: t.Optional(CommonDurationSchema),
      concurrent_query_time_in_millis: t.Optional(CommonUnitMillisSchema),
      concurrent_query_current: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The number of currently running query operations using concurrent segment search.',
        }),
      ),
      concurrent_avg_slice_count: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The average slice count of all search requests. This is computed as the total slice count divided by the total number of concurrent search requests.',
        }),
      ),
      fetch_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of currently running shard fetch operations.',
      }),
      fetch_time: t.Optional(CommonDurationSchema),
      fetch_time_in_millis: CommonUnitMillisSchema,
      fetch_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of shard fetch operations.',
      }),
      scroll_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of shard scroll operations that are currently running.',
      }),
      scroll_time: t.Optional(CommonDurationSchema),
      scroll_time_in_millis: CommonUnitMillisSchema,
      scroll_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of shard scroll operations.',
      }),
      point_in_time_total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The total number of shard Point in Time (PIT) contexts created (completed and active) since the node last restarted.',
        }),
      ),
      point_in_time_time: t.Optional(CommonDurationSchema),
      point_in_time_time_in_millis: t.Optional(CommonUnitMillisSchema),
      point_in_time_current: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The number of currently open shard PIT contexts.',
        }),
      ),
      suggest_current: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of currently running shard suggest operations.',
      }),
      suggest_time: t.Optional(CommonDurationSchema),
      suggest_time_in_millis: CommonUnitMillisSchema,
      suggest_total: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of shard suggest operations.',
      }),
      search_idle_reactivate_count_total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The total number of idle search reactivations.',
        }),
      ),
      request: t.Optional(
        t.Record(t.String(), CommonRequestStatsSchema, {
          description: 'Statistics related to coordinator search operations for the node.',
        }),
      ),
      groups: t.Optional(
        t.Record(t.String(), Self, {
          description: 'The search statistics grouped by search groups.',
        }),
      ),
    },
    { description: 'The statistics about search operations.' },
  ),
)

export const CommonSearchTypeSchema = t.Union([
  t.Literal('dfs_query_then_fetch', {
    description:
      'Documents are scored using global term and document frequencies across all shards. This is usually slower but more accurate.',
  }),
  t.Literal('query_then_fetch', {
    description:
      'Documents are scored using local term and document frequencies for the shard. This is usually faster but less accurate.',
  }),
])

export const CommonSegmentReplicationStatsSchema = t.Union([
  t.Object(
    {
      max_bytes_behind: CommonHumanReadableByteCountSchema,
      max_replication_lag: CommonDurationSchema,
      total_bytes_behind: CommonHumanReadableByteCountSchema,
    },
    { description: 'The segment replication statistics for versions 2.10.0 to 2.12.0.' },
  ),
  t.Object(
    {
      max_bytes_behind: CommonByteCountSchema,
      max_replication_lag: CommonUnitMillisSchema,
      total_bytes_behind: CommonByteCountSchema,
    },
    { description: 'The segment replication statistics for version 2.12.0 and later.' },
  ),
])

export const IndicesStatsShardFileSizeInfoSchema = t.Object(
  {
    description: t.String({ description: 'The description of the file type.' }),
    size: t.Optional(CommonHumanReadableByteCountSchema),
    size_in_bytes: CommonByteCountSchema,
    min_size_in_bytes: t.Optional(CommonByteCountSchema),
    max_size_in_bytes: t.Optional(CommonByteCountSchema),
    average_size_in_bytes: t.Optional(CommonByteCountSchema),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of files.',
      }),
    ),
  },
  { description: 'The size information for shard files.' },
)

export const CommonSegmentsStatsSchema = t.Object(
  {
    count: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of segments across all shards assigned to the selected nodes.',
    }),
    doc_values_memory: t.Optional(CommonHumanReadableByteCountSchema),
    doc_values_memory_in_bytes: CommonByteCountSchema,
    file_sizes: t.Record(t.String(), IndicesStatsShardFileSizeInfoSchema, {
      description:
        'This object is not populated by the cluster stats API.\nTo get information on segment files, use the node stats API.',
    }),
    fixed_bit_set: t.Optional(CommonHumanReadableByteCountSchema),
    fixed_bit_set_memory_in_bytes: CommonByteCountSchema,
    index_writer_memory: t.Optional(CommonHumanReadableByteCountSchema),
    index_writer_max_memory_in_bytes: t.Optional(CommonByteCountSchema),
    index_writer_memory_in_bytes: CommonByteCountSchema,
    max_unsafe_auto_id_timestamp: CommonUnitMillisSchema,
    memory: t.Optional(CommonHumanReadableByteCountSchema),
    memory_in_bytes: CommonByteCountSchema,
    norms_memory: t.Optional(CommonHumanReadableByteCountSchema),
    norms_memory_in_bytes: CommonByteCountSchema,
    points_memory: t.Optional(CommonHumanReadableByteCountSchema),
    points_memory_in_bytes: CommonByteCountSchema,
    stored_fields_memory: t.Optional(CommonHumanReadableByteCountSchema),
    stored_fields_memory_in_bytes: CommonByteCountSchema,
    terms_memory: t.Optional(CommonHumanReadableByteCountSchema),
    terms_memory_in_bytes: CommonByteCountSchema,
    term_vectors_memory: t.Optional(CommonHumanReadableByteCountSchema),
    term_vectors_memory_in_bytes: CommonByteCountSchema,
    version_map_memory: t.Optional(CommonHumanReadableByteCountSchema),
    version_map_memory_in_bytes: CommonByteCountSchema,
    remote_store: t.Optional(CommonRemoteStoreStatsSchema),
    segment_replication: t.Optional(CommonSegmentReplicationStatsSchema),
  },
  { description: 'The statistics about segments.' },
)

export const CommonShardFailureSchema = t.Object({
  index: t.Optional(CommonIndexNameSchema),
  node: t.Optional(t.String()),
  reason: CommonErrorCauseSchema,
  shard: t.Integer({ maximum: 9007199254740991 }),
  status: t.Optional(t.String()),
  primary: t.Boolean(),
})

export const CommonShardInfoSchema = t.Object({
  failed: CommonUintSchema,
  successful: CommonUintSchema,
  total: CommonUintSchema,
  failures: t.Optional(t.Array(CommonShardFailureSchema)),
})

export const CommonShardsOperationResponseBaseSchema = t.Object(
  { _shards: CommonShardStatisticsSchema },
  { description: 'The base response for operations involving shards.' },
)

export const CommonShortSchema = t.Number({ description: 'The short integer value.' })

export const CommonSlicedScrollSchema = t.Object(
  {
    field: t.Optional(CommonFieldSchema),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The ID of the slice.',
    }),
    max: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of slices.',
    }),
  },
  { description: 'The configuration for a sliced scroll request.' },
)

export const CommonSlicesCalculationSchema = t.Literal('auto', {
  description: 'Automatically determine the number of slices.',
})

export const CommonSlicesSchema = t.Union(
  [
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'count',
      description: 'The number of slices to use.',
    }),
    CommonSlicesCalculationSchema,
  ],
  { description: 'The slice configuration used to parallelize a process.' },
)

export const CommonSortResultsSchema = t.Array(CommonFieldValueSchema)

export const CommonStoredScriptSchema = t.Object(
  {
    lang: CommonScriptLanguageSchema,
    options: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The options for the script.' }),
    ),
    source: t.String({ description: 'The location of the source code for the script.' }),
  },
  { description: 'The definition of a stored script.' },
)

export const CommonStoreStatsSchema = t.Object({
  size: t.Optional(CommonHumanReadableByteCountSchema),
  size_in_bytes: CommonByteCountSchema,
  reserved: t.Optional(CommonHumanReadableByteCountSchema),
  reserved_in_bytes: CommonByteCountSchema,
})

export const CommonStringifiedBooleanSchema = t.Union([t.Boolean(), t.String()], {
  description:
    'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
})

export const CommonStringifiedDoubleSchema = t.Union([t.Number({ format: 'double' }), t.String()])

export const CommonStringifiedEpochTimeUnitMillisSchema = t.Union(
  [CommonUnitMillisSchema, t.String()],
  {
    description:
      'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
  },
)

export const CommonStringifiedEpochTimeUnitSecondsSchema = t.Union(
  [CommonUnitSecondsSchema, t.String()],
  {
    description:
      'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
  },
)

export const CommonStringifiedIntegerSchema = t.Union(
  [t.Integer({ maximum: 9007199254740991 }), t.String({ pattern: '^[+-]?\\d+$' })],
  {
    description:
      'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
  },
)

export const CommonStringifiedLongSchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  t.String(),
])

export const CommonStringifiedVersionNumberSchema = t.Union(
  [CommonVersionNumberSchema, t.String()],
  {
    description:
      'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
  },
)

export const CommonSuggestModeSchema = t.UnionEnum(['always', 'missing', 'popular'], {
  default: undefined,
})

export const CommonTaskFailureSchema = t.Object(
  {
    task_id: t.Integer({ maximum: 9007199254740991, description: 'The ID of the failed task.' }),
    node_id: CommonNodeIdSchema,
    status: t.String({ description: 'The status of the failed task.' }),
    reason: CommonErrorCauseSchema,
  },
  { description: 'The details of a task failure.' },
)

export const CommonTaskIdSchema = t.String({ description: 'The unique identifier of a task.' })

export const CommonTermFrequencyNormalizationSchema = t.Union([
  t.Literal('h1', { description: 'The first normalization of Hazm.' }),
  t.Literal('h2', { description: 'The second normalization of Hazm.' }),
  t.Literal('h3', { description: 'The third normalization of Hazm.' }),
  t.Literal('no', { description: 'No normalization.' }),
  t.Literal('z', { description: 'The Zipfian normalization.' }),
])

export const CommonTimeOfDaySchema = t.String({
  description: 'Time of day, expressed as HH:MM:SS.',
})

export const CommonTimeUnitSchema = t.Union(
  [
    t.Literal('nanos', { title: 'nanoseconds' }),
    t.Literal('micros', { title: 'microseconds' }),
    t.Literal('ms', { title: 'milliseconds' }),
    t.Literal('s', { title: 'seconds' }),
    t.Literal('m', { title: 'minutes' }),
    t.Literal('h', { title: 'hours' }),
    t.Literal('d', { title: 'days' }),
  ],
  {
    description:
      'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
  },
)

export const CommonTranslogStatsSchema = t.Object(
  {
    earliest_last_modified_age: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The age of the oldest translog entry.',
    }),
    operations: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of operations in the translog.',
    }),
    remote_store: t.Optional(CommonRemoteStoreTranslogStatsSchema),
    size: t.Optional(CommonHumanReadableByteCountSchema),
    size_in_bytes: CommonByteCountSchema,
    uncommitted_operations: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of uncommitted operations in the translog.',
    }),
    uncommitted_size: t.Optional(CommonHumanReadableByteCountSchema),
    uncommitted_size_in_bytes: CommonByteCountSchema,
  },
  { description: 'The statistics about translog operations.' },
)

export const CommonTResultSchema = t.Unknown()

export const CommonUlongSchema = t.Number({ description: 'The unsigned long integer value.' })

export const CommonUsernameSchema = t.String({ description: 'The username for authentication.' })

export const CommonUuidSchema = t.String({ description: 'The universally unique identifier.' })

export const CommonVoidSchema = t.Object(
  {},
  {
    description:
      'The absence of any type. This is commonly used in APIs that don\'t return a body.\n\nAlthough "void" is generally used for a unit type that has only one value, this is interpreted as\nthe bottom type, which has no value. Most languages have a unit type, but few have a bottom type.\n\nSee https://en.m.wikipedia.org/wiki/Unit_type and https://en.m.wikipedia.org/wiki/Bottom_type.',
  },
)

export const CommonWaitForActiveShardOptionsSchema = t.Union([
  t.Literal('all', { description: 'Wait for all shards to be active.' }),
  t.Null(),
])

export const CommonWaitForActiveShardsSchema = t.Union(
  [CommonStringifiedIntegerSchema, CommonWaitForActiveShardOptionsSchema],
  {
    description:
      'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
  },
)

export const CommonWaitForEventsSchema = t.Union(
  [
    t.Literal('immediate', { description: 'Highest priority, processed as soon as possible.' }),
    t.Literal('urgent', { description: 'Very high priority, processed after immediate events.' }),
    t.Literal('high', { description: 'High priority, processed after urgent events.' }),
    t.Literal('normal', { description: 'Default priority, processed after high priority events.' }),
    t.Literal('low', { description: 'Low priority, processed after normal events.' }),
    t.Literal('languid', { description: 'Lowest priority, processed after all other events.' }),
  ],
  { description: 'Waits until all currently queued events with the given priority are processed.' },
)

export const CommonWarmerStatsSchema = t.Object(
  {
    current: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of current warmer operations.',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of warmer operations.',
    }),
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The statistics about index warmer operations.' },
)

export const CommonWriteResponseBaseSchema = t.Object(
  {
    _type: t.Optional(CommonTypeSchema),
    _id: CommonIdSchema,
    _index: CommonIndexNameSchema,
    _primary_term: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The primary term of the document.',
    }),
    result: CommonResultSchema,
    _seq_no: CommonSequenceNumberSchema,
    _shards: CommonShardStatisticsSchema,
    _version: CommonVersionNumberSchema,
    forced_refresh: t.Optional(t.Boolean()),
  },
  { description: 'The base response for write operations.' },
)

export const CommonXyCartesianCoordinatesSchema = t.Object(
  {
    x: t.Number({ format: 'double', description: 'The x coordinate.' }),
    y: t.Number({ format: 'double', description: 'The y coordinate.' }),
  },
  { description: 'The Cartesian coordinates specified using x and y values.' },
)

export const CommonXyLocationSchema = t.Union(
  [
    CommonXyCartesianCoordinatesSchema,
    t.Array(t.Number({ format: 'double' }), {
      title: 'coords',
      description: 'The location specified as an array of [x, y] coordinates.',
    }),
    t.String({
      title: 'text',
      description: 'The location specified as a string in `x,y` or WKT format.',
    }),
  ],
  {
    description:
      'A two-dimensional Cartesian point specified by x and y coordinates. It can be represented in the following ways:\n - As an `{x, y}` object.\n - As an `[x, y]` array.\n - As a string in `"x, y"` or WKT point format.',
  },
)

export const CommonAggregationsAggregateBaseSchema = t.Object({
  meta: t.Optional(CommonMetadataSchema),
})

export const CommonAggregationsTBucketSchema = t.Unknown()

export const CommonAggregationsBucketsSchema = t.Union(
  [
    t.Record(t.String(), CommonAggregationsTBucketSchema, { title: 'keyed' }),
    t.Array(CommonAggregationsTBucketSchema, { title: 'array' }),
  ],
  {
    description:
      'Aggregation buckets. By default they are returned as an array, but if the aggregation has keys configured for\nthe different buckets, the result is a dictionary.',
  },
)

export const CommonAggregationsMultiBucketAggregateBaseSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    buckets: t.Intersect([
      CommonAggregationsBucketsSchema,
      t.Union([
        t.Record(t.String(), CommonAggregationsTBucketSchema),
        t.Array(CommonAggregationsTBucketSchema),
      ]),
    ]),
  }),
])

export const CommonAggregationsSingleMetricAggregateBaseSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    value: t.Union([t.Number({ format: 'double' }), t.Null()], {
      description:
        'The metric value. A missing value generally means that there was no data to aggregate,\nunless specified otherwise.',
    }),
    value_as_string: t.Optional(t.String()),
  }),
])

export const CommonAggregationsAvgAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsBoxPlotAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    min: t.Number({ format: 'double' }),
    max: t.Number({ format: 'double' }),
    q1: t.Number({ format: 'double' }),
    q2: t.Number({ format: 'double' }),
    q3: t.Number({ format: 'double' }),
    lower: t.Number({ format: 'double' }),
    upper: t.Number({ format: 'double' }),
    min_as_string: t.Optional(t.String()),
    max_as_string: t.Optional(t.String()),
    q1_as_string: t.Optional(t.String()),
    q2_as_string: t.Optional(t.String()),
    q3_as_string: t.Optional(t.String()),
    lower_as_string: t.Optional(t.String()),
    upper_as_string: t.Optional(t.String()),
  }),
])

export const CommonAggregationsBucketMetricValueAggregateSchema = t.Intersect([
  CommonAggregationsSingleMetricAggregateBaseSchema,
  t.Object({ keys: t.Array(t.String()) }),
])

export const CommonAggregationsCardinalityAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ value: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
])

export const CommonAggregationsSingleBucketAggregateBaseSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ doc_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
])

export const CommonAggregationsChildrenAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsCompositeAggregateKeySchema = t.Record(
  t.String(),
  CommonFieldValueSchema,
)

export const CommonAggregationsDerivativeAggregateSchema = t.Intersect([
  CommonAggregationsSingleMetricAggregateBaseSchema,
  t.Object({
    normalized_value: t.Optional(t.Number({ format: 'double' })),
    normalized_value_as_string: t.Optional(t.String()),
  }),
])

export const CommonAggregationsTermsAggregateBaseSchema = t.Intersect([
  CommonAggregationsMultiBucketAggregateBaseSchema,
  t.Object({
    doc_count_error_upper_bound: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    sum_other_doc_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
])

export const CommonAggregationsStatsAggregateBaseSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    min: t.Union([t.Number({ format: 'double' }), t.Null()]),
    max: t.Union([t.Number({ format: 'double' }), t.Null()]),
    avg: t.Union([t.Number({ format: 'double' }), t.Null()]),
    sum: t.Number({ format: 'double' }),
    min_as_string: t.Optional(t.String()),
    max_as_string: t.Optional(t.String()),
    avg_as_string: t.Optional(t.String()),
    sum_as_string: t.Optional(t.String()),
  }),
])

export const CommonAggregationsStandardDeviationBoundsSchema = t.Object({
  upper: t.Union([t.Number({ format: 'double' }), t.Null()]),
  lower: t.Union([t.Number({ format: 'double' }), t.Null()]),
  upper_population: t.Union([t.Number({ format: 'double' }), t.Null()]),
  lower_population: t.Union([t.Number({ format: 'double' }), t.Null()]),
  upper_sampling: t.Union([t.Number({ format: 'double' }), t.Null()]),
  lower_sampling: t.Union([t.Number({ format: 'double' }), t.Null()]),
})

export const CommonAggregationsStandardDeviationBoundsAsStringSchema = t.Object({
  upper: t.String(),
  lower: t.String(),
  upper_population: t.String(),
  lower_population: t.String(),
  upper_sampling: t.String(),
  lower_sampling: t.String(),
})

export const CommonAggregationsExtendedStatsAggregateBaseSchema = t.Intersect([
  CommonAggregationsStatsAggregateBaseSchema,
  t.Object({
    sum_of_squares: t.Union([t.Number({ format: 'double' }), t.Null()]),
    variance: t.Union([t.Number({ format: 'double' }), t.Null()]),
    variance_population: t.Union([t.Number({ format: 'double' }), t.Null()]),
    variance_sampling: t.Union([t.Number({ format: 'double' }), t.Null()]),
    std_deviation: t.Union([t.Number({ format: 'double' }), t.Null()]),
    std_deviation_population: t.Union([t.Number({ format: 'double' }), t.Null()]),
    std_deviation_sampling: t.Union([t.Number({ format: 'double' }), t.Null()]),
    std_deviation_bounds: t.Optional(CommonAggregationsStandardDeviationBoundsSchema),
    sum_of_squares_as_string: t.Optional(t.String()),
    variance_as_string: t.Optional(t.String()),
    variance_population_as_string: t.Optional(t.String()),
    variance_sampling_as_string: t.Optional(t.String()),
    std_deviation_as_string: t.Optional(t.String()),
    std_deviation_bounds_as_string: t.Optional(
      CommonAggregationsStandardDeviationBoundsAsStringSchema,
    ),
  }),
])

export const CommonAggregationsExtendedStatsAggregateSchema = t.Intersect([
  CommonAggregationsExtendedStatsAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsExtendedStatsBucketAggregateSchema =
  CommonAggregationsExtendedStatsAggregateBaseSchema

export const CommonAggregationsFilterAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsGeoBoundsAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ bounds: t.Optional(CommonGeoBoundsSchema) }),
])

export const CommonAggregationsGeoCentroidAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    location: t.Optional(CommonGeoLocationSchema),
  }),
])

export const CommonAggregationsGlobalAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsKeyedPercentilesSchema = t.Record(
  t.String(),
  t.Union([t.Number({ format: 'double' }), t.String(), t.Null()]),
)

export const CommonAggregationsArrayPercentilesItemSchema = t.Object({
  key: t.String(),
  value: t.Union([t.Number({ format: 'double' }), t.Null()]),
  value_as_string: t.Optional(t.String()),
})

export const CommonAggregationsPercentilesSchema = t.Union([
  CommonAggregationsKeyedPercentilesSchema,
  t.Array(CommonAggregationsArrayPercentilesItemSchema, { title: 'array' }),
])

export const CommonAggregationsPercentilesAggregateBaseSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ values: CommonAggregationsPercentilesSchema }),
])

export const CommonAggregationsHdrPercentilesAggregateSchema =
  CommonAggregationsPercentilesAggregateBaseSchema

export const CommonAggregationsHdrPercentileRanksAggregateSchema =
  CommonAggregationsPercentilesAggregateBaseSchema

export const CommonAggregationsLongTermsBucketKeySchema = t.Union([
  t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'signed' }),
  t.String({ title: 'unsigned' }),
])

export const CommonAggregationsMatrixStatsFieldsSchema = t.Object({
  name: CommonFieldSchema,
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mean: t.Number({ format: 'double' }),
  variance: t.Number({ format: 'double' }),
  skewness: t.Number({ format: 'double' }),
  kurtosis: t.Number({ format: 'double' }),
  covariance: t.Record(t.String(), t.Number({ format: 'double' })),
  correlation: t.Record(t.String(), t.Number({ format: 'double' })),
})

export const CommonAggregationsMatrixStatsAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    doc_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    fields: t.Optional(t.Array(CommonAggregationsMatrixStatsFieldsSchema)),
  }),
])

export const CommonAggregationsMaxAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsMedianAbsoluteDeviationAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsMinAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsMissingAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsNestedAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsParentAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsPercentilesBucketAggregateSchema =
  CommonAggregationsPercentilesAggregateBaseSchema

export const CommonAggregationsRateAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ value: t.Number({ format: 'double' }), value_as_string: t.Optional(t.String()) }),
])

export const CommonAggregationsReverseNestedAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsSamplerAggregateSchema = t.Intersect([
  CommonAggregationsSingleBucketAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsScriptedMetricAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ value: t.Unknown() }),
])

export const CommonAggregationsSignificantTermsAggregateBaseSchema = t.Intersect([
  CommonAggregationsMultiBucketAggregateBaseSchema,
  t.Object({
    bg_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    doc_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
])

export const CommonAggregationsCumulativeCardinalityAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    value: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    value_as_string: t.Optional(t.String()),
  }),
])

export const CommonAggregationsSimpleValueAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsStatsAggregateSchema = t.Intersect([
  CommonAggregationsStatsAggregateBaseSchema,
  t.Object({}),
])

export const CommonAggregationsStatsBucketAggregateSchema =
  CommonAggregationsStatsAggregateBaseSchema

export const CommonAggregationsSumAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsTDigestPercentilesAggregateSchema =
  CommonAggregationsPercentilesAggregateBaseSchema

export const CommonAggregationsTDigestPercentileRanksAggregateSchema =
  CommonAggregationsPercentilesAggregateBaseSchema

export const CommonAggregationsTTestAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({
    value: t.Union([t.Number({ format: 'double' }), t.Null()]),
    value_as_string: t.Optional(t.String()),
  }),
])

export const CoreSearchTotalHitsRelationSchema = t.Union([
  t.Literal('eq', { description: 'Accurate.' }),
  t.Literal('gte', { description: 'Lower bound, including returned events or sequences.' }),
])

export const CoreSearchTotalHitsSchema = t.Object({
  relation: CoreSearchTotalHitsRelationSchema,
  value: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CoreExplainExplanationSchema = t.Recursive((Self) =>
  t.Object({
    description: t.String(),
    details: t.Optional(t.Array(Self)),
    value: t.Number({ format: 'float' }),
  }),
)

export const CoreSearchNestedIdentitySchema = t.Recursive((Self) =>
  t.Object({
    field: CommonFieldSchema,
    offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    _nested: t.Optional(Self),
  }),
)

export const CoreSearchTDocumentSchema = t.Unknown()

const CoreSearchInnerHitsResultModule = t.Module({
  '_core.search___InnerHitsResult': t.Object({ hits: t.Ref('_core.search___HitsMetadata') }),
  '_core.search___Hit': t.Object(
    {
      _type: t.Optional(CommonTypeSchema),
      _index: t.Optional(CommonIndexNameSchema),
      _id: t.Optional(CommonIdSchema),
      _score: t.Optional(t.Union([t.Null(), t.Number({ format: 'double' })])),
      _explanation: t.Optional(CoreExplainExplanationSchema),
      fields: t.Optional(t.Object({})),
      highlight: t.Optional(t.Record(t.String(), t.Array(t.String()))),
      inner_hits: t.Optional(t.Record(t.String(), t.Ref('_core.search___InnerHitsResult'))),
      matched_queries: t.Optional(
        t.Union(
          [
            t.Array(t.String(), {
              title: 'names',
              description:
                'An array of matched query names (default behavior when `include_named_queries_score` is false).',
            }),
            t.Record(t.String(), t.Number({ format: 'double' }), {
              title: 'scores',
              description:
                'A map of matched query names to their scores (when `include_named_queries_score` is true).',
            }),
          ],
          {
            description:
              'The names of queries that matched the document. When `include_named_queries_score` is false (default), returns an array of query names. When true, returns an object mapping query names to their scores.',
          },
        ),
      ),
      _nested: t.Optional(CoreSearchNestedIdentitySchema),
      _ignored: t.Optional(t.Array(t.String())),
      ignored_field_values: t.Optional(t.Record(t.String(), t.Array(t.String()))),
      _shard: t.Optional(t.String()),
      _node: t.Optional(t.String()),
      _routing: t.Optional(t.String()),
      _source: t.Optional(CoreSearchTDocumentSchema),
      _seq_no: t.Optional(CommonSequenceNumberSchema),
      _primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      _version: t.Optional(CommonVersionNumberSchema),
      sort: t.Optional(CommonSortResultsSchema),
    },
    { additionalProperties: t.Unknown() },
  ),
  '_core.search___HitsMetadata': t.Object({
    total: t.Optional(
      t.Union(
        [CoreSearchTotalHitsSchema, t.Integer({ format: 'int64', maximum: 9007199254740991 })],
        {
          description:
            'The total number of hits, present only if `track_total_hits` is not set to `false` in the search request.',
        },
      ),
    ),
    hits: t.Array(
      t.Intersect([
        t.Ref('_core.search___Hit'),
        t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }),
      ]),
    ),
    max_score: t.Optional(t.Union([t.Null(), t.Number({ format: 'float' })])),
  }),
})

export const CoreSearchInnerHitsResultSchema = CoreSearchInnerHitsResultModule.Import(
  '_core.search___InnerHitsResult',
)

export const CoreSearchHitSchema = CoreSearchInnerHitsResultModule.Import('_core.search___Hit')

export const CoreSearchHitsMetadataSchema = CoreSearchInnerHitsResultModule.Import(
  '_core.search___HitsMetadata',
)

export const CoreSearchHitsMetadataJsonValueSchema = t.Intersect([
  CoreSearchHitsMetadataSchema,
  t.Object({ hits: t.Optional(t.Array(t.Object({ _source: t.Optional(t.Unknown()) }))) }),
])

export const CommonAggregationsTopHitsAggregateSchema = t.Intersect([
  CommonAggregationsAggregateBaseSchema,
  t.Object({ hits: CoreSearchHitsMetadataJsonValueSchema }),
])

export const CommonAggregationsMultiBucketAggregateBaseVoidSchema = t.Intersect([
  CommonAggregationsMultiBucketAggregateBaseSchema,
  t.Object({
    buckets: t.Optional(
      t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([t.Record(t.String(), CommonVoidSchema), t.Array(CommonVoidSchema)]),
      ]),
    ),
  }),
])

export const CommonAggregationsUnmappedRareTermsAggregateSchema = t.Intersect(
  [CommonAggregationsMultiBucketAggregateBaseVoidSchema, t.Object({})],
  {
    description:
      'Result of a `rare_terms` aggregation when the field is unmapped. `buckets` is always empty.',
  },
)

export const CommonAggregationsSignificantTermsAggregateBaseVoidSchema = t.Intersect([
  CommonAggregationsSignificantTermsAggregateBaseSchema,
  t.Object({
    buckets: t.Optional(
      t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([t.Record(t.String(), CommonVoidSchema), t.Array(CommonVoidSchema)]),
      ]),
    ),
  }),
])

export const CommonAggregationsUnmappedSignificantTermsAggregateSchema =
  CommonAggregationsSignificantTermsAggregateBaseVoidSchema

export const CommonAggregationsTermsAggregateBaseVoidSchema = t.Intersect([
  CommonAggregationsTermsAggregateBaseSchema,
  t.Object({ buckets: t.Array(CommonVoidSchema) }),
])

export const CommonAggregationsUnmappedTermsAggregateSchema = t.Intersect(
  [CommonAggregationsTermsAggregateBaseVoidSchema, t.Object({})],
  {
    description:
      'Result of a `terms` aggregation when the field is unmapped. `buckets` is always empty.',
  },
)

export const CommonAggregationsValueCountAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

export const CommonAggregationsWeightedAvgAggregateSchema =
  CommonAggregationsSingleMetricAggregateBaseSchema

const CommonAggregationsVariableWidthHistogramBucketModule = t.Module({
  '_common.aggregations___VariableWidthHistogramBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      min: t.Number({ format: 'double' }),
      key: t.Number({ format: 'double' }),
      max: t.Number({ format: 'double' }),
      min_as_string: t.Optional(t.String()),
      key_as_string: t.Optional(t.String()),
      max_as_string: t.Optional(t.String()),
    }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseVariableWidthHistogramBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___VariableWidthHistogramBucket')),
          t.Array(t.Ref('_common.aggregations___VariableWidthHistogramBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___VariableWidthHistogramAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseVariableWidthHistogramBucket',
  ),
  '_common.aggregations___UnsignedLongTermsBucket': t.Intersect(
    [
      t.Ref('_common.aggregations___TermsBucketBase'),
      t.Object({
        key: t.Number({
          description:
            'The unsigned 64-bit integer bucket key. While JSON represents this as a number,\nvalues larger than 2^53--1 may lose precision in JSON serialization. The gRPC\nprotocol buffer definition uses uint64 to preserve full precision. Use `key_as_string`\nfor exact string representation of large values.\n',
        }),
        key_as_string: t.Optional(
          t.String({
            description:
              'String representation of the key. Only present when a custom `format` parameter is specified in the aggregation request.',
          }),
        ),
      }),
    ],
    {
      description:
        'Terms bucket for `unsigned_long` field type. The server returns 64-bit unsigned integer values\nas Long or BigInteger types. Due to JSON specification limitations (IEEE 754 double precision\nprovides only 53 bits of integer precision), the key is represented as `type: number` in the\nOpenAPI spec. For protocol buffer definitions, this is manually overridden to `uint64` to\npreserve the full 64-bit unsigned integer range in binary encoding.',
    },
  ),
  '_common.aggregations___TermsAggregateBaseUnsignedLongTermsBucket': t.Intersect([
    CommonAggregationsTermsAggregateBaseSchema,
    t.Object({ buckets: t.Array(t.Ref('_common.aggregations___UnsignedLongTermsBucket')) }),
  ]),
  '_common.aggregations___UnsignedLongTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___TermsAggregateBaseUnsignedLongTermsBucket'), t.Object({})],
    {
      description:
        'Result of a `terms` aggregation when the field is an `unsigned_long` (64-bit unsigned integer).\nOpenSearch stores `unsigned_long` values as Long or BigInteger internally. In JSON responses,\nbucket keys are represented as numbers, which may lose precision for values larger than 2^53--1\ndue to IEEE 754 double precision limitations. In protocol buffer representations, keys are\nmanually defined as uint64 to preserve the full 64-bit unsigned range. Use `key_as_string` in\nbuckets for exact string representation of large unsigned long values.',
    },
  ),
  '_common.aggregations___StringTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___TermsBucketBase'),
    t.Object({ key: t.String() }),
  ]),
  '_common.aggregations___TermsAggregateBaseStringTermsBucket': t.Intersect([
    CommonAggregationsTermsAggregateBaseSchema,
    t.Object({ buckets: t.Array(t.Ref('_common.aggregations___StringTermsBucket')) }),
  ]),
  '_common.aggregations___StringTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___TermsAggregateBaseStringTermsBucket'), t.Object({})],
    { description: 'Result of a `terms` aggregation when the field is a string.' },
  ),
  '_common.aggregations___StringRareTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key: t.String() }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseStringRareTermsBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Optional(
        t.Intersect([
          CommonAggregationsBucketsSchema,
          t.Union([
            t.Record(t.String(), t.Ref('_common.aggregations___StringRareTermsBucket')),
            t.Array(t.Ref('_common.aggregations___StringRareTermsBucket')),
          ]),
        ]),
      ),
    }),
  ]),
  '_common.aggregations___StringRareTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___MultiBucketAggregateBaseStringRareTermsBucket'), t.Object({})],
    { description: 'Result of the `rare_terms` aggregation when the field is a string.' },
  ),
  '_common.aggregations___SignificantStringTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___SignificantTermsBucketBase'),
    t.Object({ key: t.String() }),
  ]),
  '_common.aggregations___SignificantTermsAggregateBaseSignificantStringTermsBucket': t.Intersect([
    CommonAggregationsSignificantTermsAggregateBaseSchema,
    t.Object({
      buckets: t.Optional(
        t.Intersect([
          CommonAggregationsBucketsSchema,
          t.Union([
            t.Record(t.String(), t.Ref('_common.aggregations___SignificantStringTermsBucket')),
            t.Array(t.Ref('_common.aggregations___SignificantStringTermsBucket')),
          ]),
        ]),
      ),
    }),
  ]),
  '_common.aggregations___SignificantStringTermsAggregate': t.Ref(
    '_common.aggregations___SignificantTermsAggregateBaseSignificantStringTermsBucket',
  ),
  '_common.aggregations___SignificantTermsBucketBase': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      score: t.Number({ format: 'double' }),
      bg_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  ]),
  '_common.aggregations___SignificantLongTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___SignificantTermsBucketBase'),
    t.Object({
      key: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      key_as_string: t.Optional(t.String()),
    }),
  ]),
  '_common.aggregations___SignificantTermsAggregateBaseSignificantLongTermsBucket': t.Intersect([
    CommonAggregationsSignificantTermsAggregateBaseSchema,
    t.Object({
      buckets: t.Optional(
        t.Intersect([
          CommonAggregationsBucketsSchema,
          t.Union([
            t.Record(t.String(), t.Ref('_common.aggregations___SignificantLongTermsBucket')),
            t.Array(t.Ref('_common.aggregations___SignificantLongTermsBucket')),
          ]),
        ]),
      ),
    }),
  ]),
  '_common.aggregations___SignificantLongTermsAggregate': t.Ref(
    '_common.aggregations___SignificantTermsAggregateBaseSignificantLongTermsBucket',
  ),
  '_common.aggregations___RangeAggregate': t.Ref('_common.aggregations___RangeAggregateBase'),
  '_common.aggregations___MultiTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      key: t.Array(CommonFieldValueSchema),
      key_as_string: t.Optional(t.String()),
      doc_count_error_upper_bound: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      ),
    }),
  ]),
  '_common.aggregations___TermsAggregateBaseMultiTermsBucket': t.Intersect([
    CommonAggregationsTermsAggregateBaseSchema,
    t.Object({
      buckets: t.Optional(
        t.Intersect([
          CommonAggregationsBucketsSchema,
          t.Union([
            t.Record(t.String(), t.Ref('_common.aggregations___MultiTermsBucket')),
            t.Array(t.Ref('_common.aggregations___MultiTermsBucket')),
          ]),
        ]),
      ),
    }),
  ]),
  '_common.aggregations___MultiTermsAggregate': t.Ref(
    '_common.aggregations___TermsAggregateBaseMultiTermsBucket',
  ),
  '_common.aggregations___LongTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___TermsBucketBase'),
    t.Object({
      key: CommonAggregationsLongTermsBucketKeySchema,
      key_as_string: t.Optional(t.String()),
    }),
  ]),
  '_common.aggregations___TermsAggregateBaseLongTermsBucket': t.Intersect([
    CommonAggregationsTermsAggregateBaseSchema,
    t.Object({ buckets: t.Array(t.Ref('_common.aggregations___LongTermsBucket')) }),
  ]),
  '_common.aggregations___LongTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___TermsAggregateBaseLongTermsBucket'), t.Object({})],
    {
      description:
        'Result of a `terms` aggregation when the field is some kind of whole number like a integer, long, or a date.',
    },
  ),
  '_common.aggregations___LongRareTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      key: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      key_as_string: t.Optional(t.String()),
    }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseLongRareTermsBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Optional(
        t.Intersect([
          CommonAggregationsBucketsSchema,
          t.Union([
            t.Record(t.String(), t.Ref('_common.aggregations___LongRareTermsBucket')),
            t.Array(t.Ref('_common.aggregations___LongRareTermsBucket')),
          ]),
        ]),
      ),
    }),
  ]),
  '_common.aggregations___LongRareTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___MultiBucketAggregateBaseLongRareTermsBucket'), t.Object({})],
    {
      description:
        'Result of the `rare_terms` aggregation when the field is some kind of whole number like a integer, long, or a date.',
    },
  ),
  '_common.aggregations___IpRangeBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      key: t.Optional(t.String()),
      from: t.Optional(t.String()),
      to: t.Optional(t.String()),
    }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseIpRangeBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___IpRangeBucket')),
          t.Array(t.Ref('_common.aggregations___IpRangeBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___IpRangeAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseIpRangeBucket',
  ),
  '_common.aggregations___HistogramBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key_as_string: t.Optional(t.String()), key: t.Number({ format: 'double' }) }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseHistogramBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___HistogramBucket')),
          t.Array(t.Ref('_common.aggregations___HistogramBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___HistogramAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseHistogramBucket',
  ),
  '_common.aggregations___GeoTileGridBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key: CommonGeoTileSchema }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseGeoTileGridBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___GeoTileGridBucket')),
          t.Array(t.Ref('_common.aggregations___GeoTileGridBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___GeoTileGridAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseGeoTileGridBucket',
  ),
  '_common.aggregations___GeoHashGridBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key: CommonGeoHashSchema }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseGeoHashGridBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___GeoHashGridBucket')),
          t.Array(t.Ref('_common.aggregations___GeoHashGridBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___GeoHashGridAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseGeoHashGridBucket',
  ),
  '_common.aggregations___GeoDistanceAggregate': t.Ref('_common.aggregations___RangeAggregateBase'),
  '_common.aggregations___FiltersBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({}),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseFiltersBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___FiltersBucket')),
          t.Array(t.Ref('_common.aggregations___FiltersBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___FiltersAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseFiltersBucket',
  ),
  '_common.aggregations___TermsBucketBase': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      doc_count_error_upper_bound: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Upper bound of the document count error. Only present when `show_term_doc_count_error` is true.',
        }),
      ),
    }),
  ]),
  '_common.aggregations___DoubleTermsBucket': t.Intersect([
    t.Ref('_common.aggregations___TermsBucketBase'),
    t.Object({ key: t.Number({ format: 'double' }), key_as_string: t.Optional(t.String()) }),
  ]),
  '_common.aggregations___TermsAggregateBaseDoubleTermsBucket': t.Intersect([
    CommonAggregationsTermsAggregateBaseSchema,
    t.Object({ buckets: t.Array(t.Ref('_common.aggregations___DoubleTermsBucket')) }),
  ]),
  '_common.aggregations___DoubleTermsAggregate': t.Intersect(
    [t.Ref('_common.aggregations___TermsAggregateBaseDoubleTermsBucket'), t.Object({})],
    {
      description:
        'Result of a `terms` aggregation when the field is some kind of decimal number like a float, double, or distance.',
    },
  ),
  '_common.aggregations___RangeBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({
      from: t.Optional(t.Number({ format: 'double' })),
      to: t.Optional(t.Number({ format: 'double' })),
      from_as_string: t.Optional(t.String()),
      to_as_string: t.Optional(t.String()),
      key: t.Optional(
        t.String({ description: 'The bucket key. Present if the aggregation is not keyed.' }),
      ),
    }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseRangeBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___RangeBucket')),
          t.Array(t.Ref('_common.aggregations___RangeBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___RangeAggregateBase': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketAggregateBaseRangeBucket'),
    t.Object({}),
  ]),
  '_common.aggregations___DateRangeAggregate': t.Ref('_common.aggregations___RangeAggregateBase'),
  '_common.aggregations___DateHistogramAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseDateHistogramBucket',
  ),
  '_common.aggregations___CompositeBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key: CommonAggregationsCompositeAggregateKeySchema }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseCompositeBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___CompositeBucket')),
          t.Array(t.Ref('_common.aggregations___CompositeBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___CompositeAggregate': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketAggregateBaseCompositeBucket'),
    t.Object({ after_key: t.Optional(CommonAggregationsCompositeAggregateKeySchema) }),
  ]),
  '_common.aggregations___DateHistogramBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key_as_string: t.Optional(t.String()), key: CommonUnitMillisSchema }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseDateHistogramBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___DateHistogramBucket')),
          t.Array(t.Ref('_common.aggregations___DateHistogramBucket')),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___AutoDateHistogramAggregate': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketAggregateBaseDateHistogramBucket'),
    t.Object({ interval: CommonDurationLargeSchema }),
  ]),
  '_common.aggregations___Aggregate': t.Union([
    t.Ref('_common.aggregations___AdjacencyMatrixAggregate'),
    t.Ref('_common.aggregations___AutoDateHistogramAggregate'),
    CommonAggregationsAvgAggregateSchema,
    CommonAggregationsBoxPlotAggregateSchema,
    CommonAggregationsBucketMetricValueAggregateSchema,
    CommonAggregationsCardinalityAggregateSchema,
    CommonAggregationsChildrenAggregateSchema,
    t.Ref('_common.aggregations___CompositeAggregate'),
    t.Ref('_common.aggregations___DateHistogramAggregate'),
    t.Ref('_common.aggregations___DateRangeAggregate'),
    CommonAggregationsDerivativeAggregateSchema,
    t.Ref('_common.aggregations___DoubleTermsAggregate'),
    CommonAggregationsExtendedStatsAggregateSchema,
    CommonAggregationsExtendedStatsBucketAggregateSchema,
    CommonAggregationsFilterAggregateSchema,
    t.Ref('_common.aggregations___FiltersAggregate'),
    CommonAggregationsGeoBoundsAggregateSchema,
    CommonAggregationsGeoCentroidAggregateSchema,
    t.Ref('_common.aggregations___GeoDistanceAggregate'),
    t.Ref('_common.aggregations___GeoHashGridAggregate'),
    t.Ref('_common.aggregations___GeoTileGridAggregate'),
    CommonAggregationsGlobalAggregateSchema,
    CommonAggregationsHdrPercentilesAggregateSchema,
    CommonAggregationsHdrPercentileRanksAggregateSchema,
    t.Ref('_common.aggregations___HistogramAggregate'),
    t.Ref('_common.aggregations___IpRangeAggregate'),
    t.Ref('_common.aggregations___LongRareTermsAggregate'),
    t.Ref('_common.aggregations___LongTermsAggregate'),
    CommonAggregationsMatrixStatsAggregateSchema,
    CommonAggregationsMaxAggregateSchema,
    CommonAggregationsMedianAbsoluteDeviationAggregateSchema,
    CommonAggregationsMinAggregateSchema,
    CommonAggregationsMissingAggregateSchema,
    t.Ref('_common.aggregations___MultiTermsAggregate'),
    CommonAggregationsNestedAggregateSchema,
    CommonAggregationsParentAggregateSchema,
    CommonAggregationsPercentilesBucketAggregateSchema,
    t.Ref('_common.aggregations___RangeAggregate'),
    CommonAggregationsRateAggregateSchema,
    CommonAggregationsReverseNestedAggregateSchema,
    CommonAggregationsSamplerAggregateSchema,
    CommonAggregationsScriptedMetricAggregateSchema,
    t.Ref('_common.aggregations___SignificantLongTermsAggregate'),
    t.Ref('_common.aggregations___SignificantStringTermsAggregate'),
    CommonAggregationsCumulativeCardinalityAggregateSchema,
    CommonAggregationsSimpleValueAggregateSchema,
    CommonAggregationsStatsAggregateSchema,
    CommonAggregationsStatsBucketAggregateSchema,
    t.Ref('_common.aggregations___StringRareTermsAggregate'),
    t.Ref('_common.aggregations___StringTermsAggregate'),
    CommonAggregationsSumAggregateSchema,
    CommonAggregationsTDigestPercentilesAggregateSchema,
    CommonAggregationsTDigestPercentileRanksAggregateSchema,
    CommonAggregationsTTestAggregateSchema,
    CommonAggregationsTopHitsAggregateSchema,
    t.Ref('_common.aggregations___UnsignedLongTermsAggregate'),
    CommonAggregationsUnmappedRareTermsAggregateSchema,
    CommonAggregationsUnmappedSignificantTermsAggregateSchema,
    CommonAggregationsUnmappedTermsAggregateSchema,
    CommonAggregationsValueCountAggregateSchema,
    t.Ref('_common.aggregations___VariableWidthHistogramAggregate'),
    CommonAggregationsWeightedAvgAggregateSchema,
  ]),
  '_common.aggregations___MultiBucketBase': t.Object(
    { doc_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
    { additionalProperties: t.Ref('_common.aggregations___Aggregate') },
  ),
  '_common.aggregations___AdjacencyMatrixBucket': t.Intersect([
    t.Ref('_common.aggregations___MultiBucketBase'),
    t.Object({ key: t.String() }),
  ]),
  '_common.aggregations___MultiBucketAggregateBaseAdjacencyMatrixBucket': t.Intersect([
    CommonAggregationsMultiBucketAggregateBaseSchema,
    t.Object({
      buckets: t.Intersect([
        CommonAggregationsBucketsSchema,
        t.Union([
          t.Record(t.String(), t.Ref('_common.aggregations___AdjacencyMatrixBucket'), {
            title: 'keyed',
          }),
          t.Array(t.Ref('_common.aggregations___AdjacencyMatrixBucket'), { title: 'array' }),
        ]),
      ]),
    }),
  ]),
  '_common.aggregations___AdjacencyMatrixAggregate': t.Ref(
    '_common.aggregations___MultiBucketAggregateBaseAdjacencyMatrixBucket',
  ),
})

export const CommonAggregationsVariableWidthHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___VariableWidthHistogramBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseVariableWidthHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseVariableWidthHistogramBucket',
  )

export const CommonAggregationsVariableWidthHistogramAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___VariableWidthHistogramAggregate',
  )

export const CommonAggregationsUnsignedLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___UnsignedLongTermsBucket',
  )

export const CommonAggregationsTermsAggregateBaseUnsignedLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsAggregateBaseUnsignedLongTermsBucket',
  )

export const CommonAggregationsUnsignedLongTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___UnsignedLongTermsAggregate',
  )

export const CommonAggregationsStringTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___StringTermsBucket',
  )

export const CommonAggregationsTermsAggregateBaseStringTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsAggregateBaseStringTermsBucket',
  )

export const CommonAggregationsStringTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___StringTermsAggregate',
  )

export const CommonAggregationsStringRareTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___StringRareTermsBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseStringRareTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseStringRareTermsBucket',
  )

export const CommonAggregationsStringRareTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___StringRareTermsAggregate',
  )

export const CommonAggregationsSignificantStringTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantStringTermsBucket',
  )

export const CommonAggregationsSignificantTermsAggregateBaseSignificantStringTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantTermsAggregateBaseSignificantStringTermsBucket',
  )

export const CommonAggregationsSignificantStringTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantStringTermsAggregate',
  )

export const CommonAggregationsSignificantTermsBucketBaseSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantTermsBucketBase',
  )

export const CommonAggregationsSignificantLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantLongTermsBucket',
  )

export const CommonAggregationsSignificantTermsAggregateBaseSignificantLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantTermsAggregateBaseSignificantLongTermsBucket',
  )

export const CommonAggregationsSignificantLongTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___SignificantLongTermsAggregate',
  )

export const CommonAggregationsRangeAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___RangeAggregate',
  )

export const CommonAggregationsMultiTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiTermsBucket',
  )

export const CommonAggregationsTermsAggregateBaseMultiTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsAggregateBaseMultiTermsBucket',
  )

export const CommonAggregationsMultiTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiTermsAggregate',
  )

export const CommonAggregationsLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___LongTermsBucket',
  )

export const CommonAggregationsTermsAggregateBaseLongTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsAggregateBaseLongTermsBucket',
  )

export const CommonAggregationsLongTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___LongTermsAggregate',
  )

export const CommonAggregationsLongRareTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___LongRareTermsBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseLongRareTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseLongRareTermsBucket',
  )

export const CommonAggregationsLongRareTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___LongRareTermsAggregate',
  )

export const CommonAggregationsIpRangeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___IpRangeBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseIpRangeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseIpRangeBucket',
  )

export const CommonAggregationsIpRangeAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___IpRangeAggregate',
  )

export const CommonAggregationsHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___HistogramBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseHistogramBucket',
  )

export const CommonAggregationsHistogramAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___HistogramAggregate',
  )

export const CommonAggregationsGeoTileGridBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___GeoTileGridBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseGeoTileGridBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseGeoTileGridBucket',
  )

export const CommonAggregationsGeoTileGridAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___GeoTileGridAggregate',
  )

export const CommonAggregationsGeoHashGridBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___GeoHashGridBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseGeoHashGridBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseGeoHashGridBucket',
  )

export const CommonAggregationsGeoHashGridAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___GeoHashGridAggregate',
  )

export const CommonAggregationsGeoDistanceAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___GeoDistanceAggregate',
  )

export const CommonAggregationsFiltersBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___FiltersBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseFiltersBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseFiltersBucket',
  )

export const CommonAggregationsFiltersAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___FiltersAggregate',
  )

export const CommonAggregationsTermsBucketBaseSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsBucketBase',
  )

export const CommonAggregationsDoubleTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___DoubleTermsBucket',
  )

export const CommonAggregationsTermsAggregateBaseDoubleTermsBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___TermsAggregateBaseDoubleTermsBucket',
  )

export const CommonAggregationsDoubleTermsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___DoubleTermsAggregate',
  )

export const CommonAggregationsRangeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import('_common.aggregations___RangeBucket')

export const CommonAggregationsMultiBucketAggregateBaseRangeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseRangeBucket',
  )

export const CommonAggregationsRangeAggregateBaseSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___RangeAggregateBase',
  )

export const CommonAggregationsDateRangeAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___DateRangeAggregate',
  )

export const CommonAggregationsDateHistogramAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___DateHistogramAggregate',
  )

export const CommonAggregationsCompositeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___CompositeBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseCompositeBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseCompositeBucket',
  )

export const CommonAggregationsCompositeAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___CompositeAggregate',
  )

export const CommonAggregationsDateHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___DateHistogramBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseDateHistogramBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseDateHistogramBucket',
  )

export const CommonAggregationsAutoDateHistogramAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___AutoDateHistogramAggregate',
  )

export const CommonAggregationsAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import('_common.aggregations___Aggregate')

export const CommonAggregationsMultiBucketBaseSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketBase',
  )

export const CommonAggregationsAdjacencyMatrixBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___AdjacencyMatrixBucket',
  )

export const CommonAggregationsMultiBucketAggregateBaseAdjacencyMatrixBucketSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___MultiBucketAggregateBaseAdjacencyMatrixBucket',
  )

export const CommonAggregationsAdjacencyMatrixAggregateSchema =
  CommonAggregationsVariableWidthHistogramBucketModule.Import(
    '_common.aggregations___AdjacencyMatrixAggregate',
  )

export const CommonAggregationsAggregationSchema = t.Object({
  meta: t.Optional(CommonMetadataSchema),
})

export const CommonAggregationsMinimumIntervalSchema = t.UnionEnum(
  ['day', 'hour', 'minute', 'month', 'second', 'year'],
  { default: undefined },
)

export const CommonAggregationsAutoDateHistogramAggregationFieldsSchema = t.Object({
  buckets: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The target number of buckets.',
    }),
  ),
  field: t.Optional(CommonFieldSchema),
  format: t.Optional(
    t.String({
      description:
        'The date format used to format `key_as_string` in the response.\nIf no `format` is specified, the first date format specified in the field mapping is used.',
    }),
  ),
  minimum_interval: t.Optional(CommonAggregationsMinimumIntervalSchema),
  missing: t.Optional(CommonDateTimeSchema),
  offset: t.Optional(t.String({ description: 'Time zone specified as a ISO 8601 UTC offset.' })),
  params: t.Optional(t.Object({})),
  script: t.Optional(CommonScriptSchema),
  time_zone: t.Optional(CommonTimeZoneSchema),
})

export const CommonAggregationsMetricAggregationBaseSchema = t.Intersect([
  t.Object({ missing: t.Optional(CommonFieldValueSchema) }),
  t.Union([
    t.Object({ field: t.Optional(CommonFieldSchema) }),
    t.Object({ script: t.Optional(CommonScriptSchema) }),
  ]),
])

export const CommonAggregationsFormatMetricAggregationBaseSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({ format: t.Optional(t.String()) }),
])

export const CommonAggregationsAverageAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsBucketsPathSchema = t.Union(
  [
    t.String({ title: 'single' }),
    t.Array(t.String(), { title: 'array' }),
    t.Record(t.String(), t.String(), { title: 'dict' }),
  ],
  {
    description:
      "Buckets path can be expressed in different ways, and an aggregation may accept some or all of these\nforms depending on its type. Refer to each aggregation's documentation to know what buckets\npath forms they accept.",
  },
)

export const CommonAggregationsBucketPathAggregationSchema = t.Object({
  buckets_path: t.Optional(CommonAggregationsBucketsPathSchema),
})

export const CommonAggregationsGapPolicySchema = t.UnionEnum(
  ['insert_zeros', 'keep_values', 'skip'],
  { default: undefined },
)

export const CommonAggregationsPipelineAggregationBaseSchema = t.Intersect([
  CommonAggregationsBucketPathAggregationSchema,
  t.Object({
    format: t.Optional(
      t.String({
        description:
          "`DecimalFormat` pattern for the output value.\nIf specified, the formatted value is returned in the aggregation's `value_as_string` property.",
      }),
    ),
    gap_policy: t.Optional(CommonAggregationsGapPolicySchema),
  }),
])

export const CommonAggregationsAverageBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsBoxplotAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    compression: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Limits the maximum number of nodes used by the underlying TDigest algorithm to `20 * compression`, enabling control of memory usage and approximation error.',
      }),
    ),
  }),
])

export const CommonAggregationsBucketScriptAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({ script: t.Optional(CommonScriptSchema) }),
])

export const CommonAggregationsBucketSelectorAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({ script: t.Optional(CommonScriptSchema) }),
])

export const CommonAggregationsBucketSortAggregationSchema = t.Object({
  from: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Buckets in positions prior to `from` will be truncated.',
    }),
  ),
  gap_policy: t.Optional(CommonAggregationsGapPolicySchema),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of buckets to return.\nDefaults to all buckets of the parent aggregation.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
})

export const CommonAggregationsCardinalityExecutionModeSchema = t.UnionEnum(
  ['direct', 'global_ordinals', 'segment_ordinals'],
  { default: undefined },
)

export const CommonAggregationsCardinalityAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    precision_threshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A unique count below which counts are expected to be close to accurate.\nThis allows to trade memory for accuracy.',
      }),
    ),
    execution_hint: t.Optional(CommonAggregationsCardinalityExecutionModeSchema),
  }),
])

export const CommonAggregationsChildrenAggregationFieldsSchema = t.Object({
  type: t.Optional(CommonRelationNameSchema),
})

export const CommonAggregationsMissingOrderSchema = t.UnionEnum(['default', 'first', 'last'], {
  default: undefined,
})

export const CommonAggregationsValueTypeSchema = t.UnionEnum(
  [
    'boolean',
    'byte',
    'date',
    'double',
    'float',
    'integer',
    'ip',
    'long',
    'number',
    'numeric',
    'short',
    'string',
    'unsigned_long',
  ],
  {
    description:
      "The data type for a field. The server's `lenientParse` accepts multiple representations\nfor the same underlying type (for example, byte/short/integer/long all map to long).",
    default: undefined,
  },
)

export const CommonAggregationsCompositeValuesSourceSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  missing_bucket: t.Optional(t.Boolean()),
  missing_order: t.Optional(CommonAggregationsMissingOrderSchema),
  script: t.Optional(CommonScriptSchema),
  value_type: t.Optional(CommonAggregationsValueTypeSchema),
  order: t.Optional(CommonSortOrderSchema),
})

export const CommonAggregationsCompositeTermsAggregationSourceSchema = t.Intersect([
  CommonAggregationsCompositeValuesSourceSchema,
  t.Object({}),
])

export const CommonAggregationsCompositeHistogramAggregationSourceSchema = t.Intersect([
  CommonAggregationsCompositeValuesSourceSchema,
  t.Object({ interval: t.Number({ format: 'double' }) }),
])

export const CommonAggregationsCompositeDateHistogramAggregationSourceSchema = t.Intersect([
  CommonAggregationsCompositeValuesSourceSchema,
  t.Object({
    format: t.Optional(t.String()),
    calendar_interval: t.Optional(CommonDurationLargeSchema),
    fixed_interval: t.Optional(CommonDurationLargeSchema),
    offset: t.Optional(CommonDurationSchema),
    time_zone: t.Optional(CommonTimeZoneSchema),
  }),
])

export const CommonAggregationsCompositeGeoTileGridAggregationSourceSchema = t.Intersect([
  CommonAggregationsCompositeValuesSourceSchema,
  t.Object({
    precision: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bounds: t.Optional(CommonGeoBoundsSchema),
  }),
])

export const CommonAggregationsCompositeAggregationSourceSchema = t.Object({
  terms: t.Optional(CommonAggregationsCompositeTermsAggregationSourceSchema),
  histogram: t.Optional(CommonAggregationsCompositeHistogramAggregationSourceSchema),
  date_histogram: t.Optional(CommonAggregationsCompositeDateHistogramAggregationSourceSchema),
  geotile_grid: t.Optional(CommonAggregationsCompositeGeoTileGridAggregationSourceSchema),
})

export const CommonAggregationsCompositeAggregationFieldsSchema = t.Object({
  after: t.Optional(CommonAggregationsCompositeAggregateKeySchema),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of composite buckets that should be returned.',
    }),
  ),
  sources: t.Optional(
    t.Array(t.Record(t.String(), CommonAggregationsCompositeAggregationSourceSchema), {
      description:
        'The value sources used to build composite buckets.\nKeys are returned in the order of the `sources` definition.',
    }),
  ),
})

export const CommonAggregationsCumulativeCardinalityAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsCumulativeSumAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsCalendarIntervalSchema = t.Union([
  t.UnionEnum(['second', '1s'], { title: 'second', default: undefined }),
  t.UnionEnum(['minute', '1m'], { title: 'minute', default: undefined }),
  t.UnionEnum(['hour', '1h'], { title: 'hour', default: undefined }),
  t.UnionEnum(['day', '1d'], { title: 'day', default: undefined }),
  t.UnionEnum(['week', '1w'], { title: 'week', default: undefined }),
  t.UnionEnum(['month', '1M'], { title: 'month', default: undefined }),
  t.UnionEnum(['quarter', '1q'], { title: 'quarter', default: undefined }),
  t.UnionEnum(['year', '1Y'], { title: 'year', default: undefined }),
])

export const CommonAggregationsTSchema = t.Unknown()

export const CommonAggregationsExtendedBoundsSchema = t.Object({
  max: CommonAggregationsTSchema,
  min: CommonAggregationsTSchema,
})

export const CommonAggregationsFieldDateMathSchema = t.Union(
  [CommonDateMathSchema, t.Number({ format: 'double', title: 'value' })],
  {
    description:
      "A date range limit, represented either as a DateMath expression or a number expressed\naccording to the target field's precision.",
  },
)

export const CommonAggregationsExtendedBoundsFieldDateMathSchema = t.Intersect([
  CommonAggregationsExtendedBoundsSchema,
  t.Object({
    max: t.Optional(CommonAggregationsFieldDateMathSchema),
    min: t.Optional(CommonAggregationsFieldDateMathSchema),
  }),
])

export const CommonAggregationsHistogramOrderSchema = t.Object({
  _count: t.Optional(CommonSortOrderSchema),
  _key: t.Optional(CommonSortOrderSchema),
})

export const CommonAggregationsDateHistogramAggregationFieldsSchema = t.Object({
  calendar_interval: t.Optional(CommonAggregationsCalendarIntervalSchema),
  extended_bounds: t.Optional(CommonAggregationsExtendedBoundsFieldDateMathSchema),
  hard_bounds: t.Optional(CommonAggregationsExtendedBoundsFieldDateMathSchema),
  field: t.Optional(CommonFieldSchema),
  fixed_interval: t.Optional(CommonDurationSchema),
  format: t.Optional(
    t.String({
      description:
        'The date format used to format `key_as_string` in the response.\nIf no `format` is specified, the first date format specified in the field mapping is used.',
    }),
  ),
  interval: t.Optional(CommonDurationSchema),
  min_doc_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Only returns buckets that have `min_doc_count` number of documents.\nBy default, all buckets between the first bucket that matches documents and the last one are returned.',
    }),
  ),
  missing: t.Optional(CommonDateTimeSchema),
  offset: t.Optional(CommonDurationSchema),
  order: t.Optional(CommonAggregationsHistogramOrderSchema),
  params: t.Optional(t.Object({})),
  script: t.Optional(CommonScriptSchema),
  time_zone: t.Optional(CommonTimeZoneSchema),
  keyed: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to associate a unique string key with each bucket and return the ranges as a hash rather than an array.',
    }),
  ),
})

export const CommonAggregationsDateRangeExpressionSchema = t.Object({
  from: t.Optional(CommonAggregationsFieldDateMathSchema),
  key: t.Optional(t.String({ description: 'Custom key to return the range with.' })),
  to: t.Optional(CommonAggregationsFieldDateMathSchema),
})

export const CommonAggregationsDateRangeAggregationFieldsSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  format: t.Optional(
    t.String({ description: 'The date format used to format `from` and `to` in the response.' }),
  ),
  missing: t.Optional(CommonFieldValueSchema),
  ranges: t.Optional(
    t.Array(CommonAggregationsDateRangeExpressionSchema, { description: 'Array of date ranges.' }),
  ),
  time_zone: t.Optional(CommonTimeZoneSchema),
  keyed: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to associate a unique string key with each bucket and returns the ranges as a hash rather than an array.',
    }),
  ),
})

export const CommonAggregationsDerivativeAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsSamplerAggregationExecutionHintSchema = t.UnionEnum(
  ['bytes_hash', 'global_ordinals', 'map'],
  { default: undefined },
)

export const CommonAggregationsDiversifiedSamplerAggregationFieldsSchema = t.Object({
  execution_hint: t.Optional(CommonAggregationsSamplerAggregationExecutionHintSchema),
  max_docs_per_value: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Limits how many documents are permitted per choice of de-duplicating value.',
    }),
  ),
  script: t.Optional(CommonScriptSchema),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Limits how many top-scoring documents are collected in the sample processed on each shard.',
    }),
  ),
  field: t.Optional(CommonFieldSchema),
})

export const CommonAggregationsExtendedStatsAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({
    sigma: t.Optional(
      t.Number({
        format: 'double',
        description: 'The number of standard deviations above/below the mean to display.',
      }),
    ),
  }),
])

export const CommonAggregationsExtendedStatsBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    sigma: t.Optional(
      t.Number({
        format: 'double',
        description: 'The number of standard deviations above/below the mean to display.',
      }),
    ),
  }),
])

export const CommonAggregationsFilterAggregationFieldsSchema = CommonQueryDslQueryContainerSchema

export const CommonAggregationsBucketsQueryContainerSchema = t.Intersect([
  CommonAggregationsBucketsSchema,
  t.Union([
    t.Record(t.String(), CommonQueryDslQueryContainerSchema, { title: 'keyed' }),
    t.Array(CommonQueryDslQueryContainerSchema, { title: 'array' }),
  ]),
])

export const CommonAggregationsFiltersAggregationFieldsSchema = t.Object({
  filters: t.Optional(CommonAggregationsBucketsQueryContainerSchema),
  other_bucket: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to add a bucket to the response which will contain all documents that do not match any of the given filters.',
    }),
  ),
  other_bucket_key: t.Optional(
    t.String({ description: 'The key with which the other bucket is returned.' }),
  ),
  keyed: t.Optional(
    t.Boolean({
      description:
        'By default, the named filters aggregation returns the buckets as an object.\nSet to `false` to return the buckets as an array of objects.',
    }),
  ),
})

export const CommonAggregationsGeoBoundsAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    wrap_longitude: t.Optional(
      t.Boolean({
        description:
          'Specifies whether the bounding box should be allowed to overlap the international date line.',
      }),
    ),
  }),
])

export const CommonAggregationsGeoCentroidAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    location: t.Optional(CommonGeoLocationSchema),
  }),
])

export const CommonAggregationsAggregationRangeSchema = t.Object({
  from: t.Optional(
    t.Union([t.Number({ format: 'double' }), t.String(), t.Null()], {
      description: 'Start of the range (inclusive).',
    }),
  ),
  key: t.Optional(t.String({ description: 'Custom key to return the range with.' })),
  to: t.Optional(
    t.Union([t.Number({ format: 'double' }), t.String(), t.Null()], {
      description: 'End of the range (exclusive).',
    }),
  ),
})

export const CommonAggregationsGeoDistanceAggregationFieldsSchema = t.Object({
  distance_type: t.Optional(CommonGeoDistanceTypeSchema),
  field: t.Optional(CommonFieldSchema),
  origin: t.Optional(CommonGeoLocationSchema),
  ranges: t.Optional(
    t.Array(CommonAggregationsAggregationRangeSchema, {
      description: 'An array of ranges used to bucket documents.',
    }),
  ),
  unit: t.Optional(CommonDistanceUnitSchema),
})

export const CommonAggregationsGeoHashGridAggregationFieldsSchema = t.Object({
  bounds: t.Optional(CommonGeoBoundsSchema),
  field: t.Optional(CommonFieldSchema),
  precision: t.Optional(CommonGeoHashPrecisionSchema),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Allows for more accurate counting of the top cells returned in the final result the aggregation.\nDefaults to returning `max(10,(size x number-of-shards))` buckets from each shard.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of geohash buckets to return.',
    }),
  ),
})

export const CommonAggregationsGeoTileGridAggregationFieldsSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  precision: t.Optional(CommonGeoTilePrecisionSchema),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Allows for more accurate counting of the top cells returned in the final result the aggregation.\nDefaults to returning `max(10,(size x number-of-shards))` buckets from each shard.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of buckets to return.',
    }),
  ),
  bounds: t.Optional(CommonGeoBoundsSchema),
})

export const CommonAggregationsGlobalAggregationFieldsSchema = t.Object({})

export const CommonAggregationsExtendedBoundsDoubleSchema = t.Intersect([
  CommonAggregationsExtendedBoundsSchema,
  t.Object({
    max: t.Optional(t.Number({ format: 'double' })),
    min: t.Optional(t.Number({ format: 'double' })),
  }),
])

export const CommonAggregationsHistogramAggregationFieldsSchema = t.Object({
  extended_bounds: t.Optional(CommonAggregationsExtendedBoundsDoubleSchema),
  hard_bounds: t.Optional(CommonAggregationsExtendedBoundsDoubleSchema),
  field: t.Optional(CommonFieldSchema),
  interval: t.Optional(
    t.Number({
      format: 'double',
      description: 'The interval for the buckets.\nMust be a positive decimal.',
    }),
  ),
  min_doc_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Only returns buckets that have `min_doc_count` number of documents.\nBy default, the response will fill gaps in the histogram with empty buckets.',
    }),
  ),
  missing: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The value to apply to documents that do not have a value.\nBy default, documents without a value are ignored.',
    }),
  ),
  offset: t.Optional(
    t.Number({
      format: 'double',
      description:
        'By default, the bucket keys start with 0 and then continue in even spaced steps of `interval`.\nThe bucket boundaries can be shifted by using the `offset` option.',
    }),
  ),
  order: t.Optional(CommonAggregationsHistogramOrderSchema),
  script: t.Optional(CommonScriptSchema),
  format: t.Optional(t.String()),
  keyed: t.Optional(
    t.Boolean({
      description:
        'If `true`, returns buckets as a hash instead of an array, keyed by the bucket keys.',
    }),
  ),
})

export const CommonAggregationsIpRangeAggregationRangeSchema = t.Object({
  from: t.Optional(t.Union([t.String({ description: 'Start of the range.' }), t.Null()])),
  mask: t.Optional(t.String({ description: 'IP range defined as a CIDR mask.' })),
  to: t.Optional(t.Union([t.String({ description: 'End of the range.' }), t.Null()])),
})

export const CommonAggregationsIpRangeAggregationFieldsSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  ranges: t.Optional(
    t.Array(CommonAggregationsIpRangeAggregationRangeSchema, {
      description: 'Array of IP ranges.',
    }),
  ),
})

export const CommonAggregationsMatrixAggregationSchema = t.Object({
  fields: t.Optional(CommonFieldsSchema),
  missing: t.Optional(
    t.Record(t.String(), t.Number({ format: 'double' }), {
      description:
        'The value to apply to documents that do not have a value.\nBy default, documents without a value are ignored.',
    }),
  ),
})

export const CommonAggregationsMatrixStatsAggregationSchema = t.Intersect([
  CommonAggregationsMatrixAggregationSchema,
  t.Object({ mode: t.Optional(CommonSortModeSchema) }),
])

export const CommonAggregationsMaxAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({ value_type: t.Optional(CommonAggregationsValueTypeSchema) }),
])

export const CommonAggregationsMaxBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsMedianAbsoluteDeviationAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({
    compression: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Limits the maximum number of nodes used by the underlying TDigest algorithm to `20 * compression`, enabling control of memory usage and approximation error.',
      }),
    ),
  }),
])

export const CommonAggregationsMinAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({ value_type: t.Optional(CommonAggregationsValueTypeSchema) }),
])

export const CommonAggregationsMinBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsMissingAggregationFieldsSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  missing: t.Optional(CommonFieldValueSchema),
})

export const CommonAggregationsMovingAverageAggregationBaseSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    minimize: t.Optional(t.Boolean()),
    predict: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    window: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
])

export const CommonAggregationsLinearMovingAverageAggregationSchema = t.Intersect([
  CommonAggregationsMovingAverageAggregationBaseSchema,
  t.Object({ model: t.Literal('linear'), settings: CommonEmptyObjectSchema }),
])

export const CommonAggregationsSimpleMovingAverageAggregationSchema = t.Intersect([
  CommonAggregationsMovingAverageAggregationBaseSchema,
  t.Object({ model: t.Literal('simple'), settings: CommonEmptyObjectSchema }),
])

export const CommonAggregationsEwmaModelSettingsSchema = t.Object({
  alpha: t.Optional(t.Number({ format: 'float' })),
})

export const CommonAggregationsEwmaMovingAverageAggregationSchema = t.Intersect([
  CommonAggregationsMovingAverageAggregationBaseSchema,
  t.Object({ model: t.Literal('ewma'), settings: CommonAggregationsEwmaModelSettingsSchema }),
])

export const CommonAggregationsHoltLinearModelSettingsSchema = t.Object({
  alpha: t.Optional(t.Number({ format: 'float' })),
  beta: t.Optional(t.Number({ format: 'float' })),
})

export const CommonAggregationsHoltMovingAverageAggregationSchema = t.Intersect([
  CommonAggregationsMovingAverageAggregationBaseSchema,
  t.Object({ model: t.Literal('holt'), settings: CommonAggregationsHoltLinearModelSettingsSchema }),
])

export const CommonAggregationsHoltWintersTypeSchema = t.Union([
  t.Literal('add', { title: 'additive' }),
  t.Literal('mult', { title: 'multiplicative' }),
])

export const CommonAggregationsHoltWintersModelSettingsSchema = t.Object({
  alpha: t.Optional(t.Number({ format: 'float' })),
  beta: t.Optional(t.Number({ format: 'float' })),
  gamma: t.Optional(t.Number({ format: 'float' })),
  pad: t.Optional(t.Boolean()),
  period: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  type: t.Optional(CommonAggregationsHoltWintersTypeSchema),
})

export const CommonAggregationsHoltWintersMovingAverageAggregationSchema = t.Intersect([
  CommonAggregationsMovingAverageAggregationBaseSchema,
  t.Object({
    model: t.Literal('holt_winters'),
    settings: CommonAggregationsHoltWintersModelSettingsSchema,
  }),
])

export const CommonAggregationsMovingAverageAggregationSchema = t.Union([
  CommonAggregationsLinearMovingAverageAggregationSchema,
  CommonAggregationsSimpleMovingAverageAggregationSchema,
  CommonAggregationsEwmaMovingAverageAggregationSchema,
  CommonAggregationsHoltMovingAverageAggregationSchema,
  CommonAggregationsHoltWintersMovingAverageAggregationSchema,
])

export const CommonAggregationsMovingPercentilesAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    window: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size of window to "slide" across the histogram.',
      }),
    ),
    shift: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'By default, the window consists of the last n values excluding the current bucket.\nIncreasing `shift` by 1, moves the starting window position by 1 to the right.',
      }),
    ),
    keyed: t.Optional(t.Boolean()),
  }),
])

export const CommonAggregationsMovingFunctionAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    script: t.Optional(
      t.String({ description: 'The script that should be executed on each window of data.' }),
    ),
    shift: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'By default, the window consists of the last n values excluding the current bucket.\nIncreasing `shift` by 1, moves the starting window position by 1 to the right.',
      }),
    ),
    window: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The size of window to "slide" across the histogram.',
      }),
    ),
  }),
])

export const CommonAggregationsTermsAggregationCollectModeSchema = t.UnionEnum(
  ['breadth_first', 'depth_first'],
  { default: undefined },
)

export const CommonAggregationsMultiTermLookupSchema = t.Object({
  field: CommonFieldSchema,
  missing: t.Optional(CommonFieldValueSchema),
})

export const CommonAggregationsMultiTermsAggregationFieldsSchema = t.Object({
  collect_mode: t.Optional(CommonAggregationsTermsAggregationCollectModeSchema),
  order: t.Optional(CommonAggregationsHistogramOrderSchema),
  min_doc_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The minimum number of documents in a bucket for it to be returned.',
    }),
  ),
  shard_min_doc_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The minimum number of documents in a bucket on each shard for it to be returned.',
    }),
  ),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of candidate terms produced by each shard.\nBy default, `shard_size` will be automatically estimated based on the number of shards and the `size` parameter.',
    }),
  ),
  show_term_doc_count_error: t.Optional(
    t.Boolean({ description: 'Calculates the doc count error on per term basis.' }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of term buckets should be returned out of the overall terms list.',
    }),
  ),
  terms: t.Array(CommonAggregationsMultiTermLookupSchema, {
    description: 'The field from which to generate sets of terms.',
  }),
})

export const CommonAggregationsNestedAggregationFieldsSchema = t.Object({
  path: t.Optional(CommonFieldSchema),
})

export const CommonAggregationsNormalizeMethodSchema = t.UnionEnum(
  ['mean', 'percent_of_sum', 'rescale_0_1', 'rescale_0_100', 'softmax', 'z-score'],
  { default: undefined },
)

export const CommonAggregationsNormalizeAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({ method: t.Optional(CommonAggregationsNormalizeMethodSchema) }),
])

export const CommonAggregationsParentAggregationFieldsSchema = t.Object({
  type: t.Optional(CommonRelationNameSchema),
})

export const CommonAggregationsHdrMethodSchema = t.Object({
  number_of_significant_value_digits: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Specifies the resolution of values for the histogram in number of significant digits.',
    }),
  ),
})

export const CommonAggregationsTDigestSchema = t.Object({
  compression: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Limits the maximum number of nodes used by the underlying TDigest algorithm to `20 * compression`, enabling control of memory usage and approximation error.',
    }),
  ),
})

export const CommonAggregationsPercentileRanksAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({
    keyed: t.Optional(
      t.Boolean({
        description:
          'By default, the aggregation associates a unique string key with each bucket and returns the ranges as a hash rather than an array.\nSet to `false` to disable this behavior.',
      }),
    ),
    values: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'An array of values for which to calculate the percentile ranks.',
      }),
    ),
    hdr: t.Optional(CommonAggregationsHdrMethodSchema),
    tdigest: t.Optional(CommonAggregationsTDigestSchema),
  }),
])

export const CommonAggregationsPercentilesAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({
    keyed: t.Optional(
      t.Boolean({
        description:
          'By default, the aggregation associates a unique string key with each bucket and returns the ranges as a hash rather than an array.\nSet to `false` to disable this behavior.',
      }),
    ),
    percents: t.Optional(
      t.Array(t.Number({ format: 'double' }), { description: 'The percentiles to calculate.' }),
    ),
    hdr: t.Optional(CommonAggregationsHdrMethodSchema),
    tdigest: t.Optional(CommonAggregationsTDigestSchema),
  }),
])

export const CommonAggregationsPercentilesBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    percents: t.Optional(
      t.Array(t.Number({ format: 'double' }), {
        description: 'The list of percentiles to calculate.',
      }),
    ),
  }),
])

export const CommonAggregationsRangeAggregationFieldsSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  missing: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The value to apply to documents that do not have a value.\nBy default, documents without a value are ignored.',
    }),
  ),
  ranges: t.Optional(
    t.Array(CommonAggregationsAggregationRangeSchema, {
      description: 'An array of ranges used to bucket documents.',
    }),
  ),
  script: t.Optional(CommonScriptSchema),
  keyed: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to associate a unique string key with each bucket and return the ranges as a hash rather than an array.',
    }),
  ),
  format: t.Optional(t.String()),
})

export const CommonAggregationsTermsExcludeSchema = t.Union([
  t.String({ title: 'regexp' }),
  t.Array(t.String(), { title: 'terms' }),
])

export const CommonAggregationsTermsPartitionSchema = t.Object({
  num_partitions: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of partitions.',
  }),
  partition: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The partition number for this request.',
  }),
})

export const CommonAggregationsTermsIncludeSchema = t.Union([
  t.String({ title: 'regexp' }),
  t.Array(t.String(), { title: 'terms' }),
  CommonAggregationsTermsPartitionSchema,
])

export const CommonAggregationsRareTermsAggregationFieldsSchema = t.Object({
  exclude: t.Optional(CommonAggregationsTermsExcludeSchema),
  field: t.Optional(CommonFieldSchema),
  include: t.Optional(CommonAggregationsTermsIncludeSchema),
  max_doc_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of documents a term should appear in.',
    }),
  ),
  missing: t.Optional(CommonFieldValueSchema),
  precision: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The precision of the internal CuckooFilters.\nSmaller precision leads to better approximation, but higher memory usage.',
    }),
  ),
  value_type: t.Optional(t.String()),
})

export const CommonAggregationsRateModeSchema = t.UnionEnum(['sum', 'value_count'], {
  default: undefined,
})

export const CommonAggregationsRateAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({
    unit: t.Optional(CommonAggregationsCalendarIntervalSchema),
    mode: t.Optional(CommonAggregationsRateModeSchema),
  }),
])

export const CommonAggregationsReverseNestedAggregationFieldsSchema = t.Object({
  path: t.Optional(CommonFieldSchema),
})

export const CommonAggregationsSamplerAggregationFieldsSchema = t.Object({
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Limits how many top-scoring documents are collected in the sample processed on each shard.',
    }),
  ),
})

export const CommonAggregationsScriptedMetricAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    combine_script: t.Optional(CommonScriptSchema),
    init_script: t.Optional(CommonScriptSchema),
    map_script: t.Optional(CommonScriptSchema),
    params: t.Optional(
      t.Object(
        {},
        {
          description:
            'A global object with script parameters for `init`, `map` and `combine` scripts.\nIt is shared between the scripts.',
        },
      ),
    ),
    reduce_script: t.Optional(CommonScriptSchema),
  }),
])

export const CommonAggregationsSerialDifferencingAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({
    lag: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The historical bucket to subtract from the current value.\nMust be a positive, non-zero integer.',
      }),
    ),
  }),
])

export const CommonAggregationsChiSquareHeuristicSchema = t.Object({
  background_is_superset: t.Boolean({
    description:
      'Set to `false` if you defined a custom background filter that represents a different set of documents that you want to compare to.',
  }),
  include_negatives: t.Boolean({
    description:
      'Set to `false` to filter out the terms that appear less often in the subset than in documents outside the subset.',
  }),
})

export const CommonAggregationsTermsAggregationExecutionHintSchema = t.UnionEnum(
  ['global_ordinals', 'global_ordinals_hash', 'global_ordinals_low_cardinality', 'map'],
  { default: undefined },
)

export const CommonAggregationsGoogleNormalizedDistanceHeuristicSchema = t.Object({
  background_is_superset: t.Optional(
    t.Boolean({
      description:
        'Set to `false` if you defined a custom background filter that represents a different set of documents that you want to compare to.',
    }),
  ),
})

export const CommonAggregationsMutualInformationHeuristicSchema = t.Object({
  background_is_superset: t.Optional(
    t.Boolean({
      description:
        'Set to `false` if you defined a custom background filter that represents a different set of documents that you want to compare to.',
    }),
  ),
  include_negatives: t.Optional(
    t.Boolean({
      description:
        'Set to `false` to filter out the terms that appear less often in the subset than in documents outside the subset.',
    }),
  ),
})

export const CommonAggregationsPercentageScoreHeuristicSchema = t.Object({})

export const CommonAggregationsScriptedHeuristicSchema = t.Object({ script: CommonScriptSchema })

export const CommonAggregationsSignificantTermsAggregationFieldsSchema = t.Object({
  background_filter: t.Optional(CommonQueryDslQueryContainerSchema),
  chi_square: t.Optional(CommonAggregationsChiSquareHeuristicSchema),
  exclude: t.Optional(CommonAggregationsTermsExcludeSchema),
  execution_hint: t.Optional(CommonAggregationsTermsAggregationExecutionHintSchema),
  field: t.Optional(CommonFieldSchema),
  gnd: t.Optional(CommonAggregationsGoogleNormalizedDistanceHeuristicSchema),
  include: t.Optional(CommonAggregationsTermsIncludeSchema),
  jlh: t.Optional(CommonEmptyObjectSchema),
  min_doc_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Only return terms that are found in more than `min_doc_count` hits.',
    }),
  ),
  mutual_information: t.Optional(CommonAggregationsMutualInformationHeuristicSchema),
  percentage: t.Optional(CommonAggregationsPercentageScoreHeuristicSchema),
  script_heuristic: t.Optional(CommonAggregationsScriptedHeuristicSchema),
  shard_min_doc_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Regulates the certainty a shard has if the term should actually be added to the candidate list or not with respect to the `min_doc_count`.\nTerms will only be considered if their local shard frequency within the set is higher than the `shard_min_doc_count`.',
    }),
  ),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Can be used to control the volumes of candidate terms produced by each shard.\nBy default, `shard_size` will be automatically estimated based on the number of shards and the `size` parameter.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of buckets returned out of the overall terms list.',
    }),
  ),
})

export const CommonAggregationsSignificantTextAggregationFieldsSchema = t.Object({
  background_filter: t.Optional(CommonQueryDslQueryContainerSchema),
  chi_square: t.Optional(CommonAggregationsChiSquareHeuristicSchema),
  exclude: t.Optional(CommonAggregationsTermsExcludeSchema),
  execution_hint: t.Optional(CommonAggregationsTermsAggregationExecutionHintSchema),
  field: t.Optional(CommonFieldSchema),
  filter_duplicate_text: t.Optional(
    t.Boolean({ description: 'Whether to out duplicate text to deal with noisy data.' }),
  ),
  gnd: t.Optional(CommonAggregationsGoogleNormalizedDistanceHeuristicSchema),
  include: t.Optional(CommonAggregationsTermsIncludeSchema),
  jlh: t.Optional(CommonEmptyObjectSchema),
  min_doc_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Only return values that are found in more than `min_doc_count` hits.',
    }),
  ),
  mutual_information: t.Optional(CommonAggregationsMutualInformationHeuristicSchema),
  percentage: t.Optional(CommonAggregationsPercentageScoreHeuristicSchema),
  script_heuristic: t.Optional(CommonAggregationsScriptedHeuristicSchema),
  shard_min_doc_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Regulates the certainty a shard has if the values should actually be added to the candidate list or not with respect to the `min_doc_count`.\nValues will only be considered if their local shard frequency within the set is higher than the `shard_min_doc_count`.',
    }),
  ),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of candidate terms produced by each shard.\nBy default, `shard_size` will be automatically estimated based on the number of shards and the `size` parameter.',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of buckets returned out of the overall terms list.',
    }),
  ),
  source_fields: t.Optional(CommonFieldsSchema),
})

export const CommonAggregationsStatsAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsStatsBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsSumAggregationSchema = t.Intersect([
  CommonAggregationsFormatMetricAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsSumBucketAggregationSchema = t.Intersect([
  CommonAggregationsPipelineAggregationBaseSchema,
  t.Object({}),
])

export const CommonAggregationsAggregateOrderSchema = t.Union([
  t.Record(t.String(), CommonSortOrderSchema, { minProperties: 1, maxProperties: 1 }),
  t.Array(t.Record(t.String(), CommonSortOrderSchema, { minProperties: 1, maxProperties: 1 })),
])

export const CommonAggregationsTermsAggregationFieldsSchema = t.Intersect([
  t.Object({
    collect_mode: t.Optional(CommonAggregationsTermsAggregationCollectModeSchema),
    exclude: t.Optional(CommonAggregationsTermsExcludeSchema),
    execution_hint: t.Optional(CommonAggregationsTermsAggregationExecutionHintSchema),
    include: t.Optional(CommonAggregationsTermsIncludeSchema),
    min_doc_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Only return values that are found in more than `min_doc_count` hits.',
      }),
    ),
    missing: t.Optional(CommonFieldValueSchema),
    value_type: t.Optional(CommonAggregationsValueTypeSchema),
    order: t.Optional(CommonAggregationsAggregateOrderSchema),
    shard_size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of candidate terms produced by each shard.\nBy default, `shard_size` will be automatically estimated based on the number of shards and the `size` parameter.',
      }),
    ),
    shard_min_doc_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The minimum number of documents in a bucket on each shard for it to be returned.',
      }),
    ),
    show_term_doc_count_error: t.Optional(
      t.Boolean({
        description:
          'Set to `true` to return the `doc_count_error_upper_bound`, which is an upper bound to the error on the `doc_count` returned by each shard.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of buckets returned out of the overall terms list.',
      }),
    ),
    format: t.Optional(t.String()),
  }),
  t.Union([
    t.Object({ field: t.Optional(CommonFieldSchema) }),
    t.Object({ script: t.Optional(CommonScriptSchema) }),
  ]),
])

export const CommonAggregationsTopHitsAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({
    docvalue_fields: t.Optional(CommonFieldsSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score computation as part of a hit.',
      }),
    ),
    from: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting document offset.',
      }),
    ),
    highlight: t.Optional(CoreSearchHighlightSchema),
    script_fields: t.Optional(
      t.Record(t.String(), CommonScriptFieldSchema, {
        description: 'Returns the result of one or more script evaluations for each hit.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of top matching hits to return per bucket.',
      }),
    ),
    sort: t.Optional(CommonSortSchema),
    _source: t.Optional(CoreSearchSourceConfigSchema),
    stored_fields: t.Optional(CommonFieldsSchema),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculates and returns document scores, even if the scores are not used for sorting.',
      }),
    ),
    version: t.Optional(
      t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
  }),
])

export const CommonAggregationsTestPopulationSchema = t.Object({
  field: CommonFieldSchema,
  script: t.Optional(CommonScriptSchema),
  filter: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const CommonAggregationsTTestTypeSchema = t.UnionEnum(
  ['heteroscedastic', 'homoscedastic', 'paired'],
  { default: undefined },
)

export const CommonAggregationsTTestAggregationSchema = t.Object({
  a: t.Optional(CommonAggregationsTestPopulationSchema),
  b: t.Optional(CommonAggregationsTestPopulationSchema),
  type: t.Optional(CommonAggregationsTTestTypeSchema),
})

export const CommonAggregationsFormattableMetricAggregationSchema = t.Intersect([
  CommonAggregationsMetricAggregationBaseSchema,
  t.Object({ format: t.Optional(t.String()) }),
])

export const CommonAggregationsValueCountAggregationSchema = t.Intersect([
  CommonAggregationsFormattableMetricAggregationSchema,
  t.Object({}),
])

export const CommonAggregationsWeightedAverageValueSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  missing: t.Optional(
    t.Number({
      format: 'double',
      description: 'A value or weight to use if the field is missing.',
    }),
  ),
  script: t.Optional(CommonScriptSchema),
})

export const CommonAggregationsWeightedAverageAggregationSchema = t.Object({
  format: t.Optional(t.String({ description: 'A numeric response formatter.' })),
  value: t.Optional(CommonAggregationsWeightedAverageValueSchema),
  value_type: t.Optional(CommonAggregationsValueTypeSchema),
  weight: t.Optional(CommonAggregationsWeightedAverageValueSchema),
})

export const CommonAggregationsVariableWidthHistogramAggregationSchema = t.Object({
  field: t.Optional(CommonFieldSchema),
  buckets: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The target number of buckets.',
    }),
  ),
  shard_size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of buckets that the coordinating node will request from each shard.\nDefaults to `buckets * 50`.',
    }),
  ),
  initial_buffer: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Specifies the number of individual documents that will be stored in memory on a shard before the initial bucketing algorithm is run.\nDefaults to `min(10 * shard_size, 50000)`.',
    }),
  ),
})

export const CommonAggregationsAdjacencyMatrixAggregationFieldsSchema = t.Object({
  filters: t.Optional(
    t.Record(t.String(), CommonQueryDslQueryContainerSchema, {
      description: 'Filters used to create buckets.\nAt least one filter is required.',
    }),
  ),
})

const CommonAggregationsTermsAggregationModule = t.Module({
  '_common.aggregations___TermsAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ terms: CommonAggregationsTermsAggregationFieldsSchema }),
  ]),
  '_common.aggregations___SignificantTextAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ significant_text: CommonAggregationsSignificantTextAggregationFieldsSchema }),
  ]),
  '_common.aggregations___SignificantTermsAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ significant_terms: CommonAggregationsSignificantTermsAggregationFieldsSchema }),
  ]),
  '_common.aggregations___SamplerAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ sampler: CommonAggregationsSamplerAggregationFieldsSchema }),
  ]),
  '_common.aggregations___ReverseNestedAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ reverse_nested: CommonAggregationsReverseNestedAggregationFieldsSchema }),
  ]),
  '_common.aggregations___RareTermsAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ rare_terms: CommonAggregationsRareTermsAggregationFieldsSchema }),
  ]),
  '_common.aggregations___RangeAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ range: CommonAggregationsRangeAggregationFieldsSchema }),
  ]),
  '_common.aggregations___ParentAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ parent: CommonAggregationsParentAggregationFieldsSchema }),
  ]),
  '_common.aggregations___NestedAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ nested: CommonAggregationsNestedAggregationFieldsSchema }),
  ]),
  '_common.aggregations___MultiTermsAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ multi_terms: CommonAggregationsMultiTermsAggregationFieldsSchema }),
  ]),
  '_common.aggregations___MissingAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ missing: CommonAggregationsMissingAggregationFieldsSchema }),
  ]),
  '_common.aggregations___IpRangeAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ ip_range: CommonAggregationsIpRangeAggregationFieldsSchema }),
  ]),
  '_common.aggregations___HistogramAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ histogram: CommonAggregationsHistogramAggregationFieldsSchema }),
  ]),
  '_common.aggregations___GlobalAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ global: CommonAggregationsGlobalAggregationFieldsSchema }),
  ]),
  '_common.aggregations___GeoTileGridAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ geotile_grid: CommonAggregationsGeoTileGridAggregationFieldsSchema }),
  ]),
  '_common.aggregations___GeoHashGridAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ geohash_grid: CommonAggregationsGeoHashGridAggregationFieldsSchema }),
  ]),
  '_common.aggregations___GeoDistanceAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ geo_distance: CommonAggregationsGeoDistanceAggregationFieldsSchema }),
  ]),
  '_common.aggregations___FiltersAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ filters: CommonAggregationsFiltersAggregationFieldsSchema }),
  ]),
  '_common.aggregations___FilterAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ filter: CommonAggregationsFilterAggregationFieldsSchema }),
  ]),
  '_common.aggregations___DiversifiedSamplerAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ diversified_sampler: CommonAggregationsDiversifiedSamplerAggregationFieldsSchema }),
  ]),
  '_common.aggregations___DateRangeAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ date_range: CommonAggregationsDateRangeAggregationFieldsSchema }),
  ]),
  '_common.aggregations___DateHistogramAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ date_histogram: CommonAggregationsDateHistogramAggregationFieldsSchema }),
  ]),
  '_common.aggregations___CompositeAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ composite: CommonAggregationsCompositeAggregationFieldsSchema }),
  ]),
  '_common.aggregations___ChildrenAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ children: CommonAggregationsChildrenAggregationFieldsSchema }),
  ]),
  '_common.aggregations___AutoDateHistogramAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ auto_date_histogram: CommonAggregationsAutoDateHistogramAggregationFieldsSchema }),
  ]),
  '_common.aggregations___AggregationContainer': t.Intersect([
    CommonAggregationsAggregationSchema,
    t.Union([
      t.Ref('_common.aggregations___AdjacencyMatrixAggregation'),
      t.Ref('_common.aggregations___AutoDateHistogramAggregation'),
      t.Object({ avg: CommonAggregationsAverageAggregationSchema }),
      t.Object({ avg_bucket: CommonAggregationsAverageBucketAggregationSchema }),
      t.Object({ boxplot: CommonAggregationsBoxplotAggregationSchema }),
      t.Object({ bucket_script: CommonAggregationsBucketScriptAggregationSchema }),
      t.Object({ bucket_selector: CommonAggregationsBucketSelectorAggregationSchema }),
      t.Object({ bucket_sort: CommonAggregationsBucketSortAggregationSchema }),
      t.Object({ cardinality: CommonAggregationsCardinalityAggregationSchema }),
      t.Ref('_common.aggregations___ChildrenAggregation'),
      t.Ref('_common.aggregations___CompositeAggregation'),
      t.Object({
        cumulative_cardinality: CommonAggregationsCumulativeCardinalityAggregationSchema,
      }),
      t.Object({ cumulative_sum: CommonAggregationsCumulativeSumAggregationSchema }),
      t.Ref('_common.aggregations___DateHistogramAggregation'),
      t.Ref('_common.aggregations___DateRangeAggregation'),
      t.Object({ derivative: CommonAggregationsDerivativeAggregationSchema }),
      t.Ref('_common.aggregations___DiversifiedSamplerAggregation'),
      t.Object({ extended_stats: CommonAggregationsExtendedStatsAggregationSchema }),
      t.Object({ extended_stats_bucket: CommonAggregationsExtendedStatsBucketAggregationSchema }),
      t.Ref('_common.aggregations___FilterAggregation'),
      t.Ref('_common.aggregations___FiltersAggregation'),
      t.Object({ geo_bounds: CommonAggregationsGeoBoundsAggregationSchema }),
      t.Object({ geo_centroid: CommonAggregationsGeoCentroidAggregationSchema }),
      t.Ref('_common.aggregations___GeoDistanceAggregation'),
      t.Ref('_common.aggregations___GeoHashGridAggregation'),
      t.Ref('_common.aggregations___GeoTileGridAggregation'),
      t.Ref('_common.aggregations___GlobalAggregation'),
      t.Ref('_common.aggregations___HistogramAggregation'),
      t.Ref('_common.aggregations___IpRangeAggregation'),
      t.Object({ matrix_stats: CommonAggregationsMatrixStatsAggregationSchema }),
      t.Object({ max: CommonAggregationsMaxAggregationSchema }),
      t.Object({ max_bucket: CommonAggregationsMaxBucketAggregationSchema }),
      t.Object({
        median_absolute_deviation: CommonAggregationsMedianAbsoluteDeviationAggregationSchema,
      }),
      t.Object({ min: CommonAggregationsMinAggregationSchema }),
      t.Object({ min_bucket: CommonAggregationsMinBucketAggregationSchema }),
      t.Ref('_common.aggregations___MissingAggregation'),
      t.Object({ moving_avg: CommonAggregationsMovingAverageAggregationSchema }),
      t.Object({ moving_percentiles: CommonAggregationsMovingPercentilesAggregationSchema }),
      t.Object({ moving_fn: CommonAggregationsMovingFunctionAggregationSchema }),
      t.Ref('_common.aggregations___MultiTermsAggregation'),
      t.Ref('_common.aggregations___NestedAggregation'),
      t.Object({ normalize: CommonAggregationsNormalizeAggregationSchema }),
      t.Ref('_common.aggregations___ParentAggregation'),
      t.Object({ percentile_ranks: CommonAggregationsPercentileRanksAggregationSchema }),
      t.Object({ percentiles: CommonAggregationsPercentilesAggregationSchema }),
      t.Object({ percentiles_bucket: CommonAggregationsPercentilesBucketAggregationSchema }),
      t.Ref('_common.aggregations___RangeAggregation'),
      t.Ref('_common.aggregations___RareTermsAggregation'),
      t.Object({ rate: CommonAggregationsRateAggregationSchema }),
      t.Ref('_common.aggregations___ReverseNestedAggregation'),
      t.Ref('_common.aggregations___SamplerAggregation'),
      t.Object({ scripted_metric: CommonAggregationsScriptedMetricAggregationSchema }),
      t.Object({ serial_diff: CommonAggregationsSerialDifferencingAggregationSchema }),
      t.Ref('_common.aggregations___SignificantTermsAggregation'),
      t.Ref('_common.aggregations___SignificantTextAggregation'),
      t.Object({ stats: CommonAggregationsStatsAggregationSchema }),
      t.Object({ stats_bucket: CommonAggregationsStatsBucketAggregationSchema }),
      t.Object({ sum: CommonAggregationsSumAggregationSchema }),
      t.Object({ sum_bucket: CommonAggregationsSumBucketAggregationSchema }),
      t.Ref('_common.aggregations___TermsAggregation'),
      t.Object({ top_hits: CommonAggregationsTopHitsAggregationSchema }),
      t.Object({ t_test: CommonAggregationsTTestAggregationSchema }),
      t.Object({ value_count: CommonAggregationsValueCountAggregationSchema }),
      t.Object({ weighted_avg: CommonAggregationsWeightedAverageAggregationSchema }),
      t.Object({
        variable_width_histogram: CommonAggregationsVariableWidthHistogramAggregationSchema,
      }),
    ]),
  ]),
  '_common.aggregations___BucketAggregationBase': t.Not(
    t.Object({ aggregations: t.Object({}), aggs: t.Object({}) }),
  ),
  '_common.aggregations___AdjacencyMatrixAggregation': t.Intersect([
    t.Ref('_common.aggregations___BucketAggregationBase'),
    t.Object({ adjacency_matrix: CommonAggregationsAdjacencyMatrixAggregationFieldsSchema }),
  ]),
})

export const CommonAggregationsTermsAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___TermsAggregation')

export const CommonAggregationsSignificantTextAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import(
    '_common.aggregations___SignificantTextAggregation',
  )

export const CommonAggregationsSignificantTermsAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import(
    '_common.aggregations___SignificantTermsAggregation',
  )

export const CommonAggregationsSamplerAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___SamplerAggregation')

export const CommonAggregationsReverseNestedAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___ReverseNestedAggregation')

export const CommonAggregationsRareTermsAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___RareTermsAggregation')

export const CommonAggregationsRangeAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___RangeAggregation')

export const CommonAggregationsParentAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___ParentAggregation')

export const CommonAggregationsNestedAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___NestedAggregation')

export const CommonAggregationsMultiTermsAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___MultiTermsAggregation')

export const CommonAggregationsMissingAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___MissingAggregation')

export const CommonAggregationsIpRangeAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___IpRangeAggregation')

export const CommonAggregationsHistogramAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___HistogramAggregation')

export const CommonAggregationsGlobalAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___GlobalAggregation')

export const CommonAggregationsGeoTileGridAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___GeoTileGridAggregation')

export const CommonAggregationsGeoHashGridAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___GeoHashGridAggregation')

export const CommonAggregationsGeoDistanceAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___GeoDistanceAggregation')

export const CommonAggregationsFiltersAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___FiltersAggregation')

export const CommonAggregationsFilterAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___FilterAggregation')

export const CommonAggregationsDiversifiedSamplerAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import(
    '_common.aggregations___DiversifiedSamplerAggregation',
  )

export const CommonAggregationsDateRangeAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___DateRangeAggregation')

export const CommonAggregationsDateHistogramAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___DateHistogramAggregation')

export const CommonAggregationsCompositeAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___CompositeAggregation')

export const CommonAggregationsChildrenAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___ChildrenAggregation')

export const CommonAggregationsAutoDateHistogramAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import(
    '_common.aggregations___AutoDateHistogramAggregation',
  )

export const CommonAggregationsAggregationContainerSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___AggregationContainer')

export const CommonAggregationsBucketAggregationBaseSchema =
  CommonAggregationsTermsAggregationModule.Import('_common.aggregations___BucketAggregationBase')

export const CommonAggregationsAdjacencyMatrixAggregationSchema =
  CommonAggregationsTermsAggregationModule.Import(
    '_common.aggregations___AdjacencyMatrixAggregation',
  )

export const CommonAnalysisCustomAnalyzerSchema = t.Object({
  type: t.Literal('custom'),
  char_filter: t.Optional(t.Array(t.String())),
  filter: t.Optional(t.Array(t.String())),
  position_increment_gap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position_offset_gap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tokenizer: t.String(),
})

export const CommonAnalysisFingerprintAnalyzerSchema = t.Object({
  type: t.Literal('fingerprint'),
  version: t.Optional(CommonVersionStringSchema),
  max_output_size: t.Integer({ maximum: 9007199254740991 }),
  preserve_original: t.Boolean(),
  separator: t.String(),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
  stopwords_path: t.Optional(t.String()),
})

export const CommonAnalysisKeywordAnalyzerSchema = t.Object({
  type: t.Literal('keyword'),
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisLanguageSchema = t.UnionEnum(
  [
    'Arabic',
    'Armenian',
    'Basque',
    'Brazilian',
    'Bulgarian',
    'Catalan',
    'Chinese',
    'Cjk',
    'Czech',
    'Danish',
    'Dutch',
    'English',
    'Estonian',
    'Finnish',
    'French',
    'Galician',
    'German',
    'Greek',
    'Hindi',
    'Hungarian',
    'Indonesian',
    'Irish',
    'Italian',
    'Latvian',
    'Norwegian',
    'Persian',
    'Portuguese',
    'Romanian',
    'Russian',
    'Sorani',
    'Spanish',
    'Swedish',
    'Thai',
    'Turkish',
  ],
  { default: undefined },
)

export const CommonAnalysisLanguageAnalyzerSchema = t.Object({
  type: t.Literal('language'),
  version: t.Optional(CommonVersionStringSchema),
  language: CommonAnalysisLanguageSchema,
  stem_exclusion: t.Array(t.String()),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
  stopwords_path: t.Optional(t.String()),
})

export const CommonAnalysisNoriDecompoundModeSchema = t.UnionEnum(['discard', 'mixed', 'none'], {
  default: undefined,
})

export const CommonAnalysisNoriAnalyzerSchema = t.Object({
  type: t.Literal('nori'),
  version: t.Optional(CommonVersionStringSchema),
  decompound_mode: t.Optional(CommonAnalysisNoriDecompoundModeSchema),
  stoptags: t.Optional(t.Array(t.String())),
  user_dictionary: t.Optional(t.String()),
})

export const CommonAnalysisPatternAnalyzerSchema = t.Object({
  type: t.Literal('pattern'),
  version: t.Optional(CommonVersionStringSchema),
  flags: t.Optional(t.String()),
  lowercase: t.Optional(t.Boolean()),
  pattern: t.String(),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
})

export const CommonAnalysisSimpleAnalyzerSchema = t.Object({
  type: t.Literal('simple'),
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisStandardAnalyzerSchema = t.Object({
  type: t.Literal('standard'),
  max_token_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
})

export const CommonAnalysisStopAnalyzerSchema = t.Object({
  type: t.Literal('stop'),
  version: t.Optional(CommonVersionStringSchema),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
  stopwords_path: t.Optional(t.String()),
})

export const CommonAnalysisWhitespaceAnalyzerSchema = t.Object({
  type: t.Literal('whitespace'),
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisIcuNormalizationTypeSchema = t.UnionEnum(['nfc', 'nfkc', 'nfkc_cf'], {
  default: undefined,
})

export const CommonAnalysisIcuNormalizationModeSchema = t.UnionEnum(['compose', 'decompose'], {
  default: undefined,
})

export const CommonAnalysisIcuAnalyzerSchema = t.Object({
  type: t.Literal('icu_analyzer'),
  method: CommonAnalysisIcuNormalizationTypeSchema,
  mode: CommonAnalysisIcuNormalizationModeSchema,
})

export const CommonAnalysisKuromojiTokenizationModeSchema = t.UnionEnum(
  ['extended', 'normal', 'search'],
  { default: undefined },
)

export const CommonAnalysisKuromojiAnalyzerSchema = t.Object({
  type: t.Literal('kuromoji'),
  mode: CommonAnalysisKuromojiTokenizationModeSchema,
  user_dictionary: t.Optional(t.String()),
})

export const CommonAnalysisSnowballLanguageSchema = t.UnionEnum(
  [
    'Armenian',
    'Basque',
    'Catalan',
    'Danish',
    'Dutch',
    'English',
    'Finnish',
    'French',
    'German',
    'German2',
    'Hungarian',
    'Italian',
    'Kp',
    'Lovins',
    'Norwegian',
    'Porter',
    'Portuguese',
    'Romanian',
    'Russian',
    'Spanish',
    'Swedish',
    'Turkish',
  ],
  { default: undefined },
)

export const CommonAnalysisSnowballAnalyzerSchema = t.Object({
  type: t.Literal('snowball'),
  version: t.Optional(CommonVersionStringSchema),
  language: CommonAnalysisSnowballLanguageSchema,
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
})

export const CommonAnalysisDutchAnalyzerSchema = t.Object({
  type: t.Literal('dutch'),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
})

export const CommonAnalysisSmartcnAnalyzerSchema = t.Object({
  type: t.Optional(t.Literal('smartcn')),
})

export const CommonAnalysisCjkAnalyzerSchema = t.Object({
  type: t.Optional(t.Literal('cjk')),
  stopwords: t.Optional(CommonAnalysisStopWordsSchema),
  stopwords_path: t.Optional(t.String()),
})

export const CommonAnalysisPhoneAnalyzerBaseSchema = t.Object({
  'phone-region': t.Optional(
    t.String({ description: 'Optional ISO 3166 country code, defaults to "ZZ" (unknown region).' }),
  ),
})

export const CommonAnalysisPhoneAnalyzerSchema = t.Intersect([
  CommonAnalysisPhoneAnalyzerBaseSchema,
  t.Object({ type: t.Literal('phone') }),
])

export const CommonAnalysisPhoneSearchAnalyzerSchema = t.Intersect([
  CommonAnalysisPhoneAnalyzerBaseSchema,
  t.Object({ type: t.Literal('phone-search') }),
])

export const CommonAnalysisAnalyzerSchema = t.Union([
  CommonAnalysisCustomAnalyzerSchema,
  CommonAnalysisFingerprintAnalyzerSchema,
  CommonAnalysisKeywordAnalyzerSchema,
  CommonAnalysisLanguageAnalyzerSchema,
  CommonAnalysisNoriAnalyzerSchema,
  CommonAnalysisPatternAnalyzerSchema,
  CommonAnalysisSimpleAnalyzerSchema,
  CommonAnalysisStandardAnalyzerSchema,
  CommonAnalysisStopAnalyzerSchema,
  CommonAnalysisWhitespaceAnalyzerSchema,
  CommonAnalysisIcuAnalyzerSchema,
  CommonAnalysisKuromojiAnalyzerSchema,
  CommonAnalysisSnowballAnalyzerSchema,
  CommonAnalysisDutchAnalyzerSchema,
  CommonAnalysisSmartcnAnalyzerSchema,
  CommonAnalysisCjkAnalyzerSchema,
  CommonAnalysisPhoneAnalyzerSchema,
  CommonAnalysisPhoneSearchAnalyzerSchema,
])

export const CommonAnalysisTokenFilterBaseSchema = t.Object({
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisAsciiFoldingTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('asciifolding'),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisCharFilterBaseSchema = t.Object({
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisHtmlStripCharFilterSchema = t.Intersect([
  CommonAnalysisCharFilterBaseSchema,
  t.Object({ type: t.Literal('html_strip') }),
])

export const CommonAnalysisMappingCharFilterSchema = t.Intersect([
  CommonAnalysisCharFilterBaseSchema,
  t.Object({
    type: t.Literal('mapping'),
    mappings: t.Optional(t.Array(t.String())),
    mappings_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisPatternReplaceCharFilterSchema = t.Intersect([
  CommonAnalysisCharFilterBaseSchema,
  t.Object({
    type: t.Literal('pattern_replace'),
    flags: t.Optional(t.String()),
    pattern: t.String(),
    replacement: t.Optional(t.String()),
  }),
])

export const CommonAnalysisIcuNormalizationCharFilterSchema = t.Intersect([
  CommonAnalysisCharFilterBaseSchema,
  t.Object({
    type: t.Literal('icu_normalizer'),
    mode: t.Optional(CommonAnalysisIcuNormalizationModeSchema),
    name: t.Optional(CommonAnalysisIcuNormalizationTypeSchema),
  }),
])

export const CommonAnalysisKuromojiIterationMarkCharFilterSchema = t.Intersect([
  CommonAnalysisCharFilterBaseSchema,
  t.Object({
    type: t.Literal('kuromoji_iteration_mark'),
    normalize_kana: t.Boolean(),
    normalize_kanji: t.Boolean(),
  }),
])

export const CommonAnalysisCharFilterDefinitionSchema = t.Union([
  CommonAnalysisHtmlStripCharFilterSchema,
  CommonAnalysisMappingCharFilterSchema,
  CommonAnalysisPatternReplaceCharFilterSchema,
  CommonAnalysisIcuNormalizationCharFilterSchema,
  CommonAnalysisKuromojiIterationMarkCharFilterSchema,
])

export const CommonAnalysisCharFilterSchema = t.Union([
  t.String({ title: 'name' }),
  CommonAnalysisCharFilterDefinitionSchema,
])

export const CommonAnalysisTokenizerBaseSchema = t.Object({
  version: t.Optional(CommonVersionStringSchema),
})

export const CommonAnalysisCharGroupTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('char_group'),
    tokenize_on_chars: t.Array(t.String()),
    max_token_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisCommonGramsTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('common_grams'),
    common_words: t.Optional(t.Array(t.String())),
    common_words_path: t.Optional(t.String()),
    ignore_case: t.Optional(t.Boolean()),
    query_mode: t.Optional(t.Boolean()),
  }),
])

export const CommonAnalysisCompoundWordTokenFilterBaseSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    hyphenation_patterns_path: t.Optional(t.String()),
    max_subword_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_subword_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_word_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    only_longest_match: t.Optional(t.Boolean()),
    word_list: t.Optional(t.Array(t.String())),
    word_list_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisConditionTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('condition'),
    filter: t.Array(t.String()),
    script: CommonScriptSchema,
  }),
])

export const CommonAnalysisCustomNormalizerSchema = t.Object({
  type: t.Literal('custom'),
  char_filter: t.Optional(t.Array(t.String())),
  filter: t.Optional(t.Array(t.String())),
})

export const CommonAnalysisDelimitedPayloadEncodingSchema = t.UnionEnum(
  ['float', 'identity', 'int'],
  { default: undefined },
)

export const CommonAnalysisDelimitedPayloadTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('delimited_payload'),
    delimiter: t.Optional(t.String()),
    encoding: t.Optional(CommonAnalysisDelimitedPayloadEncodingSchema),
  }),
])

export const CommonAnalysisDictionaryDecompounderTokenFilterSchema = t.Intersect([
  CommonAnalysisCompoundWordTokenFilterBaseSchema,
  t.Object({ type: t.Literal('dictionary_decompounder') }),
])

export const CommonAnalysisEdgeNGramSideSchema = t.UnionEnum(['back', 'front'], {
  default: undefined,
})

export const CommonAnalysisEdgeNGramTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('edge_ngram'),
    max_gram: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_gram: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    side: t.Optional(CommonAnalysisEdgeNGramSideSchema),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisTokenCharSchema = t.UnionEnum(
  ['custom', 'digit', 'letter', 'punctuation', 'symbol', 'whitespace'],
  { default: undefined },
)

export const CommonAnalysisEdgeNGramTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('edge_ngram'),
    custom_token_chars: t.Optional(t.String()),
    max_gram: t.Integer({ maximum: 9007199254740991 }),
    min_gram: t.Integer({ maximum: 9007199254740991 }),
    token_chars: t.Array(CommonAnalysisTokenCharSchema),
  }),
])

export const CommonAnalysisElisionTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('elision'),
    articles: t.Optional(t.Array(t.String())),
    articles_path: t.Optional(t.String()),
    articles_case: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisFingerprintTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('fingerprint'),
    max_output_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    separator: t.Optional(t.String()),
  }),
])

export const CommonAnalysisHunspellTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('hunspell'),
    dedup: t.Optional(t.Boolean()),
    dictionary: t.Optional(t.String()),
    locale: t.String(),
    longest_only: t.Optional(t.Boolean()),
  }),
])

export const CommonAnalysisHyphenationDecompounderTokenFilterSchema = t.Intersect([
  CommonAnalysisCompoundWordTokenFilterBaseSchema,
  t.Object({ type: t.Literal('hyphenation_decompounder') }),
])

export const CommonAnalysisIcuCollationAlternateSchema = t.UnionEnum(['non-ignorable', 'shifted'], {
  default: undefined,
})

export const CommonAnalysisIcuCollationCaseFirstSchema = t.UnionEnum(['lower', 'upper'], {
  default: undefined,
})

export const CommonAnalysisIcuCollationDecompositionSchema = t.UnionEnum(['canonical', 'no'], {
  default: undefined,
})

export const CommonAnalysisIcuCollationStrengthSchema = t.UnionEnum(
  ['identical', 'primary', 'quaternary', 'secondary', 'tertiary'],
  { default: undefined },
)

export const CommonAnalysisIcuCollationTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('icu_collation'),
    alternate: t.Optional(CommonAnalysisIcuCollationAlternateSchema),
    caseFirst: t.Optional(CommonAnalysisIcuCollationCaseFirstSchema),
    caseLevel: t.Optional(t.Boolean()),
    country: t.Optional(t.String()),
    decomposition: t.Optional(CommonAnalysisIcuCollationDecompositionSchema),
    hiraganaQuaternaryMode: t.Optional(t.Boolean()),
    language: t.Optional(t.String()),
    numeric: t.Optional(t.Boolean()),
    rules: t.Optional(t.String()),
    strength: t.Optional(CommonAnalysisIcuCollationStrengthSchema),
    variableTop: t.Optional(t.String()),
    variant: t.Optional(t.String()),
  }),
])

export const CommonAnalysisIcuFoldingTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('icu_folding'), unicode_set_filter: t.String() }),
])

export const CommonAnalysisIcuNormalizationTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('icu_normalizer'), name: CommonAnalysisIcuNormalizationTypeSchema }),
])

export const CommonAnalysisIcuTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('icu_tokenizer'), rule_files: t.String() }),
])

export const CommonAnalysisIcuTransformDirectionSchema = t.UnionEnum(['forward', 'reverse'], {
  default: undefined,
})

export const CommonAnalysisIcuTransformTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('icu_transform'),
    dir: t.Optional(CommonAnalysisIcuTransformDirectionSchema),
    id: t.String(),
  }),
])

export const CommonAnalysisKeepTypesModeSchema = t.UnionEnum(['exclude', 'include'], {
  default: undefined,
})

export const CommonAnalysisKeepTypesTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('keep_types'),
    mode: t.Optional(CommonAnalysisKeepTypesModeSchema),
    types: t.Optional(t.Array(t.String())),
  }),
])

export const CommonAnalysisKeepWordsTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('keep'),
    keep_words: t.Optional(t.Array(t.String())),
    keep_words_case: t.Optional(t.Boolean()),
    keep_words_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisKeywordMarkerTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('keyword_marker'),
    ignore_case: t.Optional(t.Boolean()),
    keywords: t.Optional(t.Array(t.String())),
    keywords_path: t.Optional(t.String()),
    keywords_pattern: t.Optional(t.String()),
  }),
])

export const CommonAnalysisKeywordTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('keyword'), buffer_size: t.Integer({ maximum: 9007199254740991 }) }),
])

export const CommonAnalysisKStemTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('kstem') }),
])

export const CommonAnalysisKuromojiPartOfSpeechTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('kuromoji_part_of_speech'), stoptags: t.Array(t.String()) }),
])

export const CommonAnalysisKuromojiReadingFormTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('kuromoji_readingform'), use_romaji: t.Boolean() }),
])

export const CommonAnalysisKuromojiStemmerTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('kuromoji_stemmer'),
    minimum_length: t.Integer({ maximum: 9007199254740991 }),
  }),
])

export const CommonAnalysisKuromojiTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('kuromoji_tokenizer'),
    discard_punctuation: t.Optional(t.Boolean()),
    mode: CommonAnalysisKuromojiTokenizationModeSchema,
    nbest_cost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nbest_examples: t.Optional(t.String()),
    user_dictionary: t.Optional(t.String()),
    user_dictionary_rules: t.Optional(t.Array(t.String())),
    discard_compound_token: t.Optional(t.Boolean()),
  }),
])

export const CommonAnalysisLengthTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('length'),
    max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisLetterTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('letter') }),
])

export const CommonAnalysisLimitTokenCountTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('limit'),
    consume_all_tokens: t.Optional(t.Boolean()),
    max_token_count: t.Optional(CommonStringifiedIntegerSchema),
  }),
])

export const CommonAnalysisLowercaseNormalizerSchema = t.Object({ type: t.Literal('lowercase') })

export const CommonAnalysisLowercaseTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('lowercase'), language: t.Optional(t.String()) }),
])

export const CommonAnalysisLowercaseTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('lowercase') }),
])

export const CommonAnalysisMultiplexerTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('multiplexer'),
    filters: t.Array(t.String()),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisNGramTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('ngram'),
    max_gram: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_gram: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisNGramTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('ngram'),
    custom_token_chars: t.Optional(t.String()),
    max_gram: t.Integer({ maximum: 9007199254740991 }),
    min_gram: t.Integer({ maximum: 9007199254740991 }),
    token_chars: t.Array(CommonAnalysisTokenCharSchema),
  }),
])

export const CommonAnalysisNoriPartOfSpeechTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('nori_part_of_speech'), stoptags: t.Optional(t.Array(t.String())) }),
])

export const CommonAnalysisNoriTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('nori_tokenizer'),
    decompound_mode: t.Optional(CommonAnalysisNoriDecompoundModeSchema),
    discard_punctuation: t.Optional(t.Boolean()),
    user_dictionary: t.Optional(t.String()),
    user_dictionary_rules: t.Optional(t.Array(t.String())),
  }),
])

export const CommonAnalysisNormalizerSchema = t.Union([
  CommonAnalysisLowercaseNormalizerSchema,
  CommonAnalysisCustomNormalizerSchema,
])

export const CommonAnalysisPathHierarchyTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('path_hierarchy'),
    buffer_size: CommonStringifiedIntegerSchema,
    delimiter: t.String(),
    replacement: t.Optional(t.String()),
    reverse: CommonStringifiedBooleanSchema,
    skip: CommonStringifiedIntegerSchema,
  }),
])

export const CommonAnalysisPatternCaptureTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('pattern_capture'),
    patterns: t.Array(t.String()),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
  }),
])

export const CommonAnalysisPatternReplaceTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('pattern_replace'),
    all: t.Optional(t.Boolean()),
    flags: t.Optional(t.String()),
    pattern: t.String(),
    replacement: t.Optional(t.String()),
  }),
])

export const CommonAnalysisPatternTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('pattern'),
    flags: t.Optional(t.String()),
    group: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pattern: t.Optional(t.String()),
  }),
])

export const CommonAnalysisPersianStemTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('persian_stem') }),
])

export const CommonAnalysisPhoneticEncoderSchema = t.UnionEnum(
  [
    'beider_morse',
    'caverphone1',
    'caverphone2',
    'cologne',
    'daitch_mokotoff',
    'double_metaphone',
    'haasephonetik',
    'koelnerphonetik',
    'metaphone',
    'nysiis',
    'refined_soundex',
    'soundex',
  ],
  { default: undefined },
)

export const CommonAnalysisPhoneticLanguageSchema = t.UnionEnum(
  [
    'any',
    'common',
    'cyrillic',
    'english',
    'french',
    'german',
    'hebrew',
    'hungarian',
    'polish',
    'romanian',
    'russian',
    'spanish',
  ],
  { default: undefined },
)

export const CommonAnalysisPhoneticNameTypeSchema = t.UnionEnum(
  ['ashkenazi', 'generic', 'sephardic'],
  { default: undefined },
)

export const CommonAnalysisPhoneticRuleTypeSchema = t.UnionEnum(['approx', 'exact'], {
  default: undefined,
})

export const CommonAnalysisPhoneticTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('phonetic'),
    encoder: CommonAnalysisPhoneticEncoderSchema,
    languageset: t.Array(CommonAnalysisPhoneticLanguageSchema),
    max_code_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name_type: CommonAnalysisPhoneticNameTypeSchema,
    replace: t.Optional(t.Boolean()),
    rule_type: CommonAnalysisPhoneticRuleTypeSchema,
  }),
])

export const CommonAnalysisPorterStemTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('porter_stem') }),
])

export const CommonAnalysisPredicateTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('predicate_token_filter'), script: CommonScriptSchema }),
])

export const CommonAnalysisRemoveDuplicatesTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('remove_duplicates') }),
])

export const CommonAnalysisReverseTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('reverse') }),
])

export const CommonAnalysisShingleTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('shingle'),
    filler_token: t.Optional(t.String()),
    max_shingle_size: t.Optional(CommonStringifiedIntegerSchema),
    min_shingle_size: t.Optional(CommonStringifiedIntegerSchema),
    output_unigrams: t.Optional(t.Boolean()),
    output_unigrams_if_no_shingles: t.Optional(t.Boolean()),
    token_separator: t.Optional(t.String()),
  }),
])

export const CommonAnalysisSimplePatternSplitTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('simple_pattern_split'), pattern: t.Optional(t.String()) }),
])

export const CommonAnalysisSimplePatternTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('simple_pattern'), pattern: t.Optional(t.String()) }),
])

export const CommonAnalysisSmartcnStopTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('smartcn_stop') }),
])

export const CommonAnalysisSmartcnTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({ type: t.Literal('smartcn_tokenizer') }),
])

export const CommonAnalysisSnowballTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('snowball'), language: CommonAnalysisSnowballLanguageSchema }),
])

export const CommonAnalysisStandardTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('standard'),
    max_token_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisStemmerOverrideTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('stemmer_override'),
    rules: t.Optional(t.Array(t.String())),
    rules_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisStemmerTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('stemmer'), language: t.Optional(t.String()) }),
])

export const CommonAnalysisStopTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('stop'),
    ignore_case: t.Optional(t.Boolean()),
    remove_trailing: t.Optional(t.Boolean()),
    stopwords: t.Optional(CommonAnalysisStopWordsSchema),
    stopwords_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisSynonymFormatSchema = t.UnionEnum(['solr', 'wordnet'], {
  default: undefined,
})

export const CommonAnalysisSynonymGraphTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('synonym_graph'),
    expand: t.Optional(t.Boolean()),
    format: t.Optional(CommonAnalysisSynonymFormatSchema),
    lenient: t.Optional(t.Boolean()),
    synonyms: t.Optional(t.Array(t.String())),
    synonyms_path: t.Optional(t.String()),
    tokenizer: t.Optional(t.String()),
    updateable: t.Optional(t.Boolean()),
  }),
])

export const CommonAnalysisSynonymTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('synonym'),
    expand: t.Optional(t.Boolean()),
    format: t.Optional(CommonAnalysisSynonymFormatSchema),
    lenient: t.Optional(t.Boolean()),
    synonyms: t.Optional(t.Array(t.String())),
    synonyms_path: t.Optional(t.String()),
    tokenizer: t.Optional(t.String()),
    updateable: t.Optional(t.Boolean()),
  }),
])

export const CommonAnalysisTrimTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('trim') }),
])

export const CommonAnalysisTruncateTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('truncate'),
    length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisUniqueTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('unique'), only_on_same_position: t.Optional(t.Boolean()) }),
])

export const CommonAnalysisUppercaseTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({ type: t.Literal('uppercase') }),
])

export const CommonAnalysisWordDelimiterGraphTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('word_delimiter_graph'),
    adjust_offsets: t.Optional(t.Boolean()),
    catenate_all: t.Optional(t.Boolean()),
    catenate_numbers: t.Optional(t.Boolean()),
    catenate_words: t.Optional(t.Boolean()),
    generate_number_parts: t.Optional(t.Boolean()),
    generate_word_parts: t.Optional(t.Boolean()),
    ignore_keywords: t.Optional(t.Boolean()),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
    protected_words: t.Optional(t.Array(t.String())),
    protected_words_path: t.Optional(t.String()),
    split_on_case_change: t.Optional(t.Boolean()),
    split_on_numerics: t.Optional(t.Boolean()),
    stem_english_possessive: t.Optional(t.Boolean()),
    type_table: t.Optional(t.Array(t.String())),
    type_table_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisWordDelimiterTokenFilterSchema = t.Intersect([
  CommonAnalysisTokenFilterBaseSchema,
  t.Object({
    type: t.Literal('word_delimiter'),
    catenate_all: t.Optional(t.Boolean()),
    catenate_numbers: t.Optional(t.Boolean()),
    catenate_words: t.Optional(t.Boolean()),
    generate_number_parts: t.Optional(t.Boolean()),
    generate_word_parts: t.Optional(t.Boolean()),
    preserve_original: t.Optional(CommonStringifiedBooleanSchema),
    protected_words: t.Optional(t.Array(t.String())),
    protected_words_path: t.Optional(t.String()),
    split_on_case_change: t.Optional(t.Boolean()),
    split_on_numerics: t.Optional(t.Boolean()),
    stem_english_possessive: t.Optional(t.Boolean()),
    type_table: t.Optional(t.Array(t.String())),
    type_table_path: t.Optional(t.String()),
  }),
])

export const CommonAnalysisTokenFilterDefinitionSchema = t.Union([
  CommonAnalysisAsciiFoldingTokenFilterSchema,
  CommonAnalysisCommonGramsTokenFilterSchema,
  CommonAnalysisConditionTokenFilterSchema,
  CommonAnalysisDelimitedPayloadTokenFilterSchema,
  CommonAnalysisEdgeNGramTokenFilterSchema,
  CommonAnalysisElisionTokenFilterSchema,
  CommonAnalysisFingerprintTokenFilterSchema,
  CommonAnalysisHunspellTokenFilterSchema,
  CommonAnalysisHyphenationDecompounderTokenFilterSchema,
  CommonAnalysisKeepTypesTokenFilterSchema,
  CommonAnalysisKeepWordsTokenFilterSchema,
  CommonAnalysisKeywordMarkerTokenFilterSchema,
  CommonAnalysisKStemTokenFilterSchema,
  CommonAnalysisLengthTokenFilterSchema,
  CommonAnalysisLimitTokenCountTokenFilterSchema,
  CommonAnalysisLowercaseTokenFilterSchema,
  CommonAnalysisMultiplexerTokenFilterSchema,
  CommonAnalysisNGramTokenFilterSchema,
  CommonAnalysisNoriPartOfSpeechTokenFilterSchema,
  CommonAnalysisPatternCaptureTokenFilterSchema,
  CommonAnalysisPatternReplaceTokenFilterSchema,
  CommonAnalysisPersianStemTokenFilterSchema,
  CommonAnalysisPorterStemTokenFilterSchema,
  CommonAnalysisPredicateTokenFilterSchema,
  CommonAnalysisRemoveDuplicatesTokenFilterSchema,
  CommonAnalysisReverseTokenFilterSchema,
  CommonAnalysisShingleTokenFilterSchema,
  CommonAnalysisSnowballTokenFilterSchema,
  CommonAnalysisStemmerOverrideTokenFilterSchema,
  CommonAnalysisStemmerTokenFilterSchema,
  CommonAnalysisStopTokenFilterSchema,
  CommonAnalysisSynonymGraphTokenFilterSchema,
  CommonAnalysisSynonymTokenFilterSchema,
  CommonAnalysisTrimTokenFilterSchema,
  CommonAnalysisTruncateTokenFilterSchema,
  CommonAnalysisUniqueTokenFilterSchema,
  CommonAnalysisUppercaseTokenFilterSchema,
  CommonAnalysisWordDelimiterGraphTokenFilterSchema,
  CommonAnalysisWordDelimiterTokenFilterSchema,
  CommonAnalysisKuromojiStemmerTokenFilterSchema,
  CommonAnalysisKuromojiReadingFormTokenFilterSchema,
  CommonAnalysisKuromojiPartOfSpeechTokenFilterSchema,
  CommonAnalysisIcuTokenizerSchema,
  CommonAnalysisIcuCollationTokenFilterSchema,
  CommonAnalysisIcuFoldingTokenFilterSchema,
  CommonAnalysisIcuNormalizationTokenFilterSchema,
  CommonAnalysisIcuTransformTokenFilterSchema,
  CommonAnalysisPhoneticTokenFilterSchema,
  CommonAnalysisDictionaryDecompounderTokenFilterSchema,
  CommonAnalysisSmartcnStopTokenFilterSchema,
])

export const CommonAnalysisTokenFilterSchema = t.Union([
  t.String({ title: 'name' }),
  CommonAnalysisTokenFilterDefinitionSchema,
])

export const CommonAnalysisUaxEmailUrlTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('uax_url_email'),
    max_token_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisWhitespaceTokenizerSchema = t.Intersect([
  CommonAnalysisTokenizerBaseSchema,
  t.Object({
    type: t.Literal('whitespace'),
    max_token_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
])

export const CommonAnalysisTokenizerDefinitionSchema = t.Union([
  CommonAnalysisCharGroupTokenizerSchema,
  CommonAnalysisEdgeNGramTokenizerSchema,
  CommonAnalysisKeywordTokenizerSchema,
  CommonAnalysisLetterTokenizerSchema,
  CommonAnalysisLowercaseTokenizerSchema,
  CommonAnalysisNGramTokenizerSchema,
  CommonAnalysisNoriTokenizerSchema,
  CommonAnalysisPathHierarchyTokenizerSchema,
  CommonAnalysisStandardTokenizerSchema,
  CommonAnalysisUaxEmailUrlTokenizerSchema,
  CommonAnalysisWhitespaceTokenizerSchema,
  CommonAnalysisKuromojiTokenizerSchema,
  CommonAnalysisPatternTokenizerSchema,
  CommonAnalysisSimplePatternTokenizerSchema,
  CommonAnalysisSimplePatternSplitTokenizerSchema,
  CommonAnalysisIcuTokenizerSchema,
  CommonAnalysisSmartcnTokenizerSchema,
])

export const CommonAnalysisTokenizerSchema = t.Union([
  t.String({ title: 'name' }),
  CommonAnalysisTokenizerDefinitionSchema,
])

export const IndicesCommonNumericFielddataFormatSchema = t.Union(
  [
    t.Literal('array', { description: 'Uses array format for field data.' }),
    t.Literal('disabled', { description: 'Disables field data.' }),
  ],
  { description: 'The format for numeric field data.' },
)

export const IndicesCommonNumericFielddataSchema = t.Object(
  { format: IndicesCommonNumericFielddataFormatSchema },
  { description: 'The configuration for numeric field data.' },
)

export const CommonMappingIndexOptionsSchema = t.UnionEnum(
  ['docs', 'freqs', 'offsets', 'positions'],
  { default: undefined },
)

export const CommonMappingTermVectorOptionSchema = t.UnionEnum(
  [
    'no',
    'with_offsets',
    'with_positions',
    'with_positions_offsets',
    'with_positions_offsets_payloads',
    'with_positions_payloads',
    'yes',
  ],
  { default: undefined },
)

export const IndicesCommonFielddataFrequencyFilterSchema = t.Object(
  {
    max: t.Number({ format: 'double', description: 'The maximum frequency threshold.' }),
    min: t.Number({ format: 'double', description: 'The minimum frequency threshold.' }),
    min_segment_size: t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum segment size to apply the filter.',
    }),
  },
  { description: 'The frequency filter configuration for field data.' },
)

export const CommonMappingTextIndexPrefixesSchema = t.Object({
  max_chars: t.Integer({ maximum: 9007199254740991 }),
  min_chars: t.Integer({ maximum: 9007199254740991 }),
})

export const CommonMappingSuggestContextSchema = t.Object({
  name: CommonNameSchema,
  path: t.Optional(CommonFieldSchema),
  type: t.String(),
  precision: t.Optional(t.Union([t.Number(), t.String()])),
})

export const CommonMappingGeoOrientationSchema = t.Union([
  t.UnionEnum(['left', 'LEFT', 'clockwise', 'cw'], { title: 'left', default: undefined }),
  t.UnionEnum(['right', 'RIGHT', 'counterclockwise', 'ccw'], {
    title: 'right',
    default: undefined,
  }),
])

export const CommonMappingGeoStrategySchema = t.UnionEnum(['recursive', 'term'], {
  default: undefined,
})

export const CommonMappingSemanticChunkingStrategySchema = t.Object({
  algorithm: t.String(),
  parameters: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const CommonMappingKnnVectorMethodSchema = t.Object({
  name: t.String(),
  space_type: t.Optional(t.String()),
  engine: t.Optional(t.String()),
  parameters: t.Optional(t.Record(t.String(), t.Unknown())),
})

export const CommonMappingSemanticDenseEmbeddingConfigSchema = t.Object({
  data_type: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  compression_level: t.Optional(t.String()),
  method: t.Optional(CommonMappingKnnVectorMethodSchema),
})

export const CommonMappingSemanticSparseEncodingConfigSchema = t.Object({
  prune_type: t.Optional(t.String()),
  prune_ratio: t.Optional(t.Number()),
})

export const CommonMappingSemanticPropertySchema = t.Object({
  type: t.Literal('semantic'),
  raw_field_type: t.Optional(t.String()),
  model_id: t.String(),
  search_model_id: t.Optional(t.String()),
  semantic_info_field_name: t.Optional(t.String()),
  chunking: t.Optional(
    t.Union([t.Boolean(), t.Array(CommonMappingSemanticChunkingStrategySchema)]),
  ),
  semantic_field_search_analyzer: t.Optional(t.String()),
  dense_embedding_config: t.Optional(CommonMappingSemanticDenseEmbeddingConfigSchema),
  sparse_encoding_config: t.Optional(CommonMappingSemanticSparseEncodingConfigSchema),
  skip_existing_embedding: t.Optional(t.Boolean({ default: false })),
})

export const CommonMappingDynamicMappingSchema = t.Union([
  t.UnionEnum(['false', 'strict', 'strict_allow_templates', 'true'], { default: undefined }),
  t.Boolean(),
])

const CommonMappingIcuCollationKeywordPropertyModule = t.Module({
  '_common.mapping___IcuCollationKeywordProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      type: t.Literal('icu_collation_keyword'),
      index: t.Optional(t.Boolean()),
      null_value: t.Optional(t.String()),
      alternate: t.Optional(CommonAnalysisIcuCollationAlternateSchema),
      case_level: t.Optional(t.Boolean()),
      case_first: t.Optional(CommonAnalysisIcuCollationCaseFirstSchema),
      decomposition: t.Optional(CommonAnalysisIcuCollationDecompositionSchema),
      hiragana_quaternary_mode: t.Optional(t.Boolean()),
      numeric: t.Optional(t.Boolean()),
      strength: t.Optional(CommonAnalysisIcuCollationStrengthSchema),
      variable_top: t.Optional(t.String()),
      country: t.Optional(t.String()),
      language: t.Optional(t.String()),
      variant: t.Optional(t.String()),
    }),
  ]),
  '_common.mapping___KnnVectorProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      type: t.Literal('knn_vector'),
      dimension: t.Integer({ maximum: 9007199254740991 }),
      space_type: t.Optional(t.String()),
      data_type: t.Optional(t.String()),
      mode: t.Optional(t.String()),
      compression_level: t.Optional(t.String()),
      method: t.Optional(CommonMappingKnnVectorMethodSchema),
      model_id: t.Optional(t.String()),
    }),
  ]),
  '_common.mapping___LongRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ type: t.Literal('long_range') }),
  ]),
  '_common.mapping___IpRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ type: t.Literal('ip_range') }),
  ]),
  '_common.mapping___IntegerRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ type: t.Literal('integer_range') }),
  ]),
  '_common.mapping___FloatRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ type: t.Literal('float_range') }),
  ]),
  '_common.mapping___DoubleRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ type: t.Literal('double_range') }),
  ]),
  '_common.mapping___RangePropertyBase': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      coerce: t.Optional(t.Boolean()),
      index: t.Optional(t.Boolean()),
    }),
  ]),
  '_common.mapping___DateRangeProperty': t.Intersect([
    t.Ref('_common.mapping___RangePropertyBase'),
    t.Object({ format: t.Optional(t.String()), type: t.Literal('date_range') }),
  ]),
  '_common.mapping___UnsignedLongNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({ type: t.Literal('unsigned_long'), null_value: t.Optional(CommonUlongSchema) }),
  ]),
  '_common.mapping___ShortNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({ type: t.Literal('short'), null_value: t.Optional(CommonShortSchema) }),
  ]),
  '_common.mapping___ScaledFloatNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({
      type: t.Literal('scaled_float'),
      null_value: t.Optional(t.Number({ format: 'double' })),
      scaling_factor: t.Optional(t.Number({ format: 'double' })),
    }),
  ]),
  '_common.mapping___LongNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({
      type: t.Literal('long'),
      null_value: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    }),
  ]),
  '_common.mapping___IntegerNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({
      type: t.Literal('integer'),
      null_value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ]),
  '_common.mapping___HalfFloatNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({
      type: t.Literal('half_float'),
      null_value: t.Optional(t.Number({ format: 'float' })),
    }),
  ]),
  '_common.mapping___FloatNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({ type: t.Literal('float'), null_value: t.Optional(t.Number({ format: 'float' })) }),
  ]),
  '_common.mapping___DoubleNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({ type: t.Literal('double'), null_value: t.Optional(t.Number({ format: 'double' })) }),
  ]),
  '_common.mapping___NumberPropertyBase': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      coerce: t.Optional(t.Boolean()),
      ignore_malformed: t.Optional(t.Boolean()),
      index: t.Optional(t.Boolean()),
    }),
  ]),
  '_common.mapping___ByteNumberProperty': t.Intersect([
    t.Ref('_common.mapping___NumberPropertyBase'),
    t.Object({ type: t.Literal('byte'), null_value: t.Optional(CommonByteSchema) }),
  ]),
  '_common.mapping___XyShapeProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      coerce: t.Optional(t.Boolean()),
      ignore_malformed: t.Optional(t.Boolean()),
      ignore_z_value: t.Optional(t.Boolean()),
      orientation: t.Optional(CommonMappingGeoOrientationSchema),
      type: t.Literal('xy_shape'),
    }),
  ]),
  '_common.mapping___XyPointProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      ignore_malformed: t.Optional(t.Boolean()),
      ignore_z_value: t.Optional(t.Boolean()),
      null_value: t.Optional(CommonXyLocationSchema),
      type: t.Literal('xy_point'),
    }),
  ]),
  '_common.mapping___GeoShapeProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      coerce: t.Optional(t.Boolean()),
      ignore_malformed: t.Optional(t.Boolean()),
      ignore_z_value: t.Optional(t.Boolean()),
      orientation: t.Optional(CommonMappingGeoOrientationSchema),
      strategy: t.Optional(CommonMappingGeoStrategySchema),
      distance_error_pct: t.Optional(t.Number({ format: 'double', deprecated: true })),
      type: t.Literal('geo_shape'),
    }),
  ]),
  '_common.mapping___GeoPointProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      ignore_malformed: t.Optional(t.Boolean()),
      ignore_z_value: t.Optional(t.Boolean()),
      null_value: t.Optional(CommonGeoLocationSchema),
      type: t.Literal('geo_point'),
    }),
  ]),
  '_common.mapping___TokenCountProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      analyzer: t.Optional(t.String()),
      boost: t.Optional(t.Number({ format: 'double' })),
      index: t.Optional(t.Boolean()),
      null_value: t.Optional(t.Number({ format: 'double' })),
      enable_position_increments: t.Optional(t.Boolean()),
      type: t.Literal('token_count'),
    }),
  ]),
  '_common.mapping___Murmur3HashProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({ type: t.Literal('murmur3') }),
  ]),
  '_common.mapping___IpProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      index: t.Optional(t.Boolean()),
      ignore_malformed: t.Optional(t.Boolean()),
      null_value: t.Optional(t.String()),
      type: t.Literal('ip'),
    }),
  ]),
  '_common.mapping___HistogramProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ ignore_malformed: t.Optional(t.Boolean()), type: t.Literal('histogram') }),
  ]),
  '_common.mapping___FieldAliasProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ path: t.Optional(CommonFieldSchema), type: t.Literal('alias') }),
  ]),
  '_common.mapping___ConstantKeywordProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ value: t.Optional(t.Unknown()), type: t.Literal('constant_keyword') }),
  ]),
  '_common.mapping___CompletionProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      analyzer: t.Optional(t.String()),
      contexts: t.Optional(t.Array(CommonMappingSuggestContextSchema)),
      max_input_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      preserve_position_increments: t.Optional(t.Boolean()),
      preserve_separators: t.Optional(t.Boolean()),
      search_analyzer: t.Optional(t.String()),
      type: t.Literal('completion'),
    }),
  ]),
  '_common.mapping___ObjectProperty': t.Intersect([
    t.Ref('_common.mapping___CorePropertyBase'),
    t.Object({ enabled: t.Optional(t.Boolean()), type: t.Optional(t.Literal('object')) }),
  ]),
  '_common.mapping___NestedProperty': t.Intersect([
    t.Ref('_common.mapping___CorePropertyBase'),
    t.Object({
      enabled: t.Optional(t.Boolean()),
      include_in_parent: t.Optional(t.Boolean()),
      include_in_root: t.Optional(t.Boolean()),
      type: t.Literal('nested'),
    }),
  ]),
  '_common.mapping___FlatObjectProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({
      searchable: t.Optional(t.Boolean()),
      aggregatable: t.Optional(t.Boolean()),
      type: t.Literal('flat_object'),
    }),
  ]),
  '_common.mapping___DateProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      fielddata: t.Optional(IndicesCommonNumericFielddataSchema),
      format: t.Optional(t.String()),
      ignore_malformed: t.Optional(t.Boolean()),
      index: t.Optional(t.Boolean()),
      null_value: t.Optional(CommonDateTimeSchema),
      precision_step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      locale: t.Optional(t.String()),
      type: t.Literal('date'),
    }),
  ]),
  '_common.mapping___DateNanosProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      format: t.Optional(t.String()),
      ignore_malformed: t.Optional(t.Boolean()),
      index: t.Optional(t.Boolean()),
      null_value: t.Optional(CommonDateTimeSchema),
      precision_step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      type: t.Literal('date_nanos'),
    }),
  ]),
  '_common.mapping___WildcardProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      type: t.Literal('wildcard'),
      null_value: t.Optional(t.String()),
      normalizer: t.Optional(t.String()),
    }),
  ]),
  '_common.mapping___VersionProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({ type: t.Literal('version') }),
  ]),
  '_common.mapping___TextProperty': t.Intersect([
    t.Ref('_common.mapping___CorePropertyBase'),
    t.Object({
      analyzer: t.Optional(t.String()),
      boost: t.Optional(t.Number({ format: 'double' })),
      eager_global_ordinals: t.Optional(t.Boolean()),
      fielddata: t.Optional(t.Boolean()),
      fielddata_frequency_filter: t.Optional(IndicesCommonFielddataFrequencyFilterSchema),
      index: t.Optional(t.Boolean()),
      index_options: t.Optional(CommonMappingIndexOptionsSchema),
      index_phrases: t.Optional(t.Boolean()),
      index_prefixes: t.Optional(CommonMappingTextIndexPrefixesSchema),
      norms: t.Optional(t.Boolean()),
      position_increment_gap: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      search_analyzer: t.Optional(t.String()),
      search_quote_analyzer: t.Optional(t.String()),
      term_vector: t.Optional(CommonMappingTermVectorOptionSchema),
      type: t.Literal('text'),
    }),
  ]),
  '_common.mapping___SearchAsYouTypeProperty': t.Intersect([
    t.Ref('_common.mapping___CorePropertyBase'),
    t.Object({
      analyzer: t.Optional(t.String()),
      index: t.Optional(t.Boolean()),
      index_options: t.Optional(CommonMappingIndexOptionsSchema),
      max_shingle_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      norms: t.Optional(t.Boolean()),
      search_analyzer: t.Optional(t.String()),
      search_quote_analyzer: t.Optional(t.String()),
      term_vector: t.Optional(CommonMappingTermVectorOptionSchema),
      type: t.Literal('search_as_you_type'),
    }),
  ]),
  '_common.mapping___RankFeaturesProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ type: t.Literal('rank_features') }),
  ]),
  '_common.mapping___RankFeatureProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ positive_score_impact: t.Optional(t.Boolean()), type: t.Literal('rank_feature') }),
  ]),
  '_common.mapping___PercolatorProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({ type: t.Literal('percolator') }),
  ]),
  '_common.mapping___MatchOnlyTextProperty': t.Object({
    type: t.Literal('match_only_text'),
    fields: t.Optional(
      t.Record(t.String(), t.Ref('_common.mapping___Property'), {
        description:
          'Multi-fields allow the same string value to be indexed in multiple ways for different purposes, such as one\nfield for search and a multi-field for sorting and aggregations, or the same string value analyzed by different analyzers.',
      }),
    ),
    meta: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Metadata about the field.' }),
    ),
    copy_to: t.Optional(CommonFieldsSchema),
  }),
  '_common.mapping___KeywordProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      eager_global_ordinals: t.Optional(t.Boolean()),
      index: t.Optional(t.Boolean()),
      index_options: t.Optional(CommonMappingIndexOptionsSchema),
      normalizer: t.Optional(t.String()),
      norms: t.Optional(t.Boolean()),
      null_value: t.Optional(t.String()),
      split_queries_on_whitespace: t.Optional(t.Boolean()),
      type: t.Literal('keyword'),
    }),
  ]),
  '_common.mapping___JoinProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({
      relations: t.Optional(
        t.Record(
          t.String(),
          t.Union([CommonRelationNameSchema, t.Array(CommonRelationNameSchema)]),
        ),
      ),
      eager_global_ordinals: t.Optional(t.Boolean()),
      type: t.Literal('join'),
    }),
  ]),
  '_common.mapping___BooleanProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({
      boost: t.Optional(t.Number({ format: 'double' })),
      fielddata: t.Optional(IndicesCommonNumericFielddataSchema),
      index: t.Optional(t.Boolean()),
      null_value: t.Optional(t.Boolean()),
      type: t.Literal('boolean'),
    }),
  ]),
  '_common.mapping___CorePropertyBase': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({
      copy_to: t.Optional(CommonFieldsSchema),
      similarity: t.Optional(t.String()),
      store: t.Optional(t.Boolean()),
    }),
  ]),
  '_common.mapping___DocValuesPropertyBase': t.Intersect([
    t.Ref('_common.mapping___CorePropertyBase'),
    t.Object({ doc_values: t.Optional(t.Boolean()) }),
  ]),
  '_common.mapping___BinaryProperty': t.Intersect([
    t.Ref('_common.mapping___DocValuesPropertyBase'),
    t.Object({ type: t.Literal('binary') }),
  ]),
  '_common.mapping___Property': t.Union([
    t.Ref('_common.mapping___BinaryProperty'),
    t.Ref('_common.mapping___BooleanProperty'),
    t.Ref('_common.mapping___JoinProperty'),
    t.Ref('_common.mapping___KeywordProperty'),
    t.Ref('_common.mapping___MatchOnlyTextProperty'),
    t.Ref('_common.mapping___PercolatorProperty'),
    t.Ref('_common.mapping___RankFeatureProperty'),
    t.Ref('_common.mapping___RankFeaturesProperty'),
    t.Ref('_common.mapping___SearchAsYouTypeProperty'),
    t.Ref('_common.mapping___TextProperty'),
    t.Ref('_common.mapping___VersionProperty'),
    t.Ref('_common.mapping___WildcardProperty'),
    t.Ref('_common.mapping___DateNanosProperty'),
    t.Ref('_common.mapping___DateProperty'),
    t.Ref('_common.mapping___AggregateMetricDoubleProperty'),
    t.Ref('_common.mapping___FlatObjectProperty'),
    t.Ref('_common.mapping___NestedProperty'),
    t.Ref('_common.mapping___ObjectProperty'),
    t.Ref('_common.mapping___CompletionProperty'),
    t.Ref('_common.mapping___ConstantKeywordProperty'),
    t.Ref('_common.mapping___FieldAliasProperty'),
    t.Ref('_common.mapping___HistogramProperty'),
    t.Ref('_common.mapping___IpProperty'),
    t.Ref('_common.mapping___Murmur3HashProperty'),
    t.Ref('_common.mapping___TokenCountProperty'),
    t.Ref('_common.mapping___GeoPointProperty'),
    t.Ref('_common.mapping___GeoShapeProperty'),
    t.Ref('_common.mapping___XyPointProperty'),
    t.Ref('_common.mapping___XyShapeProperty'),
    t.Ref('_common.mapping___ByteNumberProperty'),
    t.Ref('_common.mapping___DoubleNumberProperty'),
    t.Ref('_common.mapping___FloatNumberProperty'),
    t.Ref('_common.mapping___HalfFloatNumberProperty'),
    t.Ref('_common.mapping___IntegerNumberProperty'),
    t.Ref('_common.mapping___LongNumberProperty'),
    t.Ref('_common.mapping___ScaledFloatNumberProperty'),
    CommonMappingSemanticPropertySchema,
    t.Ref('_common.mapping___ShortNumberProperty'),
    t.Ref('_common.mapping___UnsignedLongNumberProperty'),
    t.Ref('_common.mapping___DateRangeProperty'),
    t.Ref('_common.mapping___DoubleRangeProperty'),
    t.Ref('_common.mapping___FloatRangeProperty'),
    t.Ref('_common.mapping___IntegerRangeProperty'),
    t.Ref('_common.mapping___IpRangeProperty'),
    t.Ref('_common.mapping___LongRangeProperty'),
    t.Ref('_common.mapping___KnnVectorProperty'),
    t.Ref('_common.mapping___IcuCollationKeywordProperty'),
  ]),
  '_common.mapping___PropertyBase': t.Object({
    meta: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Metadata about the field.' }),
    ),
    properties: t.Optional(t.Record(t.String(), t.Ref('_common.mapping___Property'))),
    ignore_above: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    dynamic: t.Optional(CommonMappingDynamicMappingSchema),
    fields: t.Optional(t.Record(t.String(), t.Ref('_common.mapping___Property'))),
  }),
  '_common.mapping___AggregateMetricDoubleProperty': t.Intersect([
    t.Ref('_common.mapping___PropertyBase'),
    t.Object({
      type: t.Literal('aggregate_metric_double'),
      default_metric: t.String(),
      metrics: t.Array(t.String()),
    }),
  ]),
})

export const CommonMappingIcuCollationKeywordPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import(
    '_common.mapping___IcuCollationKeywordProperty',
  )

export const CommonMappingKnnVectorPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___KnnVectorProperty')

export const CommonMappingLongRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___LongRangeProperty')

export const CommonMappingIpRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___IpRangeProperty')

export const CommonMappingIntegerRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___IntegerRangeProperty')

export const CommonMappingFloatRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___FloatRangeProperty')

export const CommonMappingDoubleRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DoubleRangeProperty')

export const CommonMappingRangePropertyBaseSchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___RangePropertyBase')

export const CommonMappingDateRangePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DateRangeProperty')

export const CommonMappingUnsignedLongNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import(
    '_common.mapping___UnsignedLongNumberProperty',
  )

export const CommonMappingShortNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___ShortNumberProperty')

export const CommonMappingScaledFloatNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import(
    '_common.mapping___ScaledFloatNumberProperty',
  )

export const CommonMappingLongNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___LongNumberProperty')

export const CommonMappingIntegerNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___IntegerNumberProperty')

export const CommonMappingHalfFloatNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___HalfFloatNumberProperty')

export const CommonMappingFloatNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___FloatNumberProperty')

export const CommonMappingDoubleNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DoubleNumberProperty')

export const CommonMappingNumberPropertyBaseSchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___NumberPropertyBase')

export const CommonMappingByteNumberPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___ByteNumberProperty')

export const CommonMappingXyShapePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___XyShapeProperty')

export const CommonMappingXyPointPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___XyPointProperty')

export const CommonMappingGeoShapePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___GeoShapeProperty')

export const CommonMappingGeoPointPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___GeoPointProperty')

export const CommonMappingTokenCountPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___TokenCountProperty')

export const CommonMappingMurmur3HashPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___Murmur3HashProperty')

export const CommonMappingIpPropertySchema = CommonMappingIcuCollationKeywordPropertyModule.Import(
  '_common.mapping___IpProperty',
)

export const CommonMappingHistogramPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___HistogramProperty')

export const CommonMappingFieldAliasPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___FieldAliasProperty')

export const CommonMappingConstantKeywordPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___ConstantKeywordProperty')

export const CommonMappingCompletionPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___CompletionProperty')

export const CommonMappingObjectPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___ObjectProperty')

export const CommonMappingNestedPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___NestedProperty')

export const CommonMappingFlatObjectPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___FlatObjectProperty')

export const CommonMappingDatePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DateProperty')

export const CommonMappingDateNanosPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DateNanosProperty')

export const CommonMappingWildcardPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___WildcardProperty')

export const CommonMappingVersionPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___VersionProperty')

export const CommonMappingTextPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___TextProperty')

export const CommonMappingSearchAsYouTypePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___SearchAsYouTypeProperty')

export const CommonMappingRankFeaturesPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___RankFeaturesProperty')

export const CommonMappingRankFeaturePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___RankFeatureProperty')

export const CommonMappingPercolatorPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___PercolatorProperty')

export const CommonMappingMatchOnlyTextPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___MatchOnlyTextProperty')

export const CommonMappingKeywordPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___KeywordProperty')

export const CommonMappingJoinPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___JoinProperty')

export const CommonMappingBooleanPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___BooleanProperty')

export const CommonMappingCorePropertyBaseSchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___CorePropertyBase')

export const CommonMappingDocValuesPropertyBaseSchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___DocValuesPropertyBase')

export const CommonMappingBinaryPropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___BinaryProperty')

export const CommonMappingPropertySchema = CommonMappingIcuCollationKeywordPropertyModule.Import(
  '_common.mapping___Property',
)

export const CommonMappingPropertyBaseSchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import('_common.mapping___PropertyBase')

export const CommonMappingAggregateMetricDoublePropertySchema =
  CommonMappingIcuCollationKeywordPropertyModule.Import(
    '_common.mapping___AggregateMetricDoubleProperty',
  )

export const CommonMappingAllFieldSchema = t.Object({
  analyzer: t.String(),
  enabled: t.Boolean(),
  omit_norms: t.Boolean(),
  search_analyzer: t.String(),
  similarity: t.String(),
  store: t.Boolean(),
  store_term_vector_offsets: t.Boolean(),
  store_term_vector_payloads: t.Boolean(),
  store_term_vector_positions: t.Boolean(),
  store_term_vectors: t.Boolean(),
})

export const CommonMappingDataStreamTimestampSchema = t.Object({ enabled: t.Boolean() })

export const CommonMappingMatchTypeSchema = t.UnionEnum(['regex', 'simple'], { default: undefined })

export const CommonMappingDynamicTemplateSchema = t.Object({
  mapping: t.Optional(CommonMappingPropertySchema),
  match: t.Optional(t.String()),
  match_mapping_type: t.Optional(t.String()),
  match_pattern: t.Optional(CommonMappingMatchTypeSchema),
  path_match: t.Optional(t.String()),
  path_unmatch: t.Optional(t.String()),
  unmatch: t.Optional(t.String()),
})

export const CommonMappingFieldMappingSchema = t.Object({
  full_name: t.String(),
  mapping: t.Record(t.String(), CommonMappingPropertySchema, {
    minProperties: 1,
    maxProperties: 1,
  }),
})

export const CommonMappingFieldNamesFieldSchema = t.Object({ enabled: t.Boolean() })

export const CommonMappingIndexFieldSchema = t.Object({ enabled: t.Boolean() })

export const CommonMappingRoutingFieldSchema = t.Object({ required: t.Boolean() })

export const CommonMappingSizeFieldSchema = t.Object({ enabled: t.Boolean() })

export const CommonMappingSourceFieldSchema = t.Object({
  compress: t.Optional(t.Boolean()),
  compress_threshold: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  excludes: t.Optional(t.Array(t.String())),
  includes: t.Optional(t.Array(t.String())),
})

export const CommonMappingTypeMappingSchema = t.Object({
  all_field: t.Optional(CommonMappingAllFieldSchema),
  date_detection: t.Optional(t.Boolean()),
  dynamic: t.Optional(CommonMappingDynamicMappingSchema),
  dynamic_date_formats: t.Optional(t.Array(t.String())),
  dynamic_templates: t.Optional(t.Array(t.Record(t.String(), CommonMappingDynamicTemplateSchema))),
  _field_names: t.Optional(CommonMappingFieldNamesFieldSchema),
  index_field: t.Optional(CommonMappingIndexFieldSchema),
  _meta: t.Optional(CommonMetadataSchema),
  numeric_detection: t.Optional(t.Boolean()),
  properties: t.Optional(t.Record(t.String(), CommonMappingPropertySchema)),
  _routing: t.Optional(CommonMappingRoutingFieldSchema),
  _size: t.Optional(CommonMappingSizeFieldSchema),
  _source: t.Optional(CommonMappingSourceFieldSchema),
  enabled: t.Optional(t.Boolean()),
  _data_stream_timestamp: t.Optional(CommonMappingDataStreamTimestampSchema),
})

export const CoreBulkResponseItemSchema = t.Object({
  _type: t.Optional(t.String({ description: 'The document type.' })),
  _id: t.Optional(t.String({ description: 'The document ID associated with the operation.' })),
  _index: t.String({
    description:
      'The name of the index associated with the operation.\nIf the operation targets a data stream, this is the backing index into which the document was written.',
  }),
  status: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'HTTP status code returned for the operation.',
  }),
  error: t.Optional(CommonErrorCauseSchema),
  _primary_term: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The primary term assigned to the document for the operation.',
    }),
  ),
  result: t.Optional(
    t.String({
      description:
        'Result of the operation.\nSuccessful values are `created`, `deleted`, and `updated`.',
    }),
  ),
  _seq_no: t.Optional(CommonSequenceNumberSchema),
  _shards: t.Optional(CommonShardInfoSchema),
  _version: t.Optional(CommonVersionNumberSchema),
  forced_refresh: t.Optional(t.Boolean()),
  get: t.Optional(CommonInlineGetDictUserDefinedSchema),
})

export const CoreBulkItemSchema = t.Object(
  {
    index: t.Optional(CoreBulkResponseItemSchema),
    create: t.Optional(CoreBulkResponseItemSchema),
    update: t.Optional(CoreBulkResponseItemSchema),
    delete: t.Optional(CoreBulkResponseItemSchema),
  },
  { minProperties: 1, maxProperties: 1 },
)

export const CoreBulkBulkResponseSchema = t.Object({
  errors: t.Boolean(),
  items: t.Array(CoreBulkItemSchema),
  took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ingest_took: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CoreBulkOperationBaseSchema = t.Object({
  _id: t.Optional(CommonIdSchema),
  _index: t.Optional(CommonIndexNameSchema),
  routing: t.Optional(CommonRoutingSchema),
})

export const CoreBulkWriteOperationSchema = t.Intersect([
  CoreBulkOperationBaseSchema,
  t.Object({
    pipeline: t.Optional(
      t.String({
        description:
          'The pipeline ID for preprocessing documents.\nWhen the index has a default ingest pipeline specified, then setting the value to `_none` disables the default ingest pipeline for this request.\nWhen a final pipeline is configured, that pipeline will always run, regardless of the value of this parameter.',
      }),
    ),
    require_alias: t.Optional(
      t.Boolean({
        description:
          'When `true`, require that all actions target an index alias rather than an index. Default is `false`.',
      }),
    ),
  }),
])

export const CoreBulkCreateOperationSchema = CoreBulkWriteOperationSchema

export const CoreBulkDeleteOperationSchema = t.Intersect([
  CoreBulkOperationBaseSchema,
  t.Object({
    if_primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    if_seq_no: t.Optional(CommonSequenceNumberSchema),
    version: t.Optional(CommonVersionNumberSchema),
    version_type: t.Optional(CommonVersionTypeSchema),
  }),
])

export const CoreBulkIndexOperationSchema = t.Intersect([
  CoreBulkWriteOperationSchema,
  t.Object({
    if_primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    if_seq_no: t.Optional(CommonSequenceNumberSchema),
    op_type: t.Optional(CommonOpTypeSchema),
    version: t.Optional(CommonVersionNumberSchema),
    version_type: t.Optional(CommonVersionTypeSchema),
  }),
])

export const CoreBulkUpdateOperationSchema = t.Intersect([
  CoreBulkOperationBaseSchema,
  t.Object({
    if_primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    if_seq_no: t.Optional(CommonSequenceNumberSchema),
    require_alias: t.Optional(
      t.Boolean({ description: "When `true`, the request's actions must target an index alias." }),
    ),
    retry_on_conflict: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
])

export const CoreBulkOperationContainerSchema = t.Object(
  {
    index: t.Optional(CoreBulkIndexOperationSchema),
    create: t.Optional(CoreBulkWriteOperationSchema),
    update: t.Optional(CoreBulkUpdateOperationSchema),
    delete: t.Optional(CoreBulkDeleteOperationSchema),
  },
  { minProperties: 1, maxProperties: 1 },
)

export const CoreBulkUpdateActionSchema = t.Object({
  detect_noop: t.Optional(
    t.Boolean({
      description:
        'When `false` disables the setting `result` in the response\nto `noop` if no change to the document occurred.',
    }),
  ),
  doc: t.Optional(t.Object({}, { description: 'A partial update to an existing document.' })),
  doc_as_upsert: t.Optional(
    t.Boolean({ description: 'When `true`, uses the contents of `doc` as the value of `upsert`.' }),
  ),
  if_seq_no: t.Optional(CommonSequenceNumberSchema),
  if_primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  script: t.Optional(CommonScriptSchema),
  scripted_upsert: t.Optional(
    t.Boolean({
      description: 'When `true`, executes the script whether or not the document exists.',
    }),
  ),
  _source: t.Optional(CoreSearchSourceConfigSchema),
  upsert: t.Optional(
    t.Object(
      {},
      {
        description:
          'If the document does not already exist, the contents of `upsert` are inserted as a\nnew document. If the document exists, the `script` is executed.',
      },
    ),
  ),
})

export const CoreFieldCapsFieldCapabilitySchema = t.Object({
  aggregatable: t.Boolean({ description: 'Whether this field can be aggregated on all indexes.' }),
  indices: t.Optional(CommonIndicesSchema),
  meta: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  non_aggregatable_indices: t.Optional(CommonIndicesSchema),
  non_searchable_indices: t.Optional(CommonIndicesSchema),
  searchable: t.Boolean({
    description: 'Whether this field is indexed for search on all indexes.',
  }),
  type: t.String(),
  metadata_field: t.Optional(
    t.Boolean({ description: 'Whether this field is registered as a metadata field.' }),
  ),
})

export const CoreGetScriptContextContextMethodParamSchema = t.Object({
  name: CommonNameSchema,
  type: t.String(),
})

export const CoreGetScriptContextContextMethodSchema = t.Object({
  name: CommonNameSchema,
  return_type: t.String(),
  params: t.Array(CoreGetScriptContextContextMethodParamSchema),
})

export const CoreGetScriptContextContextSchema = t.Object({
  methods: t.Array(CoreGetScriptContextContextMethodSchema),
  name: CommonNameSchema,
})

export const CoreGetScriptLanguagesLanguageContextSchema = t.Object({
  contexts: t.Array(t.String()),
  language: CommonScriptLanguageSchema,
})

export const CoreGetGetResultBaseSchema = t.Object({
  _type: t.Optional(CommonTypeSchema),
  _index: CommonIndexNameSchema,
  fields: t.Optional(t.Object({})),
  found: t.Boolean(),
  _id: CommonIdSchema,
  _primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  _routing: t.Optional(t.String()),
  _seq_no: t.Optional(CommonSequenceNumberSchema),
  _source: t.Optional(CommonTDocumentSchema),
  _version: t.Optional(CommonVersionNumberSchema),
})

export const CoreGetGetResultSchema = t.Intersect([
  CoreGetGetResultBaseSchema,
  t.Object({ _source: t.Optional(CommonTDocumentSchema) }),
])

export const CoreMgetMultiGetErrorSchema = t.Object({
  error: CommonErrorCauseSchema,
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
})

export const CoreMgetOperationSchema = t.Object({
  _id: CommonIdSchema,
  _index: t.Optional(CommonIndexNameSchema),
  routing: t.Optional(CommonRoutingSchema),
  _source: t.Optional(CoreSearchSourceConfigSchema),
  stored_fields: t.Optional(CommonFieldsSchema),
  version: t.Optional(CommonVersionNumberSchema),
  version_type: t.Optional(CommonVersionTypeSchema),
})

export const CoreMgetResponseItemSchema = t.Union([
  CoreGetGetResultSchema,
  CoreMgetMultiGetErrorSchema,
])

export const CoreMsearchMultisearchHeaderSchema = t.Object({
  allow_no_indices: t.Optional(t.Boolean()),
  expand_wildcards: t.Optional(CommonExpandWildcardsSchema),
  ignore_unavailable: t.Optional(t.Boolean()),
  index: t.Optional(CommonIndicesSchema),
  preference: t.Optional(t.String()),
  request_cache: t.Optional(t.Boolean()),
  routing: t.Optional(CommonRoutingSchema),
  search_type: t.Optional(CommonSearchTypeSchema),
  ccs_minimize_roundtrips: t.Optional(t.Boolean()),
  allow_partial_search_results: t.Optional(t.Boolean()),
  ignore_throttled: t.Optional(t.Boolean()),
})

export const CoreMsearchTemplateTemplateConfigSchema = t.Object({
  explain: t.Optional(
    t.Boolean({
      description:
        'When `true`, returns detailed information about score calculation as part of each hit.',
    }),
  ),
  id: t.Optional(CommonIdSchema),
  params: t.Optional(
    t.Record(t.String(), t.Union([t.String(), t.Object({})]), {
      description:
        'The key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
    }),
  ),
  profile: t.Optional(
    t.Boolean({ description: 'When `true`, provides a profile for the query execution.' }),
  ),
  source: t.Optional(
    t.String({
      description:
        'An inline search template that supports the same parameters as the Search API\nrequest body and Mustache variables. If no `id` is specified, this\nparameter is required.',
    }),
  ),
})

export const CoreMsearchTemplateRequestItemSchema = t.Union([
  CoreMsearchMultisearchHeaderSchema,
  CoreMsearchTemplateTemplateConfigSchema,
])

export const CoreSearchScoreModeSchema = t.UnionEnum(['avg', 'max', 'min', 'multiply', 'total'], {
  default: undefined,
})

export const CoreSearchRescoreQuerySchema = t.Object({
  rescore_query: CommonQueryDslQueryContainerSchema,
  query_weight: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The relative importance of the original query as compared to the rescore query.',
    }),
  ),
  rescore_query_weight: t.Optional(
    t.Number({
      format: 'float',
      description:
        'The relative importance of the rescore query as compared to the original query.',
    }),
  ),
  score_mode: t.Optional(CoreSearchScoreModeSchema),
})

export const CoreSearchRescoreSchema = t.Object({
  query: CoreSearchRescoreQuerySchema,
  window_size: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CoreSearchTrackHitsSchema = t.Union(
  [
    t.Boolean({ title: 'enabled' }),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
  ],
  {
    description:
      'The number of hits matching the query. When `true`, the exact\nnumber of hits is returned at the cost of some performance. When `false`, the\nresponse does not include the total number of hits matching the query.\nDefault is `10,000` hits.',
  },
)

export const CoreSearchPointInTimeReferenceSchema = t.Object({
  id: CommonIdSchema,
  keep_alive: t.Optional(CommonDurationSchema),
})

export const CoreSearchSuggesterBaseSchema = t.Object({
  analyzer: t.Optional(t.String()),
  field: t.String(),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreSearchContextSchema = t.Union(
  [t.String({ title: 'category' }), CommonGeoLocationSchema],
  {
    description:
      "Text or location that we want similar documents for or a lookup to a document's field for the text.",
  },
)

export const CoreSearchCompletionContextSchema = t.Union([
  CoreSearchContextSchema,
  t.Object({
    boost: t.Optional(t.Number({ format: 'double' })),
    context: CoreSearchContextSchema,
    neighbours: t.Optional(t.Array(CommonGeoHashPrecisionSchema)),
    precision: t.Optional(CommonGeoHashPrecisionSchema),
    prefix: t.Optional(t.Boolean()),
  }),
])

export const CoreSearchSuggestFuzzinessSchema = t.Object({
  fuzziness: t.String(),
  min_length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  prefix_length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  transpositions: t.Boolean(),
  unicode_aware: t.Boolean(),
})

export const CoreSearchCompletionSuggesterSchema = t.Intersect([
  CoreSearchSuggesterBaseSchema,
  t.Object({
    contexts: t.Optional(t.Record(t.String(), t.Array(CoreSearchCompletionContextSchema))),
    fuzzy: t.Optional(CoreSearchSuggestFuzzinessSchema),
    regex: t.Optional(t.String()),
    skip_duplicates: t.Optional(t.Boolean()),
  }),
])

export const CoreSearchPhraseSuggestCollateQuerySchema = t.Object({
  id: t.Optional(t.String()),
  source: t.Optional(t.String()),
})

export const CoreSearchPhraseSuggestCollateSchema = t.Object({
  params: t.Optional(t.Object({})),
  prune: t.Optional(t.Boolean()),
  query: CoreSearchPhraseSuggestCollateQuerySchema,
})

export const CoreSearchDirectGeneratorSchema = t.Object({
  field: t.String(),
  max_edits: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  max_inspections: t.Optional(t.Number({ format: 'float' })),
  max_term_freq: t.Optional(t.Number({ format: 'float' })),
  min_doc_freq: t.Optional(t.Number({ format: 'float' })),
  min_word_length: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  post_filter: t.Optional(t.String()),
  pre_filter: t.Optional(t.String()),
  prefix_length: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  suggest_mode: t.Optional(CommonSuggestModeSchema),
})

export const CoreSearchPhraseSuggestHighlightSchema = t.Object({
  post_tag: t.String(),
  pre_tag: t.String(),
})

export const CoreSearchLaplaceSmoothingModelSchema = t.Object({
  alpha: t.Number({ format: 'double' }),
})

export const CoreSearchLinearInterpolationSmoothingModelSchema = t.Object({
  bigram_lambda: t.Number({ format: 'double' }),
  trigram_lambda: t.Number({ format: 'double' }),
  unigram_lambda: t.Number({ format: 'double' }),
})

export const CoreSearchStupidBackoffSmoothingModelSchema = t.Object({
  discount: t.Number({ format: 'double' }),
})

export const CoreSearchSmoothingModelSchema = t.Object(
  {
    laplace: t.Optional(CoreSearchLaplaceSmoothingModelSchema),
    linear_interpolation: t.Optional(CoreSearchLinearInterpolationSmoothingModelSchema),
    stupid_backoff: t.Optional(CoreSearchStupidBackoffSmoothingModelSchema),
  },
  { minProperties: 1, maxProperties: 1 },
)

export const CoreSearchPhraseSuggesterSchema = t.Intersect([
  CoreSearchSuggesterBaseSchema,
  t.Object({
    collate: t.Optional(CoreSearchPhraseSuggestCollateSchema),
    confidence: t.Optional(t.Number({ format: 'double' })),
    direct_generator: t.Optional(t.Array(CoreSearchDirectGeneratorSchema)),
    force_unigrams: t.Optional(t.Boolean()),
    gram_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    highlight: t.Optional(CoreSearchPhraseSuggestHighlightSchema),
    max_errors: t.Optional(t.Number({ format: 'double' })),
    real_word_error_likelihood: t.Optional(t.Number({ format: 'double' })),
    separator: t.Optional(t.String()),
    shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    smoothing: t.Optional(CoreSearchSmoothingModelSchema),
    text: t.Optional(t.String()),
    token_limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
])

export const CoreSearchSuggestSortSchema = t.UnionEnum(['frequency', 'score'], {
  default: undefined,
})

export const CoreSearchStringDistanceSchema = t.UnionEnum(
  ['damerau_levenshtein', 'internal', 'jaro_winkler', 'levenshtein', 'ngram'],
  { default: undefined },
)

export const CoreSearchTermSuggesterSchema = t.Intersect([
  CoreSearchSuggesterBaseSchema,
  t.Object({
    lowercase_terms: t.Optional(t.Boolean()),
    max_edits: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_inspections: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    max_term_freq: t.Optional(t.Number({ format: 'float' })),
    min_doc_freq: t.Optional(t.Number({ format: 'float' })),
    min_word_length: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    prefix_length: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    shard_size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sort: t.Optional(CoreSearchSuggestSortSchema),
    string_distance: t.Optional(CoreSearchStringDistanceSchema),
    suggest_mode: t.Optional(CommonSuggestModeSchema),
    text: t.Optional(t.String()),
  }),
])

export const CoreSearchFieldSuggesterSchema = t.Intersect([
  t.Object({
    prefix: t.Optional(t.String()),
    regex: t.Optional(t.String()),
    text: t.Optional(t.String()),
  }),
  t.Object(
    {
      completion: t.Optional(CoreSearchCompletionSuggesterSchema),
      phrase: t.Optional(CoreSearchPhraseSuggesterSchema),
      term: t.Optional(CoreSearchTermSuggesterSchema),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
])

export const CoreSearchSuggesterSchema = t.Object(
  {
    text: t.Optional(
      t.String({
        description:
          'The global suggest text, which avoids repetition when the same text is used in several suggesters.',
      }),
    ),
  },
  { additionalProperties: CoreSearchFieldSuggesterSchema },
)

export const CoreMsearchMultisearchBodySchema = t.Object({
  aggregations: t.Optional(t.Record(t.String(), CommonAggregationsAggregationContainerSchema)),
  collapse: t.Optional(CoreSearchFieldCollapseSchema),
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  explain: t.Optional(
    t.Boolean({
      description:
        'When `true`, returns detailed information about score computation as part of a hit.',
    }),
  ),
  ext: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'The configuration of search extensions defined by OpenSearch plugins.',
    }),
  ),
  stored_fields: t.Optional(CommonFieldsSchema),
  docvalue_fields: t.Optional(
    t.Array(CommonQueryDslFieldAndFormatSchema, {
      description:
        'An array of wildcard (*) patterns. The request returns document values for field\nnames matching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  knn: t.Optional(
    t.Union([CommonQueryDslKnnQuerySchema, t.Array(CommonQueryDslKnnQuerySchema)], {
      description: 'Defines the approximate k-NN search to run.',
    }),
  ),
  from: t.Optional(
    t.Number({
      description:
        'The starting document offset. By default, you cannot page through more than 10,000\nhits using the `from` and `size` parameters. To page through more than 10,000 hits, use the\n`search_after` parameter.',
    }),
  ),
  highlight: t.Optional(CoreSearchHighlightSchema),
  indices_boost: t.Optional(
    t.Array(t.Record(t.String(), t.Number()), {
      description: 'Boosts the `_score` of documents from the specified indexes.',
    }),
  ),
  min_score: t.Optional(
    t.Number({
      description:
        'The minimum `_score` for document matching. Documents with a lower `_score` than the minimum\nare not included in the search results.',
    }),
  ),
  post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
  profile: t.Optional(t.Boolean()),
  rescore: t.Optional(t.Union([CoreSearchRescoreSchema, t.Array(CoreSearchRescoreSchema)])),
  script_fields: t.Optional(
    t.Record(t.String(), CommonScriptFieldSchema, {
      description: 'Retrieves a script evaluation (based on different fields) for each hit.',
    }),
  ),
  search_after: t.Optional(CommonSortResultsSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return. By default, you cannot page through more\nthan 10,000 hits using the `from` and `size` parameters. To page through more\nhits, use the `search_after` parameter.',
    }),
  ),
  sort: t.Optional(CommonSortSchema),
  _source: t.Optional(CoreSearchSourceConfigSchema),
  fields: t.Optional(
    t.Array(CommonQueryDslFieldAndFormatSchema, {
      description:
        'An array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  terminate_after: t.Optional(
    t.Number({
      description:
        'The maximum number of documents to collect for each shard. If a query reaches this\nlimit, OpenSearch stops the query early. OpenSearch collects documents\nbefore sorting. Default is `0`, which does not terminate query execution early.',
    }),
  ),
  stats: t.Optional(
    t.Array(t.String(), {
      description:
        'The statistics groups to associate with the search. Each group maintains a statistics\naggregation for its associated searches. You can retrieve these statistics using\nthe Index Stats API.',
    }),
  ),
  timeout: t.Optional(
    t.String({
      description:
        'Specifies the period of time to wait for a response from each shard. If no response\nis received before the timeout expires, the request fails and returns an error.\nDefault is no timeout.',
    }),
  ),
  track_scores: t.Optional(
    t.Boolean({
      description:
        'When `true`, calculates and returns all document scores, even if the scores are not used for sorting.',
    }),
  ),
  track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
  version: t.Optional(
    t.Boolean({ description: 'When `true`, returns the document version as part of the hit.' }),
  ),
  seq_no_primary_term: t.Optional(
    t.Boolean({
      description:
        'When `true`, returns the sequence number and primary term of the last modification.\nof each hit. See Optimistic concurrency control.',
    }),
  ),
  pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
  suggest: t.Optional(CoreSearchSuggesterSchema),
})

export const CoreSearchProcessorExecutionDetailSchema = t.Object({
  processor_name: t.Optional(t.String()),
  duration_millis: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  input_data: t.Optional(t.Unknown()),
  output_data: t.Optional(t.Unknown()),
  status: t.Optional(t.String()),
  tag: t.Optional(t.String()),
  error: t.Optional(t.String()),
})

export const CoreSearchAggregationBreakdownSchema = t.Object({
  build_aggregation: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  build_aggregation_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  build_leaf_collector: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  build_leaf_collector_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  collect: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  collect_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  initialize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  initialize_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  post_collection: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  post_collection_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  reduce: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  reduce_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CoreSearchAggregationProfileDelegateDebugFilterSchema = t.Object({
  results_from_metadata: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  query: t.Optional(t.String()),
  specialized_for: t.Optional(t.String()),
  segments_counted_in_constant_time: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CoreSearchAggregationProfileDelegateDebugSchema = t.Object({
  segments_with_doc_count_field: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  segments_with_deleted_docs: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  filters: t.Optional(t.Array(CoreSearchAggregationProfileDelegateDebugFilterSchema)),
  segments_counted: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  segments_collected: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CoreSearchAggregationProfileDebugSchema = t.Object({
  segments_with_multi_valued_ords: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  collection_strategy: t.Optional(t.String()),
  segments_with_single_valued_ords: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  total_buckets: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  built_buckets: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  result_strategy: t.Optional(t.String()),
  has_filter: t.Optional(t.Boolean()),
  delegate: t.Optional(t.String()),
  delegate_debug: t.Optional(CoreSearchAggregationProfileDelegateDebugSchema),
  chars_fetched: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  extract_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  extract_ns: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  values_fetched: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  collect_analyzed_ns: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  collect_analyzed_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  surviving_buckets: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ordinals_collectors_used: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ordinals_collectors_overhead_too_high: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  string_hashing_collectors_used: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  numeric_collectors_used: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  empty_collectors_used: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  deferred_aggregators: t.Optional(t.Array(t.String())),
  map_reducer: t.Optional(t.String()),
})

export const CoreSearchAggregationProfileSchema = t.Recursive((Self) =>
  t.Object({
    breakdown: CoreSearchAggregationBreakdownSchema,
    description: t.String(),
    time_in_nanos: CommonUnitNanosSchema,
    type: t.String(),
    debug: t.Optional(CoreSearchAggregationProfileDebugSchema),
    children: t.Optional(t.Array(Self)),
  }),
)

export const CoreSearchCollectorSchema = t.Recursive((Self) =>
  t.Object({
    name: t.String(),
    reason: t.String(),
    time_in_nanos: CommonUnitNanosSchema,
    children: t.Optional(t.Array(Self)),
  }),
)

export const CoreSearchQueryBreakdownSchema = t.Object({
  advance: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  advance_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  build_scorer: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  build_scorer_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  create_weight: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  create_weight_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  match: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  match_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  shallow_advance: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  shallow_advance_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  next_doc: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  next_doc_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  score: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  score_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  compute_max_score: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  compute_max_score_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  set_min_competitive_score: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  set_min_competitive_score_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CoreSearchQueryProfileSchema = t.Recursive((Self) =>
  t.Object({
    breakdown: CoreSearchQueryBreakdownSchema,
    description: t.String(),
    time_in_nanos: CommonUnitNanosSchema,
    type: t.String(),
    children: t.Optional(t.Array(Self)),
  }),
)

export const CoreSearchSearchProfileSchema = t.Object({
  collector: t.Array(CoreSearchCollectorSchema),
  query: t.Array(CoreSearchQueryProfileSchema),
  rewrite_time: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CoreSearchFetchProfileBreakdownSchema = t.Object({
  load_source: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  load_source_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  load_stored_fields: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  load_stored_fields_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  next_reader: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  next_reader_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  process_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  process: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreSearchFetchProfileDebugSchema = t.Object({
  stored_fields: t.Optional(t.Array(t.String())),
  fast_path: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreSearchFetchProfileSchema = t.Recursive((Self) =>
  t.Object({
    type: t.String(),
    description: t.String(),
    time_in_nanos: CommonUnitNanosSchema,
    breakdown: CoreSearchFetchProfileBreakdownSchema,
    debug: t.Optional(CoreSearchFetchProfileDebugSchema),
    children: t.Optional(t.Array(Self)),
  }),
)

export const CoreSearchShardProfileSchema = t.Object({
  aggregations: t.Array(CoreSearchAggregationProfileSchema),
  id: t.String(),
  searches: t.Array(CoreSearchSearchProfileSchema),
  fetch: t.Optional(CoreSearchFetchProfileSchema),
})

export const CoreSearchProfileSchema = t.Object({ shards: t.Array(CoreSearchShardProfileSchema) })

export const CoreSearchSuggestBaseSchema = t.Object({
  length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  text: t.String(),
})

export const CoreSearchCompletionSuggestOptionSchema = t.Object({
  collate_match: t.Optional(t.Boolean()),
  contexts: t.Optional(t.Record(t.String(), t.Array(CoreSearchContextSchema))),
  fields: t.Optional(t.Object({})),
  _id: t.Optional(t.String()),
  _index: t.Optional(CommonIndexNameSchema),
  _routing: t.Optional(CommonRoutingSchema),
  _score: t.Optional(t.Number({ format: 'float' })),
  _source: t.Optional(CoreSearchTDocumentSchema),
  text: t.String(),
  score: t.Optional(t.Number({ format: 'float' })),
})

export const CoreSearchCompletionSuggestSchema = t.Intersect([
  CoreSearchSuggestBaseSchema,
  t.Object({
    options: t.Union([
      t.Intersect([
        CoreSearchCompletionSuggestOptionSchema,
        t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }),
      ]),
      t.Array(
        t.Intersect([
          CoreSearchCompletionSuggestOptionSchema,
          t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }),
        ]),
      ),
    ]),
  }),
])

export const CoreSearchPhraseSuggestOptionSchema = t.Object({
  text: t.String(),
  score: t.Number({ format: 'double' }),
  highlighted: t.Optional(t.String()),
  collate_match: t.Optional(t.Boolean()),
})

export const CoreSearchPhraseSuggestSchema = t.Intersect([
  CoreSearchSuggestBaseSchema,
  t.Object({
    options: t.Union([
      CoreSearchPhraseSuggestOptionSchema,
      t.Array(CoreSearchPhraseSuggestOptionSchema),
    ]),
  }),
])

export const CoreSearchTermSuggestOptionSchema = t.Object({
  text: t.String(),
  score: t.Number({ format: 'double' }),
  freq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  highlighted: t.Optional(t.String()),
  collate_match: t.Optional(t.Boolean()),
})

export const CoreSearchTermSuggestSchema = t.Intersect([
  CoreSearchSuggestBaseSchema,
  t.Object({
    options: t.Union([
      CoreSearchTermSuggestOptionSchema,
      t.Array(CoreSearchTermSuggestOptionSchema),
    ]),
  }),
])

export const CoreSearchSuggestSchema = t.Union([
  t.Intersect(
    [
      CoreSearchCompletionSuggestSchema,
      t.Object({
        options: t.Optional(
          t.Union([
            t.Intersect([
              CoreSearchCompletionSuggestOptionSchema,
              t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }),
            ]),
            t.Array(
              t.Intersect([
                CoreSearchCompletionSuggestOptionSchema,
                t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }),
              ]),
            ),
          ]),
        ),
      }),
    ],
    { title: 'completion' },
  ),
  CoreSearchPhraseSuggestSchema,
  CoreSearchTermSuggestSchema,
])

export const CoreSearchSearchResultSchema = t.Object({
  took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  timed_out: t.Boolean(),
  _shards: CommonShardStatisticsSchema,
  phase_took: t.Optional(CommonPhaseTookSchema),
  hits: t.Intersect([
    CoreSearchHitsMetadataSchema,
    t.Object({
      hits: t.Optional(t.Array(t.Object({ _source: t.Optional(CoreSearchTDocumentSchema) }))),
    }),
  ]),
  processor_results: t.Optional(t.Array(CoreSearchProcessorExecutionDetailSchema)),
  aggregations: t.Optional(t.Record(t.String(), CommonAggregationsAggregateSchema)),
  _clusters: t.Optional(CommonClusterStatisticsSchema),
  num_reduce_phases: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  profile: t.Optional(CoreSearchProfileSchema),
  pit_id: t.Optional(CommonIdSchema),
  _scroll_id: t.Optional(CommonScrollIdSchema),
  suggest: t.Optional(t.Record(t.String(), t.Array(CoreSearchSuggestSchema))),
  terminated_early: t.Optional(t.Boolean()),
})

export const CoreMsearchMultiSearchItemSchema = t.Intersect([
  CoreSearchSearchResultSchema,
  t.Object({ status: t.Optional(t.Number()) }),
])

export const CoreMsearchResponseItemSchema = t.Union([
  CoreMsearchMultiSearchItemSchema,
  CommonErrorResponseBaseSchema,
])

export const CoreMsearchMultiSearchResultSchema = t.Object({
  took: t.Number(),
  responses: t.Array(CoreMsearchResponseItemSchema),
})

export const CoreMsearchRequestItemSchema = t.Union([
  CoreMsearchMultisearchHeaderSchema,
  CoreMsearchMultisearchBodySchema,
])

export const CoreTermvectorsFilterSchema = t.Object({
  max_doc_freq: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Ignores words that appear in more than the specified number of documents.\nDefault is `unbounded`.',
    }),
  ),
  max_num_terms: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of terms that should be returned per field.',
    }),
  ),
  max_term_freq: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Ignore words with more than this frequency in the source doc.\nDefault is `unbounded`.',
    }),
  ),
  max_word_length: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The maximum word length.\nWords longer than this value will be ignored.\nDefault is `unbounded`.',
    }),
  ),
  min_doc_freq: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Ignore terms which do not occur in at least this many docs.',
    }),
  ),
  min_term_freq: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Ignore words with less than this frequency in the source doc.',
    }),
  ),
  min_word_length: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The minimum word length.\nWords shorter than this value will be ignored.\nDefault is 0.',
    }),
  ),
})

export const CoreMtermvectorsOperationSchema = t.Object({
  _id: CommonIdSchema,
  _index: t.Optional(CommonIndexNameSchema),
  doc: t.Optional(t.Unknown()),
  fields: t.Optional(CommonFieldsSchema),
  field_statistics: t.Optional(
    t.Boolean({
      description:
        'When `true`, the response includes the document count, the sum of the document frequencies, and the sum of the term frequencies.',
    }),
  ),
  filter: t.Optional(CoreTermvectorsFilterSchema),
  offsets: t.Optional(
    t.Boolean({ description: 'When `true`, the response includes the term offsets.' }),
  ),
  payloads: t.Optional(
    t.Boolean({ description: 'When `true`, the response includes the term payloads.' }),
  ),
  positions: t.Optional(
    t.Boolean({ description: 'When `true`, the response includes the term positions.' }),
  ),
  routing: t.Optional(CommonRoutingSchema),
  term_statistics: t.Optional(
    t.Boolean({
      description:
        'When `true`, the response includes the term frequency and the document frequency.',
    }),
  ),
  version: t.Optional(CommonVersionNumberSchema),
  version_type: t.Optional(CommonVersionTypeSchema),
})

export const CoreTermvectorsFieldStatisticsSchema = t.Object({
  doc_count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  sum_doc_freq: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  sum_ttf: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const CoreTermvectorsTokenSchema = t.Object({
  end_offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  payload: t.Optional(t.String()),
  position: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  start_offset: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const CoreTermvectorsTermSchema = t.Object({
  doc_freq: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  score: t.Optional(t.Number({ format: 'double' })),
  term_freq: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  tokens: t.Optional(t.Array(CoreTermvectorsTokenSchema)),
  ttf: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreTermvectorsTermVectorSchema = t.Object({
  field_statistics: t.Optional(CoreTermvectorsFieldStatisticsSchema),
  terms: t.Record(t.String(), CoreTermvectorsTermSchema),
})

export const CoreMtermvectorsTermVectorsResultSchema = t.Object({
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
  _version: t.Optional(CommonVersionNumberSchema),
  took: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  found: t.Optional(t.Boolean()),
  term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
  error: t.Optional(CommonErrorCauseSchema),
  _type: t.Optional(CommonTypeSchema),
})

export const CorePitDeletedPitSchema = t.Object({
  successful: t.Optional(t.Boolean()),
  pit_id: t.Optional(t.String()),
})

export const CorePitPitDetailSchema = t.Object({
  pit_id: t.Optional(t.String()),
  creation_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  keep_alive: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const CoreRankEvalDocumentRatingSchema = t.Object({
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
  rating: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: "The document's relevance with regard to the specified search request.",
  }),
})

export const CoreRankEvalRankEvalHitSchema = t.Object({
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
  _score: t.Number({ format: 'double' }),
  _type: t.Optional(CommonTypeSchema),
})

export const CoreRankEvalRankEvalHitItemSchema = t.Object({
  hit: CoreRankEvalRankEvalHitSchema,
  rating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreRankEvalRankEvalMetricBaseSchema = t.Object({
  k: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Sets the maximum number of documents retrieved per query. This value replaces the `size` parameter in the query.',
    }),
  ),
})

export const CoreRankEvalRankEvalMetricRatingThresholdSchema = t.Intersect([
  CoreRankEvalRankEvalMetricBaseSchema,
  t.Object({
    relevant_rating_threshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Sets the rating threshold above which documents are considered to be relevant.',
      }),
    ),
  }),
])

export const CoreRankEvalRankEvalMetricPrecisionSchema = t.Intersect([
  CoreRankEvalRankEvalMetricRatingThresholdSchema,
  t.Object({
    ignore_unlabeled: t.Optional(
      t.Boolean({
        description:
          'Controls how unlabeled documents in the search results are counted. When `true`, unlabeled documents are ignored and are not treated as relevant or irrelevant. When `false`, unlabeled documents are treated as irrelevant.',
      }),
    ),
  }),
])

export const CoreRankEvalRankEvalMetricRecallSchema = t.Intersect([
  CoreRankEvalRankEvalMetricRatingThresholdSchema,
  t.Object({}),
])

export const CoreRankEvalRankEvalMetricMeanReciprocalRankSchema = t.Intersect([
  CoreRankEvalRankEvalMetricRatingThresholdSchema,
  t.Object({}),
])

export const CoreRankEvalRankEvalMetricDiscountedCumulativeGainSchema = t.Intersect([
  CoreRankEvalRankEvalMetricBaseSchema,
  t.Object({
    normalize: t.Optional(
      t.Boolean({
        description:
          'When `true`, calculates the [normalized discounted cumulative gain (nDCG)](https://en.wikipedia.org/wiki/Discounted_cumulative_gain#Normalized_DCG).',
      }),
    ),
  }),
])

export const CoreRankEvalRankEvalMetricExpectedReciprocalRankSchema = t.Intersect([
  CoreRankEvalRankEvalMetricBaseSchema,
  t.Object({
    maximum_relevance: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The highest relevance grade used in user-supplied relevance judgments.',
    }),
  }),
])

export const CoreRankEvalRankEvalMetricSchema = t.Object({
  precision: t.Optional(CoreRankEvalRankEvalMetricPrecisionSchema),
  recall: t.Optional(CoreRankEvalRankEvalMetricRecallSchema),
  mean_reciprocal_rank: t.Optional(CoreRankEvalRankEvalMetricMeanReciprocalRankSchema),
  dcg: t.Optional(CoreRankEvalRankEvalMetricDiscountedCumulativeGainSchema),
  expected_reciprocal_rank: t.Optional(CoreRankEvalRankEvalMetricExpectedReciprocalRankSchema),
})

export const CoreRankEvalUnratedDocumentSchema = t.Object({
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
})

export const CoreRankEvalRankEvalMetricDetailSchema = t.Object({
  metric_score: t.Number({
    format: 'double',
    description:
      'The `metric_score`, found in the `metric_details` section, shows the contribution of this query to the global quality metric score.',
  }),
  unrated_docs: t.Array(CoreRankEvalUnratedDocumentSchema, {
    description:
      "The `unrated_docs` section contains an `_index` and `_id` entry for each document that didn't have a `ratings` value. This can be used to ask the user to supply ratings for these documents.",
  }),
  hits: t.Array(CoreRankEvalRankEvalHitItemSchema, {
    description:
      'The `hits` section provides a grouping of the search results with their supplied ratings.',
  }),
  metric_details: t.Record(t.String(), t.Object({}), {
    description:
      'The `metric_details` section provides additional information about the calculated quality metric indicating the number of relevant retrieved documents. The content varies for each metric but allows for better interpretation of the results.',
  }),
})

export const CoreRankEvalRankEvalQuerySchema = t.Object({
  query: CommonQueryDslQueryContainerSchema,
  size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const CoreRankEvalRankEvalRequestItemSchema = t.Object({
  id: CommonIdSchema,
  request: t.Optional(CoreRankEvalRankEvalQuerySchema),
  ratings: t.Array(CoreRankEvalDocumentRatingSchema, {
    description: 'A list of document ratings.',
  }),
  template_id: t.Optional(CommonIdSchema),
  params: t.Optional(t.Object({}, { description: 'The search template parameters.' })),
})

export const CoreReindexRethrottleReindexStatusSchema = t.Object({
  batches: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of scroll responses shown by the reindex.',
  }),
  created: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of documents that were successfully created.',
  }),
  deleted: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of documents that were successfully deleted.',
  }),
  noops: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The number of documents that were ignored because the script used for the reindex operation returned a `noop` value for `ctx.op`.',
  }),
  requests_per_second: t.Number({
    format: 'float',
    description: 'The number of successful requests per second during the reindex operation.',
  }),
  retries: CommonRetriesSchema,
  throttled: t.Optional(CommonDurationSchema),
  throttled_millis: CommonUnitMillisSchema,
  throttled_until: t.Optional(CommonDurationSchema),
  throttled_until_millis: CommonUnitMillisSchema,
  total: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of documents that were successfully processed.',
  }),
  updated: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of documents that were successfully updated.',
  }),
  version_conflicts: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of version conflicts that reindex hits.',
  }),
})

export const CoreReindexRethrottleReindexTaskSchema = t.Object({
  action: t.String(),
  cancellable: t.Boolean(),
  cancelled: t.Optional(t.Boolean()),
  description: t.String(),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  node: CommonNameSchema,
  resource_stats: t.Optional(CommonResourceStatsSchema),
  running_time_in_nanos: CommonUnitNanosSchema,
  start_time_in_millis: CommonUnitMillisSchema,
  status: CoreReindexRethrottleReindexStatusSchema,
  type: t.String(),
  headers: CommonHttpHeadersSchema,
})

export const CoreReindexRethrottleReindexNodeSchema = t.Intersect([
  CommonBaseNodeSchema,
  t.Object({ tasks: t.Record(t.String(), CoreReindexRethrottleReindexTaskSchema) }),
])

export const CoreReindexDestinationSchema = t.Object({
  index: CommonIndexNameSchema,
  op_type: t.Optional(CommonOpTypeSchema),
  pipeline: t.Optional(t.String({ description: 'The name of the pipeline to use.' })),
  routing: t.Optional(CommonRoutingSchema),
  version_type: t.Optional(CommonVersionTypeSchema),
})

export const CoreReindexRemoteSourceSchema = t.Object({
  connect_timeout: t.Optional(CommonDurationSchema),
  headers: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'An object containing the headers of the request.',
    }),
  ),
  host: CommonHostSchema,
  username: t.Optional(CommonUsernameSchema),
  password: t.Optional(CommonPasswordSchema),
  socket_timeout: t.Optional(CommonDurationSchema),
})

export const CoreReindexSourceSchema = t.Object({
  index: CommonIndicesSchema,
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  remote: t.Optional(CoreReindexRemoteSourceSchema),
  size: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of documents to index per batch.\nUse the `size` setting when indexing from a remote cluster. This ensures that batches fit in the on-heap buffer. The buffer defaults to a maximum size of `100MB`.',
    }),
  ),
  slice: t.Optional(CommonSlicedScrollSchema),
  sort: t.Optional(CommonSortSchema),
  _source: t.Optional(CommonFieldsSchema),
})

export const CoreScriptsPainlessExecutePainlessContextSetupSchema = t.Object({
  document: t.Unknown(),
  index: CommonIndexNameSchema,
  query: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const CoreSearchShardsShardStoreIndexSchema = t.Object({
  aliases: t.Optional(t.Array(CommonNameSchema)),
  filter: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const CoreSearchSearchResponseSchema = t.Intersect([
  CoreSearchSearchResultSchema,
  t.Object({}),
])

export const CoreSearchSearchResultJsonValueSchema = t.Intersect([
  CoreSearchSearchResultSchema,
  t.Object({
    hits: t.Optional(
      t.Object({ hits: t.Optional(t.Array(t.Object({ _source: t.Optional(t.Unknown()) }))) }),
    ),
    suggest: t.Optional(
      t.Record(
        t.String(),
        t.Array(
          t.Union([
            t.Object(
              {
                options: t.Optional(
                  t.Union([
                    t.Object({ _source: t.Optional(t.Unknown()) }),
                    t.Array(t.Object({ _source: t.Optional(t.Unknown()) })),
                  ]),
                ),
              },
              { title: 'completion' },
            ),
            CoreSearchPhraseSuggestSchema,
            CoreSearchTermSuggestSchema,
          ]),
        ),
      ),
    ),
  }),
])

export const CoreSearchSourceConfigParamSchema = t.Union(
  [t.Boolean({ title: 'fetch' }), CommonFieldsSchema],
  {
    description:
      'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
  },
)

export const TasksCommonReplicationTaskStatusSchema = t.Object({ phase: t.String() })

export const TasksCommonPersistentTaskStatusSchema = t.Object({ state: t.String() })

export const TasksCommonRawTaskStatusSchema = t.Record(t.String(), t.Unknown())

export const TasksCommonStatusSchema = t.Union(
  [
    TasksCommonReplicationTaskStatusSchema,
    CommonBulkByScrollTaskStatusSchema,
    TasksCommonPersistentTaskStatusSchema,
    TasksCommonRawTaskStatusSchema,
  ],
  { description: 'Task status information can vary wildly from task to task.' },
)

export const TasksCommonTaskInfoBaseSchema = t.Object({
  action: t.String(),
  cancelled: t.Optional(t.Boolean()),
  cancellable: t.Boolean(),
  cancellation_time_millis: t.Optional(CommonUnitMillisSchema),
  description: t.Optional(t.String()),
  headers: t.Record(t.String(), t.String()),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  node: CommonNodeIdSchema,
  running_time: t.Optional(CommonDurationSchema),
  running_time_in_nanos: CommonUnitNanosSchema,
  start_time_in_millis: CommonUnitMillisSchema,
  status: t.Optional(TasksCommonStatusSchema),
  type: t.String(),
  parent_task_id: t.Optional(CommonTaskIdSchema),
  resource_stats: t.Optional(CommonResourceStatsSchema),
})

export const TasksCommonTaskInfoSchema = t.Intersect([TasksCommonTaskInfoBaseSchema, t.Object({})])

export const CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema = t.Intersect([
  CommonBaseNodeSchema,
  t.Object({ tasks: t.Record(t.String(), TasksCommonTaskInfoSchema) }),
])

export const CoreUpdateUpdateWriteResponseBaseSchema = t.Intersect([
  CommonWriteResponseBaseSchema,
  t.Object({ get: t.Optional(CommonInlineGetSchema) }),
])

export const AsynchronousSearchCommonAsynchronousSearchStatsSchema = t.Object({
  submitted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  initialized: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  search_failed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  search_completed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rejected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  persist_failed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cancelled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  running_current: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  persisted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AsynchronousSearchCommonNodesStatsSchema = t.Object({
  asynchronous_search_stats: t.Optional(AsynchronousSearchCommonAsynchronousSearchStatsSchema),
})

export const AsynchronousSearchCommonResponseBodySchema = t.Object({
  id: t.Optional(t.String()),
  state: t.Optional(t.String()),
  start_time_in_millis: t.Optional(t.Number()),
  expiration_time_in_millis: t.Optional(t.Number()),
  took: t.Optional(t.Number()),
  response: t.Optional(CoreSearchSearchResponseSchema),
})

export const AsynchronousSearchCommonSearchSchema = t.Object(
  {
    aggregations: t.Optional(
      t.Record(t.String(), CommonAggregationsAggregationContainerSchema, {
        description: 'Defines the aggregations that are run as part of the search request.',
      }),
    ),
    collapse: t.Optional(CoreSearchFieldCollapseSchema),
    explain: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns detailed information about score computation as part of a hit.',
      }),
    ),
    ext: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description: 'Configuration of search extensions defined by OpenSearch plugins.',
      }),
    ),
    from: t.Optional(
      t.Number({
        description:
          'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      }),
    ),
    highlight: t.Optional(CoreSearchHighlightSchema),
    track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
    indices_boost: t.Optional(
      t.Array(t.Record(t.String(), t.Number()), {
        description: 'Boosts the `_score` of documents from specified indexes.',
      }),
    ),
    docvalue_fields: t.Optional(
      t.Array(CommonQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    min_score: t.Optional(
      t.Number({
        description:
          'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
      }),
    ),
    post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
    profile: t.Optional(
      t.Boolean({
        description:
          'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
      }),
    ),
    query: t.Optional(CommonQueryDslQueryContainerSchema),
    script_fields: t.Optional(
      t.Record(t.String(), CommonScriptFieldSchema, {
        description: 'Retrieve a script evaluation (based on different fields) for each hit.',
      }),
    ),
    search_after: t.Optional(CommonSortResultsSchema),
    size: t.Optional(
      t.Number({
        description:
          'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
      }),
    ),
    slice: t.Optional(CommonSlicedScrollSchema),
    sort: t.Optional(CommonSortSchema),
    _source: t.Optional(CoreSearchSourceConfigSchema),
    fields: t.Optional(
      t.Array(CommonQueryDslFieldAndFormatSchema, {
        description:
          'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
      }),
    ),
    suggest: t.Optional(CoreSearchSuggesterSchema),
    terminate_after: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        description:
          'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
      }),
    ),
    track_scores: t.Optional(
      t.Boolean({
        description:
          'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
      }),
    ),
    version: t.Optional(
      t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
    ),
    seq_no_primary_term: t.Optional(
      t.Boolean({
        description:
          'If `true`, returns sequence number and primary term of the last modification of each hit.',
      }),
    ),
    stored_fields: t.Optional(CommonFieldsSchema),
    pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
    stats: t.Optional(
      t.Array(t.String(), {
        description:
          'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
      }),
    ),
  },
  { description: 'The search definition using the Query DSL.' },
)

export const NodesCommonNodesResponseBaseSchema = t.Object(
  { _nodes: t.Optional(CommonNodeStatisticsSchema) },
  { description: 'Provides base response structure for node-related operations.' },
)

export const AsynchronousSearchCommonStatsResponseSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(t.String()),
    nodes: t.Optional(t.Record(t.String(), AsynchronousSearchCommonNodesStatsSchema)),
  }),
])

export const CatAliasesAliasesRecordSchema = t.Object({
  alias: t.Optional(t.String({ description: 'alias name' })),
  index: t.Optional(CommonIndexNameSchema),
  filter: t.Optional(t.String({ description: 'filter' })),
  'routing.index': t.Optional(t.String({ description: 'index routing' })),
  'routing.search': t.Optional(t.String({ description: 'search routing' })),
  is_write_index: t.Optional(t.String({ description: 'write index' })),
})

export const CatAllocationAllocationRecordSchema = t.Object({
  shards: t.Optional(
    t.String({ description: 'Number of primary and replica shards assigned to the node.' }),
  ),
  'disk.indices': t.Optional(
    t.Union([
      t.String({
        description:
          "Disk space used by the node's shards. Does not include disk space for the translog or unassigned shards.\nIMPORTANT: This metric double-counts disk space for hard-linked files, such as those created when shrinking, splitting, or cloning an index.",
      }),
      t.Null(),
    ]),
  ),
  'disk.used': t.Optional(
    t.Union([
      t.String({
        description:
          "Total disk space in use.\nOpenSearch retrieves this metric from the node's operating system (OS).\nThe metric includes disk space for: OpenSearch, including the translog and unassigned shards; the node's operating system; any other applications or files on the node.\nUnlike `disk.indices`, this metric does not double-count disk space for hard-linked files.",
      }),
      t.Null(),
    ]),
  ),
  'disk.avail': t.Optional(
    t.Union([
      t.String({
        description:
          "Free disk space available to OpenSearch.\nOpenSearch retrieves this metric from the node's operating system.\nDisk-based shard allocation uses this metric to assign shards to nodes based on available disk space.",
      }),
      t.Null(),
    ]),
  ),
  'disk.total': t.Optional(
    t.Union([
      t.String({
        description: 'Total disk space for the node, including in-use and available space.',
      }),
      t.Null(),
    ]),
  ),
  'disk.percent': t.Optional(
    t.Union([CommonPercentageStringSchema, t.Null()], {
      description: 'Total percentage of disk space in use. Calculated as `disk.used / disk.total`.',
    }),
  ),
  host: t.Optional(
    t.Union([CommonHostSchema, t.Null()], {
      description: 'Network host for the node. Set using the `network.host` setting.',
    }),
  ),
  ip: t.Optional(
    t.Union([CommonIpSchema, t.Null()], { description: 'IP address and port for the node.' }),
  ),
  node: t.Optional(
    t.String({ description: 'Name for the node. Set using the `node.name` setting.' }),
  ),
})

export const CatClusterManagerClusterManagerRecordSchema = t.Object({
  id: t.Optional(t.String({ description: 'node id' })),
  host: t.Optional(t.String({ description: 'hostname' })),
  ip: t.Optional(t.String({ description: 'IP address' })),
  node: t.Optional(t.String({ description: 'node name' })),
})

export const CatCountCountRecordSchema = t.Object({
  epoch: t.Optional(CommonStringifiedEpochTimeUnitSecondsSchema),
  timestamp: t.Optional(CommonTimeOfDaySchema),
  count: t.Optional(t.String({ description: 'the document count' })),
})

export const CatFielddataFielddataRecordSchema = t.Object({
  id: t.Optional(t.String({ description: 'node id' })),
  host: t.Optional(t.String({ description: 'hostname' })),
  ip: t.Optional(t.String({ description: 'IP address' })),
  node: t.Optional(t.String({ description: 'node name' })),
  field: t.Optional(t.String({ description: 'field name' })),
  size: t.Optional(t.String({ description: 'field data usage' })),
})

export const CatHealthHealthRecordSchema = t.Object({
  epoch: t.Optional(CommonStringifiedEpochTimeUnitSecondsSchema),
  timestamp: t.Optional(CommonTimeOfDaySchema),
  cluster: t.Optional(t.String({ description: 'cluster name' })),
  status: t.Optional(t.String({ description: 'health status' })),
  'node.total': t.Optional(t.String({ description: 'total number of nodes' })),
  'node.data': t.Optional(t.String({ description: 'number of nodes that can store data' })),
  shards: t.Optional(t.String({ description: 'total number of shards' })),
  pri: t.Optional(t.String({ description: 'number of primary shards' })),
  relo: t.Optional(t.String({ description: 'number of relocating nodes' })),
  init: t.Optional(t.String({ description: 'number of initializing nodes' })),
  unassign: t.Optional(t.String({ description: 'number of unassigned shards' })),
  pending_tasks: t.Optional(t.String({ description: 'number of pending tasks' })),
  max_task_wait_time: t.Optional(t.String({ description: 'wait time of longest task pending' })),
  active_shards_percent: t.Optional(CommonPercentageStringSchema),
  discovered_cluster_manager: t.Optional(
    t.String({ description: 'cluster manager is discovered or not' }),
  ),
  discovered_master: t.Optional(t.String({ description: 'cluster manager is discovered or not' })),
})

export const CatIndicesIndicesRecordSchema = t.Object({
  health: t.Optional(t.String({ description: 'current health status' })),
  status: t.Optional(t.String({ description: 'open/close status' })),
  index: t.Optional(t.String({ description: 'index name' })),
  uuid: t.Optional(t.String({ description: 'index UUID' })),
  pri: t.Optional(t.String({ description: 'number of primary shards' })),
  rep: t.Optional(t.String({ description: 'number of replica shards' })),
  'docs.count': t.Optional(t.Union([t.String({ description: 'available docs' }), t.Null()])),
  'docs.deleted': t.Optional(t.Union([t.String({ description: 'deleted docs' }), t.Null()])),
  'creation.date': t.Optional(t.String({ description: 'index creation date (millisecond value)' })),
  'creation.date.string': t.Optional(t.String({ description: 'index creation date (as string)' })),
  'store.size': t.Optional(
    t.Union([t.String({ description: 'store size of primaries and replicas' }), t.Null()]),
  ),
  'pri.store.size': t.Optional(
    t.Union([t.String({ description: 'store size of primaries' }), t.Null()]),
  ),
  'completion.size': t.Optional(
    t.Union([t.String({ description: 'size of completion' }), t.Null()]),
  ),
  'pri.completion.size': t.Optional(
    t.Union([t.String({ description: 'size of completion' }), t.Null()]),
  ),
  'fielddata.memory_size': t.Optional(
    t.Union([t.String({ description: 'used field data cache' }), t.Null()]),
  ),
  'pri.fielddata.memory_size': t.Optional(
    t.Union([t.String({ description: 'used field data cache' }), t.Null()]),
  ),
  'fielddata.evictions': t.Optional(
    t.Union([t.String({ description: 'field data evictions' }), t.Null()]),
  ),
  'pri.fielddata.evictions': t.Optional(
    t.Union([t.String({ description: 'field data evictions' }), t.Null()]),
  ),
  'query_cache.memory_size': t.Optional(
    t.Union([t.String({ description: 'used query cache' }), t.Null()]),
  ),
  'pri.query_cache.memory_size': t.Optional(
    t.Union([t.String({ description: 'used query cache' }), t.Null()]),
  ),
  'query_cache.evictions': t.Optional(
    t.Union([t.String({ description: 'query cache evictions' }), t.Null()]),
  ),
  'pri.query_cache.evictions': t.Optional(
    t.Union([t.String({ description: 'query cache evictions' }), t.Null()]),
  ),
  'request_cache.memory_size': t.Optional(
    t.Union([t.String({ description: 'used request cache' }), t.Null()]),
  ),
  'pri.request_cache.memory_size': t.Optional(
    t.Union([t.String({ description: 'used request cache' }), t.Null()]),
  ),
  'request_cache.evictions': t.Optional(
    t.Union([t.String({ description: 'request cache evictions' }), t.Null()]),
  ),
  'pri.request_cache.evictions': t.Optional(
    t.Union([t.String({ description: 'request cache evictions' }), t.Null()]),
  ),
  'request_cache.hit_count': t.Optional(
    t.Union([t.String({ description: 'request cache hit count' }), t.Null()]),
  ),
  'pri.request_cache.hit_count': t.Optional(
    t.Union([t.String({ description: 'request cache hit count' }), t.Null()]),
  ),
  'request_cache.miss_count': t.Optional(
    t.Union([t.String({ description: 'request cache miss count' }), t.Null()]),
  ),
  'pri.request_cache.miss_count': t.Optional(
    t.Union([t.String({ description: 'request cache miss count' }), t.Null()]),
  ),
  'flush.total': t.Optional(t.Union([t.String({ description: 'number of flushes' }), t.Null()])),
  'pri.flush.total': t.Optional(
    t.Union([t.String({ description: 'number of flushes' }), t.Null()]),
  ),
  'flush.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in flush' }), t.Null()]),
  ),
  'pri.flush.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in flush' }), t.Null()]),
  ),
  'get.current': t.Optional(
    t.Union([t.String({ description: 'number of current get ops' }), t.Null()]),
  ),
  'pri.get.current': t.Optional(
    t.Union([t.String({ description: 'number of current get ops' }), t.Null()]),
  ),
  'get.time': t.Optional(t.Union([t.String({ description: 'time spent in get' }), t.Null()])),
  'pri.get.time': t.Optional(t.Union([t.String({ description: 'time spent in get' }), t.Null()])),
  'get.total': t.Optional(t.Union([t.String({ description: 'number of get ops' }), t.Null()])),
  'pri.get.total': t.Optional(t.Union([t.String({ description: 'number of get ops' }), t.Null()])),
  'get.exists_time': t.Optional(
    t.Union([t.String({ description: 'time spent in successful gets' }), t.Null()]),
  ),
  'pri.get.exists_time': t.Optional(
    t.Union([t.String({ description: 'time spent in successful gets' }), t.Null()]),
  ),
  'get.exists_total': t.Optional(
    t.Union([t.String({ description: 'number of successful gets' }), t.Null()]),
  ),
  'pri.get.exists_total': t.Optional(
    t.Union([t.String({ description: 'number of successful gets' }), t.Null()]),
  ),
  'get.missing_time': t.Optional(
    t.Union([t.String({ description: 'time spent in failed gets' }), t.Null()]),
  ),
  'pri.get.missing_time': t.Optional(
    t.Union([t.String({ description: 'time spent in failed gets' }), t.Null()]),
  ),
  'get.missing_total': t.Optional(
    t.Union([t.String({ description: 'number of failed gets' }), t.Null()]),
  ),
  'pri.get.missing_total': t.Optional(
    t.Union([t.String({ description: 'number of failed gets' }), t.Null()]),
  ),
  'indexing.delete_current': t.Optional(
    t.Union([t.String({ description: 'number of current deletions' }), t.Null()]),
  ),
  'pri.indexing.delete_current': t.Optional(
    t.Union([t.String({ description: 'number of current deletions' }), t.Null()]),
  ),
  'indexing.delete_time': t.Optional(
    t.Union([t.String({ description: 'time spent in deletions' }), t.Null()]),
  ),
  'pri.indexing.delete_time': t.Optional(
    t.Union([t.String({ description: 'time spent in deletions' }), t.Null()]),
  ),
  'indexing.delete_total': t.Optional(
    t.Union([t.String({ description: 'number of delete ops' }), t.Null()]),
  ),
  'pri.indexing.delete_total': t.Optional(
    t.Union([t.String({ description: 'number of delete ops' }), t.Null()]),
  ),
  'indexing.index_current': t.Optional(
    t.Union([t.String({ description: 'number of current indexing ops' }), t.Null()]),
  ),
  'pri.indexing.index_current': t.Optional(
    t.Union([t.String({ description: 'number of current indexing ops' }), t.Null()]),
  ),
  'indexing.index_time': t.Optional(
    t.Union([t.String({ description: 'time spent in indexing' }), t.Null()]),
  ),
  'pri.indexing.index_time': t.Optional(
    t.Union([t.String({ description: 'time spent in indexing' }), t.Null()]),
  ),
  'indexing.index_total': t.Optional(
    t.Union([t.String({ description: 'number of indexing ops' }), t.Null()]),
  ),
  'pri.indexing.index_total': t.Optional(
    t.Union([t.String({ description: 'number of indexing ops' }), t.Null()]),
  ),
  'indexing.index_failed': t.Optional(
    t.Union([t.String({ description: 'number of failed indexing ops' }), t.Null()]),
  ),
  'pri.indexing.index_failed': t.Optional(
    t.Union([t.String({ description: 'number of failed indexing ops' }), t.Null()]),
  ),
  'merges.current': t.Optional(
    t.Union([t.String({ description: 'number of current merges' }), t.Null()]),
  ),
  'pri.merges.current': t.Optional(
    t.Union([t.String({ description: 'number of current merges' }), t.Null()]),
  ),
  'merges.current_docs': t.Optional(
    t.Union([t.String({ description: 'number of current merging docs' }), t.Null()]),
  ),
  'pri.merges.current_docs': t.Optional(
    t.Union([t.String({ description: 'number of current merging docs' }), t.Null()]),
  ),
  'merges.current_size': t.Optional(
    t.Union([t.String({ description: 'size of current merges' }), t.Null()]),
  ),
  'pri.merges.current_size': t.Optional(
    t.Union([t.String({ description: 'size of current merges' }), t.Null()]),
  ),
  'merges.total': t.Optional(
    t.Union([t.String({ description: 'number of completed merge ops' }), t.Null()]),
  ),
  'pri.merges.total': t.Optional(
    t.Union([t.String({ description: 'number of completed merge ops' }), t.Null()]),
  ),
  'merges.total_docs': t.Optional(t.Union([t.String({ description: 'docs merged' }), t.Null()])),
  'pri.merges.total_docs': t.Optional(
    t.Union([t.String({ description: 'docs merged' }), t.Null()]),
  ),
  'merges.total_size': t.Optional(t.Union([t.String({ description: 'size merged' }), t.Null()])),
  'pri.merges.total_size': t.Optional(
    t.Union([t.String({ description: 'size merged' }), t.Null()]),
  ),
  'merges.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in merges' }), t.Null()]),
  ),
  'pri.merges.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in merges' }), t.Null()]),
  ),
  'refresh.total': t.Optional(t.Union([t.String({ description: 'total refreshes' }), t.Null()])),
  'pri.refresh.total': t.Optional(
    t.Union([t.String({ description: 'total refreshes' }), t.Null()]),
  ),
  'refresh.time': t.Optional(
    t.Union([t.String({ description: 'time spent in refreshes' }), t.Null()]),
  ),
  'pri.refresh.time': t.Optional(
    t.Union([t.String({ description: 'time spent in refreshes' }), t.Null()]),
  ),
  'refresh.external_total': t.Optional(
    t.Union([t.String({ description: 'total external refreshes' }), t.Null()]),
  ),
  'pri.refresh.external_total': t.Optional(
    t.Union([t.String({ description: 'total external refreshes' }), t.Null()]),
  ),
  'refresh.external_time': t.Optional(
    t.Union([t.String({ description: 'time spent in external refreshes' }), t.Null()]),
  ),
  'pri.refresh.external_time': t.Optional(
    t.Union([t.String({ description: 'time spent in external refreshes' }), t.Null()]),
  ),
  'refresh.listeners': t.Optional(
    t.Union([t.String({ description: 'number of pending refresh listeners' }), t.Null()]),
  ),
  'pri.refresh.listeners': t.Optional(
    t.Union([t.String({ description: 'number of pending refresh listeners' }), t.Null()]),
  ),
  'search.fetch_current': t.Optional(
    t.Union([t.String({ description: 'current fetch phase ops' }), t.Null()]),
  ),
  'pri.search.fetch_current': t.Optional(
    t.Union([t.String({ description: 'current fetch phase ops' }), t.Null()]),
  ),
  'search.fetch_time': t.Optional(
    t.Union([t.String({ description: 'time spent in fetch phase' }), t.Null()]),
  ),
  'pri.search.fetch_time': t.Optional(
    t.Union([t.String({ description: 'time spent in fetch phase' }), t.Null()]),
  ),
  'search.fetch_total': t.Optional(
    t.Union([t.String({ description: 'total fetch ops' }), t.Null()]),
  ),
  'pri.search.fetch_total': t.Optional(
    t.Union([t.String({ description: 'total fetch ops' }), t.Null()]),
  ),
  'search.open_contexts': t.Optional(
    t.Union([t.String({ description: 'open search contexts' }), t.Null()]),
  ),
  'pri.search.open_contexts': t.Optional(
    t.Union([t.String({ description: 'open search contexts' }), t.Null()]),
  ),
  'search.query_current': t.Optional(
    t.Union([t.String({ description: 'current query phase ops' }), t.Null()]),
  ),
  'pri.search.query_current': t.Optional(
    t.Union([t.String({ description: 'current query phase ops' }), t.Null()]),
  ),
  'search.query_time': t.Optional(
    t.Union([t.String({ description: 'time spent in query phase' }), t.Null()]),
  ),
  'pri.search.query_time': t.Optional(
    t.Union([t.String({ description: 'time spent in query phase' }), t.Null()]),
  ),
  'search.query_total': t.Optional(
    t.Union([t.String({ description: 'total query phase ops' }), t.Null()]),
  ),
  'pri.search.query_total': t.Optional(
    t.Union([t.String({ description: 'total query phase ops' }), t.Null()]),
  ),
  'search.concurrent_query_current': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.concurrent_query_current': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_query_time': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.concurrent_query_time': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_query_total': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.concurrent_query_total': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_avg_slice_count': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.concurrent_avg_slice_count': t.Optional(t.Union([t.String(), t.Null()])),
  'search.scroll_current': t.Optional(
    t.Union([t.String({ description: 'open scroll contexts' }), t.Null()]),
  ),
  'pri.search.scroll_current': t.Optional(
    t.Union([t.String({ description: 'open scroll contexts' }), t.Null()]),
  ),
  'search.scroll_time': t.Optional(
    t.Union([t.String({ description: 'time scroll contexts held open' }), t.Null()]),
  ),
  'pri.search.scroll_time': t.Optional(
    t.Union([t.String({ description: 'time scroll contexts held open' }), t.Null()]),
  ),
  'search.scroll_total': t.Optional(
    t.Union([t.String({ description: 'completed scroll contexts' }), t.Null()]),
  ),
  'pri.search.scroll_total': t.Optional(
    t.Union([t.String({ description: 'completed scroll contexts' }), t.Null()]),
  ),
  'search.point_in_time_current': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.point_in_time_current': t.Optional(t.Union([t.String(), t.Null()])),
  'search.point_in_time_time': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.point_in_time_time': t.Optional(t.Union([t.String(), t.Null()])),
  'search.point_in_time_total': t.Optional(t.Union([t.String(), t.Null()])),
  'pri.search.point_in_time_total': t.Optional(t.Union([t.String(), t.Null()])),
  'segments.count': t.Optional(
    t.Union([t.String({ description: 'number of segments' }), t.Null()]),
  ),
  'pri.segments.count': t.Optional(
    t.Union([t.String({ description: 'number of segments' }), t.Null()]),
  ),
  'segments.memory': t.Optional(
    t.Union([t.String({ description: 'memory used by segments' }), t.Null()]),
  ),
  'pri.segments.memory': t.Optional(
    t.Union([t.String({ description: 'memory used by segments' }), t.Null()]),
  ),
  'segments.index_writer_memory': t.Optional(
    t.Union([t.String({ description: 'memory used by index writer' }), t.Null()]),
  ),
  'pri.segments.index_writer_memory': t.Optional(
    t.Union([t.String({ description: 'memory used by index writer' }), t.Null()]),
  ),
  'segments.version_map_memory': t.Optional(
    t.Union([t.String({ description: 'memory used by version map' }), t.Null()]),
  ),
  'pri.segments.version_map_memory': t.Optional(
    t.Union([t.String({ description: 'memory used by version map' }), t.Null()]),
  ),
  'segments.fixed_bitset_memory': t.Optional(
    t.Union([
      t.String({
        description:
          'memory used by fixed bit sets for nested object field types and export type filters for types referred in `_parent` fields',
      }),
      t.Null(),
    ]),
  ),
  'pri.segments.fixed_bitset_memory': t.Optional(
    t.Union([
      t.String({
        description:
          'memory used by fixed bit sets for nested object field types and export type filters for types referred in `_parent` fields',
      }),
      t.Null(),
    ]),
  ),
  'warmer.current': t.Optional(
    t.Union([t.String({ description: 'current warmer ops' }), t.Null()]),
  ),
  'pri.warmer.current': t.Optional(
    t.Union([t.String({ description: 'current warmer ops' }), t.Null()]),
  ),
  'warmer.total': t.Optional(t.Union([t.String({ description: 'total warmer ops' }), t.Null()])),
  'pri.warmer.total': t.Optional(
    t.Union([t.String({ description: 'total warmer ops' }), t.Null()]),
  ),
  'warmer.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in warmers' }), t.Null()]),
  ),
  'pri.warmer.total_time': t.Optional(
    t.Union([t.String({ description: 'time spent in warmers' }), t.Null()]),
  ),
  'suggest.current': t.Optional(
    t.Union([t.String({ description: 'number of current suggest ops' }), t.Null()]),
  ),
  'pri.suggest.current': t.Optional(
    t.Union([t.String({ description: 'number of current suggest ops' }), t.Null()]),
  ),
  'suggest.time': t.Optional(
    t.Union([t.String({ description: 'time spend in suggest' }), t.Null()]),
  ),
  'pri.suggest.time': t.Optional(
    t.Union([t.String({ description: 'time spend in suggest' }), t.Null()]),
  ),
  'suggest.total': t.Optional(
    t.Union([t.String({ description: 'number of suggest ops' }), t.Null()]),
  ),
  'pri.suggest.total': t.Optional(
    t.Union([t.String({ description: 'number of suggest ops' }), t.Null()]),
  ),
  'memory.total': t.Optional(t.String({ description: 'total used memory' })),
  'pri.memory.total': t.Optional(t.String({ description: 'total user memory' })),
  'search.throttled': t.Optional(
    t.String({ description: 'indicates if the index is search throttled' }),
  ),
})

export const CatMasterMasterRecordSchema = t.Object({
  id: t.Optional(t.String({ description: 'node id' })),
  host: t.Optional(t.String({ description: 'hostname' })),
  ip: t.Optional(t.String({ description: 'IP address' })),
  node: t.Optional(t.String({ description: 'node name' })),
})

export const CatNodeattrsNodeAttributesRecordSchema = t.Object({
  node: t.Optional(t.String({ description: 'The node name.' })),
  id: t.Optional(t.String({ description: 'The unique node identifier.' })),
  pid: t.Optional(t.String({ description: 'The process identifier.' })),
  host: t.Optional(t.String({ description: 'The hostname.' })),
  ip: t.Optional(t.String({ description: 'The IP address.' })),
  port: t.Optional(t.String({ description: 'The bound transport port.' })),
  attr: t.Optional(t.String({ description: 'The attribute name.' })),
  value: t.Optional(t.String({ description: 'The attribute value.' })),
})

export const CatNodesNodesRecordSchema = t.Object({
  id: t.Optional(CommonIdSchema),
  pid: t.Optional(t.String({ description: 'The process identifier.' })),
  ip: t.Optional(t.String({ description: 'The IP address.' })),
  port: t.Optional(t.String({ description: 'The bound transport port.' })),
  http_address: t.Optional(t.String({ description: 'The bound HTTP address.' })),
  version: t.Optional(CommonVersionStringSchema),
  flavor: t.Optional(t.String({ description: 'The OpenSearch distribution flavor.' })),
  type: t.Optional(t.String({ description: 'The OpenSearch distribution type.' })),
  build: t.Optional(t.String({ description: 'The OpenSearch build hash.' })),
  jdk: t.Optional(t.String({ description: 'The Java version.' })),
  'disk.total': t.Optional(t.String()),
  'disk.used': t.Optional(t.String()),
  'disk.avail': t.Optional(t.String()),
  'disk.used_percent': t.Optional(CommonPercentageStringSchema),
  'heap.current': t.Optional(t.String({ description: 'The used heap.' })),
  'heap.percent': t.Optional(CommonPercentageStringSchema),
  'heap.max': t.Optional(t.String({ description: 'The maximum configured heap.' })),
  'ram.current': t.Optional(t.String({ description: 'The used machine memory.' })),
  'ram.percent': t.Optional(CommonPercentageStringSchema),
  'ram.max': t.Optional(t.String({ description: 'The total machine memory.' })),
  'file_desc.current': t.Optional(t.String({ description: 'The used file descriptors.' })),
  'file_desc.percent': t.Optional(CommonPercentageStringSchema),
  'file_desc.max': t.Optional(t.String({ description: 'The maximum number of file descriptors.' })),
  cpu: t.Optional(t.String({ description: 'The recent system CPU usage as a percentage.' })),
  load_1m: t.Optional(t.String({ description: 'The load average for the most recent minute.' })),
  load_5m: t.Optional(t.String({ description: 'The load average for the last five minutes.' })),
  load_15m: t.Optional(t.String({ description: 'The load average for the last fifteen minutes.' })),
  uptime: t.Optional(t.String({ description: 'The node uptime.' })),
  'node.role': t.Optional(
    t.String({
      description:
        'The roles of the node.\nReturned values include `c`(cold node), `d`(data node), `f`(frozen node), `h`(hot node), `i`(ingest node), `l`(machine learning node), `m` (cluster-manager eligible node), `r`(remote cluster client node), `s`(content node), `t`(transform node), `v`(voting-only node), `w`(warm node),and `-`(coordinating node only).',
    }),
  ),
  'node.roles': t.Optional(
    t.String({
      description:
        'A comma-separated list of the roles of the node.\nReturned values may include but are not limited to: `data`, `ingest`, `master`, `cluster_manager`, `remote_cluster_client`, `search`, and `-`(coordinating node only).',
    }),
  ),
  cluster_manager: t.Optional(
    t.String({
      description:
        'Indicates whether the node is the elected cluster-manager node.\nReturned values include `*`(elected cluster-manager) and `-`(not elected cluster-manager).',
    }),
  ),
  master: t.Optional(
    t.String({
      description:
        'Indicates whether the node is the elected cluster-manager node.\nReturned values include `*`(elected cluster manager) and `-`(not elected cluster manager).',
    }),
  ),
  name: t.Optional(CommonNameSchema),
  'completion.size': t.Optional(t.String({ description: 'The size of completion.' })),
  'fielddata.memory_size': t.Optional(t.String({ description: 'The used field data cache.' })),
  'fielddata.evictions': t.Optional(t.String({ description: 'The field data evictions.' })),
  'query_cache.memory_size': t.Optional(t.String({ description: 'The used query cache.' })),
  'query_cache.evictions': t.Optional(t.String({ description: 'The query cache evictions.' })),
  'query_cache.hit_count': t.Optional(t.String({ description: 'The query cache hit counts.' })),
  'query_cache.miss_count': t.Optional(t.String({ description: 'The query cache miss counts.' })),
  'request_cache.memory_size': t.Optional(t.String({ description: 'The used request cache.' })),
  'request_cache.evictions': t.Optional(t.String({ description: 'The request cache evictions.' })),
  'request_cache.hit_count': t.Optional(t.String({ description: 'The request cache hit counts.' })),
  'request_cache.miss_count': t.Optional(
    t.String({ description: 'The request cache miss counts.' }),
  ),
  'flush.total': t.Optional(t.String({ description: 'The number of flushes.' })),
  'flush.total_time': t.Optional(t.String({ description: 'The time spent in flush.' })),
  'get.current': t.Optional(t.String({ description: 'The number of current get ops.' })),
  'get.time': t.Optional(t.String({ description: 'The time spent in get.' })),
  'get.total': t.Optional(t.String({ description: 'The number of get ops.' })),
  'get.exists_time': t.Optional(t.String({ description: 'The time spent in successful gets.' })),
  'get.exists_total': t.Optional(
    t.String({ description: 'The number of successful get operations.' }),
  ),
  'get.missing_time': t.Optional(t.String({ description: 'The time spent in failed gets.' })),
  'get.missing_total': t.Optional(t.String({ description: 'The number of failed gets.' })),
  'indexing.delete_current': t.Optional(
    t.String({ description: 'The number of current deletions.' }),
  ),
  'indexing.delete_time': t.Optional(t.String({ description: 'The time spent in deletions.' })),
  'indexing.delete_total': t.Optional(
    t.String({ description: 'The number of delete operations.' }),
  ),
  'indexing.index_current': t.Optional(
    t.String({ description: 'The number of current indexing operations.' }),
  ),
  'indexing.index_time': t.Optional(t.String({ description: 'The time spent in indexing.' })),
  'indexing.index_total': t.Optional(
    t.String({ description: 'The number of indexing operations.' }),
  ),
  'indexing.index_failed': t.Optional(
    t.String({ description: 'The number of failed indexing operations.' }),
  ),
  'merges.current': t.Optional(t.String({ description: 'The number of current merges.' })),
  'merges.current_docs': t.Optional(
    t.String({ description: 'The number of current merging docs.' }),
  ),
  'merges.current_size': t.Optional(t.String({ description: 'The size of current merges.' })),
  'merges.total': t.Optional(
    t.String({ description: 'The number of completed merge operations.' }),
  ),
  'merges.total_docs': t.Optional(t.String({ description: 'The docs merged.' })),
  'merges.total_size': t.Optional(t.String({ description: 'The size merged.' })),
  'merges.total_time': t.Optional(t.String({ description: 'The time spent in merges.' })),
  'refresh.total': t.Optional(t.String({ description: 'The total refreshes.' })),
  'refresh.time': t.Optional(t.String({ description: 'The time spent in refreshes.' })),
  'refresh.external_total': t.Optional(t.String({ description: 'The total external refreshes.' })),
  'refresh.external_time': t.Optional(
    t.String({ description: 'The time spent in external refreshes.' }),
  ),
  'refresh.listeners': t.Optional(
    t.String({ description: 'The number of pending refresh listeners.' }),
  ),
  'script.compilations': t.Optional(t.String({ description: 'The total script compilations.' })),
  'script.cache_evictions': t.Optional(
    t.String({ description: 'The total compiled scripts evicted from the cache.' }),
  ),
  'script.compilation_limit_triggered': t.Optional(
    t.String({ description: 'The script cache compilation limit triggered.' }),
  ),
  'search.fetch_current': t.Optional(
    t.String({ description: 'The current fetch phase operations.' }),
  ),
  'search.fetch_time': t.Optional(t.String({ description: 'The time spent in fetch phase.' })),
  'search.fetch_total': t.Optional(t.String({ description: 'The total fetch operations.' })),
  'search.open_contexts': t.Optional(t.String({ description: 'The open search contexts.' })),
  'search.query_current': t.Optional(
    t.String({ description: 'The current query phase operations.' }),
  ),
  'search.query_time': t.Optional(t.String({ description: 'The time spent in query phase.' })),
  'search.query_total': t.Optional(t.String({ description: 'The total query phase operations.' })),
  'search.concurrent_query_current': t.Optional(t.String()),
  'search.concurrent_query_time': t.Optional(t.String()),
  'search.concurrent_query_total': t.Optional(t.String()),
  'search.concurrent_avg_slice_count': t.Optional(t.String()),
  'search.scroll_current': t.Optional(t.String({ description: 'The open scroll contexts.' })),
  'search.scroll_time': t.Optional(
    t.String({ description: 'The time scroll contexts held open.' }),
  ),
  'search.scroll_total': t.Optional(t.String({ description: 'The completed scroll contexts.' })),
  'search.point_in_time_current': t.Optional(t.String()),
  'search.point_in_time_time': t.Optional(t.String()),
  'search.point_in_time_total': t.Optional(t.String()),
  'segments.count': t.Optional(t.String({ description: 'The number of segments.' })),
  'segments.memory': t.Optional(t.String({ description: 'The memory used by segments.' })),
  'segments.index_writer_memory': t.Optional(
    t.String({ description: 'The memory used by the index writer.' }),
  ),
  'segments.version_map_memory': t.Optional(
    t.String({ description: 'The memory used by the version map.' }),
  ),
  'segments.fixed_bitset_memory': t.Optional(
    t.String({
      description:
        'The memory used by fixed bit sets for nested object field types and export type filters for types referred in `_parent` fields.',
    }),
  ),
  'suggest.current': t.Optional(
    t.String({ description: 'The number of current suggest operations.' }),
  ),
  'suggest.time': t.Optional(t.String({ description: 'The time spend in suggest.' })),
  'suggest.total': t.Optional(t.String({ description: 'The number of suggest operations.' })),
  'bulk.total_operations': t.Optional(
    t.String({ description: 'The number of bulk shard operations.' }),
  ),
  'bulk.total_time': t.Optional(t.String({ description: 'The time spend in shard bulk.' })),
  'bulk.total_size_in_bytes': t.Optional(
    t.String({ description: 'The total size in bytes of shard bulk.' }),
  ),
  'bulk.avg_time': t.Optional(t.String({ description: 'The average time spend in shard bulk.' })),
  'bulk.avg_size_in_bytes': t.Optional(
    t.String({ description: 'The average size in bytes of shard bulk.' }),
  ),
})

export const CatPendingTasksPendingTasksRecordSchema = t.Object({
  insertOrder: t.Optional(t.String({ description: 'The task insertion order.' })),
  timeInQueue: t.Optional(
    t.String({ description: 'Indicates how long the task has been in queue.' }),
  ),
  priority: t.Optional(t.String({ description: 'The task priority.' })),
  source: t.Optional(t.String({ description: 'The task source.' })),
})

export const CatPluginsPluginsRecordSchema = t.Object({
  id: t.Optional(CommonNodeIdSchema),
  name: t.Optional(CommonNameSchema),
  component: t.Optional(t.String({ description: 'The component name.' })),
  version: t.Optional(CommonVersionStringSchema),
  description: t.Optional(t.String({ description: 'The plugin details.' })),
  type: t.Optional(t.String({ description: 'The plugin type.' })),
})

export const CatRecoveryRecoveryRecordSchema = t.Object({
  index: t.Optional(CommonIndexNameSchema),
  shard: t.Optional(t.String({ description: 'The shard name.' })),
  start_time: t.Optional(CommonDateTimeSchema),
  start_time_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  stop_time: t.Optional(CommonDateTimeSchema),
  stop_time_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  time: t.Optional(CommonDurationSchema),
  type: t.Optional(t.String({ description: 'The recovery type.' })),
  stage: t.Optional(t.String({ description: 'The recovery stage.' })),
  source_host: t.Optional(t.String({ description: 'The source host.' })),
  source_node: t.Optional(t.String({ description: 'The source node name.' })),
  target_host: t.Optional(t.String({ description: 'The target host.' })),
  target_node: t.Optional(t.String({ description: 'The target node name.' })),
  repository: t.Optional(t.String({ description: 'The repository name.' })),
  snapshot: t.Optional(t.String({ description: 'The snapshot name.' })),
  files: t.Optional(t.String({ description: 'The number of files to recover.' })),
  files_recovered: t.Optional(t.String({ description: 'The files recovered.' })),
  files_percent: t.Optional(CommonPercentageStringSchema),
  files_total: t.Optional(t.String({ description: 'The total number of files.' })),
  bytes: t.Optional(t.String({ description: 'The number of bytes to recover.' })),
  bytes_recovered: t.Optional(t.String({ description: 'The bytes recovered.' })),
  bytes_percent: t.Optional(CommonPercentageStringSchema),
  bytes_total: t.Optional(t.String({ description: 'The total number of bytes.' })),
  translog_ops: t.Optional(
    t.String({ description: 'The number of translog operations to recover.' }),
  ),
  translog_ops_recovered: t.Optional(
    t.String({ description: 'The translog operations recovered.' }),
  ),
  translog_ops_percent: t.Optional(CommonPercentageStringSchema),
})

export const CatRepositoriesRepositoriesRecordSchema = t.Object({
  id: t.Optional(t.String({ description: 'The unique repository identifier.' })),
  type: t.Optional(t.String({ description: 'The repository type.' })),
})

export const CatSegmentReplicationSegmentReplicationRecordSchema = t.Object({
  shardId: t.Optional(t.String()),
  target_node: t.Optional(t.String()),
  target_host: t.Optional(t.String()),
  checkpoints_behind: t.Optional(t.String()),
  bytes_behind: t.Optional(t.String()),
  current_lag: t.Optional(t.String()),
  last_completed_lag: t.Optional(t.String()),
  rejected_requests: t.Optional(t.String()),
  stage: t.Optional(t.String()),
  time: t.Optional(t.String()),
  files_fetched: t.Optional(t.String()),
  files_percent: t.Optional(CommonPercentageStringSchema),
  bytes_fetched: t.Optional(t.String()),
  bytes_percent: t.Optional(CommonPercentageStringSchema),
  start_time: t.Optional(t.String()),
  stop_time: t.Optional(t.String()),
  files: t.Optional(t.String()),
  files_total: t.Optional(t.String()),
  bytes: t.Optional(t.String()),
  bytes_total: t.Optional(t.String()),
  replicating_stage_time_taken: t.Optional(t.String()),
  get_checkpoint_info_stage_time_taken: t.Optional(t.String()),
  file_diff_stage_time_taken: t.Optional(t.String()),
  get_files_stage_time_taken: t.Optional(t.String()),
  finalize_replication_stage_time_taken: t.Optional(t.String()),
})

export const CatSegmentsSegmentsRecordSchema = t.Object({
  index: t.Optional(CommonIndexNameSchema),
  shard: t.Optional(t.String({ description: 'The shard name.' })),
  prirep: t.Optional(t.String({ description: 'The shard type: `primary` or `replica`.' })),
  ip: t.Optional(t.String({ description: 'The IP address of the node where it lives.' })),
  id: t.Optional(CommonNodeIdSchema),
  segment: t.Optional(
    t.String({
      description:
        'The segment name, which is derived from the segment generation and used internally to create file names in the directory of the shard.',
    }),
  ),
  generation: t.Optional(
    t.String({
      description:
        'The segment generation number.\nOpenSearch increments this generation number for each segment written then uses this number to derive the segment name.',
    }),
  ),
  'docs.count': t.Optional(
    t.String({
      description:
        'The number of documents in the segment.\nThis excludes deleted documents and counts any nested documents separately from their parents.\nIt also excludes documents which were indexed recently and do not yet belong to a segment.',
    }),
  ),
  'docs.deleted': t.Optional(
    t.String({
      description:
        'The number of deleted documents in the segment, which might be higher or lower than the number of delete operations you have performed.\nThis number excludes deletes that were performed recently and do not yet belong to a segment.\nDeleted documents are cleaned up by the automatic merge process if it makes sense to do so.\nAlso, OpenSearch creates extra deleted documents to internally track the recent history of operations on a shard.',
    }),
  ),
  size: t.Optional(CommonHumanReadableByteCountSchema),
  'size.memory': t.Optional(t.String()),
  committed: t.Optional(
    t.String({
      description:
        'If `true`, the segment is synced to disk.\nSegments that are synced can survive a hard reboot.\nIf `false`, the data from uncommitted segments is also stored in the transaction log so that OpenSearch is able to replay changes on the next start.',
    }),
  ),
  searchable: t.Optional(
    t.String({
      description:
        'If `true`, the segment is searchable.\nIf `false`, the segment has most likely been written to disk but needs a refresh to be searchable.',
    }),
  ),
  version: t.Optional(CommonVersionStringSchema),
  compound: t.Optional(
    t.String({
      description:
        'If `true`, the segment is stored in a compound file.\nThis means Lucene merged all files from the segment in a single file to save file descriptors.',
    }),
  ),
})

export const CatShardsShardsRecordSchema = t.Object({
  index: t.Optional(t.String({ description: 'The index name.' })),
  shard: t.Optional(t.String({ description: 'The shard name.' })),
  prirep: t.Optional(t.String({ description: 'The shard type: `primary` or `replica`.' })),
  state: t.Optional(
    t.String({
      description:
        'The shard state.\nReturned values include:\n`INITIALIZING`: The shard is recovering from a peer shard or gateway.\n`RELOCATING`: The shard is relocating.\n`STARTED`: The shard has started.\n`UNASSIGNED`: The shard is not assigned to any node.',
    }),
  ),
  docs: t.Optional(
    t.Union([t.String({ description: 'The number of documents in the shard.' }), t.Null()]),
  ),
  store: t.Optional(
    t.Union([t.String({ description: 'The disk space used by the shard.' }), t.Null()]),
  ),
  ip: t.Optional(t.Union([t.String({ description: 'The IP address of the node.' }), t.Null()])),
  id: t.Optional(
    t.Union([t.String({ description: 'The unique identifier for the node.' }), t.Null()]),
  ),
  node: t.Optional(t.Union([t.String({ description: 'The name of node.' }), t.Null()])),
  sync_id: t.Optional(t.Union([t.String({ description: 'The sync identifier.' }), t.Null()])),
  'unassigned.reason': t.Optional(
    t.Union([
      t.String({
        description:
          "The reason for the last change to the state of an unassigned shard.\nIt does not explain why the shard is currently unassigned; use the cluster allocation explain API for that information.\nReturned values include:\n`ALLOCATION_FAILED`: Unassigned as a result of a failed allocation of the shard.\n`CLUSTER_RECOVERED`: Unassigned as a result of a full cluster recovery.\n`DANGLING_INDEX_IMPORTED`: Unassigned as a result of importing a dangling index.\n`EXISTING_INDEX_RESTORED`: Unassigned as a result of restoring into a closed index.\n`FORCED_EMPTY_PRIMARY`: The shard's allocation was last modified by forcing an empty primary using the cluster reroute API.\n`INDEX_CLOSED`: Unassigned because the index was closed.\n`INDEX_CREATED`: Unassigned as a result of an API creation of an index.\n`INDEX_REOPENED`: Unassigned as a result of opening a closed index.\n`MANUAL_ALLOCATION`: The shard's allocation was last modified by the cluster reroute API.\n`NEW_INDEX_RESTORED`: Unassigned as a result of restoring into a new index.\n`NODE_LEFT`: Unassigned as a result of the node hosting it leaving the cluster.\n`NODE_RESTARTING`: Similar to `NODE_LEFT`, except that the node was registered as restarting using the node shutdown API.\n`PRIMARY_FAILED`: The shard was initializing as a replica, but the primary shard failed before the initialization completed.\n`REALLOCATED_REPLICA`: A better replica location is identified and causes the existing replica allocation to be cancelled.\n`REINITIALIZED`: When a shard moves from started back to initializing.\n`REPLICA_ADDED`: Unassigned as a result of explicit addition of a replica.\n`REROUTE_CANCELLED`: Unassigned as a result of explicit cancel reroute command.",
      }),
      t.Null(),
    ]),
  ),
  'unassigned.at': t.Optional(
    t.Union([
      t.String({
        description:
          'The time at which the shard became unassigned in Coordinated Universal Time (UTC).',
      }),
      t.Null(),
    ]),
  ),
  'unassigned.for': t.Optional(
    t.Union([
      t.String({
        description:
          'The time at which the shard was requested to be unassigned in Coordinated Universal Time (UTC).',
      }),
      t.Null(),
    ]),
  ),
  'unassigned.details': t.Optional(
    t.Union([
      t.String({
        description:
          'Additional details as to why the shard became unassigned.\nIt does not explain why the shard is not assigned; use the cluster allocation explain API for that information.',
      }),
      t.Null(),
    ]),
  ),
  'recoverysource.type': t.Optional(
    t.Union([t.String({ description: 'The type of recovery source.' }), t.Null()]),
  ),
  'completion.size': t.Optional(
    t.Union([t.String({ description: 'The size of completion.' }), t.Null()]),
  ),
  'fielddata.memory_size': t.Optional(
    t.Union([t.String({ description: 'The used field data cache memory.' }), t.Null()]),
  ),
  'fielddata.evictions': t.Optional(
    t.Union([t.String({ description: 'The field data cache evictions.' }), t.Null()]),
  ),
  'query_cache.memory_size': t.Optional(
    t.Union([t.String({ description: 'The used query cache memory.' }), t.Null()]),
  ),
  'query_cache.evictions': t.Optional(
    t.Union([t.String({ description: 'The query cache evictions.' }), t.Null()]),
  ),
  'flush.total': t.Optional(
    t.Union([t.String({ description: 'The number of flushes.' }), t.Null()]),
  ),
  'flush.total_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in flush.' }), t.Null()]),
  ),
  'get.current': t.Optional(
    t.Union([t.String({ description: 'The number of current get operations.' }), t.Null()]),
  ),
  'get.time': t.Optional(
    t.Union([t.String({ description: 'The time spent in get operations.' }), t.Null()]),
  ),
  'get.total': t.Optional(
    t.Union([t.String({ description: 'The number of get operations.' }), t.Null()]),
  ),
  'get.exists_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in successful get operations.' }), t.Null()]),
  ),
  'get.exists_total': t.Optional(
    t.Union([t.String({ description: 'The number of successful get operations.' }), t.Null()]),
  ),
  'get.missing_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in failed get operations.' }), t.Null()]),
  ),
  'get.missing_total': t.Optional(
    t.Union([t.String({ description: 'The number of failed get operations.' }), t.Null()]),
  ),
  'indexing.delete_current': t.Optional(
    t.Union([t.String({ description: 'The number of current deletion operations.' }), t.Null()]),
  ),
  'indexing.delete_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in deletion operations.' }), t.Null()]),
  ),
  'indexing.delete_total': t.Optional(
    t.Union([t.String({ description: 'The number of delete operations.' }), t.Null()]),
  ),
  'indexing.index_current': t.Optional(
    t.Union([t.String({ description: 'The number of current indexing operations.' }), t.Null()]),
  ),
  'indexing.index_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in indexing operations.' }), t.Null()]),
  ),
  'indexing.index_total': t.Optional(
    t.Union([t.String({ description: 'The number of indexing operations.' }), t.Null()]),
  ),
  'indexing.index_failed': t.Optional(
    t.Union([t.String({ description: 'The number of failed indexing operations.' }), t.Null()]),
  ),
  'merges.current': t.Optional(
    t.Union([t.String({ description: 'The number of current merge operations.' }), t.Null()]),
  ),
  'merges.current_docs': t.Optional(
    t.Union([t.String({ description: 'The number of current merging documents.' }), t.Null()]),
  ),
  'merges.current_size': t.Optional(
    t.Union([t.String({ description: 'The size of current merge operations.' }), t.Null()]),
  ),
  'merges.total': t.Optional(
    t.Union([t.String({ description: 'The number of completed merge operations.' }), t.Null()]),
  ),
  'merges.total_docs': t.Optional(
    t.Union([t.String({ description: 'The number of merged documents.' }), t.Null()]),
  ),
  'merges.total_size': t.Optional(
    t.Union([t.String({ description: 'The size of current merges.' }), t.Null()]),
  ),
  'merges.total_time': t.Optional(
    t.Union([t.String({ description: 'The time spent merging documents.' }), t.Null()]),
  ),
  'refresh.total': t.Optional(
    t.Union([t.String({ description: 'The total number of refreshes.' }), t.Null()]),
  ),
  'refresh.time': t.Optional(
    t.Union([t.String({ description: 'The time spent in refreshes.' }), t.Null()]),
  ),
  'refresh.external_total': t.Optional(
    t.Union([t.String({ description: 'The total number of external refreshes.' }), t.Null()]),
  ),
  'refresh.external_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in external refreshes.' }), t.Null()]),
  ),
  'refresh.listeners': t.Optional(
    t.Union([t.String({ description: 'The number of pending refresh listeners.' }), t.Null()]),
  ),
  'search.fetch_current': t.Optional(
    t.Union([t.String({ description: 'The current fetch phase operations.' }), t.Null()]),
  ),
  'search.fetch_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in fetch phase.' }), t.Null()]),
  ),
  'search.fetch_total': t.Optional(
    t.Union([t.String({ description: 'The total number of fetch operations.' }), t.Null()]),
  ),
  'search.open_contexts': t.Optional(
    t.Union([t.String({ description: 'The number of open search contexts.' }), t.Null()]),
  ),
  'search.query_current': t.Optional(
    t.Union([t.String({ description: 'The current query phase operations.' }), t.Null()]),
  ),
  'search.query_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in query phase.' }), t.Null()]),
  ),
  'search.query_total': t.Optional(
    t.Union([t.String({ description: 'The total number of query phase operations.' }), t.Null()]),
  ),
  'search.concurrent_query_current': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_query_time': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_query_total': t.Optional(t.Union([t.String(), t.Null()])),
  'search.concurrent_avg_slice_count': t.Optional(t.Union([t.String(), t.Null()])),
  'search.scroll_current': t.Optional(
    t.Union([t.String({ description: 'The open scroll contexts.' }), t.Null()]),
  ),
  'search.scroll_time': t.Optional(
    t.Union([t.String({ description: 'The time scroll contexts were held open.' }), t.Null()]),
  ),
  'search.scroll_total': t.Optional(
    t.Union([t.String({ description: 'The number of completed scroll contexts.' }), t.Null()]),
  ),
  'search.point_in_time_current': t.Optional(t.Union([t.String(), t.Null()])),
  'search.point_in_time_time': t.Optional(t.Union([t.String(), t.Null()])),
  'search.point_in_time_total': t.Optional(t.Union([t.String(), t.Null()])),
  'search.search_idle_reactivate_count_total': t.Optional(t.Union([t.String(), t.Null()])),
  'segments.count': t.Optional(
    t.Union([t.String({ description: 'The number of segments.' }), t.Null()]),
  ),
  'segments.memory': t.Optional(
    t.Union([t.String({ description: 'The memory used by segments.' }), t.Null()]),
  ),
  'segments.index_writer_memory': t.Optional(
    t.Union([t.String({ description: 'The memory used by the index writer.' }), t.Null()]),
  ),
  'segments.version_map_memory': t.Optional(
    t.Union([t.String({ description: 'The memory used by the version map.' }), t.Null()]),
  ),
  'segments.fixed_bitset_memory': t.Optional(
    t.Union([
      t.String({
        description:
          'The memory used by fixed bit sets for nested object field types and export type filters for types referred in `_parent` fields.',
      }),
      t.Null(),
    ]),
  ),
  'seq_no.max': t.Optional(
    t.Union([t.String({ description: 'The maximum sequence number.' }), t.Null()]),
  ),
  'seq_no.local_checkpoint': t.Optional(
    t.Union([t.String({ description: 'The local checkpoint.' }), t.Null()]),
  ),
  'seq_no.global_checkpoint': t.Optional(
    t.Union([t.String({ description: 'The global checkpoint.' }), t.Null()]),
  ),
  'warmer.current': t.Optional(
    t.Union([t.String({ description: 'The number of current warmer operations.' }), t.Null()]),
  ),
  'warmer.total': t.Optional(
    t.Union([t.String({ description: 'The total number of warmer operations.' }), t.Null()]),
  ),
  'warmer.total_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in warmer operations.' }), t.Null()]),
  ),
  'path.data': t.Optional(t.Union([t.String({ description: 'The shard data path.' }), t.Null()])),
  'path.state': t.Optional(t.Union([t.String({ description: 'The shard state path.' }), t.Null()])),
  'bulk.total_operations': t.Optional(
    t.Union([t.String({ description: 'The number of bulk shard operations.' }), t.Null()]),
  ),
  'bulk.total_time': t.Optional(
    t.Union([t.String({ description: 'The time spent in shard bulk operations.' }), t.Null()]),
  ),
  'bulk.total_size_in_bytes': t.Optional(
    t.Union([
      t.String({ description: 'The total size in bytes of shard bulk operations.' }),
      t.Null(),
    ]),
  ),
  'bulk.avg_time': t.Optional(
    t.Union([
      t.String({ description: 'The average time spent in shard bulk operations.' }),
      t.Null(),
    ]),
  ),
  'bulk.avg_size_in_bytes': t.Optional(
    t.Union([
      t.String({ description: 'The average size in bytes of shard bulk operations.' }),
      t.Null(),
    ]),
  ),
  'docs.deleted': t.Optional(t.Union([t.String(), t.Null()])),
})

export const CatSnapshotsSnapshotsRecordSchema = t.Object({
  id: t.Optional(t.String({ description: 'The unique identifier for the snapshot.' })),
  repository: t.Optional(t.String({ description: 'The repository name.' })),
  status: t.Optional(
    t.String({
      description:
        'The state of the snapshot process.\nReturned values include:\n`FAILED`: The snapshot process failed.\n`INCOMPATIBLE`: The snapshot process is incompatible with the current cluster version.\n`IN_PROGRESS`: The snapshot process started but has not completed.\n`PARTIAL`: The snapshot process completed with a partial success.\n`SUCCESS`: The snapshot process completed with a full success.',
    }),
  ),
  start_epoch: t.Optional(CommonStringifiedEpochTimeUnitSecondsSchema),
  start_time: t.Optional(CommonTimeOfDaySchema),
  end_epoch: t.Optional(CommonStringifiedEpochTimeUnitSecondsSchema),
  end_time: t.Optional(CommonTimeOfDaySchema),
  duration: t.Optional(CommonDurationSchema),
  indices: t.Optional(t.String({ description: 'The number of indexes in the snapshot.' })),
  successful_shards: t.Optional(
    t.String({ description: 'The number of successful shards in the snapshot.' }),
  ),
  failed_shards: t.Optional(
    t.String({ description: 'The number of failed shards in the snapshot.' }),
  ),
  total_shards: t.Optional(
    t.String({ description: 'The total number of shards in the snapshot.' }),
  ),
  reason: t.Optional(t.String({ description: 'The reason for any snapshot failures.' })),
})

export const CatTasksTasksRecordSchema = t.Object({
  id: t.Optional(CommonIdSchema),
  action: t.Optional(t.String({ description: 'The task action.' })),
  task_id: t.Optional(CommonIdSchema),
  parent_task_id: t.Optional(t.String({ description: 'The parent task identifier.' })),
  type: t.Optional(t.String({ description: 'The task type.' })),
  start_time: t.Optional(t.String({ description: 'The start time in milliseconds.' })),
  timestamp: t.Optional(t.String({ description: 'The start time in `HH:MM:SS` format.' })),
  running_time_ns: t.Optional(t.String({ description: 'The running time in nanoseconds.' })),
  running_time: t.Optional(t.String({ description: 'The running time.' })),
  node_id: t.Optional(CommonNodeIdSchema),
  ip: t.Optional(t.String({ description: 'The IP address for the node.' })),
  port: t.Optional(t.String({ description: 'The bound transport port for the node.' })),
  node: t.Optional(t.String({ description: 'The node name.' })),
  version: t.Optional(CommonVersionStringSchema),
  x_opaque_id: t.Optional(t.String({ description: 'The X-Opaque-ID header.' })),
  description: t.Optional(t.String({ description: 'The task action description.' })),
})

export const CatTemplatesTemplatesRecordSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  index_patterns: t.Optional(t.String({ description: 'The template index patterns.' })),
  order: t.Optional(
    t.String({ description: 'The template application order or priority number.' }),
  ),
  version: t.Optional(
    t.Union([CommonVersionStringSchema, t.Null()], { description: 'The template version.' }),
  ),
  composed_of: t.Optional(
    t.String({ description: 'The component templates that comprise the index template.' }),
  ),
})

export const CatThreadPoolThreadPoolRecordSchema = t.Object({
  node_name: t.Optional(t.String({ description: 'The node name.' })),
  node_id: t.Optional(CommonNodeIdSchema),
  ephemeral_node_id: t.Optional(t.String({ description: 'The ephemeral node identifier.' })),
  pid: t.Optional(t.String({ description: 'The process identifier.' })),
  host: t.Optional(t.String({ description: 'The hostname for the current node.' })),
  ip: t.Optional(t.String({ description: 'The IP address for the current node.' })),
  port: t.Optional(t.String({ description: 'The bound transport port for the current node.' })),
  name: t.Optional(t.String({ description: 'The thread pool name.' })),
  type: t.Optional(
    t.String({
      description:
        'The thread pool type.\nReturned values include `fixed`, `fixed_auto_queue_size`, `direct`, and `scaling`.',
    }),
  ),
  active: t.Optional(
    t.String({ description: 'The number of active threads in the current thread pool.' }),
  ),
  pool_size: t.Optional(
    t.String({ description: 'The number of threads in the current thread pool.' }),
  ),
  queue: t.Optional(t.String({ description: 'The number of tasks currently in queue.' })),
  queue_size: t.Optional(
    t.String({ description: 'The maximum number of tasks permitted in the queue.' }),
  ),
  rejected: t.Optional(t.String({ description: 'The number of rejected tasks.' })),
  largest: t.Optional(
    t.String({ description: 'The highest number of active threads in the current thread pool.' }),
  ),
  completed: t.Optional(t.String({ description: 'The number of completed tasks.' })),
  total_wait_time: t.Optional(t.String()),
  core: t.Optional(
    t.Union([
      t.String({
        description: 'The core number of active threads allowed in a scaling thread pool.',
      }),
      t.Null(),
    ]),
  ),
  max: t.Optional(
    t.Union([
      t.String({
        description: 'The maximum number of active threads allowed in a scaling thread pool.',
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Union([
      t.String({ description: 'The number of active threads allowed in a fixed thread pool.' }),
      t.Null(),
    ]),
  ),
  keep_alive: t.Optional(
    t.Union([t.String({ description: 'The thread keep alive time.' }), t.Null()]),
  ),
})

export const IndicesCommonSoftDeletesRetentionSchema = t.Object(
  { operations: t.Optional(CommonStringifiedLongSchema) },
  { description: 'The retention configuration for soft deletes.' },
)

export const IndicesCommonRetentionLeaseSchema = t.Object(
  { period: CommonDurationSchema },
  { description: 'The retention lease configuration.' },
)

export const IndicesCommonSoftDeletesSchema = t.Object(
  {
    enabled: t.Optional(CommonStringifiedBooleanSchema),
    retention: t.Optional(IndicesCommonSoftDeletesRetentionSchema),
    retention_lease: t.Optional(IndicesCommonRetentionLeaseSchema),
  },
  { description: 'The configuration for soft deletes.' },
)

export const IndicesCommonSegmentSortOrderSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'The sort order for segments.',
  default: undefined,
})

export const IndicesCommonSegmentSortModeSchema = t.UnionEnum(['max', 'min'], {
  description: 'The sort mode for segments.',
  default: undefined,
})

export const IndicesCommonSegmentSortMissingSchema = t.UnionEnum(['_first', '_last'], {
  description: 'The handling of missing values in segment sorting.',
  default: undefined,
})

export const IndicesCommonIndexSegmentSortSchema = t.Object(
  {
    field: t.Optional(CommonFieldsSchema),
    order: t.Optional(
      t.Union([IndicesCommonSegmentSortOrderSchema, t.Array(IndicesCommonSegmentSortOrderSchema)]),
    ),
    mode: t.Optional(
      t.Union([IndicesCommonSegmentSortModeSchema, t.Array(IndicesCommonSegmentSortModeSchema)]),
    ),
    missing: t.Optional(
      t.Union([
        IndicesCommonSegmentSortMissingSchema,
        t.Array(IndicesCommonSegmentSortMissingSchema),
      ]),
    ),
  },
  { description: 'The configuration for segment sorting.' },
)

export const IndicesCommonIndexCheckOnStartupSchema = t.UnionEnum(['checksum', 'false', 'true'], {
  description: 'The type of check to perform when starting an index.',
  default: undefined,
})

export const IndicesCommonIndexSettingsMergeLogByteSizePolicySchema = t.Object(
  {
    max_merge_segment: t.Optional(CommonHumanReadableByteCountSchema),
    max_merge_segment_forced_merge: t.Optional(CommonHumanReadableByteCountSchema),
    max_merged_docs: t.Optional(CommonStringifiedIntegerSchema),
    merge_factor: t.Optional(CommonStringifiedIntegerSchema),
    min_merge: t.Optional(CommonHumanReadableByteCountSchema),
    no_cfs_ratio: t.Optional(CommonStringifiedDoubleSchema),
  },
  { description: 'The configuration for log byte size merge policy.' },
)

export const IndicesCommonIndexSettingsMergePolicyNameSchema = t.UnionEnum(
  ['default', 'log_byte_size', 'tiered'],
  { description: 'The type of merge policy.', default: undefined },
)

export const IndicesCommonIndexSettingsMergeTieredPolicySchema = t.Object(
  {
    deletes_pct_allowed: t.Optional(CommonStringifiedDoubleSchema),
    expunge_deletes_allowed: t.Optional(CommonStringifiedDoubleSchema),
    floor_segment: t.Optional(CommonHumanReadableByteCountSchema),
    max_merge_at_once: t.Optional(CommonStringifiedIntegerSchema),
    max_merge_at_once_explicit: t.Optional(CommonStringifiedIntegerSchema),
    max_merged_segment: t.Optional(CommonHumanReadableByteCountSchema),
    reclaim_deletes_weight: t.Optional(CommonStringifiedDoubleSchema),
    segments_per_tier: t.Optional(CommonStringifiedDoubleSchema),
  },
  { description: 'The configuration for tiered merge policy.' },
)

export const IndicesCommonIndexSettingsMergePolicySchema = t.Union(
  [
    IndicesCommonIndexSettingsMergePolicyNameSchema,
    IndicesCommonIndexSettingsMergeTieredPolicySchema,
  ],
  { description: 'The policy configuration for segment merging.' },
)

export const IndicesCommonIndexSettingsMergeSchedulerSchema = t.Object(
  {
    auto_throttle: t.Optional(CommonStringifiedBooleanSchema),
    max_thread_count: t.Optional(CommonStringifiedIntegerSchema),
    max_merge_count: t.Optional(CommonStringifiedIntegerSchema),
  },
  { description: 'The configuration for merge scheduling.' },
)

export const IndicesCommonIndexSettingsMergeSchema = t.Object(
  {
    log_byte_size_policy: t.Optional(IndicesCommonIndexSettingsMergeLogByteSizePolicySchema),
    policy: t.Optional(IndicesCommonIndexSettingsMergePolicySchema),
    'policy.deletes_pct_allowed': t.Optional(CommonStringifiedDoubleSchema),
    'policy.expunge_deletes_allowed': t.Optional(CommonStringifiedDoubleSchema),
    'policy.floor_segment': t.Optional(CommonHumanReadableByteCountSchema),
    'policy.max_merge_at_once': t.Optional(CommonStringifiedIntegerSchema),
    'policy.max_merged_segment': t.Optional(CommonHumanReadableByteCountSchema),
    'policy.reclaim_deletes_weight': t.Optional(CommonStringifiedDoubleSchema),
    'policy.segments_per_tier': t.Optional(CommonStringifiedDoubleSchema),
    scheduler: t.Optional(IndicesCommonIndexSettingsMergeSchedulerSchema),
  },
  { description: 'The configuration for segment merging.' },
)

export const IndicesCommonIndexSettingsSearchConcurrentSchema = t.Object(
  { max_slice_count: t.Optional(CommonStringifiedIntegerSchema) },
  { description: 'The configuration for concurrent search operations.' },
)

export const IndicesCommonIndexSettingsSearchConcurrentSegmentSearchSchema = t.Object(
  {
    mode: t.Optional(t.String({ description: 'The mode of concurrent segment search.' })),
    enabled: t.Optional(CommonStringifiedBooleanSchema),
  },
  { description: 'The configuration for concurrent segment search.' },
)

export const IndicesCommonSearchIdleSchema = t.Object(
  { after: t.Optional(CommonDurationSchema) },
  { description: 'The configuration for search idle behavior.' },
)

export const IndicesCommonSlowlogThresholdLevelsSchema = t.Object(
  {
    warn: t.Optional(CommonDurationSchema),
    info: t.Optional(CommonDurationSchema),
    debug: t.Optional(CommonDurationSchema),
    trace: t.Optional(CommonDurationSchema),
  },
  { description: 'The threshold levels for slow log.' },
)

export const IndicesCommonSearchSlowlogThresholdsSchema = t.Object(
  {
    query: t.Optional(IndicesCommonSlowlogThresholdLevelsSchema),
    fetch: t.Optional(IndicesCommonSlowlogThresholdLevelsSchema),
  },
  { description: 'The threshold configuration for search slow log.' },
)

export const IndicesCommonSearchSlowlogSchema = t.Object(
  {
    level: t.Optional(t.String({ description: 'The log level for slow searches.' })),
    reformat: t.Optional(
      t.Boolean({ description: 'Whether to reformat the logged search source.' }),
    ),
    threshold: t.Optional(IndicesCommonSearchSlowlogThresholdsSchema),
  },
  { description: 'The configuration for search slow log.' },
)

export const IndicesCommonIndexSettingsSearchStarTreeIndexSchema = t.Object({
  enabled: t.Optional(CommonStringifiedBooleanSchema),
})

export const IndicesCommonIndexSettingsSearchSchema = t.Object(
  {
    concurrent: t.Optional(IndicesCommonIndexSettingsSearchConcurrentSchema),
    concurrent_segment_search: t.Optional(
      IndicesCommonIndexSettingsSearchConcurrentSegmentSearchSchema,
    ),
    default_pipeline: t.Optional(t.String({ description: 'The default search pipeline to use.' })),
    idle: t.Optional(IndicesCommonSearchIdleSchema),
    slowlog: t.Optional(IndicesCommonSearchSlowlogSchema),
    throttled: t.Optional(CommonStringifiedBooleanSchema),
    star_tree_index: t.Optional(IndicesCommonIndexSettingsSearchStarTreeIndexSchema),
  },
  { description: 'The configuration for search operations.' },
)

export const IndicesCommonIndexSettingBlocksSchema = t.Object(
  {
    read_only: t.Optional(CommonStringifiedBooleanSchema),
    read_only_allow_delete: t.Optional(CommonStringifiedBooleanSchema),
    read: t.Optional(CommonStringifiedBooleanSchema),
    write: t.Optional(CommonStringifiedBooleanSchema),
    metadata: t.Optional(CommonStringifiedBooleanSchema),
    search_only: t.Optional(CommonStringifiedBooleanSchema),
  },
  { description: 'The block settings that control index operations.' },
)

export const IndicesCommonIndexSettingsAnalyzeSchema = t.Object(
  { max_token_count: t.Optional(CommonStringifiedIntegerSchema) },
  { description: 'The configuration for text analysis.' },
)

export const IndicesCommonIndexSettingsHighlightSchema = t.Object(
  { max_analyzed_offset: t.Optional(CommonStringifiedIntegerSchema) },
  { description: 'The configuration for highlighting.' },
)

export const IndicesCommonIndexRoutingAllocationOptionsSchema = t.Union(
  [
    t.Literal('all', { description: 'Allows shard allocation for all shards.' }),
    t.Literal('new_primaries', {
      description: 'Allows shard allocation only for new primary shards.',
    }),
    t.Literal('none', { description: 'Prevents shard allocation.' }),
    t.Literal('primaries', { description: 'Allows shard allocation only for primary shards.' }),
  ],
  { description: 'The options for shard allocation control.' },
)

export const IndicesCommonIndexRoutingAllocationIncludeSchema = t.Object(
  {
    _tier_preference: t.Optional(
      t.String({ description: 'The data tier preference for the index.' }),
    ),
    _id: t.Optional(CommonIdSchema),
  },
  { description: 'The inclusion rules for shard allocation.' },
)

export const IndicesCommonIndexRoutingAllocationInitialRecoverySchema = t.Object(
  { _id: t.Optional(CommonIdSchema) },
  { description: 'The configuration for initial shard recovery.' },
)

export const IndicesCommonIndexRoutingAllocationDiskSchema = t.Object(
  { threshold_enabled: t.Optional(CommonStringifiedBooleanSchema) },
  { description: 'The disk-based allocation settings.' },
)

export const IndicesCommonIndexRoutingAllocationSchema = t.Object(
  {
    enable: t.Optional(IndicesCommonIndexRoutingAllocationOptionsSchema),
    include: t.Optional(IndicesCommonIndexRoutingAllocationIncludeSchema),
    initial_recovery: t.Optional(IndicesCommonIndexRoutingAllocationInitialRecoverySchema),
    disk: t.Optional(IndicesCommonIndexRoutingAllocationDiskSchema),
    total_shards_per_node: t.Optional(CommonStringifiedIntegerSchema),
    total_primary_shards_per_node: t.Optional(CommonStringifiedIntegerSchema),
  },
  { description: 'The configuration for shard allocation.' },
)

export const IndicesCommonIndexRoutingRebalanceOptionsSchema = t.Union(
  [
    t.Literal('all', { description: 'Allows rebalancing of all shards.' }),
    t.Literal('none', { description: 'Prevents shard rebalancing.' }),
    t.Literal('primaries', { description: 'Allows rebalancing of primary shards only.' }),
    t.Literal('replicas', { description: 'Allows rebalancing of replica shards only.' }),
  ],
  { description: 'The options for shard rebalancing control.' },
)

export const IndicesCommonIndexRoutingRebalanceSchema = t.Object(
  { enable: IndicesCommonIndexRoutingRebalanceOptionsSchema },
  { description: 'The configuration for shard rebalancing.' },
)

export const IndicesCommonIndexRoutingSchema = t.Object(
  {
    allocation: t.Optional(IndicesCommonIndexRoutingAllocationSchema),
    rebalance: t.Optional(IndicesCommonIndexRoutingRebalanceSchema),
  },
  { description: 'The routing configuration for index operations.' },
)

export const IndicesCommonIndexSettingsLifecycleStepSchema = t.Object(
  { wait_time_threshold: t.Optional(CommonDurationSchema) },
  { description: 'The configuration for the lifecycle step execution.' },
)

export const IndicesCommonIndexSettingsLifecycleSchema = t.Object(
  {
    name: CommonNameSchema,
    indexing_complete: t.Optional(CommonStringifiedBooleanSchema),
    origination_date: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
    parse_origination_date: t.Optional(
      t.Boolean({
        description:
          "When `true`, parses the origination date from the index name. This origination date is used to calculate the index age\nfor its phase transitions. The index name must match the pattern `^.*-{date_format}-\\\\d+`, where the `date_format` is\n`yyyy.MM.dd` and the trailing digits are optional. An index that was rolled over would normally match the full format,\nfor example `logs-2016.10.31-000002`). If the index name doesn't match the pattern, index creation fails.",
      }),
    ),
    step: t.Optional(IndicesCommonIndexSettingsLifecycleStepSchema),
    rollover_alias: t.Optional(
      t.String({
        description:
          'The index alias to update when the index rolls over. Specify when using a policy that contains a rollover action.\nWhen the index rolls over, the alias is updated to reflect that the index is no longer the write index. For more\ninformation about rolling indexes, see Rollover.',
      }),
    ),
  },
  { description: 'The index lifecycle management configuration.' },
)

export const IndicesCommonIndexVersioningSchema = t.Object(
  {
    created: t.Optional(CommonVersionStringSchema),
    created_string: t.Optional(
      t.String({
        description: 'The string representation of the version when the index was created.',
      }),
    ),
  },
  { description: 'The versioning information for the index.' },
)

export const IndicesCommonTranslogDurabilitySchema = t.Union(
  [
    t.Literal('ASYNC', {
      description:
        'Asynchronous durability - acknowledges write operations after they are written to memory.',
    }),
    t.Literal('REQUEST', {
      description:
        'Request durability - acknowledges write operations after they are written to disk.',
    }),
    t.Literal('async', { description: 'Asynchronous durability (lowercase variant).' }),
    t.Literal('request', { description: 'Request durability (lowercase variant).' }),
  ],
  { description: 'The durability settings for the translog.' },
)

export const IndicesCommonTranslogRetentionSchema = t.Object(
  { size: t.Optional(CommonHumanReadableByteCountSchema), age: t.Optional(CommonDurationSchema) },
  { description: 'The retention configuration for the translog.' },
)

export const IndicesCommonTranslogSchema = t.Object(
  {
    sync_interval: t.Optional(CommonDurationSchema),
    durability: t.Optional(IndicesCommonTranslogDurabilitySchema),
    flush_threshold_size: t.Optional(CommonHumanReadableByteCountSchema),
    generation_threshold_size: t.Optional(CommonHumanReadableByteCountSchema),
    retention: t.Optional(IndicesCommonTranslogRetentionSchema),
  },
  { description: 'The translog configuration.' },
)

export const IndicesCommonIndexSettingsQueryStringSchema = t.Object(
  { lenient: t.Optional(CommonStringifiedBooleanSchema) },
  { description: 'The configuration for query string parsing.' },
)

export const IndicesCommonIndexSettingsAnalysisSchema = t.Object(
  {
    analyzer: t.Optional(
      t.Record(t.String(), CommonAnalysisAnalyzerSchema, {
        description: 'The custom analyzer configurations.',
      }),
    ),
    char_filter: t.Optional(
      t.Record(t.String(), CommonAnalysisCharFilterSchema, {
        description: 'The custom character filter configurations.',
      }),
    ),
    filter: t.Optional(
      t.Record(t.String(), CommonAnalysisTokenFilterSchema, {
        description: 'The custom token filter configurations.',
      }),
    ),
    normalizer: t.Optional(
      t.Record(t.String(), CommonAnalysisNormalizerSchema, {
        description: 'The custom normalizer configurations.',
      }),
    ),
    tokenizer: t.Optional(
      t.Record(t.String(), CommonAnalysisTokenizerSchema, {
        description: 'The custom tokenizer configurations.',
      }),
    ),
  },
  { description: 'The text analysis configuration.' },
)

export const IndicesCommonIndexSettingsQueriesCacheSchema = t.Object(
  { enabled: CommonStringifiedBooleanSchema },
  { description: 'The query cache settings.' },
)

export const IndicesCommonIndexSettingsQueriesSchema = t.Object(
  { cache: t.Optional(IndicesCommonIndexSettingsQueriesCacheSchema) },
  { description: 'The configuration for query caching.' },
)

export const IndicesCommonIndexSettingsSimilarityBm25Schema = t.Object(
  {
    b: t.Number({ format: 'float', description: 'The length normalization parameter.' }),
    discount_overlaps: t.Boolean({ description: 'Whether to discount overlapping tokens.' }),
    k1: t.Number({ format: 'float', description: 'The term frequency normalization parameter.' }),
    type: t.Literal('BM25', { description: 'The BM25 similarity algorithm.' }),
  },
  { description: 'The BM25 similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityDfiSchema = t.Object(
  { independence_measure: CommonDFIIndependenceMeasureSchema, type: t.Literal('DFI') },
  { description: 'The divergence from independence (DFI) similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityDfrSchema = t.Object(
  {
    after_effect: CommonDFRAfterEffectSchema,
    basic_model: CommonDFRBasicModelSchema,
    normalization: CommonTermFrequencyNormalizationSchema,
    type: t.Literal('DFR'),
  },
  { description: 'The divergence from randomness (DFR) similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityIbSchema = t.Object(
  {
    distribution: CommonIBDistributionSchema,
    lambda: CommonIBLambdaSchema,
    normalization: CommonTermFrequencyNormalizationSchema,
    type: t.Literal('IB'),
  },
  { description: 'The information-based similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityLmdSchema = t.Object(
  {
    mu: t.Number({ format: 'float', description: 'The smoothing parameter.' }),
    type: t.Literal('LMDirichlet'),
  },
  { description: 'The LM Dirichlet similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityLmjSchema = t.Object(
  {
    lambda: t.Number({ format: 'float', description: 'The optimal mixture parameter.' }),
    type: t.Literal('LMJelinekMercer'),
  },
  { description: 'The LM Jelinek-Mercer similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilarityScriptedTfidfSchema = t.Object(
  { script: CommonScriptSchema, type: t.Literal('scripted') },
  { description: 'The scripted TF/IDF similarity algorithm configuration.' },
)

export const IndicesCommonIndexSettingsSimilaritySchema = t.Object(
  {
    bm25: t.Optional(IndicesCommonIndexSettingsSimilarityBm25Schema),
    dfi: t.Optional(IndicesCommonIndexSettingsSimilarityDfiSchema),
    dfr: t.Optional(IndicesCommonIndexSettingsSimilarityDfrSchema),
    ib: t.Optional(IndicesCommonIndexSettingsSimilarityIbSchema),
    lmd: t.Optional(IndicesCommonIndexSettingsSimilarityLmdSchema),
    lmj: t.Optional(IndicesCommonIndexSettingsSimilarityLmjSchema),
    scripted_tfidf: t.Optional(IndicesCommonIndexSettingsSimilarityScriptedTfidfSchema),
  },
  { description: 'The configuration for similarity algorithms.' },
)

export const IndicesCommonIndexSettingsMappingLimitTotalFieldsSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingLimitDepthSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingLimitNestedFieldsSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingLimitNestedObjectsSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingLimitFieldNameLengthSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingLimitDimensionFieldsSchema = t.Object({
  limit: t.Optional(CommonStringifiedLongSchema),
})

export const IndicesCommonIndexSettingsMappingSchema = t.Object(
  {
    coerce: t.Optional(CommonStringifiedBooleanSchema),
    total_fields: t.Optional(IndicesCommonIndexSettingsMappingLimitTotalFieldsSchema),
    depth: t.Optional(IndicesCommonIndexSettingsMappingLimitDepthSchema),
    nested_fields: t.Optional(IndicesCommonIndexSettingsMappingLimitNestedFieldsSchema),
    nested_objects: t.Optional(IndicesCommonIndexSettingsMappingLimitNestedObjectsSchema),
    field_name_length: t.Optional(IndicesCommonIndexSettingsMappingLimitFieldNameLengthSchema),
    dimension_fields: t.Optional(IndicesCommonIndexSettingsMappingLimitDimensionFieldsSchema),
    ignore_malformed: t.Optional(CommonStringifiedBooleanSchema),
  },
  { description: 'The mapping configuration for the index.' },
)

export const IndicesCommonIndexingSlowlogThresholdsSchema = t.Object(
  { index: t.Optional(IndicesCommonSlowlogThresholdLevelsSchema) },
  { description: 'The threshold configuration for indexing slow log.' },
)

export const IndicesCommonIndexingSlowlogSchema = t.Object(
  {
    level: t.Optional(t.String({ description: 'The log level for slow indexing operations.' })),
    source: t.Optional(CommonStringifiedIntegerSchema),
    reformat: t.Optional(CommonStringifiedBooleanSchema),
    threshold: t.Optional(IndicesCommonIndexingSlowlogThresholdsSchema),
  },
  { description: 'The configuration for indexing slow log.' },
)

export const IndicesCommonIndexSettingsIndexingSchema = t.Object(
  { slowlog: t.Optional(IndicesCommonIndexingSlowlogSchema) },
  { description: 'The indexing-related settings for an index.' },
)

export const IndicesCommonIndexingPressureMemorySchema = t.Object(
  {
    limit: t.Optional(
      t.Union([t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })], {
        description:
          'The number of outstanding bytes that may be consumed by indexing requests. When this limit is reached or exceeded,\nthe node will reject new coordinating and primary operations. When replica operations consume 1.5x this limit,\nthe node will reject new replica operations. Defaults to 10% of the heap.',
      }),
    ),
  },
  { description: 'The memory-related settings for indexing backpressure.' },
)

export const IndicesCommonIndexingPressureSchema = t.Object(
  { memory: IndicesCommonIndexingPressureMemorySchema },
  { description: 'The configuration for indexing backpressure.' },
)

export const IndicesCommonBuiltinStorageTypeSchema = t.Union(
  [
    t.Literal('fs', { description: 'Uses the default file system implementation.' }),
    t.Literal('hybridfs', {
      description: 'Uses a hybrid of memory-mapped and regular file system implementation.',
    }),
    t.Literal('mmapfs', { description: 'Uses memory-mapped file system implementation.' }),
    t.Literal('niofs', { description: 'Uses NIO file system implementation.' }),
  ],
  { description: 'The type of storage implementation.' },
)

export const IndicesCommonStorageTypeSchema = t.Union([
  IndicesCommonBuiltinStorageTypeSchema,
  t.String({ title: 'custom' }),
])

export const IndicesCommonIndexSettingsStoreFsLockSchema = t.Union(
  [
    t.Literal('native', { description: 'Uses native file system locks.' }),
    t.Literal('simple', { description: 'Uses simple file system locks.' }),
  ],
  { description: 'The type of file system lock.' },
)

export const IndicesCommonIndexSettingsStoreFsSchema = t.Object(
  { fs_lock: t.Optional(IndicesCommonIndexSettingsStoreFsLockSchema) },
  { description: 'The filesystem storage configuration.' },
)

export const IndicesCommonIndexSettingsStoreHybridMmapSchema = t.Object(
  {
    extensions: t.Optional(
      t.Array(t.String(), { description: 'The file extensions to use memory-mapping for.' }),
    ),
  },
  { description: 'The memory-mapped storage configuration.' },
)

export const IndicesCommonIndexSettingsStoreHybridNioSchema = t.Object(
  {
    extensions: t.Optional(
      t.Array(t.String(), { description: 'The file extensions to use NIO for.' }),
    ),
  },
  { description: 'The NIO storage configuration.' },
)

export const IndicesCommonIndexSettingsStoreHybridSchema = t.Object(
  {
    mmap: t.Optional(IndicesCommonIndexSettingsStoreHybridMmapSchema),
    nio: t.Optional(IndicesCommonIndexSettingsStoreHybridNioSchema),
  },
  { description: 'The hybrid storage type configuration.' },
)

export const IndicesCommonIndexSettingsStoreSchema = t.Object({
  type: IndicesCommonStorageTypeSchema,
  allow_mmap: t.Optional(CommonStringifiedBooleanSchema),
  fs: t.Optional(IndicesCommonIndexSettingsStoreFsSchema),
  hybrid: t.Optional(IndicesCommonIndexSettingsStoreHybridSchema),
  preload: t.Optional(
    t.Array(t.String(), { description: 'The list of files to preload into memory.' }),
  ),
  stats_refresh_interval: t.Optional(CommonDurationSchema),
})

export const IndicesCommonIndexSettingsStarTreeDefaultSchema = t.Object(
  { max_leaf_docs: t.Optional(CommonStringifiedIntegerSchema) },
  { description: 'The default settings for star tree indexing.' },
)

export const IndicesCommonIndexSettingsStarTreeFieldDefaultSchema = t.Object(
  {
    date_intervals: t.Optional(
      t.Array(t.String(), { description: 'The list of date intervals to use.' }),
    ),
    metrics: t.Optional(t.Array(t.String(), { description: 'The list of metrics to calculate.' })),
  },
  { description: 'The field-specific settings for star tree indexing.' },
)

export const IndicesCommonIndexSettingsStarTreeFieldSchema = t.Object(
  {
    default: t.Optional(IndicesCommonIndexSettingsStarTreeFieldDefaultSchema),
    max_base_metrics: t.Optional(CommonStringifiedIntegerSchema),
    max_date_intervals: t.Optional(CommonStringifiedIntegerSchema),
    max_dimensions: t.Optional(CommonStringifiedIntegerSchema),
  },
  { description: 'The field-specific settings for star tree indexing.' },
)

export const IndicesCommonIndexSettingsStarTreeSchema = t.Object(
  {
    default: t.Optional(IndicesCommonIndexSettingsStarTreeDefaultSchema),
    field: t.Optional(IndicesCommonIndexSettingsStarTreeFieldSchema),
    max_fields: t.Optional(CommonStringifiedIntegerSchema),
  },
  { description: 'The star tree indexing configuration.' },
)

export const IndicesCommonIngestionSourceTypeSchema = t.UnionEnum(
  ['file', 'kafka', 'kinesis', 'none'],
  { default: undefined },
)

export const IndicesCommonIngestionSourcePointerInitResetSchema = t.UnionEnum(
  [
    'EARLIEST',
    'LATEST',
    'NONE',
    'RESET_BY_OFFSET',
    'RESET_BY_TIMESTAMP',
    'earliest',
    'latest',
    'none',
    'reset_by_offset',
    'reset_by_timestamp',
  ],
  { description: 'Determines where to start reading from the stream.', default: undefined },
)

export const IndicesCommonIngestionSourcePointerInitSchema = t.Object({
  reset: t.Optional(IndicesCommonIngestionSourcePointerInitResetSchema),
  'reset.value': t.Optional(
    t.String({ description: 'Specifies the offset value or timestamp in milliseconds.' }),
  ),
})

export const IndicesCommonIngestionSourcePointerSchema = t.Object({
  init: t.Optional(IndicesCommonIngestionSourcePointerInitSchema),
})

export const IngestionCommonErrorPolicySchema = t.UnionEnum(['BLOCK', 'DROP'], {
  default: undefined,
})

export const IndicesCommonIngestionSourcePollSchema = t.Object({
  max_batch_size: t.Optional(CommonStringifiedLongSchema),
  timeout: t.Optional(CommonStringifiedIntegerSchema),
})

export const IndicesCommonIngestionSourceSchema = t.Object(
  {
    type: t.Optional(IndicesCommonIngestionSourceTypeSchema),
    pointer: t.Optional(IndicesCommonIngestionSourcePointerSchema),
    'pointer.init.reset': t.Optional(IndicesCommonIngestionSourcePointerInitResetSchema),
    'pointer.init.reset.value': t.Optional(
      t.String({ description: 'Specifies the offset value or timestamp in milliseconds.' }),
    ),
    error_strategy: t.Optional(IngestionCommonErrorPolicySchema),
    poll: t.Optional(IndicesCommonIngestionSourcePollSchema),
    'poll.max_batch_size': t.Optional(CommonStringifiedLongSchema),
    'poll.timeout': t.Optional(CommonStringifiedIntegerSchema),
    num_processor_threads: t.Optional(CommonStringifiedIntegerSchema),
    internal_queue_size: t.Optional(CommonStringifiedIntegerSchema),
    param: t.Optional(t.Object({}, { description: 'Custom parameters for the ingestion source.' })),
    all_active: t.Optional(CommonStringifiedBooleanSchema),
  },
  {
    description:
      'The pull-based ingestion settings controlling how data is read from streaming sources.',
  },
)

export const IndicesCommonReplicationTypeSchema = t.UnionEnum(['DOCUMENT', 'SEGMENT'], {
  default: undefined,
})

export const IndicesCommonIndexSettingsSchema = t.Recursive((Self) =>
  t.Object(
    {
      index: t.Optional(Self),
      mode: t.Optional(t.String()),
      routing_path: t.Optional(CommonStringOrStringArraySchema),
      soft_deletes: t.Optional(IndicesCommonSoftDeletesSchema),
      'soft_deletes.retention_lease.period': t.Optional(CommonDurationSchema),
      sort: t.Optional(IndicesCommonIndexSegmentSortSchema),
      number_of_shards: t.Optional(CommonStringifiedIntegerSchema),
      number_of_replicas: t.Optional(CommonStringifiedIntegerSchema),
      number_of_routing_shards: t.Optional(CommonStringifiedIntegerSchema),
      check_on_startup: t.Optional(IndicesCommonIndexCheckOnStartupSchema),
      codec: t.Optional(t.String({ description: 'The compression type for stored data.' })),
      routing_partition_size: t.Optional(CommonStringifiedIntegerSchema),
      load_fixed_bitset_filters_eagerly: t.Optional(CommonStringifiedBooleanSchema),
      hidden: t.Optional(CommonStringifiedBooleanSchema),
      auto_expand_replicas: t.Optional(
        t.String({ description: 'The range of replicas to maintain.' }),
      ),
      merge: t.Optional(IndicesCommonIndexSettingsMergeSchema),
      'merge.scheduler.max_thread_count': t.Optional(CommonStringifiedIntegerSchema),
      search: t.Optional(IndicesCommonIndexSettingsSearchSchema),
      'search.idle.after': t.Optional(CommonDurationSchema),
      refresh_interval: t.Optional(CommonDurationSchema),
      max_result_window: t.Optional(CommonStringifiedIntegerSchema),
      max_inner_result_window: t.Optional(CommonStringifiedIntegerSchema),
      max_rescore_window: t.Optional(CommonStringifiedIntegerSchema),
      max_docvalue_fields_search: t.Optional(CommonStringifiedIntegerSchema),
      max_script_fields: t.Optional(CommonStringifiedIntegerSchema),
      max_ngram_diff: t.Optional(CommonStringifiedIntegerSchema),
      max_shingle_diff: t.Optional(CommonStringifiedIntegerSchema),
      blocks: t.Optional(IndicesCommonIndexSettingBlocksSchema),
      'blocks.read_only': t.Optional(CommonStringifiedBooleanSchema),
      'blocks.read_only_allow_delete': t.Optional(CommonStringifiedBooleanSchema),
      'blocks.read': t.Optional(CommonStringifiedBooleanSchema),
      'blocks.write': t.Optional(CommonStringifiedBooleanSchema),
      'blocks.metadata': t.Optional(CommonStringifiedBooleanSchema),
      max_refresh_listeners: t.Optional(CommonStringifiedIntegerSchema),
      analyze: t.Optional(IndicesCommonIndexSettingsAnalyzeSchema),
      'analyze.max_token_count': t.Optional(CommonStringifiedIntegerSchema),
      highlight: t.Optional(IndicesCommonIndexSettingsHighlightSchema),
      'highlight.max_analyzed_offset': t.Optional(CommonStringifiedIntegerSchema),
      max_terms_count: t.Optional(CommonStringifiedIntegerSchema),
      max_regex_length: t.Optional(CommonStringifiedIntegerSchema),
      routing: t.Optional(IndicesCommonIndexRoutingSchema),
      gc_deletes: t.Optional(CommonDurationSchema),
      default_pipeline: t.Optional(CommonPipelineNameSchema),
      final_pipeline: t.Optional(CommonPipelineNameSchema),
      lifecycle: t.Optional(IndicesCommonIndexSettingsLifecycleSchema),
      'lifecycle.name': t.Optional(CommonNameSchema),
      provided_name: t.Optional(CommonNameSchema),
      creation_date: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
      creation_date_string: t.Optional(CommonDateTimeSchema),
      uuid: t.Optional(CommonUuidSchema),
      version: t.Optional(IndicesCommonIndexVersioningSchema),
      verified_before_close: t.Optional(CommonStringifiedBooleanSchema),
      format: t.Optional(CommonStringifiedIntegerSchema),
      max_slices_per_scroll: t.Optional(CommonStringifiedIntegerSchema),
      translog: t.Optional(IndicesCommonTranslogSchema),
      'translog.durability': t.Optional(IndicesCommonTranslogDurabilitySchema),
      'translog.flush_threshold_size': t.Optional(CommonHumanReadableByteCountSchema),
      query_string: t.Optional(IndicesCommonIndexSettingsQueryStringSchema),
      'query_string.lenient': t.Optional(CommonStringifiedBooleanSchema),
      priority: t.Optional(CommonStringifiedIntegerSchema),
      top_metrics_max_size: t.Optional(CommonStringifiedIntegerSchema),
      analysis: t.Optional(IndicesCommonIndexSettingsAnalysisSchema),
      settings: t.Optional(Self),
      queries: t.Optional(IndicesCommonIndexSettingsQueriesSchema),
      similarity: t.Optional(IndicesCommonIndexSettingsSimilaritySchema),
      mapping: t.Optional(IndicesCommonIndexSettingsMappingSchema),
      indexing: t.Optional(IndicesCommonIndexSettingsIndexingSchema),
      indexing_pressure: t.Optional(IndicesCommonIndexingPressureSchema),
      store: t.Optional(IndicesCommonIndexSettingsStoreSchema),
      knn: t.Optional(CommonStringifiedBooleanSchema),
      'knn.algo_param.ef_search': t.Optional(CommonStringifiedIntegerSchema),
      'composite_index.star_tree': t.Optional(IndicesCommonIndexSettingsStarTreeSchema),
      ingestion_source: t.Optional(IndicesCommonIngestionSourceSchema),
      'replication.type': t.Optional(IndicesCommonReplicationTypeSchema),
    },
    { additionalProperties: t.Unknown(), description: 'The configuration settings for an index.' },
  ),
)

export const IndicesCommonAliasDefinitionSchema = t.Object(
  {
    filter: t.Optional(CommonQueryDslQueryContainerSchema),
    index_routing: t.Optional(
      t.String({
        description:
          'The value used to route indexing operations to a specific shard.\nWhen specified, this overwrites the `routing` value for indexing operations.',
      }),
    ),
    is_write_index: t.Optional(
      t.Boolean({ description: 'When `true`, the index is the write index for the alias.' }),
    ),
    routing: t.Optional(
      t.String({
        description: 'The value used to route indexing and search operations to a specific shard.',
      }),
    ),
    search_routing: t.Optional(
      t.String({
        description:
          'The value used to route search operations to a specific shard.\nWhen specified, this overwrites the `routing` value for search operations.',
      }),
    ),
    is_hidden: t.Optional(
      t.Boolean({
        description:
          'When `true`, the alias is hidden.\nAll indexes for the alias must have the same `is_hidden` value.',
      }),
    ),
  },
  { description: 'The configuration for an index alias.' },
)

export const ClusterCommonComponentTemplateSummarySchema = t.Object({
  _meta: t.Optional(CommonMetadataSchema),
  version: t.Optional(CommonVersionNumberSchema),
  settings: t.Optional(t.Record(t.String(), IndicesCommonIndexSettingsSchema)),
  mappings: t.Optional(CommonMappingTypeMappingSchema),
  aliases: t.Optional(t.Record(t.String(), IndicesCommonAliasDefinitionSchema)),
})

export const ClusterCommonComponentTemplateNodeSchema = t.Object({
  template: ClusterCommonComponentTemplateSummarySchema,
  version: t.Optional(CommonVersionNumberSchema),
  _meta: t.Optional(CommonMetadataSchema),
})

export const ClusterCommonComponentTemplateSchema = t.Object({
  name: CommonNameSchema,
  component_template: ClusterCommonComponentTemplateNodeSchema,
})

export const ClusterCommonWaitForNodesSchema = t.Union(
  [
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'count' }),
    t.String({ title: 'comparison' }),
  ],
  {
    description:
      'Waits until the specified number of nodes (`N`) is available. Accepts `>=N`, `<=N`, `>N`, and `<N`. You can also use `ge(N)`, `le(N)`, `gt(N)`, and `lt(N)` notation.',
  },
)

export const ClusterAllocationExplainAllocationExplainDecisionSchema = t.UnionEnum(
  ['ALWAYS', 'NO', 'THROTTLE', 'YES'],
  { default: undefined },
)

export const ClusterAllocationExplainAllocationDecisionSchema = t.Object({
  decider: t.String(),
  decision: ClusterAllocationExplainAllocationExplainDecisionSchema,
  explanation: t.String(),
})

export const ClusterAllocationExplainAllocationStoreSchema = t.Object({
  allocation_id: t.String(),
  found: t.Boolean(),
  in_sync: t.Boolean(),
  matching_size_in_bytes: CommonByteCountSchema,
  matching_sync_id: t.Boolean(),
  store_exception: t.String(),
})

export const ClusterAllocationExplainDiskUsageSchema = t.Object({
  path: t.String(),
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_bytes: CommonByteCountSchema,
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_bytes: CommonByteCountSchema,
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_bytes: CommonByteCountSchema,
  free_disk_percent: CommonPercentageNumberSchema,
  used_disk_percent: CommonPercentageNumberSchema,
})

export const ClusterAllocationExplainNodeDiskUsageSchema = t.Object({
  node_name: CommonNameSchema,
  least_available: ClusterAllocationExplainDiskUsageSchema,
  most_available: ClusterAllocationExplainDiskUsageSchema,
})

export const ClusterAllocationExplainReservedSizeSchema = t.Object({
  node_id: CommonIdSchema,
  path: t.String(),
  total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  shards: t.Array(t.String()),
})

export const ClusterAllocationExplainClusterInfoSchema = t.Object({
  nodes: t.Record(t.String(), ClusterAllocationExplainNodeDiskUsageSchema),
  shard_sizes: t.Record(
    t.String(),
    t.Union([CommonByteCountSchema, CommonHumanReadableByteCountSchema]),
  ),
  shard_data_set_sizes: t.Optional(t.Record(t.String(), t.String())),
  shard_paths: t.Record(t.String(), t.String()),
  reserved_sizes: t.Array(ClusterAllocationExplainReservedSizeSchema),
})

export const ClusterAllocationExplainCurrentNodeSchema = t.Object({
  id: CommonIdSchema,
  name: CommonNameSchema,
  attributes: t.Record(t.String(), t.String()),
  transport_address: CommonTransportAddressSchema,
  weight_ranking: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ClusterAllocationExplainDecisionSchema = t.UnionEnum(
  [
    'allocation_delayed',
    'awaiting_info',
    'no',
    'no_attempt',
    'no_valid_shard_copy',
    'throttled',
    'worse_balance',
    'yes',
  ],
  { default: undefined },
)

export const ClusterAllocationExplainNodeAllocationExplanationSchema = t.Object({
  deciders: t.Array(ClusterAllocationExplainAllocationDecisionSchema),
  node_attributes: t.Record(t.String(), t.String()),
  node_decision: ClusterAllocationExplainDecisionSchema,
  node_id: CommonIdSchema,
  node_name: CommonNameSchema,
  store: t.Optional(ClusterAllocationExplainAllocationStoreSchema),
  transport_address: CommonTransportAddressSchema,
  weight_ranking: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ClusterDecommissionAwarenessDecommissionStatusSchema = t.Union(
  [
    t.Literal('INIT', {
      description:
        'Decommission process is initiated, and to-be-decommissioned leader is excluded from voting config.',
    }),
    t.Literal('DRAINING', {
      description: 'Decommission process is initiated, and the zone is being drained.',
    }),
    t.Literal('IN_PROGRESS', {
      description: 'Decommission process has started, decommissioned nodes should be removed.',
    }),
    t.Literal('SUCCESSFUL', { description: 'Decommission action completed.' }),
    t.Literal('FAILED', { description: 'Decommission request failed.' }),
  ],
  { description: 'An enumeration of the states during decommissioning.' },
)

export const ClusterHealthAwarenessAttributeStatsSchema = t.Object({
  active_shards: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  initializing_shards: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  relocating_shards: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  unassigned_shards: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  data_nodes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ClusterHealthShardHealthStatsSchema = t.Object({
  active_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  initializing_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  primary_active: t.Boolean(),
  relocating_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  status: CommonHealthStatusSchema,
  unassigned_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ClusterHealthIndexHealthStatsSchema = t.Object({
  active_primary_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  active_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  initializing_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  number_of_replicas: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  number_of_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  relocating_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  shards: t.Optional(t.Record(t.String(), ClusterHealthShardHealthStatsSchema)),
  status: CommonHealthStatusSchema,
  unassigned_shards: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
})

export const ClusterHealthHealthResponseBodySchema = t.Object({
  active_primary_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of active primary shards.',
  }),
  active_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The total number of active primary and replica shards.',
  }),
  active_shards_percent: t.Optional(CommonPercentageStringSchema),
  active_shards_percent_as_number: CommonPercentageNumberSchema,
  awareness_attributes: t.Optional(
    t.Record(t.String(), ClusterHealthAwarenessAttributeStatsSchema, {
      description: 'Cluster health information for each awareness attribute.',
    }),
  ),
  cluster_name: CommonNameSchema,
  delayed_unassigned_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of shards whose allocation has been delayed by the timeout settings.',
  }),
  discovered_master: t.Optional(
    t.Boolean({ description: 'True if the cluster-manager node has been discovered.' }),
  ),
  discovered_cluster_manager: t.Optional(
    t.Boolean({ description: 'True if the cluster-manager node has been discovered.' }),
  ),
  indices: t.Optional(t.Record(t.String(), ClusterHealthIndexHealthStatsSchema)),
  initializing_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of shards that are under initialization.',
  }),
  number_of_data_nodes: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of nodes that are dedicated data nodes.',
  }),
  number_of_in_flight_fetch: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of unfinished fetches.',
  }),
  number_of_nodes: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of nodes within the cluster.',
  }),
  number_of_pending_tasks: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of cluster-level changes that have not yet been executed.',
  }),
  relocating_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of shards that are under relocation.',
  }),
  status: CommonHealthStatusSchema,
  task_max_waiting_in_queue: t.Optional(CommonDurationSchema),
  task_max_waiting_in_queue_millis: CommonUnitMillisSchema,
  timed_out: t.Boolean({
    description:
      'If `false` the response returned within the period of time that is specified by the timeout parameter (`30s` by default).',
  }),
  unassigned_shards: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of shards that are not allocated.',
  }),
})

export const ClusterHealthLevelSchema = t.UnionEnum(
  ['awareness_attributes', 'cluster', 'indices', 'shards'],
  {
    description: 'Controls the amount of detail included in the cluster health response.',
    default: undefined,
  },
)

export const ClusterPendingTasksPendingTaskSchema = t.Object({
  executing: t.Boolean({
    description: 'Indicates whether the pending tasks are currently executing or not.',
  }),
  insert_order: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number that represents when the task has been inserted into the task queue.',
  }),
  priority: t.String({
    description:
      'The priority of the pending task.\nThe valid priorities in descending priority order are: `IMMEDIATE` > `URGENT` > `HIGH` > `NORMAL` > `LOW` > `LANGUID`.',
  }),
  source: t.String({
    description: 'A general description of the cluster task that may include a reason and origin.',
  }),
  time_in_queue: t.Optional(CommonDurationSchema),
  time_in_queue_millis: CommonUnitMillisSchema,
  time_in_execution: t.Optional(CommonDurationSchema),
  time_in_execution_millis: t.Optional(CommonUnitMillisSchema),
})

export const ClusterRemoteInfoClusterRemoteSniffInfoSchema = t.Object({
  mode: t.Literal('sniff'),
  connected: t.Boolean(),
  max_connections_per_cluster: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  num_nodes_connected: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  initial_connect_timeout: CommonDurationSchema,
  skip_unavailable: t.Boolean(),
  seeds: t.Array(t.String()),
})

export const ClusterRemoteInfoClusterRemoteProxyInfoSchema = t.Object({
  mode: t.Literal('proxy'),
  connected: t.Boolean(),
  initial_connect_timeout: CommonDurationSchema,
  skip_unavailable: t.Boolean(),
  proxy_address: t.String(),
  server_name: t.String(),
  num_proxy_sockets_connected: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  max_proxy_socket_connections: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
})

export const ClusterRemoteInfoClusterRemoteInfoSchema = t.Union([
  ClusterRemoteInfoClusterRemoteSniffInfoSchema,
  ClusterRemoteInfoClusterRemoteProxyInfoSchema,
])

export const ClusterRerouteCommandCancelActionSchema = t.Object({
  index: CommonIndexNameSchema,
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  node: t.String(),
  allow_primary: t.Optional(t.Boolean()),
})

export const ClusterRerouteCommandMoveActionSchema = t.Object({
  index: CommonIndexNameSchema,
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  from_node: t.String({ description: 'The node to move the shard from' }),
  to_node: t.String({ description: 'The node to move the shard to' }),
})

export const ClusterRerouteCommandAllocateReplicaActionSchema = t.Object({
  index: CommonIndexNameSchema,
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  node: t.String(),
})

export const ClusterRerouteCommandAllocatePrimaryActionSchema = t.Object({
  index: CommonIndexNameSchema,
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  node: t.String(),
  accept_data_loss: t.Boolean({
    description:
      'If a node which has a copy of the data rejoins the cluster later on, that data will be deleted. To ensure that these implications are well-understood, this command requires the flag `accept_data_loss` to be explicitly set to `true`.',
  }),
})

export const ClusterRerouteCommandSchema = t.Object({
  cancel: t.Optional(ClusterRerouteCommandCancelActionSchema),
  move: t.Optional(ClusterRerouteCommandMoveActionSchema),
  allocate_replica: t.Optional(ClusterRerouteCommandAllocateReplicaActionSchema),
  allocate_stale_primary: t.Optional(ClusterRerouteCommandAllocatePrimaryActionSchema),
  allocate_empty_primary: t.Optional(ClusterRerouteCommandAllocatePrimaryActionSchema),
})

export const ClusterRerouteMetricSchema = t.Union([
  t.Literal('_all', { description: 'Returns all available metrics.' }),
  t.Literal('blocks', { description: 'Returns information about cluster-level blocks.' }),
  t.Literal('cluster_manager_node', {
    description: 'Returns information about the current cluster manager node.',
  }),
  t.Literal('master_node', {
    description:
      'The alias for `cluster_manager_node`. Deprecated, but maintained for backwards compatibility.',
  }),
  t.Literal('metadata', { description: 'Returns the cluster state metadata.' }),
  t.Literal('nodes', { description: 'Returns information about nodes in the cluster.' }),
  t.Literal('routing_nodes', { description: 'Returns the node-level shard allocations.' }),
  t.Literal('routing_table', { description: 'Returns index-level shard allocations.' }),
  t.Literal('version', { description: 'Returns the cluster state version.' }),
])

export const ClusterRerouteRerouteDecisionSchema = t.Object({
  decider: t.String(),
  decision: t.String(),
  explanation: t.String(),
})

export const ClusterRerouteRerouteParametersSchema = t.Object({
  allow_primary: t.Boolean(),
  index: CommonIndexNameSchema,
  node: CommonNodeNameSchema,
  shard: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  from_node: t.Optional(CommonNodeNameSchema),
  to_node: t.Optional(CommonNodeNameSchema),
})

export const ClusterRerouteRerouteExplanationSchema = t.Object({
  command: t.String(),
  decisions: t.Array(ClusterRerouteRerouteDecisionSchema),
  parameters: ClusterRerouteRerouteParametersSchema,
})

export const ClusterStateMetricSchema = t.UnionEnum(
  [
    '_all',
    'blocks',
    'cluster_manager_node',
    'master_node',
    'metadata',
    'nodes',
    'routing_nodes',
    'routing_table',
    'version',
  ],
  { default: undefined },
)

export const ClusterStatsFieldTypesSchema = t.Object({
  name: CommonNameSchema,
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of occurrences of the field type in selected nodes.',
  }),
  index_count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'The number of indexes containing the field type in selected nodes.',
  }),
})

export const ClusterStatsCharFilterTypesSchema = t.Object({
  analyzer_types: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about analyzer types used in selected nodes.',
  }),
  built_in_analyzers: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about built-in analyzers used in selected nodes.',
  }),
  built_in_char_filters: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about built-in character filters used in selected nodes.',
  }),
  built_in_filters: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about built-in token filters used in selected nodes.',
  }),
  built_in_tokenizers: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about built-in tokenizers used in selected nodes.',
  }),
  char_filter_types: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about character filter types used in selected nodes.',
  }),
  filter_types: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about token filter types used in selected nodes.',
  }),
  tokenizer_types: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about tokenizer types used in selected nodes.',
  }),
})

export const ClusterStatsClusterFileSystemSchema = t.Object({
  available: t.Optional(CommonHumanReadableByteCountSchema),
  available_in_bytes: CommonByteCountSchema,
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_in_bytes: CommonByteCountSchema,
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_in_bytes: CommonByteCountSchema,
  cache_reserved: t.Optional(CommonHumanReadableByteCountSchema),
  cache_reserved_in_bytes: t.Optional(CommonByteCountSchema),
})

export const ClusterStatsClusterShardMetricsSchema = t.Object({
  avg: t.Number({
    format: 'double',
    description:
      'Mean number of shards in an index, counting only shards assigned to selected nodes.',
  }),
  max: t.Number({
    format: 'double',
    description:
      'Maximum number of shards in an index, counting only shards assigned to selected nodes.',
  }),
  min: t.Number({
    format: 'double',
    description:
      'Minimum number of shards in an index, counting only shards assigned to selected nodes.',
  }),
})

export const ClusterStatsClusterIndicesShardsIndexSchema = t.Object({
  primaries: ClusterStatsClusterShardMetricsSchema,
  replication: ClusterStatsClusterShardMetricsSchema,
  shards: ClusterStatsClusterShardMetricsSchema,
})

export const ClusterStatsClusterIndicesShardsSchema = t.Object({
  index: t.Optional(ClusterStatsClusterIndicesShardsIndexSchema),
  primaries: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of primary shards assigned to selected nodes.',
    }),
  ),
  replication: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Ratio of replica shards to primary shards across all selected nodes.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of shards assigned to selected nodes.',
    }),
  ),
})

export const ClusterStatsFieldTypesMappingsSchema = t.Object({
  field_types: t.Array(ClusterStatsFieldTypesSchema, {
    description: 'Contains statistics about field data types used in selected nodes.',
  }),
})

export const ClusterStatsIndicesVersionsSchema = t.Object({
  index_count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  primary_shard_count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  total_primary_bytes: CommonByteCountSchema,
  version: CommonVersionStringSchema,
})

export const ClusterStatsClusterIndicesSchema = t.Object({
  analysis: t.Optional(ClusterStatsCharFilterTypesSchema),
  completion: t.Optional(CommonCompletionStatsSchema),
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of indexes with shards assigned to selected nodes.',
    }),
  ),
  docs: t.Optional(CommonDocStatsSchema),
  fielddata: t.Optional(CommonFielddataStatsSchema),
  query_cache: t.Optional(CommonQueryCacheStatsSchema),
  segments: t.Optional(CommonSegmentsStatsSchema),
  shards: t.Optional(ClusterStatsClusterIndicesShardsSchema),
  store: t.Optional(CommonStoreStatsSchema),
  mappings: t.Optional(ClusterStatsFieldTypesMappingsSchema),
  versions: t.Optional(
    t.Array(ClusterStatsIndicesVersionsSchema, {
      description:
        'Contains statistics about analyzers and analyzer components used in selected nodes.',
    }),
  ),
})

export const ClusterStatsClusterProcessorSchema = t.Object({
  count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  current: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  failed: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: CommonUnitMillisSchema,
})

export const ClusterStatsClusterIngestSchema = t.Object({
  number_of_pipelines: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  processor_stats: t.Record(t.String(), ClusterStatsClusterProcessorSchema),
})

export const ClusterStatsClusterJvmMemorySchema = t.Object({
  heap_max: t.Optional(CommonHumanReadableByteCountSchema),
  heap_max_in_bytes: CommonByteCountSchema,
  heap_used: t.Optional(CommonHumanReadableByteCountSchema),
  heap_used_in_bytes: CommonByteCountSchema,
})

export const ClusterStatsClusterJvmVersionSchema = t.Object({
  bundled_jdk: t.Boolean({
    description: 'Always `true`. All distributions come with a bundled Java Development Kit (JDK).',
  }),
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Total number of selected nodes using JVM.',
  }),
  using_bundled_jdk: t.Boolean({ description: 'If `true`, a bundled JDK is in use by JVM.' }),
  version: CommonVersionStringSchema,
  vm_name: t.String({ description: 'Name of the JVM.' }),
  vm_vendor: t.String({ description: 'Vendor of the JVM.' }),
  vm_version: CommonVersionStringSchema,
})

export const ClusterStatsClusterJvmSchema = t.Object({
  max_uptime: t.Optional(CommonDurationSchema),
  max_uptime_in_millis: CommonUnitMillisSchema,
  mem: ClusterStatsClusterJvmMemorySchema,
  threads: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Number of active threads in use by JVM across all selected nodes.',
  }),
  versions: t.Optional(
    t.Array(ClusterStatsClusterJvmVersionSchema, {
      description: 'Contains statistics about the JVM versions used by selected nodes.',
    }),
  ),
})

export const ClusterStatsClusterNetworkTypesSchema = t.Object({
  http_types: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    { description: 'Contains statistics about the HTTP network types used by selected nodes.' },
  ),
  transport_types: t.Record(
    t.String(),
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    {
      description: 'Contains statistics about the transport network types used by selected nodes.',
    },
  ),
})

export const ClusterStatsClusterNodeCountSchema = t.Object({
  coordinating_only: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  data: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  data_cold: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  data_content: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  data_frozen: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  data_hot: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  data_warm: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ingest: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  master: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  cluster_manager: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ml: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  remote_cluster_client: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  search: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  transform: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  voting_only: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  warm: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ClusterStatsIndexingPressureMemorySummarySchema = t.Object({
  all_in_bytes: CommonByteCountSchema,
  combined_coordinating_and_primary_in_bytes: CommonByteCountSchema,
  coordinating_in_bytes: CommonByteCountSchema,
  coordinating_rejections: t.Optional(t.Number()),
  primary_in_bytes: CommonByteCountSchema,
  primary_rejections: t.Optional(t.Number()),
  replica_in_bytes: CommonByteCountSchema,
  replica_rejections: t.Optional(t.Number()),
})

export const ClusterStatsIndexingPressureMemorySchema = t.Object({
  current: ClusterStatsIndexingPressureMemorySummarySchema,
  limit_in_bytes: CommonByteCountSchema,
  total: ClusterStatsIndexingPressureMemorySummarySchema,
})

export const ClusterStatsIndexingPressureSchema = t.Object({
  memory: ClusterStatsIndexingPressureMemorySchema,
})

export const ClusterStatsClusterOperatingSystemArchitectureSchema = t.Object({
  arch: t.String({ description: 'Name of an architecture used by one or more selected nodes.' }),
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of selected nodes using the architecture.',
  }),
})

export const ClusterStatsOperatingSystemMemoryInfoSchema = t.Object({
  adjusted_total_in_bytes: t.Optional(CommonByteCountSchema),
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_in_bytes: CommonByteCountSchema,
  free_percent: CommonPercentageNumberSchema,
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_in_bytes: CommonByteCountSchema,
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_in_bytes: CommonByteCountSchema,
  used_percent: CommonPercentageNumberSchema,
})

export const ClusterStatsClusterOperatingSystemNameSchema = t.Object({
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of selected nodes using the operating system.',
  }),
  name: t.Optional(CommonNameSchema),
})

export const ClusterStatsClusterOperatingSystemPrettyNameSchema = t.Object({
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of selected nodes using the operating system.',
  }),
  pretty_name: t.Optional(CommonNameSchema),
})

export const ClusterStatsClusterOperatingSystemSchema = t.Object({
  allocated_processors: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description:
      'Number of processors used to calculate thread pool size across all selected nodes.\nThis number can be set with the processors setting of a node and defaults to the number of processors reported by the operating system.\nIn both cases, this number will never be larger than 32.',
  }),
  architectures: t.Optional(
    t.Array(ClusterStatsClusterOperatingSystemArchitectureSchema, {
      description:
        'Contains statistics about processor architectures (for example, x86_64 or aarch64) used by selected nodes.',
    }),
  ),
  available_processors: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of processors available to JVM across all selected nodes.',
  }),
  mem: ClusterStatsOperatingSystemMemoryInfoSchema,
  names: t.Array(ClusterStatsClusterOperatingSystemNameSchema, {
    description: 'Contains statistics about operating systems used by selected nodes.',
  }),
  pretty_names: t.Array(ClusterStatsClusterOperatingSystemPrettyNameSchema, {
    description: 'Contains statistics about operating systems used by selected nodes.',
  }),
})

export const ClusterStatsNodePackagingTypeSchema = t.Object({
  count: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Number of selected nodes using the distribution flavor and file type.',
  }),
  flavor: t.Optional(
    t.String({ description: 'Type of OpenSearch distribution. This is always `default`.' }),
  ),
  type: t.String({
    description: 'File type (such as `tar` or `zip`) used for the distribution package.',
  }),
})

export const ClusterStatsClusterProcessCpuSchema = t.Object({
  percent: CommonPercentageNumberSchema,
})

export const ClusterStatsClusterProcessOpenFileDescriptorsSchema = t.Object({
  avg: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Average number of concurrently open file descriptors.\nReturns `-1` if not supported.',
  }),
  max: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Maximum number of concurrently open file descriptors allowed across all selected nodes.\nReturns `-1` if not supported.',
  }),
  min: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Minimum number of concurrently open file descriptors across all selected nodes.\nReturns -1 if not supported.',
  }),
})

export const ClusterStatsClusterProcessSchema = t.Object({
  cpu: ClusterStatsClusterProcessCpuSchema,
  open_file_descriptors: ClusterStatsClusterProcessOpenFileDescriptorsSchema,
})

export const ClusterStatsClusterNodesSchema = t.Object({
  count: t.Optional(ClusterStatsClusterNodeCountSchema),
  discovery_types: t.Optional(
    t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      { description: 'Contains statistics about the discovery types used by selected nodes.' },
    ),
  ),
  fs: t.Optional(ClusterStatsClusterFileSystemSchema),
  indexing_pressure: t.Optional(ClusterStatsIndexingPressureSchema),
  ingest: t.Optional(ClusterStatsClusterIngestSchema),
  jvm: t.Optional(ClusterStatsClusterJvmSchema),
  network_types: t.Optional(ClusterStatsClusterNetworkTypesSchema),
  os: t.Optional(ClusterStatsClusterOperatingSystemSchema),
  packaging_types: t.Optional(
    t.Array(ClusterStatsNodePackagingTypeSchema, {
      description:
        'Contains statistics about OpenSearch distributions installed on selected nodes.',
    }),
  ),
  plugins: t.Optional(
    t.Array(CommonPluginStatsSchema, {
      description:
        'Contains statistics about installed plugins and modules by selected nodes.\nIf no plugins or modules are installed, this array is empty.',
    }),
  ),
  process: t.Optional(ClusterStatsClusterProcessSchema),
  versions: t.Optional(
    t.Array(CommonVersionStringSchema, {
      description: 'Array of OpenSearch versions used on selected nodes.',
    }),
  ),
})

export const ClusterStatsIndexMetricSchema = t.UnionEnum(
  [
    '_all',
    'analysis',
    'completion',
    'docs',
    'fielddata',
    'mappings',
    'query_cache',
    'segments',
    'shards',
    'store',
  ],
  { default: undefined },
)

export const ClusterStatsMetricSchema = t.UnionEnum(
  [
    '_all',
    'discovery_type',
    'fs',
    'indices',
    'ingest',
    'jvm',
    'network_types',
    'os',
    'packaging_types',
    'plugins',
    'process',
  ],
  { default: undefined },
)

export const ClusterWeightedRoutingWeightsBaseSchema = t.Object({
  _version: t.Optional(CommonVersionNumberSchema),
  weights: t.Optional(t.Record(t.String(), t.String())),
})

export const DanglingIndicesListDanglingIndicesDanglingIndexSchema = t.Object({
  index_name: t.String(),
  index_uuid: t.String(),
  creation_date: t.Optional(CommonDateTimeSchema),
  creation_date_millis: CommonUnitMillisSchema,
  node_ids: CommonIdsSchema,
})

export const FlowFrameworkCommonAllSchema = t.Boolean({
  description: 'Whether to return all fields in the response.',
  default: false,
})

export const FlowFrameworkCommonAllowDeleteSchema = t.String({
  description: 'Specifies whether to allow deletion of resources with potential data loss.',
})

export const FlowFrameworkCommonVersionSchema = t.Object(
  {
    template: t.Optional(t.String({ description: 'The template version of the workflow.' })),
    compatibility: t.Optional(
      t.Array(t.String(), { description: 'A list of minimum required OpenSearch versions.' }),
    ),
  },
  {
    description:
      'A key-value map with two fields, template, which identifies the template version, and compatibility, which identifies a list of minimum required OpenSearch versions.',
  },
)

export const FlowFrameworkCommonFlowFrameworkCreateSchema = t.Object({
  name: t.String({ description: 'The name of the workflow.' }),
  description: t.Optional(t.String({ description: 'A description of the workflow.' })),
  use_case: t.Optional(
    t.String({
      description:
        'A use case ID, which can be used with the Search Workflow API to find related workflows.',
    }),
  ),
  version: t.Optional(FlowFrameworkCommonVersionSchema),
  workflows: t.Optional(
    t.Object(
      {},
      {
        description:
          'A map of workflows. Presently, only the provision key is supported. The value for the workflow key is a key-value map that includes fields for `user_params` and lists of nodes and edges.',
      },
    ),
  ),
})

export const FlowFrameworkCommonUserSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the user.' })),
  backend_roles: t.Optional(
    t.Array(t.String(), { description: 'The list of backend roles assigned to the user.' }),
  ),
  roles: t.Optional(
    t.Array(t.String(), { description: 'The list of roles assigned to the user.' }),
  ),
  custom_attribute_names: t.Optional(
    t.Array(t.String(), { description: 'The list of custom attributes associated with the user.' }),
  ),
  user_requested_tenant: t.Optional(
    t.Union([t.String({ description: 'The tenant requested by the user.' }), t.Null()]),
  ),
})

export const FlowFrameworkCommonFlowFrameworkGetResponseSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the workflow.' })),
  version: t.Optional(FlowFrameworkCommonVersionSchema),
  description: t.Optional(t.String({ description: 'The description of the workflow.' })),
  use_case: t.Optional(
    t.String({
      description:
        'A use case ID, which can be used with the Search Workflow API to find related workflows.',
    }),
  ),
  workflows: t.Optional(t.Object({})),
  user: t.Optional(FlowFrameworkCommonUserSchema),
  created_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'When the workflow was created.' }),
  ),
  last_updated_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'When the workflow was last updated.' }),
  ),
  last_provisioned_time: t.Optional(
    t.Number({ description: 'When the workflow was last provisioned.' }),
  ),
})

export const FlowFrameworkCommonFlowFrameworkUpdateSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the workflow.' })),
    description: t.Optional(t.String({ description: 'A description of the workflow.' })),
    use_case: t.Optional(
      t.String({
        description:
          'A use case ID, which can be used with the Search Workflow API to find related workflows.',
      }),
    ),
    workflows: t.Optional(t.Object({})),
    version: t.Optional(FlowFrameworkCommonVersionSchema),
  },
  { minProperties: 1 },
)

export const FlowFrameworkCommonTotalSchema = t.Object({
  value: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of matching documents.',
    }),
  ),
  relation: t.Optional(t.String({ description: 'The relation of the total hits.' })),
})

export const FlowFrameworkCommonItemsObjectSchema = t.Object({
  _index: t.Optional(t.String({ description: 'The index name where the document resides.' })),
  _id: t.Optional(t.String({ description: 'The document ID.' })),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The version of the document.' }),
  ),
  _seq_no: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The sequence number of the document.' }),
  ),
  _primary_term: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The primary term of the document.' }),
  ),
  _score: t.Optional(t.Number({ format: 'float', description: 'The score of the search hit.' })),
  _source: t.Optional(FlowFrameworkCommonFlowFrameworkGetResponseSchema),
})

export const FlowFrameworkCommonHitsSchema = t.Object({
  total: t.Optional(FlowFrameworkCommonTotalSchema),
  max_score: t.Optional(
    t.Union([
      t.Null(),
      t.Number({ format: 'float', description: 'The maximum score of the search hits.' }),
    ]),
  ),
  hits: t.Optional(t.Array(FlowFrameworkCommonItemsObjectSchema)),
})

export const FlowFrameworkCommonProvisionSchema = t.Boolean({
  description: 'Whether to provision the workflow as part of the request.',
  default: false,
})

export const FlowFrameworkCommonReprovisionSchema = t.Boolean({
  description: 'Whether to reprovision an existing workflow.',
  default: false,
})

export const FlowFrameworkCommonResourcesCreatedSchema = t.Object({
  workflow_step_name: t.Optional(t.String({ description: 'The name of the workflow step.' })),
  workflow_step_id: t.Optional(
    t.String({ description: 'The unique identifier for the workflow step.' }),
  ),
  resource_type: t.Optional(t.String({ description: 'The type of resource created.' })),
  resource_id: t.Optional(
    t.String({ description: 'The unique identifier for the created resource.' }),
  ),
})

export const FlowFrameworkCommonSearchStateResponseSchema = t.Object({
  workflow_id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
  provisioning_progress: t.Optional(
    t.String({ description: 'The current progress status of the provisioning operation.' }),
  ),
  state: t.Optional(t.String({ description: 'The current state of the workflow.' })),
  user: t.Optional(FlowFrameworkCommonUserSchema),
  provision_start_time: t.Optional(CommonDateTimeSchema),
  provision_end_time: t.Optional(CommonDateTimeSchema),
  resources_created: t.Optional(
    t.Union([
      FlowFrameworkCommonResourcesCreatedSchema,
      t.Array(FlowFrameworkCommonResourcesCreatedSchema),
    ]),
  ),
})

export const FlowFrameworkCommonSearchWorkflowRequestSchema = t.Object({
  query: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const FlowFrameworkCommonShardsSchema = t.Object({
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of shards involved in the deletion.',
    }),
  ),
  successful: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of shards where the deletion was successful.',
    }),
  ),
  failed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of shards where the deletion failed.',
    }),
  ),
  skipped: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of shards where the deletion was skipped.',
    }),
  ),
})

export const FlowFrameworkCommonStateItemsSchema = t.Object({
  _index: t.Optional(t.String({ description: 'The index name where the document resides.' })),
  _id: t.Optional(t.String({ description: 'The document ID.' })),
  _version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The version of the document.' }),
  ),
  _seq_no: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The sequence number of the document.' }),
  ),
  _primary_term: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The primary term of the document.' }),
  ),
  _score: t.Optional(t.Number({ format: 'float', description: 'The score of the search hit.' })),
  _source: t.Optional(FlowFrameworkCommonSearchStateResponseSchema),
})

export const FlowFrameworkCommonStateHitsSchema = t.Object({
  total: t.Optional(FlowFrameworkCommonTotalSchema),
  max_score: t.Optional(
    t.Union([
      t.Null(),
      t.Number({ format: 'float', description: 'The maximum score across all search hits.' }),
    ]),
  ),
  hits: t.Optional(
    t.Array(FlowFrameworkCommonStateItemsSchema, { description: 'The list of search hits.' }),
  ),
})

export const FlowFrameworkCommonUpdateFieldsSchema = t.Boolean({
  description: 'Whether to update only the fields included in the request body..',
  default: false,
})

export const FlowFrameworkCommonUseCaseSchema = t.String({
  description: 'The workflow template to use.',
})

export const FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema = t.Record(
  t.String(),
  t.String({ description: 'The value for the user-provided substitution expression.' }),
  { description: 'A map of user-provided substitution expressions and their values.' },
)

export const FlowFrameworkCommonValidationSchema = t.String({
  description:
    'Specifies the validation type. Valid values are `all` (validate the template) and `none` (do not validate the template).',
  default: 'all',
})

export const FlowFrameworkCommonWorkflowIDSchema = t.String({
  description: 'The ID of the workflow.',
})

export const FlowFrameworkCommonWorkflowIDResponseSchema = t.Object({
  workflow_id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
})

export const FlowFrameworkCommonWorkflowSearchResponseSchema = t.Object({
  took: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of time in milliseconds that the request took to complete.',
    }),
  ),
  timed_out: t.Optional(t.Boolean({ description: 'Whether the request timed out.' })),
  _shards: t.Optional(FlowFrameworkCommonShardsSchema),
  hits: t.Optional(FlowFrameworkCommonHitsSchema),
})

export const FlowFrameworkCommonWorkflowSearchStateResponseSchema = t.Object({
  took: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of time in milliseconds that the request took to complete.',
    }),
  ),
  timed_out: t.Optional(t.Boolean({ description: 'Whether the request timed out.' })),
  _shards: t.Optional(FlowFrameworkCommonShardsSchema),
  hits: t.Optional(FlowFrameworkCommonStateHitsSchema),
})

export const FlowFrameworkCommonWorkFlowStateSchema = t.UnionEnum(
  ['COMPLETED', 'FAILED', 'NOT_STARTED', 'PROVISIONING'],
  { default: undefined },
)

export const FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema = t.Object({
  workflow_id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
  error: t.Optional(
    t.Union([t.String({ description: 'The error message if the workflow failed.' }), t.Null()]),
  ),
  state: t.Optional(t.String({ description: 'The current state of the workflow.' })),
  resources_created: t.Optional(
    t.Array(t.String(), { description: 'A list of resources created by the workflow' }),
  ),
})

export const FlowFrameworkCommonWorkFlowStatusFullResponseSchema = t.Object({
  workflow_id: t.Optional(t.String({ description: 'The ID of the workflow.' })),
  error: t.Optional(
    t.Union([t.String({ description: 'The error message if the workflow failed.' }), t.Null()]),
  ),
  state: t.Optional(FlowFrameworkCommonWorkFlowStateSchema),
  resources_created: t.Optional(
    t.Array(t.String(), { description: 'A list of resources created by the workflow.' }),
  ),
  provisioning_progress: t.Optional(
    t.Union([
      t.String({ description: 'The current progress of the provisioning process.' }),
      t.Null(),
    ]),
  ),
  provision_start_time: t.Optional(
    t.Date({ description: 'When the provisioning process started.' }),
  ),
  provision_end_time: t.Optional(
    t.Date({ description: 'When the provisioning process completed.' }),
  ),
  user: t.Optional(FlowFrameworkCommonUserSchema),
  user_outputs: t.Optional(
    t.Array(t.String(), { description: 'The list of outputs generated by the user.' }),
  ),
})

export const FlowFrameworkCommonWorkflowStepSchema = t.Object(
  {
    inputs: t.Optional(
      t.Array(t.String(), { description: 'The list of required inputs for the workflow step.' }),
    ),
    outputs: t.Optional(
      t.Array(t.String(), { description: 'The list of outputs generated by the workflow step.' }),
    ),
    required_plugins: t.Optional(
      t.Array(t.String(), { description: 'The list of plugins required for the workflow step.' }),
    ),
    timeout: t.Optional(CommonDurationSchema),
  },
  { description: 'A map of workflow steps and their configurations.' },
)

export const FlowFrameworkCommonWorkflowStepNameSchema = t.String({
  description: 'The name of the workflow step.',
})

export const FlowFrameworkCommonWorkflowStepsSchema = t.Record(
  t.String(),
  FlowFrameworkCommonWorkflowStepSchema,
)

export const FlowFrameworkErrorsBadRequestErrorSchema = t.Object(
  {
    error: t.Optional(t.String()),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code for the error.' }),
    ),
  },
  { description: 'Indicates that the request contains invalid parameters or body.' },
)

export const FlowFrameworkErrorsConflictErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that conflicting parameters were provided in the request.' },
)

export const FlowFrameworkErrorsDeprovisioningErrorSchema = t.Object(
  { error: t.String() },
  {
    description:
      'Indicates that some resources could not be deprovisioned and names the resources.',
  },
)

export const FlowFrameworkErrorsDeprovisioningForbiddenErrorSchema = t.Object(
  { error: t.String() },
  {
    description:
      'Describes the resources that require the `allow_delete` parameter for deprovisioning.',
  },
)

export const FlowFrameworkErrorsDuplicateKeyErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ description: 'Error message when a duplicate key is found in the request.' }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code for the error.' }),
    ),
  },
  { description: 'Indicates that a duplicate key was found in the request.' },
)

export const FlowFrameworkErrorsFlowFrameworkAPIDisabledErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the Flow Framework API is disabled.' },
)

export const FlowFrameworkErrorsInvalidParameterErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that invalid parameters were provided in the request.' },
)

export const FlowFrameworkErrorsInvalidRequestBodyFieldErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ description: 'Error message when a request body field is not a string.' }),
    ),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'HTTP status code for the error.' }),
    ),
  },
  { description: 'Indicates that a field in the request body has an invalid type.' },
)

export const FlowFrameworkErrorsInvalidTemplateVersionErrorSchema = t.Object(
  { error: t.Optional(t.String()) },
  { description: 'Indicates that the template version is invalid or missing.' },
)

export const FlowFrameworkErrorsMaxWorkflowsLimitErrorSchema = t.Object(
  { error: t.Optional(t.String()), code: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the maximum number of workflows has been reached.' },
)

export const FlowFrameworkErrorsMissingParameterErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that required parameters are missing from the request.' },
)

export const FlowFrameworkErrorsParameterConflictErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that mutually exclusive parameters were provided in the request.' },
)

export const FlowFrameworkErrorsRequestBodyParsingFailedErrorSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message when request body parsing fails.' })),
    status: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'HTTP status code for the error.' }),
    ),
  },
  { description: 'Indicates that the request body could not be parsed.' },
)

export const FlowFrameworkErrorsRequestTimeoutErrorSchema = t.Object({
  error: t.Optional(
    t.String({ description: 'Indicates that the request exceeded the time limit.' }),
  ),
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'HTTP status code for the error.' }),
  ),
})

export const FlowFrameworkErrorsTemplateNameRequiredErrorSchema = t.Object(
  {
    error: t.Optional(
      t.String({ description: 'Error message when the template name is missing.' }),
    ),
  },
  { description: 'Indicates that the template name is missing from the request.' },
)

export const FlowFrameworkErrorsTemplateNotFoundErrorSchema = t.Object(
  { error: t.Optional(t.String()), code: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the requested template could not be found.' },
)

export const FlowFrameworkErrorsUnsupportedFieldUpdateErrorSchema = t.Object(
  { error: t.Optional(t.String()) },
  { description: 'Indicates an attempt to update a field that cannot be modified independently.' },
)

export const FlowFrameworkErrorsWorkFlowIdNullErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the workflow ID is missing.' },
)

export const FlowFrameworkErrorsWorkflowParsingErrorSchema = t.Object(
  { error: t.Optional(t.String()) },
  { description: 'Indicates that the workflow template could not be parsed.' },
)

export const FlowFrameworkErrorsWorkflowSaveErrorSchema = t.Object(
  { error: t.Optional(t.String()), status: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the workflow state could not be saved.' },
)

export const FlowFrameworkErrorsWorkflowStepsRetrieveErrorSchema = t.Object(
  { error: t.Optional(t.String()), code: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
  { description: 'Indicates that the workflow steps could not be retrieved.' },
)

export const GeospatialCommonDatabaseSchema = t.Object({
  provider: t.Optional(t.String()),
  sha256_hash: t.Optional(t.String()),
  updated_at_in_epoch_millis: t.Optional(CommonUnitMillisSchema),
  valid_for_in_days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  fields: t.Optional(t.Array(t.String())),
})

export const GeospatialCommonDataSourceStateSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATE_FAILED', 'CREATING', 'DELETING'],
  { default: undefined },
)

export const GeospatialCommonUpdateStatsSchema = t.Object({
  last_succeeded_at_in_epoch_millis: t.Optional(CommonUnitMillisSchema),
  last_processing_time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const GeospatialCommonDataSourceSchema = t.Object({
  name: CommonNameSchema,
  state: GeospatialCommonDataSourceStateSchema,
  endpoint: t.String({ description: 'URL endpoint for the data source.' }),
  update_interval_in_days: t.Integer({
    maximum: 9007199254740991,
    description: 'Update interval.',
  }),
  next_update_at_in_epoch_millis: CommonUnitMillisSchema,
  database: GeospatialCommonDatabaseSchema,
  update_stats: GeospatialCommonUpdateStatsSchema,
})

export const GeospatialCommonPointCoordinatesSchema = t.Array(
  t.Number({ minimum: -180, maximum: 180 }),
  {
    minItems: 2,
    maxItems: 2,
    description:
      'A Point coordinates array [longitude, latitude].\n- longitude must be between -180 and 180\n- latitude must be between -90 and 90.',
  },
)

export const GeospatialCommonEnvelopeSchema = t.Array(GeospatialCommonPointCoordinatesSchema, {
  minItems: 2,
  maxItems: 2,
  description:
    'An envelope specified by upper-left and lower-right points\n[[`minLon`, `maxLat`], [`maxLon`, `minLat`]].',
})

export const GeospatialCommonGeoJSONDataTypeSchema = t.UnionEnum(['Feature', 'FeatureCollection'], {
  default: undefined,
})

export const GeospatialCommonPointSchema = t.Object({
  type: t.Literal('Point'),
  coordinates: GeospatialCommonPointCoordinatesSchema,
})

export const GeospatialCommonMultiPointCoordinatesSchema = t.Array(
  GeospatialCommonPointCoordinatesSchema,
  { description: 'An array of Point coordinates.' },
)

export const GeospatialCommonMultiPointSchema = t.Object({
  type: t.Literal('MultiPoint'),
  coordinates: GeospatialCommonMultiPointCoordinatesSchema,
})

export const GeospatialCommonLineStringCoordinatesSchema = t.Array(
  GeospatialCommonPointCoordinatesSchema,
  { minItems: 2, description: 'An array of Point coordinates forming a line.' },
)

export const GeospatialCommonLineStringSchema = t.Object({
  type: t.Literal('LineString'),
  coordinates: GeospatialCommonLineStringCoordinatesSchema,
})

export const GeospatialCommonMultiLineStringCoordinatesSchema = t.Array(
  GeospatialCommonLineStringCoordinatesSchema,
  { description: 'An array of LineString coordinates.' },
)

export const GeospatialCommonMultiLineStringSchema = t.Object({
  type: t.Literal('MultiLineString'),
  coordinates: GeospatialCommonMultiLineStringCoordinatesSchema,
})

export const GeospatialCommonPolygonCoordinatesSchema = t.Array(
  t.Array(GeospatialCommonPointCoordinatesSchema, { minItems: 4 }),
  {
    description:
      'An array of linear ring coordinate arrays.\n- First and last points must be the same to close the polygon\n- Minimum 4 points required (first and last being the same).',
  },
)

export const GeospatialCommonPolygonSchema = t.Object({
  type: t.Literal('Polygon'),
  coordinates: GeospatialCommonPolygonCoordinatesSchema,
})

export const GeospatialCommonMultiPolygonCoordinatesSchema = t.Array(
  GeospatialCommonPolygonCoordinatesSchema,
  { description: 'An array of Polygon coordinates.' },
)

export const GeospatialCommonMultiPolygonSchema = t.Object({
  type: t.Literal('MultiPolygon'),
  coordinates: GeospatialCommonMultiPolygonCoordinatesSchema,
})

export const GeospatialCommonGeoShapesSchema = t.Union(
  [
    GeospatialCommonPointSchema,
    GeospatialCommonMultiPointSchema,
    GeospatialCommonLineStringSchema,
    GeospatialCommonMultiLineStringSchema,
    GeospatialCommonPolygonSchema,
    GeospatialCommonMultiPolygonSchema,
    GeospatialCommonEnvelopeSchema,
  ],
  {
    description:
      'GeoJSON `geoshape` types supported by OpenSearch.\nFor more details, see: https://docs.opensearch.org/docs/latest/field-types/supported-field-types/geo-shape.',
  },
)

export const GeospatialCommonGeometrySchema = t.Recursive((Self) =>
  t.Union([
    GeospatialCommonGeoShapesSchema,
    t.Object({
      type: t.Literal('GeometryCollection'),
      geometries: t.Array(Self, { maxItems: 100, description: 'Array of geometry objects.' }),
    }),
  ]),
)

export const GeospatialCommonGeometryCollectionSchema = t.Object({
  type: t.Literal('GeometryCollection'),
  geometries: t.Array(GeospatialCommonGeometrySchema, {
    maxItems: 100,
    description: 'Array of geometry objects.',
  }),
})

export const GeospatialCommonGeoJSONDataSchema = t.Object({
  type: GeospatialCommonGeoJSONDataTypeSchema,
  geometry: GeospatialCommonGeometrySchema,
  properties: t.Optional(t.Object({})),
})

export const GeospatialCommonGeospatialFieldTypeSchema = t.UnionEnum(['geo_point', 'geo_shape'], {
  default: undefined,
})

export const GeospatialCommonGeoJSONRequestSchema = t.Object({
  index: CommonIndexNameSchema,
  field: t.Optional(
    t.String({ description: 'Field name for the geospatial data.', default: 'location' }),
  ),
  type: GeospatialCommonGeospatialFieldTypeSchema,
  data: t.Array(GeospatialCommonGeoJSONDataSchema, {
    maxItems: 10000,
    description: 'Array of GeoJSON features.',
  }),
})

export const GeospatialCommonGeoSpatialGeojsonUploadResponseSchema = t.Object({
  took: CommonUnitMillisSchema,
  errors: t.Boolean({ description: 'Whether there were any errors.' }),
  total: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of features processed.',
  }),
  success: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of features successfully uploaded.',
  }),
  failure: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of features that failed to upload.',
  }),
})

export const GeospatialCommonUploadStatsTotalSchema = t.Object({
  request_count: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of upload requests.',
  }),
  upload: t.Integer({ maximum: 9007199254740991, description: 'Total number of uploads.' }),
  success: t.Integer({ maximum: 9007199254740991, description: 'Total successful uploads.' }),
  failed: t.Integer({ maximum: 9007199254740991, description: 'Total failed uploads.' }),
  duration: CommonUnitMillisSchema,
})

export const GeospatialCommonUploadStatsMetricSchema = t.Object({
  node_id: CommonNodeIdSchema,
  id: CommonIdSchema,
  type: t.String({ description: 'Type of upload (such as "GeoJSON").' }),
  upload: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of features in this upload.',
  }),
  success: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of successful features in this upload.',
  }),
  failed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of failed features in this upload.',
  }),
  duration: CommonUnitMillisSchema,
})

export const GeospatialCommonGeoSpatialUploadStatsSchema = t.Object({
  total: GeospatialCommonUploadStatsTotalSchema,
  metrics: t.Array(GeospatialCommonUploadStatsMetricSchema),
})

export const GeospatialCommonGetDataSourceResponseSchema = t.Object({
  datasources: t.Array(GeospatialCommonDataSourceSchema),
})

export const GeospatialCommonPutIP2GeoDataSourceRequestSchema = t.Object({
  endpoint: t.Optional(
    t.String({
      description: 'URL endpoint for the data source.',
      default: 'https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json',
    }),
  ),
  update_interval_in_days: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Update interval in days.', default: 3 }),
  ),
})

export const IndicesCommonAliasSchema = t.Object(
  {
    filter: t.Optional(CommonQueryDslQueryContainerSchema),
    index_routing: t.Optional(CommonRoutingSchema),
    is_hidden: t.Optional(
      t.Boolean({
        description:
          'When `true`, the alias is hidden.\nAll indexes for the alias must have the same `is_hidden` value.',
      }),
    ),
    is_write_index: t.Optional(
      t.Boolean({ description: 'When `true`, the index is the write index for the alias.' }),
    ),
    routing: t.Optional(CommonRoutingSchema),
    search_routing: t.Optional(CommonRoutingSchema),
  },
  { description: 'The index alias configuration.' },
)

export const IndicesCommonManagedBySchema = t.UnionEnum(
  ['Data stream lifecycle', 'Index Lifecycle Management', 'Unmanaged'],
  { description: 'The component managing the data stream or index.', default: undefined },
)

export const IndicesCommonDataStreamIndexSchema = t.Object(
  {
    index_name: CommonIndexNameSchema,
    index_uuid: CommonUuidSchema,
    ilm_policy: t.Optional(CommonNameSchema),
    managed_by: t.Optional(IndicesCommonManagedBySchema),
    prefer_ilm: t.Optional(
      t.Boolean({
        description:
          'Indicates if ILM should take precedence over DSL in case both are configured to manage this index.',
      }),
    ),
  },
  { description: "The configuration for a data stream's backing index." },
)

export const IndicesCommonDataStreamTimestampFieldSchema = t.Object(
  { name: CommonFieldSchema },
  { description: 'The timestamp field configuration for a data stream.' },
)

export const IndicesCommonDataStreamSchema = t.Object({
  _meta: t.Optional(CommonMetadataSchema),
  allow_custom_routing: t.Optional(
    t.Boolean({
      description: 'When `true`, the data stream allows custom routing on write request.',
    }),
  ),
  generation: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      "The current generation number for the data stream. This number acts as a cumulative count of the stream's rollovers, starting at 1.",
  }),
  hidden: t.Optional(t.Boolean({ description: 'When `true`, the data stream is hidden.' })),
  ilm_policy: t.Optional(CommonNameSchema),
  next_generation_managed_by: t.Optional(IndicesCommonManagedBySchema),
  prefer_ilm: t.Optional(
    t.Boolean({
      description:
        'Indicates if ILM should take precedence over DSL in case both are configured to managed this data stream.',
    }),
  ),
  indices: t.Array(IndicesCommonDataStreamIndexSchema, {
    description:
      "An array of objects containing information about the data stream's backing indexes.\nThe last item in this array contains information about the stream's current write index.",
  }),
  name: CommonDataStreamNameSchema,
  replicated: t.Optional(
    t.Boolean({
      description:
        'When `true`, the data stream is created and managed by cross-cluster replication and the local cluster can not write into this data stream or change its mappings.',
    }),
  ),
  status: CommonHealthStatusSchema,
  system: t.Optional(
    t.Boolean({
      description:
        'When `true`, the data stream is created and managed by an OpenSearch stack component and cannot be modified through normal user interaction.',
    }),
  ),
  template: CommonNameSchema,
  timestamp_field: IndicesCommonDataStreamTimestampFieldSchema,
})

export const IndicesCommonDataStreamStatsSchema = t.Object(
  {
    backing_indices: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Current number of backing indexes for the data stream.',
    }),
    data_stream: CommonNameSchema,
    maximum_timestamp: CommonUnitMillisSchema,
    store_size: t.Optional(CommonHumanReadableByteCountSchema),
    store_size_bytes: CommonByteCountSchema,
  },
  { description: 'The statistics for a data stream.' },
)

export const IndicesCommonUpgradeStatusSchema = t.Object(
  {
    size_in_bytes: t.Optional(CommonByteCountSchema),
    size_to_upgrade_in_bytes: t.Optional(CommonByteCountSchema),
    size_to_upgrade_ancient_in_bytes: t.Optional(CommonByteCountSchema),
  },
  { description: 'The upgrade status details for an index.' },
)

export const IndicesCommonIndexGetUpgradeStatusSchema = t.Object(
  {
    size_in_bytes: t.Optional(CommonByteCountSchema),
    size_to_upgrade_in_bytes: t.Optional(CommonByteCountSchema),
    size_to_upgrade_ancient_in_bytes: t.Optional(CommonByteCountSchema),
    indices: t.Optional(
      t.Record(t.String(), IndicesCommonUpgradeStatusSchema, {
        description: 'The upgrade status for individual indexes.',
      }),
    ),
  },
  { description: 'The upgrade status information for indexes.' },
)

export const IndicesCommonIndexStateSchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description: 'The aliases associated with the index.',
      }),
    ),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    settings: t.Optional(IndicesCommonIndexSettingsSchema),
    defaults: t.Optional(IndicesCommonIndexSettingsSchema),
    data_stream: t.Optional(CommonDataStreamNameSchema),
  },
  { description: 'The state configuration of an index.' },
)

export const IndicesCommonIndexTemplateSummarySchema = t.Object(
  {
    aliases: t.Optional(
      t.Record(t.String(), IndicesCommonAliasSchema, {
        description:
          'The aliases to add.\nIf the index template includes a `data_stream` object, these are data stream aliases.\nOtherwise, these are index aliases.\nData stream aliases ignore the `index_routing`, `routing`, and `search_routing` options.',
      }),
    ),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    settings: t.Optional(IndicesCommonIndexSettingsSchema),
  },
  { description: 'The summary configuration for an index template.' },
)

export const IndicesCommonIndexTemplateDataStreamConfigurationSchema = t.Object(
  {
    hidden: t.Optional(t.Boolean({ description: 'When `true`, the data stream is hidden.' })),
    allow_custom_routing: t.Optional(
      t.Boolean({ description: 'When `true`, the data stream supports custom routing.' }),
    ),
    timestamp_field: t.Optional(IndicesCommonDataStreamTimestampFieldSchema),
  },
  { description: 'The data stream configuration for an index template.' },
)

export const IndicesCommonIndexTemplateSchema = t.Object(
  {
    index_patterns: CommonNamesSchema,
    composed_of: t.Optional(
      t.Array(CommonNameSchema, {
        description:
          'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
      }),
    ),
    template: t.Optional(IndicesCommonIndexTemplateSummarySchema),
    version: t.Optional(CommonVersionNumberSchema),
    priority: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
      }),
    ),
    _meta: t.Optional(CommonMetadataSchema),
    allow_auto_create: t.Optional(
      t.Boolean({ description: 'Whether the template allows automatic index creation.' }),
    ),
    data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
  },
  { description: 'The configuration for an index template.' },
)

export const IndicesCommonTemplateMappingSchema = t.Object(
  {
    aliases: t.Record(t.String(), IndicesCommonAliasSchema),
    index_patterns: t.Array(CommonNameSchema),
    mappings: CommonMappingTypeMappingSchema,
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order in which the template should be applied.',
    }),
    settings: t.Object({}, { description: 'The index settings to apply.' }),
    version: t.Optional(CommonVersionNumberSchema),
  },
  { description: 'The mapping configuration for a template.' },
)

export const IndicesCommonUpgradeVersionStatusSchema = t.Object(
  {
    upgrade_version: t.Optional(CommonVersionStringSchema),
    oldest_lucene_segment_version: t.Optional(CommonVersionStringSchema),
  },
  { description: 'The version status for an upgrade operation.' },
)

export const IndicesAddBlockIndicesBlockOptionsSchema = t.Union(
  [
    t.Literal('metadata', { description: 'Blocks metadata changes to the index.' }),
    t.Literal('read', { description: 'Blocks read operations on the index.' }),
    t.Literal('read_only', { description: 'Makes the index read-only.' }),
    t.Literal('write', { description: 'Blocks write operations on the index.' }),
  ],
  { description: 'The type of block to add to an index.' },
)

export const IndicesAddBlockIndicesBlockStatusSchema = t.Object(
  {
    name: CommonIndexNameSchema,
    blocked: t.Boolean({ description: 'Whether the block operation was successful.' }),
  },
  { description: 'The status of a block operation on an index.' },
)

export const IndicesAnalyzeExplainAnalyzeTokenSchema = t.Object(
  {
    bytes: t.String({ description: 'The bytes representation of the token.' }),
    end_offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The ending character offset of the token.',
    }),
    keyword: t.Optional(t.Boolean({ description: 'Whether the token is a keyword.' })),
    position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The position of the token.',
    }),
    positionLength: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The length of the token position.',
    }),
    start_offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The starting character offset of the token.',
    }),
    termFrequency: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The frequency of the term.',
    }),
    token: t.String({ description: 'The token string.' }),
    type: t.String({ description: 'The type of the token.' }),
  },
  { description: 'The detailed token information.' },
)

export const IndicesAnalyzeAnalyzerDetailSchema = t.Object(
  {
    name: t.String({ description: 'The name of the analyzer.' }),
    tokens: t.Array(IndicesAnalyzeExplainAnalyzeTokenSchema, {
      description: 'The list of tokens produced by the analyzer.',
    }),
  },
  { description: 'The analyzer results.' },
)

export const IndicesAnalyzeCharFilterDetailSchema = t.Object(
  {
    filtered_text: t.Array(t.String(), { description: 'The text after character filtering.' }),
    name: t.String({ description: 'The name of the character filter.' }),
  },
  { description: 'The character filter results.' },
)

export const IndicesAnalyzeTokenDetailSchema = t.Object(
  {
    name: t.String({ description: 'The name of the token filter or tokenizer.' }),
    tokens: t.Array(IndicesAnalyzeExplainAnalyzeTokenSchema, {
      description: 'The list of tokens produced.',
    }),
  },
  { description: 'The token filter or tokenizer results.' },
)

export const IndicesAnalyzeAnalyzeDetailSchema = t.Object(
  {
    analyzer: t.Optional(IndicesAnalyzeAnalyzerDetailSchema),
    charfilters: t.Optional(
      t.Array(IndicesAnalyzeCharFilterDetailSchema, {
        description: 'The list of character filter results.',
      }),
    ),
    custom_analyzer: t.Boolean({ description: 'Whether a custom analyzer was used.' }),
    tokenfilters: t.Optional(
      t.Array(IndicesAnalyzeTokenDetailSchema, {
        description: 'The list of token filter results.',
      }),
    ),
    tokenizer: t.Optional(IndicesAnalyzeTokenDetailSchema),
  },
  { description: 'The detailed analysis results.' },
)

export const IndicesAnalyzeAnalyzeTokenSchema = t.Object(
  {
    end_offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The ending character offset of the token.',
    }),
    position: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The position of the token.',
    }),
    positionLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The length of the token position.',
      }),
    ),
    start_offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The starting character offset of the token.',
    }),
    token: t.String({ description: 'The token string.' }),
    type: t.String({ description: 'The type of the token.' }),
  },
  { description: 'The basic token information.' },
)

export const IndicesAnalyzeTextToAnalyzeSchema = CommonStringOrStringArraySchema

export const IndicesCloseCloseShardResultSchema = t.Object(
  {
    failures: t.Array(CommonShardFailureSchema, {
      description: 'The list of failures that occurred while closing shards.',
    }),
  },
  { description: 'The result of closing shards in an index.' },
)

export const IndicesCloseCloseIndexResultSchema = t.Object(
  {
    closed: t.Boolean({ description: 'Whether the index was successfully closed.' }),
    shards: t.Optional(
      t.Record(t.String(), IndicesCloseCloseShardResultSchema, {
        description: 'The status of individual shards during the close operation.',
      }),
    ),
  },
  { description: 'The result of a close index operation.' },
)

export const IndicesGetAliasIndexAliasesSchema = t.Object(
  {
    aliases: t.Record(t.String(), IndicesCommonAliasDefinitionSchema, {
      description: 'The map of alias names to their definitions.',
    }),
  },
  { description: 'The alias configuration for an index.' },
)

export const IndicesGetFieldMappingTypeFieldMappingsSchema = t.Object(
  {
    mappings: t.Record(t.String(), CommonMappingFieldMappingSchema, {
      description: 'The map of field names to their mapping definitions.',
    }),
  },
  { description: 'The field mapping configuration for a type.' },
)

export const IndicesGetIndexTemplateIndexTemplateItemSchema = t.Object(
  { name: CommonNameSchema, index_template: IndicesCommonIndexTemplateSchema },
  { description: 'The configuration for an index template item.' },
)

export const IndicesGetMappingIndexMappingRecordSchema = t.Object(
  { item: t.Optional(CommonMappingTypeMappingSchema), mappings: CommonMappingTypeMappingSchema },
  { description: 'The mapping configuration for an index.' },
)

export const IndicesPutIndexTemplateIndexTemplateMappingSchema = t.Object({
  aliases: t.Optional(
    t.Record(t.String(), IndicesCommonAliasSchema, {
      description:
        'The aliases to add.\nIf the index template includes a `data_stream` object, these are data stream aliases.\nOtherwise, these are index aliases.\nData stream aliases ignore the `index_routing`, `routing`, and `search_routing` options.',
    }),
  ),
  mappings: t.Optional(CommonMappingTypeMappingSchema),
  settings: t.Optional(IndicesCommonIndexSettingsSchema),
})

export const IndicesRecoveryFileDetailsSchema = t.Object(
  {
    length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The length of the file in bytes.',
    }),
    name: t.String({ description: 'The name of the file.' }),
    recovered: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of bytes recovered.',
    }),
  },
  { description: 'The details of a recovered file.' },
)

export const IndicesRecoveryRecoveryBytesSchema = t.Object(
  {
    percent: CommonPercentageStringSchema,
    recovered: t.Optional(CommonHumanReadableByteCountSchema),
    recovered_in_bytes: CommonByteCountSchema,
    recovered_from_snapshot: t.Optional(CommonHumanReadableByteCountSchema),
    recovered_from_snapshot_in_bytes: t.Optional(CommonByteCountSchema),
    reused: t.Optional(CommonHumanReadableByteCountSchema),
    reused_in_bytes: CommonByteCountSchema,
    total: t.Optional(CommonHumanReadableByteCountSchema),
    total_in_bytes: CommonByteCountSchema,
  },
  { description: 'The byte-level recovery statistics.' },
)

export const IndicesRecoveryRecoveryFilesSchema = t.Object(
  {
    details: t.Optional(
      t.Array(IndicesRecoveryFileDetailsSchema, {
        description: 'The detailed information about recovered files.',
      }),
    ),
    percent: CommonPercentageStringSchema,
    recovered: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of recovered files.',
    }),
    reused: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of reused files.',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of files.',
    }),
  },
  { description: 'The file-level recovery statistics.' },
)

export const IndicesRecoveryRecoveryIndexStatusSchema = t.Object(
  {
    bytes: t.Optional(IndicesRecoveryRecoveryBytesSchema),
    files: IndicesRecoveryRecoveryFilesSchema,
    size: IndicesRecoveryRecoveryBytesSchema,
    source_throttle_time: t.Optional(CommonDurationSchema),
    source_throttle_time_in_millis: CommonUnitMillisSchema,
    target_throttle_time: t.Optional(CommonDurationSchema),
    target_throttle_time_in_millis: CommonUnitMillisSchema,
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The index recovery status.' },
)

export const IndicesRecoveryRecoveryOriginSchema = t.Object(
  {
    hostname: t.Optional(t.String({ description: 'The hostname of the node.' })),
    host: t.Optional(CommonHostSchema),
    transport_address: t.Optional(CommonTransportAddressSchema),
    id: t.Optional(CommonIdSchema),
    ip: t.Optional(CommonIpSchema),
    name: t.Optional(CommonNameSchema),
    bootstrap_new_history_uuid: t.Optional(
      t.Boolean({ description: 'Whether a new history UUID was bootstrapped.' }),
    ),
    repository: t.Optional(CommonNameSchema),
    snapshot: t.Optional(CommonNameSchema),
    version: t.Optional(CommonVersionStringSchema),
    restoreUUID: t.Optional(CommonUuidSchema),
    index: t.Optional(CommonIndexNameSchema),
    isSearchableSnapshot: t.Optional(
      t.Boolean({ description: 'Whether this is a searchable snapshot.' }),
    ),
    remoteStoreIndexShallowCopy: t.Optional(
      t.Boolean({ description: 'Whether this is a shallow copy from a remote store.' }),
    ),
    sourceRemoteStoreRepository: t.Optional(
      t.Union([t.String({ description: 'The source remote store repository.' }), t.Null()]),
    ),
    sourceRemoteTranslogRepository: t.Optional(
      t.Union([t.String({ description: 'The source remote translog repository.' }), t.Null()]),
    ),
  },
  { description: 'The source or target of a recovery operation.' },
)

export const IndicesRecoveryRecoveryStartStatusSchema = t.Object(
  {
    check_index_time: t.Optional(CommonDurationSchema),
    check_index_time_in_millis: CommonUnitMillisSchema,
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The status at the start of recovery.' },
)

export const IndicesRecoveryTranslogStatusSchema = t.Object(
  {
    percent: CommonPercentageStringSchema,
    recovered: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of recovered transaction log operations.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of transaction log operations.',
    }),
    total_on_start: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of transaction log operations at start.',
    }),
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The transaction log recovery status.' },
)

export const IndicesRecoveryVerifyIndexSchema = t.Object(
  {
    check_index_time: t.Optional(CommonDurationSchema),
    check_index_time_in_millis: CommonUnitMillisSchema,
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
  },
  { description: 'The index verification status.' },
)

export const IndicesRecoveryShardRecoverySchema = t.Object(
  {
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The shard ID.',
    }),
    index: IndicesRecoveryRecoveryIndexStatusSchema,
    primary: t.Boolean({ description: 'Whether this is a primary shard.' }),
    source: IndicesRecoveryRecoveryOriginSchema,
    stage: t.String({ description: 'The current recovery stage.' }),
    start: t.Optional(IndicesRecoveryRecoveryStartStatusSchema),
    start_time: t.Optional(CommonDateTimeSchema),
    start_time_in_millis: CommonUnitMillisSchema,
    stop_time: t.Optional(CommonDateTimeSchema),
    stop_time_in_millis: t.Optional(CommonUnitMillisSchema),
    target: IndicesRecoveryRecoveryOriginSchema,
    total_time: t.Optional(CommonDurationSchema),
    total_time_in_millis: CommonUnitMillisSchema,
    translog: IndicesRecoveryTranslogStatusSchema,
    type: t.String({ description: 'The type of recovery operation.' }),
    verify_index: IndicesRecoveryVerifyIndexSchema,
  },
  { description: 'The recovery status of a shard.' },
)

export const IndicesRecoveryRecoveryStatusSchema = t.Object(
  {
    shards: t.Array(IndicesRecoveryShardRecoverySchema, {
      description: 'The list of shard recovery statuses.',
    }),
  },
  { description: 'The status of recovery operations.' },
)

export const IndicesResolveIndexResolveIndexAliasItemSchema = t.Object(
  { name: CommonNameSchema, indices: CommonIndicesSchema },
  { description: 'The resolved information for an index alias.' },
)

export const IndicesResolveIndexResolveIndexDataStreamsItemSchema = t.Object(
  {
    name: CommonDataStreamNameSchema,
    timestamp_field: CommonFieldSchema,
    backing_indices: CommonIndicesSchema,
  },
  { description: 'The resolved information for a data stream.' },
)

export const IndicesResolveIndexResolveIndexItemSchema = t.Object(
  {
    name: CommonNameSchema,
    aliases: t.Optional(
      t.Array(t.String(), { description: 'The list of aliases associated with the index.' }),
    ),
    attributes: t.Array(t.String(), { description: 'The list of index attributes.' }),
    data_stream: t.Optional(CommonDataStreamNameSchema),
  },
  { description: 'The resolved information for an index.' },
)

export const IndicesRolloverRolloverConditionsSchema = t.Object(
  {
    min_age: t.Optional(CommonDurationSchema),
    max_age: t.Optional(CommonDurationSchema),
    max_age_millis: t.Optional(CommonUnitMillisSchema),
    min_docs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The minimum number of documents in the index before rollover.',
      }),
    ),
    max_docs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of documents in the index before rollover.',
      }),
    ),
    max_size: t.Optional(CommonHumanReadableByteCountSchema),
    max_size_bytes: t.Optional(CommonByteCountSchema),
    min_size: t.Optional(CommonHumanReadableByteCountSchema),
    min_size_bytes: t.Optional(CommonByteCountSchema),
    max_primary_shard_size: t.Optional(CommonHumanReadableByteCountSchema),
    max_primary_shard_size_bytes: t.Optional(CommonByteCountSchema),
    min_primary_shard_size: t.Optional(CommonHumanReadableByteCountSchema),
    min_primary_shard_size_bytes: t.Optional(CommonByteCountSchema),
    max_primary_shard_docs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The maximum number of documents in any primary shard before rollover.',
      }),
    ),
    min_primary_shard_docs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The minimum number of documents in any primary shard before rollover.',
      }),
    ),
  },
  { description: 'The conditions that trigger an index rollover.' },
)

export const IndicesSegmentsShardSegmentRoutingSchema = t.Object(
  {
    node: t.String({ description: 'The node containing the segment.' }),
    primary: t.Boolean({ description: 'Whether this is a primary shard.' }),
    state: t.String({ description: 'The current state of the shard.' }),
  },
  { description: 'The routing information for a shard segment.' },
)

export const IndicesSegmentsSegmentSchema = t.Object(
  {
    generation: t.Integer({
      maximum: 9007199254740991,
      description: 'The generation number of the segment.',
    }),
    num_docs: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of documents in the segment.',
    }),
    deleted_docs: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of deleted documents in the segment.',
    }),
    size: t.Optional(CommonHumanReadableByteCountSchema),
    size_in_bytes: CommonByteCountSchema,
    memory: t.Optional(CommonHumanReadableByteCountSchema),
    memory_in_bytes: t.Optional(CommonByteCountSchema),
    committed: t.Boolean({ description: 'Whether the segment is committed.' }),
    search: t.Boolean({ description: 'Whether the segment is searchable.' }),
    version: CommonVersionStringSchema,
    compound: t.Boolean({ description: 'Whether the segment is compound.' }),
    attributes: t.Record(t.String(), t.String(), { description: 'The attributes of the segment.' }),
  },
  { description: 'The detailed information about a segment.' },
)

export const IndicesSegmentsShardsSegmentSchema = t.Object(
  {
    num_committed_segments: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of committed segments.',
    }),
    routing: IndicesSegmentsShardSegmentRoutingSchema,
    num_search_segments: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of segments available for search.',
    }),
    segments: t.Record(t.String(), IndicesSegmentsSegmentSchema, {
      description: 'The detailed information for each segment.',
    }),
  },
  { description: 'The segment information for a shard.' },
)

export const IndicesSegmentsIndexSegmentSchema = t.Object(
  {
    shards: t.Record(
      t.String(),
      t.Union([t.Array(IndicesSegmentsShardsSegmentSchema), IndicesSegmentsShardsSegmentSchema]),
      { description: 'The segment information for each shard.' },
    ),
  },
  { description: 'The segment information for an index.' },
)

export const IndicesShardStoresShardStoreAllocationSchema = t.Union(
  [
    t.Literal('primary', { description: 'The store is for a primary shard.' }),
    t.Literal('replica', { description: 'The store is for a replica shard.' }),
    t.Literal('unused', { description: 'The store is not currently in use.' }),
  ],
  { description: 'The allocation type of the shard store.' },
)

export const IndicesShardStoresShardStoreExceptionSchema = t.Object(
  {
    reason: t.String({ description: 'The reason for the store exception.' }),
    type: t.String({ description: 'The type of store exception.' }),
  },
  { description: 'The exception information for a shard store.' },
)

export const IndicesShardStoresShardStoreSchema = t.Object(
  {
    allocation: IndicesShardStoresShardStoreAllocationSchema,
    allocation_id: t.Optional(CommonIdSchema),
    store_exception: t.Optional(IndicesShardStoresShardStoreExceptionSchema),
  },
  {
    additionalProperties: CommonNodeAttributesSchema,
    description: 'The store information for a shard.',
  },
)

export const IndicesShardStoresShardStoreWrapperSchema = t.Object(
  {
    stores: t.Array(IndicesShardStoresShardStoreSchema, {
      description: 'The list of stores for the shard.',
    }),
  },
  { description: 'The wrapper containing store information for a shard.' },
)

export const IndicesShardStoresIndicesShardStoresSchema = t.Object(
  {
    shards: t.Record(t.String(), IndicesShardStoresShardStoreWrapperSchema, {
      description: 'The store information for each shard.',
    }),
  },
  { description: 'The shard store information for indices.' },
)

export const IndicesShardStoresShardStoreStatusSchema = t.Union(
  [
    t.Literal('all', { description: 'Return all shards, regardless of health status.' }),
    t.Literal('green', { description: 'The primary shard and all replica shards are assigned.' }),
    t.Literal('red', { description: 'The primary shard is unassigned.' }),
    t.Literal('yellow', { description: 'One or more replica shards are unassigned.' }),
  ],
  { description: 'The status of shard stores.' },
)

export const IndicesSimulateTemplateOverlappingSchema = t.Object(
  {
    name: CommonNameSchema,
    index_patterns: t.Array(t.String(), {
      description: 'The list of index patterns that may overlap with other templates.',
    }),
  },
  { description: 'The configuration for overlapping index templates.' },
)

export const IndicesSimulateTemplateTemplateSchema = t.Object(
  {
    aliases: t.Record(t.String(), IndicesCommonAliasSchema, {
      description: 'The map of alias names to their configurations.',
    }),
    mappings: t.Optional(CommonMappingTypeMappingSchema),
    settings: IndicesCommonIndexSettingsSchema,
  },
  { description: 'The configuration for an index template simulation.' },
)

export const IndicesStatsIndexStatsBaseSchema = t.Object(
  {
    docs: t.Optional(CommonDocStatsSchema),
    store: t.Optional(CommonStoreStatsSchema),
    indexing: t.Optional(CommonIndexingStatsSchema),
    get: t.Optional(CommonGetStatsSchema),
    search: t.Optional(CommonSearchStatsSchema),
    merges: t.Optional(CommonMergesStatsSchema),
    refresh: t.Optional(CommonRefreshStatsSchema),
    flush: t.Optional(CommonFlushStatsSchema),
    warmer: t.Optional(CommonWarmerStatsSchema),
    query_cache: t.Optional(CommonQueryCacheStatsSchema),
    fielddata: t.Optional(CommonFielddataStatsSchema),
    completion: t.Optional(CommonCompletionStatsSchema),
    segments: t.Optional(CommonSegmentsStatsSchema),
    translog: t.Optional(CommonTranslogStatsSchema),
    request_cache: t.Optional(CommonRequestCacheStatsSchema),
    recovery: t.Optional(CommonRecoveryStatsSchema),
  },
  { description: 'The base statistics for an index.' },
)

export const IndicesStatsIndexStatsSchema = t.Intersect([
  IndicesStatsIndexStatsBaseSchema,
  t.Object({}),
])

export const IndicesStatsAllIndicesStatsSchema = t.Object(
  { primaries: IndicesStatsIndexStatsSchema, total: IndicesStatsIndexStatsSchema },
  { description: 'The statistics for all indexes.' },
)

export const IndicesStatsShardRoutingSchema = t.Object(
  {
    node: t.String({ description: 'The node containing the shard.' }),
    primary: t.Boolean({ description: 'Whether this is a primary shard.' }),
    relocating_node: t.Optional(
      t.Union([t.String({ description: 'The node where the shard is relocating to.' }), t.Null()]),
    ),
    state: IndicesStatsShardRoutingStateSchema,
  },
  { description: 'The routing information for a shard.' },
)

export const IndicesStatsShardCommitSchema = t.Object(
  {
    generation: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The generation number of the commit.',
    }),
    id: CommonIdSchema,
    num_docs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of documents in the commit.',
    }),
    user_data: t.Record(t.String(), t.String(), {
      description: 'The user-defined data associated with the commit.',
    }),
  },
  { description: 'The commit information for a shard.' },
)

export const IndicesStatsShardSequenceNumberSchema = t.Object(
  {
    global_checkpoint: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The global checkpoint for the shard.',
    }),
    local_checkpoint: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The local checkpoint for the shard.',
    }),
    max_seq_no: CommonSequenceNumberSchema,
  },
  { description: 'The sequence number information for a shard.' },
)

export const IndicesStatsShardLeaseSchema = t.Object(
  {
    id: CommonIdSchema,
    retaining_seq_no: CommonSequenceNumberSchema,
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    source: t.String(),
  },
  { description: 'The retention lease details.' },
)

export const IndicesStatsShardRetentionLeasesSchema = t.Object(
  {
    primary_term: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The primary term of the retention leases.',
    }),
    version: CommonVersionNumberSchema,
    leases: t.Array(IndicesStatsShardLeaseSchema, { description: 'The list of retention leases.' }),
  },
  { description: 'The retention lease information for a shard.' },
)

export const IndicesStatsShardPathSchema = t.Object(
  {
    data_path: t.String({ description: "The path to the shard's data." }),
    is_custom_data_path: t.Boolean({ description: 'Whether the shard uses a custom data path.' }),
    state_path: t.String({ description: "The path to the shard's state." }),
  },
  { description: 'The path information for a shard.' },
)

export const IndicesStatsIndexShardStatsBaseSchema = t.Intersect([
  IndicesStatsIndexStatsBaseSchema,
  t.Object({
    routing: t.Optional(IndicesStatsShardRoutingSchema),
    commit: t.Optional(IndicesStatsShardCommitSchema),
    seq_no: t.Optional(IndicesStatsShardSequenceNumberSchema),
    retention_leases: t.Optional(IndicesStatsShardRetentionLeasesSchema),
    shard_path: t.Optional(IndicesStatsShardPathSchema),
  }),
])

export const IndicesStatsIndexShardStatsSchema = t.Intersect([
  IndicesStatsIndexShardStatsBaseSchema,
  t.Object({}),
])

export const IndicesStatsIndicesStatsSchema = t.Object(
  {
    uuid: CommonUuidSchema,
    primaries: IndicesStatsIndexStatsSchema,
    total: IndicesStatsIndexStatsSchema,
    shards: t.Optional(
      t.Record(t.String(), t.Array(IndicesStatsIndexShardStatsSchema), {
        description: 'The statistics for individual shards.',
      }),
    ),
  },
  { description: 'The statistics for specific indexes.' },
)

export const IndicesStatsMetricSchema = t.UnionEnum(
  [
    '_all',
    'completion',
    'docs',
    'fielddata',
    'flush',
    'get',
    'indexing',
    'merge',
    'query_cache',
    'recovery',
    'refresh',
    'request_cache',
    'search',
    'segments',
    'store',
    'suggest',
    'translog',
    'warmer',
  ],
  { description: 'The type of statistics to retrieve.', default: undefined },
)

export const IndicesUpdateAliasesAddActionSchema = t.Object(
  {
    alias: t.Optional(CommonIndexAliasSchema),
    aliases: t.Optional(
      t.Union([CommonIndexAliasSchema, t.Array(CommonIndexAliasSchema)], {
        description: 'The list of aliases to add. Index alias names support date math.',
      }),
    ),
    filter: t.Optional(CommonQueryDslQueryContainerSchema),
    index: t.Optional(CommonIndexNameSchema),
    indices: t.Optional(CommonIndicesSchema),
    index_routing: t.Optional(CommonRoutingSchema),
    is_hidden: t.Optional(t.Boolean({ description: 'Whether the alias is hidden.' })),
    is_write_index: t.Optional(
      t.Boolean({ description: 'Whether this is the write index or data stream for the alias.' }),
    ),
    routing: t.Optional(CommonRoutingSchema),
    search_routing: t.Optional(CommonRoutingSchema),
    must_exist: t.Optional(
      t.Boolean({ description: 'Whether the alias must exist to perform the action.' }),
    ),
  },
  { description: 'The configuration for adding an alias.' },
)

export const IndicesUpdateAliasesRemoveActionSchema = t.Object(
  {
    alias: t.Optional(CommonIndexAliasSchema),
    aliases: t.Optional(
      t.Union([CommonIndexAliasSchema, t.Array(CommonIndexAliasSchema)], {
        description: 'The list of aliases to remove. Index alias names support date math.',
      }),
    ),
    index: t.Optional(CommonIndexNameSchema),
    indices: t.Optional(CommonIndicesSchema),
    must_exist: t.Optional(
      t.Boolean({ description: 'Whether the alias must exist to perform the action.' }),
    ),
  },
  { description: 'The configuration for removing an alias.' },
)

export const IndicesUpdateAliasesRemoveIndexActionSchema = t.Object(
  {
    index: t.Optional(CommonIndexNameSchema),
    indices: t.Optional(CommonIndicesSchema),
    must_exist: t.Optional(
      t.Boolean({ description: 'Whether the alias must exist to perform the action.' }),
    ),
  },
  { description: 'The configuration for removing an index.' },
)

export const IndicesUpdateAliasesActionSchema = t.Object(
  {
    add: t.Optional(IndicesUpdateAliasesAddActionSchema),
    remove: t.Optional(IndicesUpdateAliasesRemoveActionSchema),
    remove_index: t.Optional(IndicesUpdateAliasesRemoveIndexActionSchema),
  },
  { minProperties: 1, maxProperties: 1, description: 'The action to perform on aliases.' },
)

export const IndicesValidateQueryIndicesValidationExplanationSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'The error message if validation failed.' })),
    explanation: t.Optional(
      t.String({ description: 'The explanation of why the query is valid or invalid.' }),
    ),
    index: CommonIndexNameSchema,
    valid: t.Boolean({ description: 'Whether the query is valid for the index.' }),
  },
  { description: 'The validation results for an index query.' },
)

export const IngestCommonConvertTypeSchema = t.UnionEnum(
  ['auto', 'boolean', 'double', 'float', 'integer', 'long', 'string'],
  { default: undefined },
)

export const IngestCommonJsonProcessorConflictStrategySchema = t.UnionEnum(['merge', 'replace'], {
  default: undefined,
})

export const IngestCommonUserAgentPropertySchema = t.UnionEnum(
  ['BUILD', 'DEVICE', 'MAJOR', 'MINOR', 'NAME', 'OS', 'OS_MAJOR', 'OS_MINOR', 'OS_NAME', 'PATCH'],
  { default: undefined },
)

export const IngestCommonShapeTypeSchema = t.UnionEnum(['geo_shape', 'xy_shape'], {
  default: undefined,
})

const IngestCommonTextEmbeddingProcessorModule = t.Module({
  'ingest._common___TextEmbeddingProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      model_id: CommonIdSchema,
      field_map: t.Record(t.String(), t.String(), {
        description:
          'Contains key-value pairs that specify the mapping of a text field to a vector field.',
      }),
      batch_size: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    }),
  ]),
  'ingest._common___CircleProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      error_distance: t.Number({
        format: 'double',
        description:
          "The difference between the resulting inscribed distance from center to side and the circle's radius (measured in meters for `geo_shape`, unit-less for `shape`).",
      }),
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      shape_type: IngestCommonShapeTypeSchema,
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___DropProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({}),
  ]),
  'ingest._common___PipelineProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      name: CommonNameSchema,
      ignore_missing_pipeline: t.Optional(
        t.Boolean({ description: 'Whether to ignore missing pipelines instead of failing.' }),
      ),
    }),
  ]),
  'ingest._common___SetSecurityUserProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      properties: t.Optional(
        t.Array(t.String(), {
          description: 'Controls what user related properties are added to the field.',
        }),
      ),
    }),
  ]),
  'ingest._common___DissectProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      append_separator: t.Optional(
        t.String({ description: 'The character(s) that separate the appended fields.' }),
      ),
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      pattern: t.String({ description: 'The pattern to apply to the field.' }),
    }),
  ]),
  'ingest._common___BytesProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___UrlDecodeProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___UppercaseProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___TrimProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___SplitProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      preserve_trailing: t.Optional(
        t.Boolean({ description: 'Preserves empty trailing fields, if any.' }),
      ),
      separator: t.String({
        description: 'A regex which matches the separator, for example, `,` or `\\s+`.',
      }),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___SortProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      order: t.Optional(CommonSortOrderSchema),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___SetProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      copy_from: t.Optional(CommonFieldSchema),
      field: CommonFieldSchema,
      ignore_empty_value: t.Optional(
        t.Boolean({
          description:
            'If `true` and `value` is a template snippet that evaluates to `null` or the empty string, the processor quietly exits without modifying the document.',
        }),
      ),
      media_type: t.Optional(
        t.String({
          description:
            'The media type for encoding `value`.\nApplies only when value is a template snippet.\nMust be one of `application/json`, `text/plain`, or `application/x-www-form-urlencoded`.',
        }),
      ),
      override: t.Optional(
        t.Boolean({
          description:
            'If `true` processor will update fields with pre-existing non-null-valued field.\nWhen set to `false`, such fields will not be touched.',
        }),
      ),
      value: t.Optional(t.Unknown()),
    }),
  ]),
  'ingest._common___RenameProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: CommonFieldSchema,
    }),
  ]),
  'ingest._common___RemoveProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldsSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
    }),
  ]),
  'ingest._common___LowercaseProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___JoinProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      separator: t.String({ description: 'The separator character.' }),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___GsubProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      pattern: t.String({ description: 'The pattern to be replaced.' }),
      replacement: t.String({ description: 'The string to replace the matching patterns with.' }),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___GrokProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      pattern_definitions: t.Optional(
        t.Record(t.String(), t.String(), {
          description:
            'A map of pattern-name and pattern tuples defining custom patterns to be used by the current processor.\nPatterns matching existing names will override the pre-existing definition.',
        }),
      ),
      patterns: t.Array(t.String(), {
        description:
          'An ordered list of grok expression to match and extract named captures with.\nReturns on the first expression in the list that matches.',
      }),
      trace_match: t.Optional(
        t.Boolean({
          description:
            "When `true`, `_ingest._grok_match_index` will be inserted into your matched document's metadata with the index into the pattern found in `patterns` that matched.",
        }),
      ),
    }),
  ]),
  'ingest._common___GeoIpProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      database_file: t.Optional(
        t.String({
          description:
            'The database filename referring to a database the module ships with (`GeoLite2-City.mmdb`, `GeoLite2-Country.mmdb`, or `GeoLite2-ASN.mmdb`) or a custom database in the `ingest-geoip` config directory.',
        }),
      ),
      field: CommonFieldSchema,
      first_only: t.Optional(
        t.Boolean({
          description:
            'If `true`, only the first found geoip data will be returned, even if the field contains an array.',
        }),
      ),
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      properties: t.Optional(
        t.Array(t.String(), {
          description:
            'Controls what properties are added to the `target_field` based on the geoip lookup.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___KeyValueProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      exclude_keys: t.Optional(
        t.Array(t.String(), { description: 'List of keys to exclude from document.' }),
      ),
      field: CommonFieldSchema,
      field_split: t.String({ description: 'Regex pattern to use for splitting key-value pairs.' }),
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      include_keys: t.Optional(
        t.Array(t.String(), {
          description:
            'List of keys to filter and insert into document.\nDefaults to including all keys.',
        }),
      ),
      prefix: t.Optional(t.String({ description: 'Prefix to be added to extracted keys.' })),
      strip_brackets: t.Optional(
        t.Boolean({
          description:
            'If `true`. strip brackets `()`, `<>`, `[]` as well as quotes `\'` and `"` from extracted values.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
      trim_key: t.Optional(
        t.String({ description: 'String of characters to trim from extracted keys.' }),
      ),
      trim_value: t.Optional(
        t.String({ description: 'String of characters to trim from extracted values.' }),
      ),
      value_split: t.String({
        description:
          'Regex pattern to use for splitting the key from the value within a key-value pair.',
      }),
    }),
  ]),
  'ingest._common___UserAgentProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      options: t.Optional(t.Array(IngestCommonUserAgentPropertySchema)),
      regex_file: t.Optional(
        t.String({
          description:
            'The name of the file in the `config/ingest-user-agent` directory containing the regular expressions for parsing the user agent string. Both the directory and the file have to be created before starting OpenSearch. If not specified, ingest-user-agent will use the `regexes.yaml` from uap-core it ships with.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___JsonProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      add_to_root: t.Optional(
        t.Boolean({
          description:
            'Flag that forces the parsed JSON to be added at the top level of the document.\n`target_field` must not be set when this option is chosen.',
        }),
      ),
      add_to_root_conflict_strategy: t.Optional(IngestCommonJsonProcessorConflictStrategySchema),
      allow_duplicate_keys: t.Optional(
        t.Boolean({
          description:
            'When set to `true`, the JSON parser will not fail if the JSON contains duplicate keys.\nInstead, the last encountered value for any duplicate key wins.',
        }),
      ),
      field: CommonFieldSchema,
      target_field: t.Optional(CommonFieldSchema),
    }),
  ]),
  'ingest._common___ForeachProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true`, the processor silently exits without changing the document if the `field` is `null` or missing.',
        }),
      ),
      processor: t.Ref('ingest._common___ProcessorContainer'),
    }),
  ]),
  'ingest._common___FailProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      message: t.String({
        description: 'The error message thrown by the processor.\nSupports template snippets.',
      }),
    }),
  ]),
  'ingest._common___DotExpanderProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      path: t.Optional(
        t.String({
          description:
            'The field that contains the field to expand.\nOnly required if the field to expand is part another object field, because the `field` option can only understand leaf fields.',
        }),
      ),
    }),
  ]),
  'ingest._common___DateIndexNameProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      date_formats: t.Array(t.String(), {
        description:
          'An array of the expected date formats for parsing dates/timestamps in the document being preprocessed.\nCan be a java time pattern or one of the following formats: `ISO8601`, `UNIX`, `UNIX_MS`, or `TAI64N`.',
      }),
      date_rounding: t.String({
        description:
          'How to round the date when formatting the date into the index name. Valid values are:\n`y` (year), `M` (month), `w` (week), `d` (day), `h` (hour), `m` (minute) and `s` (second).\nSupports template snippets.',
      }),
      field: CommonFieldSchema,
      index_name_format: t.Optional(
        t.String({
          description:
            'The format to be used when printing the parsed date into the index name.\nA valid java time pattern is expected here.\nSupports template snippets.',
        }),
      ),
      index_name_prefix: t.Optional(
        t.String({
          description:
            'A prefix of the index name to be prepended before the printed date.\nSupports template snippets.',
        }),
      ),
      locale: t.Optional(
        t.String({
          description:
            'The locale to use when parsing the date from the document being preprocessed, relevant when parsing month names or week days.',
        }),
      ),
      timezone: t.Optional(
        t.String({
          description:
            'The time zone to use when parsing the date and when date math index supports resolves expressions into concrete index names.',
        }),
      ),
    }),
  ]),
  'ingest._common___DateProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      formats: t.Array(t.String(), {
        description:
          'An array of the expected date formats.\nCan be a java time pattern or one of the following formats: ISO8601, UNIX, UNIX_MS, or TAI64N.',
      }),
      locale: t.Optional(
        t.String({
          description:
            'The locale to use when parsing the date, relevant when parsing month names or week days.\nSupports template snippets.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
      timezone: t.Optional(
        t.String({
          description: 'The time zone to use when parsing the date.\nSupports template snippets.',
        }),
      ),
    }),
  ]),
  'ingest._common___ConvertProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist or is `null`, the processor quietly exits without modifying the document.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
      type: IngestCommonConvertTypeSchema,
    }),
  ]),
  'ingest._common___CsvProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      empty_value: t.Optional(t.Unknown()),
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and `field` does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      quote: t.Optional(
        t.String({ description: 'Quote used in CSV, has to be single character string.' }),
      ),
      separator: t.Optional(
        t.String({ description: 'Separator used in CSV, has to be single character string.' }),
      ),
      target_fields: CommonFieldsSchema,
      trim: t.Optional(t.Boolean({ description: 'Trim white spaces in unquoted fields.' })),
    }),
  ]),
  'ingest._common___AttachmentProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      ignore_missing: t.Optional(
        t.Boolean({
          description:
            'If `true` and field does not exist, the processor quietly exits without modifying the document.',
        }),
      ),
      indexed_chars: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The number of chars being used for extraction to prevent huge fields.\nUse `-1` for no limit.',
        }),
      ),
      indexed_chars_field: t.Optional(CommonFieldSchema),
      properties: t.Optional(
        t.Array(t.String(), {
          description:
            'Array of properties to select to be stored.\nCan be `content`, `title`, `name`, `author`, `keywords`, `date`, `content_type`, `content_length`, `language`.',
        }),
      ),
      target_field: t.Optional(CommonFieldSchema),
      resource_name: t.Optional(
        t.String({
          description:
            'Field containing the name of the resource to decode.\nIf specified, the processor passes this resource name to the underlying Tika library to enable Resource Name Based Detection.',
        }),
      ),
    }),
  ]),
  'ingest._common___ProcessorContainer': t.Object(
    {
      attachment: t.Optional(t.Ref('ingest._common___AttachmentProcessor')),
      append: t.Optional(t.Ref('ingest._common___AppendProcessor')),
      csv: t.Optional(t.Ref('ingest._common___CsvProcessor')),
      convert: t.Optional(t.Ref('ingest._common___ConvertProcessor')),
      date: t.Optional(t.Ref('ingest._common___DateProcessor')),
      date_index_name: t.Optional(t.Ref('ingest._common___DateIndexNameProcessor')),
      dot_expander: t.Optional(t.Ref('ingest._common___DotExpanderProcessor')),
      fail: t.Optional(t.Ref('ingest._common___FailProcessor')),
      foreach: t.Optional(t.Ref('ingest._common___ForeachProcessor')),
      json: t.Optional(t.Ref('ingest._common___JsonProcessor')),
      user_agent: t.Optional(t.Ref('ingest._common___UserAgentProcessor')),
      kv: t.Optional(t.Ref('ingest._common___KeyValueProcessor')),
      geoip: t.Optional(t.Ref('ingest._common___GeoIpProcessor')),
      grok: t.Optional(t.Ref('ingest._common___GrokProcessor')),
      gsub: t.Optional(t.Ref('ingest._common___GsubProcessor')),
      join: t.Optional(t.Ref('ingest._common___JoinProcessor')),
      lowercase: t.Optional(t.Ref('ingest._common___LowercaseProcessor')),
      remove: t.Optional(t.Ref('ingest._common___RemoveProcessor')),
      rename: t.Optional(t.Ref('ingest._common___RenameProcessor')),
      script: t.Optional(CommonScriptSchema),
      set: t.Optional(t.Ref('ingest._common___SetProcessor')),
      sort: t.Optional(t.Ref('ingest._common___SortProcessor')),
      split: t.Optional(t.Ref('ingest._common___SplitProcessor')),
      trim: t.Optional(t.Ref('ingest._common___TrimProcessor')),
      uppercase: t.Optional(t.Ref('ingest._common___UppercaseProcessor')),
      urldecode: t.Optional(t.Ref('ingest._common___UrlDecodeProcessor')),
      bytes: t.Optional(t.Ref('ingest._common___BytesProcessor')),
      dissect: t.Optional(t.Ref('ingest._common___DissectProcessor')),
      set_security_user: t.Optional(t.Ref('ingest._common___SetSecurityUserProcessor')),
      pipeline: t.Optional(t.Ref('ingest._common___PipelineProcessor')),
      drop: t.Optional(t.Ref('ingest._common___DropProcessor')),
      circle: t.Optional(t.Ref('ingest._common___CircleProcessor')),
      text_embedding: t.Optional(t.Ref('ingest._common___TextEmbeddingProcessor')),
    },
    { minProperties: 1, maxProperties: 1 },
  ),
  'ingest._common___ProcessorBase': t.Object({
    description: t.Optional(
      t.String({
        description:
          'Description of the processor.\nUseful for describing the purpose of the processor or its configuration.',
      }),
    ),
    if: t.Optional(t.String({ description: 'Conditionally execute the processor.' })),
    ignore_failure: t.Optional(t.Boolean({ description: 'Ignore failures for the processor.' })),
    on_failure: t.Optional(
      t.Array(t.Ref('ingest._common___ProcessorContainer'), {
        description: 'Handle failures for the processor.',
      }),
    ),
    tag: t.Optional(
      t.String({ description: 'Identifier for the processor.\nUseful for debugging and metrics.' }),
    ),
  }),
  'ingest._common___AppendProcessor': t.Intersect([
    t.Ref('ingest._common___ProcessorBase'),
    t.Object({
      field: CommonFieldSchema,
      value: t.Array(t.Unknown(), {
        description: 'The value to be appended. Supports template snippets.',
      }),
      allow_duplicates: t.Optional(
        t.Boolean({
          description:
            'If `false`, the processor does not append values already present in the field.',
        }),
      ),
    }),
  ]),
})

export const IngestCommonTextEmbeddingProcessorSchema =
  IngestCommonTextEmbeddingProcessorModule.Import('ingest._common___TextEmbeddingProcessor')

export const IngestCommonCircleProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___CircleProcessor',
)

export const IngestCommonDropProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___DropProcessor',
)

export const IngestCommonPipelineProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___PipelineProcessor',
)

export const IngestCommonSetSecurityUserProcessorSchema =
  IngestCommonTextEmbeddingProcessorModule.Import('ingest._common___SetSecurityUserProcessor')

export const IngestCommonDissectProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___DissectProcessor',
)

export const IngestCommonBytesProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___BytesProcessor',
)

export const IngestCommonUrlDecodeProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___UrlDecodeProcessor',
)

export const IngestCommonUppercaseProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___UppercaseProcessor',
)

export const IngestCommonTrimProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___TrimProcessor',
)

export const IngestCommonSplitProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___SplitProcessor',
)

export const IngestCommonSortProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___SortProcessor',
)

export const IngestCommonSetProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___SetProcessor',
)

export const IngestCommonRenameProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___RenameProcessor',
)

export const IngestCommonRemoveProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___RemoveProcessor',
)

export const IngestCommonLowercaseProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___LowercaseProcessor',
)

export const IngestCommonJoinProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___JoinProcessor',
)

export const IngestCommonGsubProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___GsubProcessor',
)

export const IngestCommonGrokProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___GrokProcessor',
)

export const IngestCommonGeoIpProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___GeoIpProcessor',
)

export const IngestCommonKeyValueProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___KeyValueProcessor',
)

export const IngestCommonUserAgentProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___UserAgentProcessor',
)

export const IngestCommonJsonProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___JsonProcessor',
)

export const IngestCommonForeachProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___ForeachProcessor',
)

export const IngestCommonFailProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___FailProcessor',
)

export const IngestCommonDotExpanderProcessorSchema =
  IngestCommonTextEmbeddingProcessorModule.Import('ingest._common___DotExpanderProcessor')

export const IngestCommonDateIndexNameProcessorSchema =
  IngestCommonTextEmbeddingProcessorModule.Import('ingest._common___DateIndexNameProcessor')

export const IngestCommonDateProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___DateProcessor',
)

export const IngestCommonConvertProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___ConvertProcessor',
)

export const IngestCommonCsvProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___CsvProcessor',
)

export const IngestCommonAttachmentProcessorSchema =
  IngestCommonTextEmbeddingProcessorModule.Import('ingest._common___AttachmentProcessor')

export const IngestCommonProcessorContainerSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___ProcessorContainer',
)

export const IngestCommonProcessorBaseSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___ProcessorBase',
)

export const IngestCommonAppendProcessorSchema = IngestCommonTextEmbeddingProcessorModule.Import(
  'ingest._common___AppendProcessor',
)

export const IngestCommonPipelineSchema = t.Object({
  description: t.Optional(t.String({ description: 'Description of the ingest pipeline.' })),
  on_failure: t.Optional(
    t.Array(IngestCommonProcessorContainerSchema, {
      description: 'Processors to run immediately after a processor failure.',
    }),
  ),
  processors: t.Optional(
    t.Array(IngestCommonProcessorContainerSchema, {
      description:
        'Processors used to perform transformations on documents before indexing.\nProcessors run sequentially in the order specified.',
    }),
  ),
  version: t.Optional(CommonVersionNumberSchema),
  _meta: t.Optional(CommonMetadataSchema),
})

export const IngestSimulateDocumentSchema = t.Object({
  _id: t.Optional(CommonIdSchema),
  _index: t.Optional(CommonIndexNameSchema),
  _source: t.Unknown(),
})

export const IngestSimulateIngestSchema = t.Object({
  timestamp: CommonDateTimeSchema,
  pipeline: t.Optional(CommonNameSchema),
})

export const IngestSimulateDocumentSimulationSchema = t.Object({
  _id: CommonIdSchema,
  _index: CommonIndexNameSchema,
  _ingest: IngestSimulateIngestSchema,
  _routing: t.Optional(
    t.String({ description: 'Value used to send the document to a specific primary shard.' }),
  ),
  _source: t.Object({}, { description: 'JSON body for the document.' }),
  _version: t.Optional(CommonStringifiedVersionNumberSchema),
  _version_type: t.Optional(CommonVersionTypeSchema),
})

export const IngestSimulatePipelineSimulationSchema = t.Recursive((Self) =>
  t.Object({
    doc: t.Optional(IngestSimulateDocumentSimulationSchema),
    processor_results: t.Optional(t.Array(Self)),
    tag: t.Optional(t.String()),
    processor_type: t.Optional(t.String()),
    status: t.Optional(CommonActionStatusOptionsSchema),
  }),
)

export const IngestionCommonPollerStateSchema = t.UnionEnum(
  ['CLOSED', 'NONE', 'PAUSED', 'POLLING', 'PROCESSING'],
  { default: undefined },
)

export const IngestionCommonShardIngestionStateSchema = t.Object({
  shard: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The shard number.' })),
  poller_state: t.Optional(IngestionCommonPollerStateSchema),
  error_policy: t.Optional(IngestionCommonErrorPolicySchema),
  poller_paused: t.Optional(t.Boolean({ description: 'Indicates if the poller has been paused.' })),
  write_block_enabled: t.Optional(
    t.Boolean({ description: 'Indicates if a write block has been created.' }),
  ),
  batch_start_pointer: t.Optional(
    t.String({
      description:
        'Indicates the shard pointer from where the poller will resume during shard recovery.',
    }),
  ),
})

export const IngestionCommonGetIngestionStateResponseSchema = t.Object({
  ingestion_state: t.Optional(
    t.Record(t.String(), t.Array(IngestionCommonShardIngestionStateSchema), {
      description: 'Ingestion state for a given index and its shards.',
    }),
  ),
  next_page_token: t.Optional(
    t.String({
      description:
        'Specifies the next page token. Pass this token in the request to retrieve contents of the next page.',
    }),
  ),
  _shards: t.Optional(CommonShardStatisticsSchema),
})

export const IngestionCommonIngestionStateShardFailureSchema = t.Object({
  shard: t.Integer({ maximum: 9007199254740991, description: 'The shard number.' }),
  error: t.String({ description: 'Indicates the shard level error message.' }),
})

export const IngestionCommonPauseIngestionResponseSchema = t.Object({
  acknowledged: t.Boolean({ description: 'Indicates if the pause request has been acknowledged.' }),
  shards_acknowledged: t.Boolean({
    description: 'Indicates if the pause request has been acknowledged by individual shards.',
  }),
  failures: t.Optional(t.Array(IngestionCommonIngestionStateShardFailureSchema)),
  error: t.Optional(t.String()),
})

export const IngestionCommonResetModeSchema = t.UnionEnum(['OFFSET', 'TIMESTAMP'], {
  default: undefined,
})

export const IngestionCommonResetSettingsSchema = t.Object({
  shard: t.Integer({ maximum: 9007199254740991, description: 'The shard ID to reset.' }),
  mode: IngestionCommonResetModeSchema,
  value: t.String({
    description: 'The offset or timestamp value to be used to reset the consumer.',
  }),
})

export const IngestionCommonResumeIngestionRequestSchema = t.Object({
  reset_settings: t.Optional(
    t.Array(IngestionCommonResetSettingsSchema, {
      description:
        'Reset settings to be applied before resuming ingestion on a shard. This is optional.',
    }),
  ),
})

export const IngestionCommonResumeIngestionResponseSchema = t.Object({
  acknowledged: t.Boolean({
    description: 'Indicates if the resume request has been acknowledged.',
  }),
  shards_acknowledged: t.Boolean({
    description: 'Indicates if the resume request has been acknowledged by individual shards.',
  }),
  failures: t.Optional(t.Array(IngestionCommonIngestionStateShardFailureSchema)),
  error: t.Optional(t.String()),
})

export const InsightsCommonGroupingTypeSchema = t.UnionEnum(
  ['NONE', 'SIMILARITY', 'none', 'similarity'],
  { default: undefined },
)

export const InsightsCommonMeasurementSchema = t.Object({
  number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  aggregationType: t.Optional(t.String()),
})

export const InsightsCommonMeasurementsSchema = t.Object({
  latency: t.Optional(InsightsCommonMeasurementSchema),
  cpu: t.Optional(InsightsCommonMeasurementSchema),
  memory: t.Optional(InsightsCommonMeasurementSchema),
})

export const InsightsCommonMetricTypeSchema = t.UnionEnum(['cpu', 'latency', 'memory'], {
  default: undefined,
})

export const InsightsCommonSourceSchema = t.Object({
  aggregations: t.Optional(
    t.Object(
      {},
      { description: 'Defines the aggregations that are run as part of the search request.' },
    ),
  ),
  collapse: t.Optional(CoreSearchFieldCollapseSchema),
  explain: t.Optional(
    t.Boolean({
      description:
        'If `true`, returns detailed information about score computation as part of a hit.',
    }),
  ),
  ext: t.Optional(
    t.Record(t.String(), t.Object({}), {
      description: 'Configuration of search extensions defined by OpenSearch plugins.',
    }),
  ),
  from: t.Optional(
    t.Number({
      description:
        'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
    }),
  ),
  highlight: t.Optional(CoreSearchHighlightSchema),
  track_total_hits: t.Optional(CoreSearchTrackHitsSchema),
  indices_boost: t.Optional(
    t.Array(t.Record(t.String(), t.Number()), {
      description: 'Boosts the `_score` of documents from specified indexes.',
    }),
  ),
  docvalue_fields: t.Optional(
    t.Array(CommonQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  min_score: t.Optional(
    t.Number({
      description:
        'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
    }),
  ),
  post_filter: t.Optional(CommonQueryDslQueryContainerSchema),
  profile: t.Optional(
    t.Boolean({
      description:
        'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
    }),
  ),
  query: t.Optional(CommonQueryDslQueryContainerSchema),
  script_fields: t.Optional(
    t.Record(t.String(), CommonScriptFieldSchema, {
      description: 'Retrieve a script evaluation (based on different fields) for each hit.',
    }),
  ),
  search_after: t.Optional(CommonSortResultsSchema),
  size: t.Optional(
    t.Number({
      description:
        'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
    }),
  ),
  slice: t.Optional(CommonSlicedScrollSchema),
  sort: t.Optional(CommonSortSchema),
  _source: t.Optional(CoreSearchSourceConfigSchema),
  fields: t.Optional(
    t.Array(CommonQueryDslFieldAndFormatSchema, {
      description:
        'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
    }),
  ),
  suggest: t.Optional(CoreSearchSuggesterSchema),
  terminate_after: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
    }),
  ),
  timeout: t.Optional(
    t.String({
      description:
        'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
    }),
  ),
  track_scores: t.Optional(
    t.Boolean({
      description:
        'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
    }),
  ),
  version: t.Optional(
    t.Boolean({ description: 'If `true`, returns document version as part of a hit.' }),
  ),
  seq_no_primary_term: t.Optional(
    t.Boolean({
      description:
        'If `true`, returns sequence number and primary term of the last modification of each hit.',
    }),
  ),
  stored_fields: t.Optional(CommonFieldsSchema),
  pit: t.Optional(CoreSearchPointInTimeReferenceSchema),
  stats: t.Optional(
    t.Array(t.String(), {
      description:
        'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
    }),
  ),
})

export const InsightsCommonTaskResourceUsageSchema = t.Object({
  cpu_time_in_nanos: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The CPU time used in nanoseconds.' }),
  ),
  memory_in_bytes: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The memory usage in bytes.' }),
  ),
})

export const InsightsCommonTaskResourceUsagesSchema = t.Object({
  action: t.Optional(t.String({ description: 'The action type of the task.' })),
  taskId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The task ID.' })),
  parentTaskId: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The parent task ID.' }),
  ),
  nodeId: t.Optional(t.String({ description: 'The node ID where the task was executed.' })),
  taskResourceUsage: t.Optional(InsightsCommonTaskResourceUsageSchema),
})

export const InsightsCommonTopQuerySchema = t.Object({
  id: t.Optional(t.String()),
  group_by: t.Optional(InsightsCommonGroupingTypeSchema),
  timestamp: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The timestamp of the query execution.' }),
  ),
  total_shards: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of shards involved in the query.',
    }),
  ),
  task_resource_usages: t.Optional(t.Array(InsightsCommonTaskResourceUsagesSchema)),
  query_hashcode: t.Optional(t.String({ description: 'The hash code of the query.' })),
  labels: t.Optional(t.Object({}, { description: 'Additional labels for the query.' })),
  search_type: t.Optional(
    t.String({ description: 'The search query type (for example, `query_then_fetch`).' }),
  ),
  source: t.Optional(InsightsCommonSourceSchema),
  node_id: t.Optional(t.String({ description: 'The node ID associated with the query.' })),
  indices: t.Optional(t.Array(t.String(), { description: 'The indexes involved in the query.' })),
  phase_latency_map: t.Optional(t.Object({})),
  measurements: t.Optional(InsightsCommonMeasurementsSchema),
})

export const InsightsCommonTopQueriesResponseSchema = t.Object({
  top_queries: t.Array(InsightsCommonTopQuerySchema),
})

export const IsmCommonActionTimeoutSchema = t.Object({
  timeout: t.Optional(t.Object({}, { description: 'The timeout configuration for the action.' })),
})

export const IsmCommonActionRetrySchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of retry attempts.' }),
  ),
  backoff: t.Optional(t.String({ description: 'The backoff strategy for retries.' })),
  delay: t.Optional(t.String({ description: 'The delay between retry attempts.' })),
})

export const IsmCommonActionAliasSchema = t.Object({
  actions: t.Optional(t.Object({}, { description: 'The alias actions to perform.' })),
})

export const IsmCommonActionDeleteSchema = t.Object(
  {},
  { description: 'The delete action configuration.' },
)

export const IsmCommonActionForceMergeSchema = t.Object({
  max_num_segments: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The maximum number of segments to merge to.',
    }),
  ),
})

export const IsmCommonActionReadOnlySchema = t.Object(
  {},
  { description: 'The read-only action configuration.' },
)

export const IsmCommonActionReadWriteSchema = t.Object(
  {},
  { description: 'The read-write action configuration.' },
)

export const IsmCommonActionReplicaCountSchema = t.Object({
  number_of_replicas: t.Optional(t.Number({ description: 'The number of replicas to set.' })),
})

export const IsmCommonActionIndexPrioritySchema = t.Object({
  priority: t.Optional(t.Number({ description: 'The priority to set for the index.' })),
})

export const IsmCommonActionCloseSchema = t.Object(
  {},
  { description: 'The close action configuration.' },
)

export const IsmCommonActionOpenSchema = t.Object(
  {},
  { description: 'The open action configuration.' },
)

export const IsmCommonActionSnapshotSchema = t.Object({
  repository: t.Optional(t.String({ description: 'The repository to store the snapshot.' })),
  snapshot: t.Optional(t.String({ description: 'The name of the snapshot.' })),
  include_global_state: t.Optional(
    t.Boolean({ description: 'Whether to include the global state in the snapshot.' }),
  ),
})

export const IsmCommonActionRolloverSchema = t.Object({
  min_size: t.Optional(t.String({ description: 'The minimum size to trigger rollover.' })),
  min_index_age: t.Optional(
    t.String({ description: 'The minimum index age to trigger rollover.' }),
  ),
  min_doc_count: t.Optional(
    t.Number({ description: 'The minimum document count to trigger rollover.' }),
  ),
  min_primary_shard_size: t.Optional(
    t.String({ description: 'The minimum primary shard size to trigger rollover.' }),
  ),
  copy_alias: t.Optional(t.Boolean({ description: 'Whether to copy the alias to the new index.' })),
})

export const IsmCommonActionNotificationSchema = t.Object(
  {},
  { description: 'The notification action configuration.' },
)

export const IsmCommonActionAllocationSchema = t.Object({
  require: t.Optional(t.Object({}, { description: 'The required allocation attributes.' })),
  include: t.Optional(t.Object({}, { description: 'The included allocation attributes.' })),
  exclude: t.Optional(t.Object({}, { description: 'The excluded allocation attributes.' })),
  wait_for: t.Optional(
    t.Boolean({ description: 'Whether to wait for the allocation to complete.' }),
  ),
})

export const IsmCommonActionRollupSchema = t.Object(
  {},
  { description: 'The rollup action configuration.' },
)

export const IsmCommonActionTransformSchema = t.Object(
  {},
  { description: 'The transform action configuration.' },
)

export const IsmCommonActionShrinkSchema = t.Object(
  {},
  { description: 'The shrink action configuration.' },
)

export const IsmCommonActionCustomSchema = t.Object(
  {},
  { description: 'The custom action configuration.' },
)

export const IsmCommonActionSchema = t.Object(
  {
    timeout: t.Optional(IsmCommonActionTimeoutSchema),
    retry: t.Optional(IsmCommonActionRetrySchema),
    alias: t.Optional(IsmCommonActionAliasSchema),
    delete: t.Optional(IsmCommonActionDeleteSchema),
    force_merge: t.Optional(IsmCommonActionForceMergeSchema),
    read_only: t.Optional(IsmCommonActionReadOnlySchema),
    read_write: t.Optional(IsmCommonActionReadWriteSchema),
    replica_count: t.Optional(IsmCommonActionReplicaCountSchema),
    index_priority: t.Optional(IsmCommonActionIndexPrioritySchema),
    close: t.Optional(IsmCommonActionCloseSchema),
    open: t.Optional(IsmCommonActionOpenSchema),
    snapshot: t.Optional(IsmCommonActionSnapshotSchema),
    rollover: t.Optional(IsmCommonActionRolloverSchema),
    notification: t.Optional(IsmCommonActionNotificationSchema),
    allocation: t.Optional(IsmCommonActionAllocationSchema),
    rollup: t.Optional(IsmCommonActionRollupSchema),
    transform: t.Optional(IsmCommonActionTransformSchema),
    shrink: t.Optional(IsmCommonActionShrinkSchema),
    custom: t.Optional(IsmCommonActionCustomSchema),
  },
  { description: 'An action to perform.' },
)

export const IsmCommonAddPolicyRequestSchema = t.Object({
  policy_id: t.String({ description: 'The ID of the policy to add.' }),
})

export const IsmCommonFailedIndexSchema = t.Object({
  index_name: t.Optional(t.String({ description: 'The name of the failed index.' })),
  index_uuid: t.Optional(t.String({ description: 'The UUID of the failed index.' })),
  reason: t.Optional(t.String({ description: 'The reason for the failure.' })),
})

export const IsmCommonChangeResponseSchema = t.Object({
  updated_indices: t.Optional(t.Number({ description: 'The number of updated indices.' })),
  failures: t.Optional(t.Boolean({ description: 'Whether there were any failures.' })),
  failed_indices: t.Optional(
    t.Array(IsmCommonFailedIndexSchema, {
      description: 'The list of indices that failed to update.',
    }),
  ),
})

export const IsmCommonAddPolicyResponseSchema = IsmCommonChangeResponseSchema

export const IsmCommonIncludeStateSchema = t.Object({
  state: t.Optional(t.String({ description: 'The name of the state to include.' })),
})

export const IsmCommonChangePolicyRequestSchema = t.Object({
  policy_id: t.String({ description: 'The ID of the new policy.' }),
  state: t.Optional(t.String({ description: 'The state to transition to.' })),
  include: t.Optional(
    t.Array(IsmCommonIncludeStateSchema, {
      description: 'The states to include in the policy change.',
    }),
  ),
})

export const IsmCommonChangePolicyResponseSchema = IsmCommonChangeResponseSchema

export const IsmCommonChannelSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the notification channel.' })),
})

export const IsmCommonDeletePolicyResponseSchema = CommonWriteResponseBaseSchema

export const IsmCommonErrorNotificationChimeSchema = t.Object({
  url: t.Optional(t.String({ description: 'The URL for the Chime webhook.' })),
})

export const IsmCommonSlackCustomWebhookSchema = t.Object({
  url: t.Optional(t.String({ description: 'The URL for the custom Slack webhook.' })),
  scheme: t.Optional(t.String({ description: 'The scheme for the custom Slack webhook.' })),
  host: t.Optional(t.String({ description: 'The host for the custom Slack webhook.' })),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The port for the custom Slack webhook.' }),
  ),
  path: t.Optional(t.String({ description: 'The path for the custom Slack webhook.' })),
  query_params: t.Optional(
    t.Object({}, { description: 'The query parameters for the custom Slack webhook.' }),
  ),
  header_params: t.Optional(
    t.Object({}, { description: 'The header parameters for the custom Slack webhook.' }),
  ),
  username: t.Optional(t.String({ description: 'The username for the custom Slack webhook.' })),
  password: t.Optional(t.String({ description: 'The password for the custom Slack webhook.' })),
})

export const IsmCommonErrorNotificationSlackSchema = t.Object({
  url: t.Optional(t.String({ description: 'The URL for the Slack webhook.' })),
  custom_webhook: t.Optional(IsmCommonSlackCustomWebhookSchema),
})

export const IsmCommonErrorNotificationDestinationSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the notification destination.' })),
    last_update_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When the notification destination was last updated.',
      }),
    ),
  },
  {
    additionalProperties: t.Union([
      IsmCommonErrorNotificationChimeSchema,
      IsmCommonErrorNotificationSlackSchema,
    ]),
  },
)

export const IsmCommonErrorNotificationSchema = t.Object({
  destination: t.Optional(IsmCommonErrorNotificationDestinationSchema),
  channel: t.Optional(IsmCommonChannelSchema),
  message_template: t.Optional(
    t.Object({}, { description: 'The template for error notification messages.' }),
  ),
})

export const IsmCommonExplainPolicySchema = t.Object({
  'index.plugins.index_state_management.policy_id': t.Optional(
    t.Union([t.String({ description: 'The ID of the policy applied to the index.' }), t.Null()]),
  ),
  'index.opendistro.index_state_management.policy_id': t.Optional(
    t.Union([
      t.String({ description: 'The ID of the OpenDistro policy applied to the index.' }),
      t.Null(),
    ]),
  ),
  enabled: t.Optional(
    t.Union([t.Boolean({ description: 'Whether the policy is enabled for the index.' }), t.Null()]),
  ),
})

export const IsmCommonExplainIndexResponseSchema = t.Object(
  {
    total_managed_indices: t.Optional(
      t.Number({ description: 'The total number of managed indices.' }),
    ),
  },
  { additionalProperties: IsmCommonExplainPolicySchema },
)

export const IsmCommonMetadataSchema = t.Object({
  _id: t.Optional(CommonIdSchema),
  _primary_term: t.Optional(t.Number({ description: 'The primary term of the document.' })),
  _seq_no: t.Optional(CommonSequenceNumberSchema),
  _version: t.Optional(CommonVersionNumberSchema),
})

export const IsmCommonTransitionSchema = t.Object(
  {
    state_name: t.Optional(t.String({ description: 'The name of the state to transition to.' })),
    conditions: t.Optional(t.Object({}, { description: 'The conditions for the transition.' })),
  },
  { description: 'A transition into a new state.' },
)

export const IsmCommonStatesSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the state.' })),
    actions: t.Optional(
      t.Array(IsmCommonActionSchema, { description: 'The list of actions to perform.' }),
    ),
    transitions: t.Optional(
      t.Array(IsmCommonTransitionSchema, {
        description: 'The list of transitions to enter a new state.',
      }),
    ),
  },
  { description: 'The list of actions to perform and transitions to enter a new state.' },
)

export const IsmCommonIsmTemplateSchema = t.Object({
  index_patterns: t.Optional(
    t.Array(t.String(), { description: 'The index patterns for the ISM template.' }),
  ),
  priority: t.Optional(t.Number({ description: 'The priority of the ISM template.' })),
  last_updated_time: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'When the ISM template was last updated.',
    }),
  ),
})

export const IsmCommonPolicySchema = t.Object(
  {
    policy_id: t.Optional(t.String({ description: 'The unique identifier for the policy.' })),
    description: t.Optional(t.String({ description: 'The description of the policy.' })),
    last_updated_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'When the policy was last updated.' }),
    ),
    schema_version: t.Optional(t.Number({ description: 'The version of the policy schema.' })),
    error_notification: t.Optional(
      t.Union([IsmCommonErrorNotificationSchema, t.Null()], {
        description: 'The configuration for error notifications.',
      }),
    ),
    default_state: t.Optional(t.String({ description: 'The default state an index is in.' })),
    states: t.Optional(
      t.Array(IsmCommonStatesSchema, {
        description: 'The list of states for the index to transition between.',
      }),
    ),
    ism_template: t.Optional(
      t.Union([IsmCommonIsmTemplateSchema, t.Null(), t.Array(IsmCommonIsmTemplateSchema)], {
        description: 'The ISM template configuration.',
      }),
    ),
  },
  { description: 'The policy defines how an index is managed throughout its lifetime.' },
)

export const IsmCommonPolicyEnvelopeSchema = t.Object({ policy: t.Optional(IsmCommonPolicySchema) })

export const IsmCommonPolicyWithMetadataSchema = t.Intersect([
  IsmCommonMetadataSchema,
  IsmCommonPolicyEnvelopeSchema,
])

export const IsmCommonGetPoliciesResponseSchema = t.Object({
  total_policies: t.Optional(t.Number({ description: 'The total number of policies.' })),
  policies: t.Optional(
    t.Array(IsmCommonPolicyWithMetadataSchema, { description: 'The list of policies.' }),
  ),
})

export const IsmCommonGetPolicyResponseSchema = IsmCommonPolicyWithMetadataSchema

export const IsmCommonPutPolicyRequestSchema = IsmCommonPolicyEnvelopeSchema

export const IsmCommonPutPolicyResponseSchema = t.Intersect([
  IsmCommonMetadataSchema,
  t.Object({ policy: t.Optional(IsmCommonPolicyEnvelopeSchema) }),
])

export const IsmCommonRefreshSearchAnalyzersResponseDetailsSchema = t.Object({
  index: t.Optional(t.String({ description: 'The name of the index.' })),
  refreshed_analyzers: t.Optional(
    t.Array(t.String(), { description: 'The list of refreshed analyzers.' }),
  ),
})

export const IsmCommonRefreshSearchAnalyzersResponseSchema = t.Object({
  _shards: t.Optional(CommonShardStatisticsSchema),
  successful_refresh_details: t.Optional(
    t.Array(IsmCommonRefreshSearchAnalyzersResponseDetailsSchema, {
      description: 'The details of successful analyzer refreshes.',
    }),
  ),
})

export const IsmCommonRemovePolicyResponseSchema = IsmCommonChangeResponseSchema

export const IsmCommonRetryIndexRequestSchema = t.Object({
  state: t.String({ description: 'The state to retry.' }),
})

export const IsmCommonRetryIndexResponseSchema = IsmCommonChangeResponseSchema

export const KnnCommonDeletionResultSchema = t.UnionEnum(['deleted', 'error'], {
  default: undefined,
})

export const KnnCommonDeletedModelSchema = t.Object({
  model_id: t.String(),
  result: KnnCommonDeletionResultSchema,
})

export const KnnCommonGraphMergeStatsSchema = t.Object({
  current: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_time_in_millis: t.Optional(CommonUnitMillisSchema),
  current_docs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_docs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_size_in_bytes: t.Optional(CommonByteCountSchema),
  current_size_in_bytes: t.Optional(CommonByteCountSchema),
})

export const KnnCommonGraphRefreshStatsSchema = t.Object({
  total: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const KnnCommonGraphStatsSchema = t.Object({
  merge: t.Optional(KnnCommonGraphMergeStatsSchema),
  refresh: t.Optional(KnnCommonGraphRefreshStatsSchema),
})

export const KnnCommonKnnMethodSchema = t.Object({
  name: t.String(),
  space_type: t.Optional(t.String()),
  engine: t.Optional(t.String()),
  parameters: t.Optional(t.Object({})),
})

export const KnnCommonKnnStatNameSchema = t.UnionEnum(
  [
    'cache_capacity_reached',
    'circuit_breaker_triggered',
    'eviction_count',
    'faiss_initialized',
    'graph_index_errors',
    'graph_index_requests',
    'graph_memory_usage',
    'graph_memory_usage_percentage',
    'graph_query_errors',
    'graph_query_requests',
    'graph_stats',
    'hit_count',
    'indexing_from_model_degraded',
    'indices_in_cache',
    'knn_query_requests',
    'knn_query_with_filter_requests',
    'load_exception_count',
    'load_success_count',
    'lucene_initialized',
    'max_distance_query_requests',
    'max_distance_query_with_filter_requests',
    'min_score_query_requests',
    'min_score_query_with_filter_requests',
    'miss_count',
    'model_index_status',
    'nmslib_initialized',
    'script_compilation_errors',
    'script_compilations',
    'script_query_errors',
    'script_query_requests',
    'total_load_time',
    'training_errors',
    'training_memory_usage',
    'training_memory_usage_percentage',
    'training_requests',
  ],
  { default: undefined },
)

export const KnnCommonRemoteVectorIndexRepositoryStatsSchema = t.Object({
  read_success_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  read_failure_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  successful_read_time_in_millis: t.Optional(CommonUnitMillisSchema),
  successful_write_time_in_millis: t.Optional(CommonUnitMillisSchema),
  write_success_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  write_failure_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const KnnCommonRemoteVectorIndexClientStatsSchema = t.Object({
  build_request_failure_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  build_request_success_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  index_build_failure_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  index_build_success_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status_request_failure_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  status_request_success_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  waiting_time_in_ms: t.Optional(CommonUnitMillisSchema),
})

export const KnnCommonRemoteVectorIndexBuildStatsDetailsSchema = t.Object({
  remote_index_build_current_flush_operations: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  remote_index_build_current_flush_size: t.Optional(CommonByteCountSchema),
  remote_index_build_current_merge_operations: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  remote_index_build_current_merge_size: t.Optional(CommonByteCountSchema),
  remote_index_build_flush_time_in_millis: t.Optional(CommonUnitMillisSchema),
  remote_index_build_merge_time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const KnnCommonRemoteVectorIndexBuildStatsSchema = t.Object({
  repository_stats: t.Optional(KnnCommonRemoteVectorIndexRepositoryStatsSchema),
  client_stats: t.Optional(KnnCommonRemoteVectorIndexClientStatsSchema),
  build_stats: t.Optional(KnnCommonRemoteVectorIndexBuildStatsDetailsSchema),
})

export const KnnCommonNodeStatsSchema = t.Object({
  max_distance_query_with_filter_requests: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  graph_memory_usage_percentage: t.Optional(CommonPercentageNumberSchema),
  graph_query_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  graph_memory_usage: t.Optional(CommonByteCountSchema),
  cache_capacity_reached: t.Optional(t.Boolean()),
  load_success_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  training_memory_usage: t.Optional(CommonByteCountSchema),
  indices_in_cache: t.Optional(t.Object({})),
  script_query_errors: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hit_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  knn_query_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_load_time: t.Optional(CommonUnitNanosSchema),
  miss_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  min_score_query_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  knn_query_with_filter_requests: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  training_memory_usage_percentage: t.Optional(CommonPercentageNumberSchema),
  max_distance_query_requests: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  lucene_initialized: t.Optional(t.Boolean()),
  graph_index_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  faiss_initialized: t.Optional(t.Boolean()),
  load_exception_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  training_errors: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  min_score_query_with_filter_requests: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  eviction_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nmslib_initialized: t.Optional(t.Boolean()),
  script_compilations: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  script_query_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  graph_stats: t.Optional(KnnCommonGraphStatsSchema),
  graph_query_errors: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  indexing_from_model_degraded: t.Optional(t.Boolean()),
  graph_index_errors: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  training_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  script_compilation_errors: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  remote_vector_index_build_stats: t.Optional(KnnCommonRemoteVectorIndexBuildStatsSchema),
})

export const KnnCommonStatsSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(CommonNameSchema),
    circuit_breaker_triggered: t.Optional(t.Boolean()),
    model_index_status: t.Optional(t.Union([CommonHealthStatusSchema, t.Null()])),
    nodes: t.Optional(t.Record(t.String(), KnnCommonNodeStatsSchema)),
  }),
])

export const KnnCommonTrainedModelSchema = t.Object({
  training_index: t.String(),
  training_field: t.String(),
  dimension: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  max_training_vector_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  search_size: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  description: t.Optional(t.String()),
  mode: t.Optional(t.String()),
  compression_level: t.Optional(t.String()),
  method: t.Optional(KnnCommonKnnMethodSchema),
  spaceType: t.Optional(t.String()),
})

export const LtrCommonAcknowledgedResponseSchema = t.Object({
  acknowledged: t.Optional(
    t.Boolean({ description: 'Indicates whether the request was acknowledged.' }),
  ),
  shards_acknowledged: t.Optional(
    t.Boolean({ description: 'Indicates whether the required active shards were acknowledged.' }),
  ),
  index: t.Optional(t.String({ description: 'The name of the index.' })),
})

export const LtrCommonCacheItemStatsSchema = t.Object({
  ram: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Memory usage in bytes.' })),
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Count of cached items.' }),
  ),
})

export const LtrCommonCacheAllStatsSchema = t.Object(
  {
    total: t.Optional(LtrCommonCacheItemStatsSchema),
    features: t.Optional(LtrCommonCacheItemStatsSchema),
    featuresets: t.Optional(LtrCommonCacheItemStatsSchema),
    models: t.Optional(LtrCommonCacheItemStatsSchema),
  },
  { description: 'Aggregate cache statistics across all nodes.' },
)

export const LtrCommonCacheStatSchema = t.Object({
  eviction_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  miss_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  entry_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  memory_usage_in_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hit_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LtrCommonCacheStatsSchema = t.Object({
  feature: t.Optional(LtrCommonCacheStatSchema),
  featureset: t.Optional(LtrCommonCacheStatSchema),
  model: t.Optional(LtrCommonCacheStatSchema),
})

export const LtrCommonNodeStatsDetailsSchema = t.Object(
  {
    total: t.Optional(LtrCommonCacheItemStatsSchema),
    features: t.Optional(LtrCommonCacheItemStatsSchema),
    featuresets: t.Optional(LtrCommonCacheItemStatsSchema),
    models: t.Optional(LtrCommonCacheItemStatsSchema),
  },
  { description: 'Cache statistics for a node.' },
)

export const LtrCommonNodeDetailsSchema = t.Object({
  name: t.Optional(t.String({ description: 'Node name.' })),
  hostname: t.Optional(t.String({ description: 'Node hostname.' })),
  stats: t.Optional(LtrCommonNodeStatsDetailsSchema),
})

export const LtrCommonCacheStatsResponseSchema = t.Object({
  _nodes: t.Optional(CommonNodeStatisticsSchema),
  cluster_name: t.Optional(CommonNameSchema),
  all: t.Optional(LtrCommonCacheAllStatsSchema),
  stores: t.Optional(t.Object({}, { description: 'Cache statistics by store.' })),
  nodes: t.Optional(
    t.Record(t.String(), LtrCommonNodeDetailsSchema, { description: 'Cache statistics per node.' }),
  ),
})

export const LtrCommonStoreDetailsSchema = t.Object({
  store: t.Optional(t.String({ description: 'The name of the store.' })),
  index: t.Optional(t.String({ description: 'The index name for this store.' })),
  version: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Store version.' })),
  counts: t.Optional(t.Object({}, { description: 'Count statistics for this store.' })),
})

export const LtrCommonListStoresResponseSchema = t.Object({
  stores: t.Record(t.String(), LtrCommonStoreDetailsSchema, {
    description: 'Map of available feature stores.',
  }),
})

export const LtrCommonLtrStatNameSchema = t.UnionEnum(
  ['cache', 'request_error_count', 'request_total_count', 'status', 'stores'],
  { default: undefined },
)

export const LtrCommonNodeStatsSchema = t.Object({
  cache: t.Optional(LtrCommonCacheStatsSchema),
  request_total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  request_error_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const LtrCommonNotFoundResponseSchema = t.Object(
  {
    _index: t.Optional(t.String({ description: 'Index name.' })),
    _id: t.Optional(t.String({ description: 'Document ID.' })),
    found: t.Optional(
      t.Boolean({ description: 'Whether the document was found.', default: false }),
    ),
  },
  { description: 'Standard OpenSearch not found response.' },
)

export const LtrCommonStoreStatSchema = t.Object({
  model_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  featureset_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  feature_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
})

export const LtrCommonStoreStatsSchema = t.Record(t.String(), LtrCommonStoreStatSchema)

export const LtrCommonStatsSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(CommonNameSchema),
    stores: t.Optional(LtrCommonStoreStatsSchema),
    status: t.Optional(t.String()),
    nodes: t.Optional(t.Record(t.String(), LtrCommonNodeStatsSchema)),
  }),
])

export const LtrCommonStoreExistsResponseSchema = t.Object({
  exists: t.Optional(t.Boolean({ description: 'Indicates whether the store exists.' })),
})

export const MlCommonHeadersSchema = t.Object({ content_type: t.Optional(t.String()) })

export const MlCommonActionSchema = t.Object({
  action_type: t.Optional(t.String()),
  method: t.Optional(t.String()),
  headers: t.Optional(MlCommonHeadersSchema),
  url: t.Optional(t.String()),
  request_body: t.Optional(t.String()),
  pre_process_function: t.Optional(t.String()),
  post_process_function: t.Optional(t.String()),
})

export const MlCommonActionTypeSchema = t.UnionEnum(['ADD', 'DELETE', 'UPDATE'], {
  description: 'The type of operation.',
  default: undefined,
})

export const MlCommonAdditionalConfigSchema = t.Object({
  space_type: t.Optional(t.String({ description: 'The distance metric for k-NN search.' })),
})

export const MlCommonAdditionalInfoSchema = t.Object(
  {},
  { description: 'Additional information query.' },
)

export const MlCommonAgentTypeSchema = t.UnionEnum(
  ['conversational', 'conversational_flow', 'flow'],
  { description: 'The agent type.', default: undefined },
)

export const MlCommonAggregationSchema = t.Recursive((Self) =>
  t.Object({
    sum: t.Optional(Self),
    max: t.Optional(Self),
    field: t.Optional(t.String({ description: 'The field name.' })),
  }),
)

export const MlCommonModelStatsSchema = t.Object({
  ml_action_request_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The request count.' }),
  ),
  ml_action_failure_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The failure count.' }),
  ),
  ml_executing_task_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The executing task count.',
    }),
  ),
})

export const MlCommonAlgorithmOperationsSchema = t.Object({
  deploy: t.Optional(MlCommonModelStatsSchema),
  register: t.Optional(MlCommonModelStatsSchema),
  undeploy: t.Optional(MlCommonModelStatsSchema),
  predict: t.Optional(MlCommonModelStatsSchema),
  train: t.Optional(MlCommonModelStatsSchema),
  train_predict: t.Optional(MlCommonModelStatsSchema),
  execute: t.Optional(MlCommonModelStatsSchema),
})

export const MlCommonAlgorithmsSchema = t.Record(t.String(), MlCommonAlgorithmOperationsSchema)

export const MlCommonEntitySchema = t.Object({
  key: t.Optional(t.Array(t.String())),
  contribution_value: t.Optional(
    t.Number({ format: 'double', description: 'The contribution value.' }),
  ),
  base_value: t.Optional(t.Number({ format: 'double', description: 'The base value.' })),
  new_value: t.Optional(t.Number({ format: 'double', description: 'The new value.' })),
})

export const MlCommonBucketsSchema = t.Object({
  start_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The start time.' }),
  ),
  end_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The end time.' }),
  ),
  overall_aggregate_value: t.Optional(
    t.Number({ format: 'double', description: 'The overall aggregate value.' }),
  ),
  entities: t.Optional(t.Array(MlCommonEntitySchema)),
})

export const MlCommonByteOrderSchema = t.UnionEnum(['BIG_ENDIAN', 'LITTLE_ENDIAN'], {
  default: undefined,
})

export const MlCommonByteBufferSchema = t.Object({
  array: t.Optional(t.String({ description: 'The byte buffer array.' })),
  order: t.Optional(MlCommonByteOrderSchema),
})

export const MlCommonClientConfigSchema = t.Object({
  max_connection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  connection_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  read_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retry_backoff_policy: t.Optional(t.String()),
  max_retry_times: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retry_backoff_millis: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retry_timeout_seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MlCommonColumnTypeSchema = t.UnionEnum(['BOOLEAN', 'DOUBLE', 'INTEGER', 'STRING'], {
  description: 'The column type.',
  default: undefined,
})

export const MlCommonColumnMetaSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  column_type: t.Optional(MlCommonColumnTypeSchema),
})

export const MlCommonConnectorProtocolSchema = t.UnionEnum(['aws_sigv4', 'http'], {
  description: 'The connector protocol.',
  default: undefined,
})

export const MlCommonContentSchema = t.Object({
  text: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const MlCommonCredentialSchema = t.Object({
  access_key: t.Optional(t.String()),
  secret_key: t.Optional(t.String()),
  session_token: t.Optional(t.String()),
})

export const MlCommonDataAsMapSchema = t.Object({
  content: t.Optional(t.String({ description: 'The streaming content chunk.' })),
  is_last: t.Optional(t.Boolean({ description: 'Whether this is the last chunk.' })),
})

export const MlCommonDeleteAgenticMemoryResponseSchema = t.Object({
  took: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time taken to execute the request.',
    }),
  ),
  timed_out: t.Optional(t.Boolean({ description: 'Whether the request timed out.' })),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of documents processed.',
    }),
  ),
  updated: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of documents updated.',
    }),
  ),
  created: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of documents created.',
    }),
  ),
  deleted: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of documents deleted.',
    }),
  ),
  batches: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of batches processed.',
    }),
  ),
  version_conflicts: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of version conflicts encountered.',
    }),
  ),
  noops: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of no-operation updates.',
    }),
  ),
  result: t.Optional(t.String({ description: 'The result of delete operation.' })),
  retries: t.Optional(CommonRetriesSchema),
  throttled_millis: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time that the request was throttled.',
    }),
  ),
  requests_per_second: t.Optional(
    t.Number({ format: 'float', description: 'Number of requests processed per second.' }),
  ),
  throttled_until_millis: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time until throttling is lifted.',
    }),
  ),
  failures: t.Optional(
    t.Array(CommonBulkByScrollFailureSchema, {
      description: 'Any failures occurred during the operation.',
    }),
  ),
})

export const MlCommonExecuteLocalSampleCalculatorResponseSchema = t.Object({
  result: t.Optional(t.Number({ description: 'The result.' })),
})

export const MlCommonResultSchema = t.Object({
  buckets: t.Optional(t.Array(MlCommonBucketsSchema)),
})

export const MlCommonExecuteAnomalyLocalizationResponseSchema = t.Object({
  name: t.Optional(t.String()),
  result: t.Optional(MlCommonResultSchema),
})

export const MlCommonExecuteAlgorithmResponseSchema = t.Union([
  MlCommonExecuteLocalSampleCalculatorResponseSchema,
  t.Object({ results: t.Optional(t.Array(MlCommonExecuteAnomalyLocalizationResponseSchema)) }),
])

export const MlCommonMlResultDataTypeSchema = t.UnionEnum(
  [
    'BOOLEAN',
    'FLOAT16',
    'FLOAT32',
    'FLOAT64',
    'INT32',
    'INT64',
    'INT8',
    'STRING',
    'UINT8',
    'UNKNOWN',
  ],
  { description: 'The result data type.', default: undefined },
)

export const MlCommonOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'The output name.' })),
  data_type: t.Optional(MlCommonMlResultDataTypeSchema),
  shape: t.Optional(
    t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The output shape.' }),
    ),
  ),
  data: t.Optional(t.Array(t.Number({ format: 'double', description: 'The output data.' }))),
  byte_buffer: t.Optional(MlCommonByteBufferSchema),
  result: t.Optional(t.String({ description: 'The output result.' })),
  dataAsMap: t.Optional(MlCommonDataAsMapSchema),
})

export const MlCommonInferenceResultsSchema = t.Object({
  output: t.Optional(t.Array(MlCommonOutputSchema)),
})

export const MlCommonExecuteToolResponseSchema = t.Object({
  inference_results: t.Optional(t.Array(MlCommonInferenceResultsSchema)),
})

export const MlCommonFunctionNameSchema = t.UnionEnum(
  [
    'AD_LIBSVM',
    'ad_libsvm',
    'AGENT',
    'agent',
    'ANOMALY_LOCALIZATION',
    'anomaly_localization',
    'BATCH_RCF',
    'batch_rcf',
    'CONNECTOR',
    'connector',
    'FIT_RCF',
    'fit_rcf',
    'KMEANS',
    'kmeans',
    'LINEAR_REGRESSION',
    'linear_regression',
    'LOCAL_SAMPLE_CALCULATOR',
    'local_sample_calculator',
    'LOGISTIC_REGRESSION',
    'logistic_regression',
    'METRICS_CORRELATION',
    'metrics_correlation',
    'QUESTION_ANSWERING',
    'question_answering',
    'RCF_SUMMARIZE',
    'rcf_summarize',
    'REMOTE',
    'remote',
    'SAMPLE_ALGO',
    'sample_algo',
    'SPARSE_ENCODING',
    'sparse_encoding',
    'SPARSE_TOKENIZE',
    'sparse_tokenize',
    'TEXT_EMBEDDING',
    'text_embedding',
    'TEXT_SIMILARITY',
    'text_similarity',
  ],
  { description: 'The function name.', default: undefined },
)

export const MlCommonMessageSchema = t.Object({
  memory_id: t.Optional(CommonNameSchema),
  message_id: t.Optional(CommonNameSchema),
  create_time: t.Optional(t.Date({ description: 'The create time.' })),
  input: t.Optional(t.Union([t.String({ description: 'The question in the message.' }), t.Null()])),
  prompt_template: t.Optional(
    t.Union([t.String({ description: 'The prompt template.' }), t.Null()]),
  ),
  response: t.Optional(
    t.Union([t.String({ description: 'The answer to the question.' }), t.Null()]),
  ),
  origin: t.Optional(
    t.Union([t.String({ description: 'The system name that generated the response.' }), t.Null()]),
  ),
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
  parent_message_id: t.Optional(
    t.Union([t.String({ description: 'The parent message ID.' }), t.Null()]),
  ),
  trace_number: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The trace number.' }),
  ),
  role: t.Optional(t.String({ description: 'The role of the message.' })),
  content: t.Optional(t.Array(MlCommonContentSchema)),
})

export const MlCommonMetadataSchema = t.Object({})

export const MlCommonNamespaceSchema = t.Object({})

export const MlCommonPayloadTypeSchema = t.UnionEnum(['conversational', 'data'], {
  description: 'The type of payload.',
  default: undefined,
})

export const MlCommonStrategyTypeSchema = t.UnionEnum(['SEMANTIC', 'SUMMARY', 'USER_PREFERENCE'], {
  description: 'The strategy type.',
  default: undefined,
})

export const MlCommonGetAgenticMemoryResponseSchema = t.Object({
  action: t.Optional(MlCommonActionTypeSchema),
  after: t.Optional(t.Object({})),
  before: t.Optional(t.Object({})),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  infer: t.Optional(t.Boolean({ description: 'Whether inference was enabled.' })),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
  memory: t.Optional(t.String({ description: 'The extracted long-term memory fact.' })),
  memory_embedding: t.Optional(
    t.Array(t.Number({ format: 'double', description: 'The output data.' })),
  ),
  memory_id: t.Optional(t.String({ description: 'The ID of the memory.' })),
  memory_container_id: t.Optional(t.String({ description: 'The ID of the memory container.' })),
  messages: t.Optional(t.Array(MlCommonMessageSchema)),
  metadata: t.Optional(MlCommonMetadataSchema),
  namespace: t.Optional(MlCommonNamespaceSchema),
  namespace_size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of namespaces.',
    }),
  ),
  owner_id: t.Optional(t.String({ description: 'The ID of the memory owner.' })),
  payload_type: t.Optional(MlCommonPayloadTypeSchema),
  strategy_id: t.Optional(t.String({ description: 'The ID for the strategy instance.' })),
  strategy_type: t.Optional(MlCommonStrategyTypeSchema),
  tags: t.Optional(t.Object({})),
})

export const MlCommonMessagesSchema = t.Object({
  role: t.Optional(t.String({ description: 'The role of the message.' })),
  content: t.Optional(t.String({ description: 'The content of the message.' })),
})

export const MlCommonParametersSchema = t.Object({
  messages: t.Optional(t.Array(MlCommonMessagesSchema)),
  inputs: t.Optional(t.String()),
  _llm_interface: t.Optional(t.String()),
  question: t.Optional(t.String()),
})

export const MlCommonToolAttributesSchema = t.Object(
  { input_schema: t.Optional(t.String()), strict: t.Optional(t.Boolean()) },
  { additionalProperties: t.Unknown() },
)

export const MlCommonToolItemsSchema = t.Object({
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  description: t.Optional(t.String()),
  parameters: t.Optional(MlCommonParametersSchema),
  include_output_in_agent_response: t.Optional(t.Boolean()),
  attributes: t.Optional(MlCommonToolAttributesSchema),
})

export const MlCommonGetAgentResponseSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  type: t.Optional(MlCommonAgentTypeSchema),
  description: t.Optional(t.String({ description: 'The agent description.' })),
  tools: t.Optional(t.Array(MlCommonToolItemsSchema)),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
  is_hidden: t.Optional(t.Boolean({ description: 'Whether the agent is hidden.' })),
})

export const MlCommonGetConnectorResponseSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  version: t.Optional(CommonVersionStringSchema),
  description: t.Optional(t.String({ description: 'The connector description.' })),
  protocol: t.Optional(MlCommonConnectorProtocolSchema),
  parameters: t.Optional(MlCommonParametersSchema),
  actions: t.Optional(t.Array(MlCommonActionSchema)),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
})

export const MlCommonOwnerSchema = t.Object({
  name: CommonNameSchema,
  backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles.' })),
  roles: t.Optional(t.Array(t.String(), { description: 'The roles.' })),
  custom_attribute_names: t.Optional(
    t.Array(t.String(), { description: 'The custom attribute names.' }),
  ),
  user_requested_tenant: t.Optional(
    t.Union([t.String({ description: 'The user requested tenant.' }), t.Null()]),
  ),
  user_requested_tenant_access: t.Optional(
    t.String({ description: 'The user requested tenant access.' }),
  ),
})

export const MlCommonIndexSchema = t.Object({
  number_of_shards: t.Optional(t.String({ description: 'The number of shards.' })),
  number_of_replicas: t.Optional(t.String({ description: 'The number of replicas.' })),
})

export const MlCommonMemoryIndexSettingsSchema = t.Object({
  index: t.Optional(MlCommonIndexSchema),
})

export const MlCommonIndexSettingsSchema = t.Object({
  session_index: t.Optional(MlCommonMemoryIndexSettingsSchema),
  short_term_memory_index: t.Optional(MlCommonMemoryIndexSettingsSchema),
  long_term_memory_index: t.Optional(MlCommonMemoryIndexSettingsSchema),
  long_term_memory_history_index: t.Optional(MlCommonMemoryIndexSettingsSchema),
})

export const MlCommonStrategyConfigurationSchema = t.Object({
  llm_result_path: t.Optional(
    t.String({ description: 'JSONPath expression for extracting LLM results from responses.' }),
  ),
  system_prompt: t.Optional(
    t.String({ description: 'Custom system prompt to override default strategy prompt.' }),
  ),
  llm_id: t.Optional(t.String({ description: 'The LLM ID for strategy.' })),
})

export const MlCommonStrategySchema = t.Object({
  type: t.Optional(MlCommonStrategyTypeSchema),
  namespace: t.Optional(t.Array(t.String(), { description: 'The namespace.' })),
  configuration: t.Optional(MlCommonStrategyConfigurationSchema),
  enabled: t.Optional(t.Boolean({ description: 'Whether to enable the strategy.' })),
  id: t.Optional(t.String({ description: 'The strategy ID.' })),
})

export const MlCommonMemoryContainerConfigurationSchema = t.Object({
  embedding_model_type: t.Optional(t.String({ description: 'The embedding model type.' })),
  embedding_model_id: t.Optional(t.String({ description: 'The embedding model ID.' })),
  embedding_dimension: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The embedding dimension.',
    }),
  ),
  llm_id: t.Optional(t.String({ description: 'The LLM ID.' })),
  index_prefix: t.Optional(t.String({ description: 'Custom prefix for memory indices.' })),
  use_system_index: t.Optional(t.Boolean({ description: 'Whether to use system indices.' })),
  disable_history: t.Optional(t.Boolean({ description: 'Whether history will be persisted.' })),
  disable_session: t.Optional(t.Boolean({ description: 'Whether session will be persisted.' })),
  max_infer_size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The maximum number of similar memories retrieved during consolidation.',
    }),
  ),
  index_settings: t.Optional(MlCommonIndexSettingsSchema),
  strategies: t.Optional(t.Array(MlCommonStrategySchema)),
  parameters: t.Optional(MlCommonParametersSchema),
})

export const MlCommonGetMemoryContainerResponseSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  description: t.Optional(t.String({ description: 'The memory container description.' })),
  owner: t.Optional(MlCommonOwnerSchema),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
  configuration: t.Optional(MlCommonMemoryContainerConfigurationSchema),
})

export const MlCommonTaskStateSchema = t.UnionEnum(
  [
    'CANCELLED',
    'CANCELLING',
    'COMPLETED',
    'COMPLETED_WITH_ERROR',
    'CREATED',
    'EXPIRED',
    'FAILED',
    'RUNNING',
  ],
  { default: undefined },
)

export const MlCommonMlTaskTypeSchema = t.UnionEnum(
  [
    'BATCH_INGEST',
    'BATCH_PREDICTION',
    'DEPLOY_MODEL',
    'EXECUTION',
    'PREDICTION',
    'REGISTER_MODEL',
    'TRAINING',
    'TRAINING_AND_PREDICTION',
  ],
  { description: 'Task type.', default: undefined },
)

export const MlCommonTaskSchema = t.Object({
  model_id: t.Optional(t.String()),
  task_id: t.Optional(t.String()),
  state: MlCommonTaskStateSchema,
  task_type: t.Optional(MlCommonMlTaskTypeSchema),
  function_name: t.Optional(MlCommonFunctionNameSchema),
  worker_node: t.Optional(t.Array(CommonNodeIdsSchema)),
  create_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  last_update_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  is_async: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
})

export const MlCommonTasksSchema = t.Record(t.String(), MlCommonTaskSchema)

export const MlCommonModelStateSchema = t.UnionEnum(
  [
    'DEPLOYED',
    'DEPLOYING',
    'DEPLOY_FAILED',
    'PARTIALLY_DEPLOYED',
    'REGISTERED',
    'REGISTERING',
    'UNDEPLOYED',
  ],
  { description: 'The model state.', default: undefined },
)

export const MlCommonPredictRequestStatsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total predict requests on this node.',
    }),
  ),
  max: t.Optional(
    t.Number({ format: 'double', description: 'The maximum latency in milliseconds.' }),
  ),
  min: t.Optional(
    t.Number({ format: 'double', description: 'The minimum latency in milliseconds.' }),
  ),
  average: t.Optional(
    t.Number({ format: 'double', description: 'The average latency in milliseconds.' }),
  ),
  p50: t.Optional(
    t.Number({ format: 'double', description: 'The 50th percentile latency in milliseconds.' }),
  ),
  p90: t.Optional(
    t.Number({ format: 'double', description: 'The 90th percentile latency in milliseconds.' }),
  ),
  p99: t.Optional(
    t.Number({ format: 'double', description: 'The 99th percentile latency in milliseconds.' }),
  ),
})

export const MlCommonModelProfileSchema = t.Object({
  model_state: t.Optional(MlCommonModelStateSchema),
  predictor: t.Optional(t.String({ description: 'The predictor.' })),
  worker_nodes: t.Optional(t.Array(CommonNodeIdsSchema)),
  predict_request_stats: t.Optional(MlCommonPredictRequestStatsSchema),
  target_worker_nodes: t.Optional(t.Array(CommonNodeIdsSchema)),
  memory_size_estimation_cpu: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The estimated memory size in CPU.',
    }),
  ),
  memory_size_estimation_gpu: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The estimated memory size in GPU.',
    }),
  ),
  deploy: t.Optional(MlCommonModelStatsSchema),
  register: t.Optional(MlCommonModelStatsSchema),
  undeploy: t.Optional(MlCommonModelStatsSchema),
  predict: t.Optional(MlCommonModelStatsSchema),
  train: t.Optional(MlCommonModelStatsSchema),
  train_predict: t.Optional(MlCommonModelStatsSchema),
  execute: t.Optional(MlCommonModelStatsSchema),
})

export const MlCommonModelsSchema = t.Record(t.String(), MlCommonModelProfileSchema)

export const MlCommonNodeSchema = t.Object({
  tasks: t.Optional(MlCommonTasksSchema),
  models: t.Optional(MlCommonModelsSchema),
})

export const MlCommonNodesSchema = t.Record(t.String(), MlCommonNodeSchema)

export const MlCommonGetProfileResponseSchema = t.Object({ nodes: t.Optional(MlCommonNodesSchema) })

export const MlCommonMlIndexStatusSchema = t.UnionEnum(['green', 'non-existent', 'red', 'yellow'], {
  default: undefined,
})

export const MlCommonNodeStatsDetailsSchema = t.Object({
  ml_deployed_model_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The deployed model count.',
    }),
  ),
  ml_jvm_heap_usage: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The JVM heap usage.' }),
  ),
  ml_failure_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The failure count.' }),
  ),
  ml_executing_task_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The executing task count.',
    }),
  ),
  ml_circuit_breaker_trigger_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The circuit breaker trigger count.',
    }),
  ),
  ml_request_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The request count.' }),
  ),
  algorithms: t.Optional(MlCommonAlgorithmsSchema),
  models: t.Optional(MlCommonModelsSchema),
})

export const MlCommonNodeStatsSchema = t.Record(t.String(), MlCommonNodeStatsDetailsSchema)

export const MlCommonGetStatsResponseSchema = t.Object({
  ml_model_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The model count.' }),
  ),
  ml_connector_index_status: t.Optional(MlCommonMlIndexStatusSchema),
  ml_config_index_status: t.Optional(MlCommonMlIndexStatusSchema),
  ml_task_index_status: t.Optional(MlCommonMlIndexStatusSchema),
  ml_connector_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The connector count.' }),
  ),
  ml_model_index_status: t.Optional(MlCommonMlIndexStatusSchema),
  ml_controller_index_status: t.Optional(MlCommonMlIndexStatusSchema),
  nodes: t.Optional(MlCommonNodeStatsSchema),
})

export const MlCommonGuardrailsTypeSchema = t.UnionEnum(['local_regex', 'model'], {
  description: 'The guardrails type.',
  default: undefined,
})

export const MlCommonGuardrailsInputOutputSchema = t.Object({
  model_id: t.Optional(t.String({ description: 'The model ID.' })),
  response_validation_regex: t.Optional(
    t.String({ description: 'The response validation regex.' }),
  ),
})

export const MlCommonGuardrailsSchema = t.Object({
  type: t.Optional(MlCommonGuardrailsTypeSchema),
  input_guardrail: t.Optional(MlCommonGuardrailsInputOutputSchema),
  output_guardrail: t.Optional(MlCommonGuardrailsInputOutputSchema),
  stop_words: t.Optional(CommonAnalysisStopWordsSchema),
  index_name: t.Optional(CommonIndexNameSchema),
  source_fields: t.Optional(CommonFieldsSchema),
  regex: t.Optional(t.Object({}, { description: 'The regex used for input/output validation.' })),
  model_id: t.Optional(t.String({ description: 'The model ID.' })),
  response_filter: t.Optional(t.String({ description: 'The response filter.' })),
  response_validation_regex: t.Optional(
    t.String({ description: 'The response validation regex.' }),
  ),
})

export const MlCommonHitsTotalSchema = t.Object({
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The total number of hits.',
  }),
  relation: t.String({ description: 'The relation.' }),
})

export const MlCommonInputQuerySchema = t.Object({
  _source: t.Optional(t.Array(t.String(), { description: 'The source fields' })),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The size of the query.',
    }),
  ),
  query: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const MlCommonKMeansDistanceTypeSchema = t.UnionEnum(['COSINE', 'EUCLIDEAN', 'L1'], {
  default: undefined,
})

export const MlCommonLLMSchema = t.Object({
  model_id: t.Optional(t.String()),
  parameters: t.Optional(MlCommonParametersSchema),
})

export const MlCommonLocalSampleCalculatorOperationSchema = t.UnionEnum(['max', 'min', 'sum'], {
  default: undefined,
})

export const MlCommonMemorySchema = t.Object({
  type: t.Optional(t.String()),
  memory_id: t.Optional(CommonNameSchema),
  create_time: t.Optional(t.Date({ description: 'The create time.' })),
  updated_time: t.Optional(t.Date({ description: 'The updated time.' })),
  name: t.Optional(CommonNameSchema),
  user: t.Optional(t.String({ description: 'The username of the user.' })),
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
})

export const MlCommonMemoryTypeSchema = t.UnionEnum(
  ['history', 'long-term', 'sessions', 'working'],
  { default: undefined },
)

export const MlCommonMlInputDataTypeSchema = t.UnionEnum(
  ['DATA_FRAME', 'QUESTION_ANSWERING', 'REMOTE', 'SEARCH_QUERY', 'TEXT_DOCS', 'TEXT_SIMILARITY'],
  { description: 'The input type.', default: undefined },
)

export const MlCommonMlStatNameSchema = t.UnionEnum(
  [
    'ml_config_index_status',
    'ml_connector_count',
    'ml_connector_index_status',
    'ml_controller_index_status',
    'ml_model_count',
    'ml_model_index_status',
    'ml_task_index_status',
  ],
  { default: undefined },
)

export const MlCommonModelFormatSchema = t.UnionEnum(['ONNX', 'TORCH_SCRIPT'], {
  default: undefined,
})

export const MlCommonModelConfigSchema = t.Object({
  additional_config: t.Optional(MlCommonAdditionalConfigSchema),
  all_config: t.Optional(t.String({ description: 'The all config.' })),
  model_type: t.Optional(t.String({ description: 'The model type.' })),
  embedding_dimension: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The embedding dimension.',
    }),
  ),
  framework_type: t.Optional(t.String({ description: 'The framework type.' })),
})

export const MlCommonModelSchema = t.Object({
  name: t.Optional(t.String({ description: 'The model name.' })),
  model_group_id: t.Optional(t.String({ description: 'The model group ID.' })),
  algorithm: t.Optional(t.String({ description: 'The algorithm.' })),
  model_version: t.Optional(t.String({ description: 'The model version.' })),
  model_format: t.Optional(MlCommonModelFormatSchema),
  model_state: MlCommonModelStateSchema,
  model_content_size_in_bytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The model content size in bytes.',
    }),
  ),
  model_content_hash_value: t.Optional(t.String({ description: 'The model content hash value.' })),
  model_config: t.Optional(MlCommonModelConfigSchema),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
  last_registered_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last registered time.',
    }),
  ),
  total_chunks: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The total chunks.' }),
  ),
  is_hidden: t.Optional(t.Boolean({ description: 'Whether the model is hidden.' })),
})

export const MlCommonModelGroupAccessModeSchema = t.UnionEnum(['private', 'public', 'restricted'], {
  description: 'The model group access mode.',
  default: undefined,
})

export const MlCommonModelGroupSchema = t.Object({
  name: t.String({ description: 'The model group name.' }),
  latest_version: t.Integer({ maximum: 9007199254740991, description: 'The latest version.' }),
  description: t.String({ description: 'The model group description.' }),
  owner: t.Optional(MlCommonOwnerSchema),
  access: MlCommonModelGroupAccessModeSchema,
  created_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  last_updated_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const MlCommonModelGroupRegistrationSchema = t.Object({
  model_group_id: t.String({ description: 'The model group ID.' }),
  status: t.String({ description: 'The status.' }),
})

export const MlCommonValuesSchema = t.Object({
  column_type: t.Optional(MlCommonColumnTypeSchema),
  value: t.Optional(t.Number({ description: 'The value.' })),
})

export const MlCommonRowsSchema = t.Object({ values: t.Optional(t.Array(MlCommonValuesSchema)) })

export const MlCommonPredictionResultSchema = t.Object({
  column_metas: t.Optional(t.Array(MlCommonColumnMetaSchema)),
  rows: t.Optional(t.Array(MlCommonRowsSchema)),
})

export const MlCommonPredictModelOutputSchema = t.Object({
  name: t.Optional(t.String({ description: 'The output name.' })),
  data_type: t.Optional(MlCommonMlResultDataTypeSchema),
  shape: t.Optional(
    t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The output shape.' }),
    ),
  ),
  data: t.Array(t.Number({ format: 'double', description: 'The output data.' })),
  byte_buffer: t.Optional(MlCommonByteBufferSchema),
})

export const MlCommonPredictModelResultSchema = t.Object({
  output: t.Optional(t.Array(MlCommonPredictModelOutputSchema)),
})

export const MlCommonPredictModelResponseSchema = t.Object({
  inference_results: t.Optional(t.Array(MlCommonPredictModelResultSchema)),
})

export const MlCommonStatusSchema = t.UnionEnum(
  ['CANCELLED', 'COMPLETED', 'COMPLETED_WITH_ERROR', 'CREATED', 'FAILED', 'RUNNING'],
  { description: 'The status.', default: undefined },
)

export const MlCommonPredictResponseSchema = t.Object({
  inference_results: t.Optional(t.Array(MlCommonInferenceResultsSchema)),
  status: t.Optional(MlCommonStatusSchema),
  prediction_result: t.Optional(MlCommonPredictionResultSchema),
})

export const MlCommonProfileRequestSchema = t.Object({
  node_ids: t.Optional(t.Array(CommonIdSchema)),
  model_ids: t.Optional(t.Array(CommonIdSchema)),
  task_ids: t.Optional(t.Array(CommonIdSchema)),
  return_all_tasks: t.Optional(t.Boolean({ description: 'Whether to return all tasks.' })),
  return_all_models: t.Optional(t.Boolean({ description: 'Whether to return all models.' })),
})

export const MlCommonRateLimiterUnitSchema = t.UnionEnum(
  ['DAYS', 'HOURS', 'MICROSECONDS', 'MILLISECONDS', 'MINUTES', 'NANOSECONDS', 'SECONDS'],
  { default: undefined },
)

export const MlCommonRateLimiterSchema = t.Object({
  limit: CommonStringifiedDoubleSchema,
  unit: MlCommonRateLimiterUnitSchema,
})

export const MlCommonSourceSchema = t.Object({
  last_deployed_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last deployed time.',
    }),
  ),
  model_version: t.Optional(t.String({ description: 'The model version.' })),
  version: t.Optional(CommonVersionStringSchema),
  created_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The created time.' }),
  ),
  chunk_number: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The chunk number.' }),
  ),
  deploy_to_all_nodes: t.Optional(t.Boolean({ description: 'Whether to deploy to all nodes.' })),
  is_hidden: t.Optional(t.Boolean({ description: 'Whether the model is hidden.' })),
  model_id: t.Optional(CommonNameSchema),
  description: t.Optional(t.String({ description: 'The model description.' })),
  model_state: t.Optional(MlCommonModelStateSchema),
  model_content_size_in_bytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The model content size in bytes.',
    }),
  ),
  model_content_hash_value: t.Optional(t.String({ description: 'The model content hash value.' })),
  planning_worker_node_count: t.Optional(
    t.Number({ description: 'The planning worker node count.' }),
  ),
  model_config: t.Optional(MlCommonModelConfigSchema),
  model_format: t.Optional(MlCommonModelFormatSchema),
  model_task_type: t.Optional(t.String({ description: 'The model task type.' })),
  last_updated_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last updated time.',
    }),
  ),
  last_update_time: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The last update time.' }),
  ),
  last_registered_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The last registered time.',
    }),
  ),
  auto_redeploy_retry_times: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The auto redeploy retry times.',
    }),
  ),
  name: t.Optional(CommonNameSchema),
  connector_id: t.Optional(t.String({ description: 'The connector ID.' })),
  current_worker_node_count: t.Optional(
    t.Number({ description: 'The current worker node count.' }),
  ),
  model_group_id: t.Optional(t.String({ description: 'The model group ID.' })),
  planning_worker_nodes: t.Optional(t.Array(CommonNodeIdsSchema)),
  total_chunks: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The total chunks.' }),
  ),
  algorithm: t.Optional(t.String({ description: 'The algorithm.' })),
  url: t.Optional(t.String({ description: 'The model URL.' })),
  backend_roles: t.Optional(t.Array(t.String(), { description: 'The backend roles.' })),
  owner: t.Optional(MlCommonOwnerSchema),
  access: t.Optional(MlCommonModelGroupAccessModeSchema),
  latest_version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The latest version.' }),
  ),
  protocol: t.Optional(MlCommonConnectorProtocolSchema),
  parameters: t.Optional(MlCommonParametersSchema),
  actions: t.Optional(t.Array(MlCommonActionSchema)),
  updated_time: t.Optional(t.Date({ description: 'The updated time.' })),
  create_time: t.Optional(
    t.Union([t.Date(), t.Integer({ format: 'int64', maximum: 9007199254740991 })], {
      description: 'The create time.',
    }),
  ),
  application_type: t.Optional(
    t.Union([t.String({ description: 'The application type.' }), t.Null()]),
  ),
  additional_info: t.Optional(MlCommonAdditionalInfoSchema),
  user: t.Optional(t.String({ description: 'The username of the user.' })),
  input: t.Optional(t.Union([t.String({ description: 'The question in the message.' }), t.Null()])),
  memory_id: t.Optional(CommonNameSchema),
  trace_number: t.Optional(t.Union([t.String({ description: 'The trace number.' }), t.Null()])),
  response: t.Optional(
    t.Union([t.String({ description: 'The answer to the question.' }), t.Null()]),
  ),
  origin: t.Optional(
    t.Union([t.String({ description: 'The system name that generated the response.' }), t.Null()]),
  ),
  parent_message_id: t.Optional(
    t.Union([t.String({ description: 'The parent message ID.' }), t.Null()]),
  ),
  prompt_template: t.Optional(
    t.Union([t.String({ description: 'The prompt template.' }), t.Null()]),
  ),
  type: t.Optional(MlCommonAgentTypeSchema),
  tools: t.Optional(t.Array(MlCommonToolItemsSchema)),
  memory: t.Optional(MlCommonMemorySchema),
  app_type: t.Optional(t.String({ description: 'The app type.' })),
  is_async: t.Optional(t.Boolean({ description: 'Whether the task is asynchronous.' })),
  function_name: t.Optional(MlCommonFunctionNameSchema),
  input_type: t.Optional(MlCommonMlInputDataTypeSchema),
  worker_node: t.Optional(t.Array(CommonNodeIdsSchema)),
  task_type: t.Optional(MlCommonMlTaskTypeSchema),
  state: t.Optional(MlCommonStatusSchema),
  error: t.Optional(t.String({ description: 'The error message.' })),
  configuration: t.Optional(MlCommonMemoryContainerConfigurationSchema),
  payload_type: t.Optional(MlCommonPayloadTypeSchema),
  metadata: t.Optional(MlCommonMetadataSchema),
  namespace: t.Optional(MlCommonNamespaceSchema),
  namespace_size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of namespaces.',
    }),
  ),
  owner_id: t.Optional(t.String({ description: 'The ID of the memory owner.' })),
})

export const MlCommonSearchHitsHitSchema = t.Object({
  _version: t.Optional(CommonVersionNumberSchema),
  _seq_no: t.Optional(CommonSequenceNumberSchema),
  _primary_term: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The primary term.' }),
  ),
  _index: t.Optional(CommonIndexNameSchema),
  _id: t.Optional(CommonIdSchema),
  _score: t.Union([t.Number({ description: 'The score.' }), t.Null()]),
  _source: t.Optional(MlCommonSourceSchema),
  model_id: t.Optional(CommonNameSchema),
  sort: t.Optional(t.Array(t.Number({ format: 'float' }), { description: 'The sort values.' })),
})

export const MlCommonSearchHitsSchema = t.Object({
  total: MlCommonHitsTotalSchema,
  hits: t.Array(MlCommonSearchHitsHitSchema),
  max_score: t.Optional(t.Union([t.Number({ description: 'The maximum score.' }), t.Null()])),
})

export const MlCommonSearchResponseSchema = t.Object({
  took: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The time taken to execute the search.' }),
  ),
  timed_out: t.Optional(t.Boolean({ description: 'Whether the search timed out.' })),
  _shards: t.Optional(CommonShardStatisticsSchema),
  hits: MlCommonSearchHitsSchema,
})

export const MlCommonSearchAgentsResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchConnectorsResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchMemoryResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchMessageResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchModelGroupsResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchModelsResponseSchema = MlCommonSearchResponseSchema

export const MlCommonSearchTasksResponseSchema = MlCommonSearchResponseSchema

export const MlCommonToolSchema = t.Object({
  name: t.Optional(CommonNameSchema),
  description: t.Optional(t.String({ description: 'The tool description.' })),
  type: t.Optional(t.String({ description: 'The tool type.' })),
  version: t.Optional(CommonVersionStringSchema),
  attributes: t.Optional(MlCommonToolAttributesSchema),
})

export const MlCommonToolNameSchema = t.UnionEnum(
  [
    'AgentTool',
    'CatIndexTool',
    'ConnectorTool',
    'CreateAnomalyDetectorTool',
    'IndexMappingTool',
    'ListIndexTool',
    'LogPatternTool',
    'MLModelTool',
    'NeuralSparseSearchTool',
    'PPLTool',
    'QueryPlanningTool',
    'RAGTool',
    'ReadFromScratchPadTool',
    'SearchAlertsTool',
    'SearchAnomalyDetectorsTool',
    'SearchAnomalyResultsTool',
    'SearchIndexTool',
    'SearchMonitorsTool',
    'VectorDBTool',
    'VisualizationTool',
    'WriteToScratchPadTool',
  ],
  { default: undefined },
)

export const MlCommonTrainParametersSchema = t.Object({
  centroids: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The centroids.' }),
  ),
  iterations: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'The iterations.' }),
  ),
  distance_type: t.Optional(MlCommonKMeansDistanceTypeSchema),
})

export const MlCommonTrainPredictResponseSchema = t.Object({
  status: MlCommonStatusSchema,
  prediction_result: t.Optional(MlCommonPredictionResultSchema),
})

export const MlCommonTrainResponseSchema = t.Object({
  model_id: t.Optional(CommonNameSchema),
  status: MlCommonStatusSchema,
})

export const MlCommonUndeployModelNodeStatsSchema = t.Object({})

export const MlCommonUndeployModelNodeSchema = t.Object({
  stats: t.Optional(MlCommonUndeployModelNodeStatsSchema),
})

export const MlCommonUndeployModelResponseSchema = t.Record(
  t.String(),
  MlCommonUndeployModelNodeSchema,
)

export const MlCommonUnloadModelNodeStatsSchema = t.Object({})

export const MlCommonUnloadModelNodeSchema = t.Object({
  stats: t.Optional(MlCommonUnloadModelNodeStatsSchema),
})

export const MlCommonUnloadModelResponseSchema = t.Record(t.String(), MlCommonUnloadModelNodeSchema)

export const MlCommonUpdateModelGroupResponseSchema = t.Object({
  status: t.Optional(t.String({ description: 'The status.' })),
})

export const NeuralCommonStatMetadataSchema = t.Object({
  value: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]),
  stat_type: t.String(),
})

export const NeuralCommonInfoStringStatSchema = t.Union([
  t.String(),
  t.Intersect([
    NeuralCommonStatMetadataSchema,
    t.Object({ stat_type: t.Optional(t.Literal('info_string')) }),
  ]),
])

export const NeuralCommonInfoCounterStatSchema = t.Union([
  t.Integer({ maximum: 9007199254740991 }),
  t.Intersect([
    NeuralCommonStatMetadataSchema,
    t.Object({ stat_type: t.Optional(t.Literal('info_counter')) }),
  ]),
])

export const NeuralCommonFlatNeuralInfoStatsSchema = t.Object({
  cluster_version: t.Optional(NeuralCommonInfoStringStatSchema),
  'processors.ingest.text_embedding_processors_in_pipelines': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.ingest.text_chunking_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.ingest.text_chunking_delimiter_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.ingest.text_chunking_fixed_token_length_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.ingest.text_chunking_fixed_char_length_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.ingest.sparse_encoding_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.ingest.text_image_embedding_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.ingest.skip_existing_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.hybrid.normalization_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.hybrid.norm_l2_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.hybrid.norm_minmax_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.hybrid.norm_zscore_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.hybrid.rank_based_normalization_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.hybrid.comb_geometric_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.hybrid.comb_rrf_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.hybrid.comb_harmonic_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.hybrid.comb_arithmetic_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.rerank_ml_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.rerank_by_field_processors': t.Optional(NeuralCommonInfoCounterStatSchema),
  'processors.search.neural_sparse_two_phase_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
  'processors.search.neural_query_enricher_processors': t.Optional(
    NeuralCommonInfoCounterStatSchema,
  ),
})

export const NeuralCommonTimestampedEventCounterStatSchema = t.Union([
  t.Integer({ maximum: 9007199254740991 }),
  t.Intersect([
    NeuralCommonStatMetadataSchema,
    t.Object({
      stat_type: t.Optional(t.Literal('timestamped_event_counter')),
      trailing_interval_value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      minutes_since_last_event: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ]),
])

export const NeuralCommonFlatNeuralNodeStatsSchema = t.Object({
  'processors.ingest.text_embedding_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.text_chunking_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.text_chunking_delimiter_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.text_chunking_fixed_token_length_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.text_chunking_fixed_char_length_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.semantic_field_chunking_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.sparse_encoding_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.text_image_embedding_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.skip_existing_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.ingest.semantic_field_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.normalization_processor_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.norm_l2_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.norm_minmax_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.norm_zscore_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.rank_based_normalization_processor_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.comb_geometric_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.comb_rrf_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.comb_harmonic_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.hybrid.comb_arithmetic_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.rerank_ml_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.rerank_by_field_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.neural_sparse_two_phase_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'processors.search.neural_query_enricher_executions': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.hybrid.hybrid_query_requests': t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  'query.hybrid.hybrid_query_with_pagination_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.hybrid.hybrid_query_with_filter_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.hybrid.hybrid_query_with_inner_hits_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.neural.neural_query_requests': t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  'query.neural.neural_query_against_semantic_sparse_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.neural.neural_query_against_semantic_dense_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.neural.neural_query_against_knn_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'query.neural_sparse.neural_sparse_query_requests': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  'semantic_highlighting.semantic_highlighting_request_count': t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
})

export const NeuralCommonFlatNeuralStatsSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(t.String()),
    info: t.Optional(NeuralCommonFlatNeuralInfoStatsSchema),
    all_nodes: t.Optional(NeuralCommonFlatNeuralNodeStatsSchema),
    nodes: t.Optional(t.Record(t.String(), NeuralCommonFlatNeuralNodeStatsSchema)),
  }),
])

export const NeuralCommonNestedNeuralInfoStatsProcessorsIngestSchema = t.Object({
  text_embedding_processors_in_pipelines: t.Optional(NeuralCommonInfoCounterStatSchema),
  text_chunking_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  text_chunking_delimiter_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  text_chunking_fixed_token_length_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  text_chunking_fixed_char_length_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  sparse_encoding_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  text_image_embedding_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  skip_existing_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
})

export const NeuralCommonNestedNeuralInfoStatsProcessorsSearchHybridSchema = t.Object({
  normalization_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  norm_l2_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  norm_minmax_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  norm_zscore_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  rank_based_normalization_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  comb_geometric_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  comb_rrf_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  comb_harmonic_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  comb_arithmetic_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
})

export const NeuralCommonNestedNeuralInfoStatsProcessorsSearchSchema = t.Object({
  hybrid: t.Optional(NeuralCommonNestedNeuralInfoStatsProcessorsSearchHybridSchema),
  rerank_ml_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  rerank_by_field_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  neural_sparse_two_phase_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
  neural_query_enricher_processors: t.Optional(NeuralCommonInfoCounterStatSchema),
})

export const NeuralCommonNestedNeuralInfoStatsProcessorsSchema = t.Object({
  ingest: t.Optional(NeuralCommonNestedNeuralInfoStatsProcessorsIngestSchema),
  search: t.Optional(NeuralCommonNestedNeuralInfoStatsProcessorsSearchSchema),
})

export const NeuralCommonNestedNeuralInfoStatsSchema = t.Object({
  cluster_version: t.Optional(NeuralCommonInfoStringStatSchema),
  processors: t.Optional(NeuralCommonNestedNeuralInfoStatsProcessorsSchema),
})

export const NeuralCommonNestedNeuralNodeStatsQueryHybridSchema = t.Object({
  hybrid_query_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  hybrid_query_with_pagination_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  hybrid_query_with_filter_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  hybrid_query_with_inner_hits_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsQueryNeuralSchema = t.Object({
  neural_query_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  neural_query_against_semantic_sparse_requests: t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  neural_query_against_semantic_dense_requests: t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  neural_query_against_knn_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsQueryNeuralSparseSchema = t.Object({
  neural_sparse_query_requests: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsQuerySchema = t.Object({
  hybrid: t.Optional(NeuralCommonNestedNeuralNodeStatsQueryHybridSchema),
  neural: t.Optional(NeuralCommonNestedNeuralNodeStatsQueryNeuralSchema),
  neural_sparse: t.Optional(NeuralCommonNestedNeuralNodeStatsQueryNeuralSparseSchema),
})

export const NeuralCommonNestedNeuralNodeStatsSemanticHighlightingSchema = t.Object({
  semantic_highlighting_request_count: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsProcessorsIngestSchema = t.Object({
  text_embedding_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  text_chunking_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  text_chunking_delimiter_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  text_chunking_fixed_token_length_executions: t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  text_chunking_fixed_char_length_executions: t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  semantic_field_chunking_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  sparse_encoding_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  text_image_embedding_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  skip_existing_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  semantic_field_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsProcessorsSearchHybridSchema = t.Object({
  normalization_processor_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  norm_l2_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  norm_minmax_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  norm_zscore_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  rank_based_normalization_processor_executions: t.Optional(
    NeuralCommonTimestampedEventCounterStatSchema,
  ),
  comb_geometric_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  comb_rrf_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  comb_harmonic_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  comb_arithmetic_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsProcessorsSearchSchema = t.Object({
  hybrid: t.Optional(NeuralCommonNestedNeuralNodeStatsProcessorsSearchHybridSchema),
  neural_sparse_two_phase_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  neural_query_enricher_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  rerank_by_field_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
  rerank_ml_executions: t.Optional(NeuralCommonTimestampedEventCounterStatSchema),
})

export const NeuralCommonNestedNeuralNodeStatsProcessorsSchema = t.Object({
  ingest: t.Optional(NeuralCommonNestedNeuralNodeStatsProcessorsIngestSchema),
  search: t.Optional(NeuralCommonNestedNeuralNodeStatsProcessorsSearchSchema),
})

export const NeuralCommonNestedNeuralNodeStatsSchema = t.Object({
  query: t.Optional(NeuralCommonNestedNeuralNodeStatsQuerySchema),
  semantic_highlighting: t.Optional(NeuralCommonNestedNeuralNodeStatsSemanticHighlightingSchema),
  processors: t.Optional(NeuralCommonNestedNeuralNodeStatsProcessorsSchema),
})

export const NeuralCommonNestedNeuralStatsSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(t.String()),
    info: t.Optional(NeuralCommonNestedNeuralInfoStatsSchema),
    all_nodes: t.Optional(NeuralCommonNestedNeuralNodeStatsSchema),
    nodes: t.Optional(t.Record(t.String(), NeuralCommonNestedNeuralNodeStatsSchema)),
  }),
])

export const NeuralCommonNeuralStatNameSchema = t.UnionEnum(
  [
    'cluster_version',
    'comb_arithmetic_executions',
    'comb_arithmetic_processors',
    'comb_geometric_executions',
    'comb_geometric_processors',
    'comb_harmonic_executions',
    'comb_harmonic_processors',
    'comb_rrf_executions',
    'comb_rrf_processors',
    'hybrid_query_requests',
    'hybrid_query_with_filter_requests',
    'hybrid_query_with_inner_hits_requests',
    'hybrid_query_with_pagination_requests',
    'neural_query_against_knn_requests',
    'neural_query_against_semantic_dense_requests',
    'neural_query_against_semantic_sparse_requests',
    'neural_query_enricher_executions',
    'neural_query_enricher_processors',
    'neural_query_requests',
    'neural_sparse_query_requests',
    'neural_sparse_two_phase_executions',
    'neural_sparse_two_phase_processors',
    'norm_l2_executions',
    'norm_l2_processors',
    'norm_minmax_executions',
    'norm_minmax_processors',
    'norm_zscore_executions',
    'norm_zscore_processors',
    'normalization_processor_executions',
    'normalization_processors',
    'rank_based_normalization_processor_executions',
    'rank_based_normalization_processors',
    'rerank_by_field_executions',
    'rerank_by_field_processors',
    'rerank_ml_executions',
    'rerank_ml_processors',
    'semantic_field_chunking_executions',
    'semantic_field_executions',
    'semantic_highlighting_request_count',
    'skip_existing_executions',
    'skip_existing_processors',
    'sparse_encoding_executions',
    'sparse_encoding_processors',
    'text_chunking_delimiter_executions',
    'text_chunking_delimiter_processors',
    'text_chunking_executions',
    'text_chunking_fixed_char_length_executions',
    'text_chunking_fixed_char_length_processors',
    'text_chunking_fixed_token_length_executions',
    'text_chunking_fixed_token_length_processors',
    'text_chunking_processors',
    'text_embedding_executions',
    'text_embedding_processors_in_pipelines',
    'text_image_embedding_executions',
    'text_image_embedding_processors',
  ],
  { default: undefined },
)

export const NeuralCommonNeuralStatsSchema = t.Union([
  NeuralCommonNestedNeuralStatsSchema,
  NeuralCommonFlatNeuralStatsSchema,
])

export const NodesCommonSampleTypeSchema = t.Union(
  [
    t.Literal('block', { description: 'Samples block I/O operations.' }),
    t.Literal('cpu', { description: 'Samples CPU utilization.' }),
    t.Literal('wait', { description: 'Samples process wait times.' }),
  ],
  { description: 'The type of resource to sample.' },
)

export const NodesInfoMetricSchema = t.Union(
  [
    t.Literal('_all', { description: 'Returns all metrics.' }),
    t.Literal('aggregations', { description: 'Returns aggregation information.' }),
    t.Literal('http', { description: 'Returns HTTP connection information.' }),
    t.Literal('indices', { description: 'Returns indices stats and settings.' }),
    t.Literal('ingest', { description: 'Returns ingest pipeline information.' }),
    t.Literal('jvm', { description: 'Returns JVM stats, process information, and memory usage.' }),
    t.Literal('os', { description: 'Returns operating system information and stats.' }),
    t.Literal('plugins', { description: 'Returns installed plugins information.' }),
    t.Literal('process', { description: 'Returns process statistics.' }),
    t.Literal('search_pipelines', { description: 'Returns search pipeline configurations.' }),
    t.Literal('settings', { description: 'Returns node settings information.' }),
    t.Literal('thread_pool', { description: 'Returns thread pool information.' }),
    t.Literal('transport', { description: 'Returns transport layer information.' }),
  ],
  { description: 'The nodes metrics to retrieve.' },
)

export const NodesInfoNodeInfoHttpSchema = t.Object(
  {
    bound_address: t.Array(t.String(), {
      description: 'The addresses the node is bound to for HTTP traffic.',
    }),
    max_content_length: t.Optional(CommonHumanReadableByteCountSchema),
    max_content_length_in_bytes: CommonByteCountSchema,
    publish_address: t.String({ description: 'The HTTP address published to other nodes.' }),
  },
  { description: 'Provides HTTP connection information for the node.' },
)

export const NodesInfoNodeInfoJvmMemorySchema = t.Object(
  {
    direct_max: t.Optional(CommonHumanReadableByteCountSchema),
    direct_max_in_bytes: CommonByteCountSchema,
    heap_init: t.Optional(CommonHumanReadableByteCountSchema),
    heap_init_in_bytes: CommonByteCountSchema,
    heap_max: t.Optional(CommonHumanReadableByteCountSchema),
    heap_max_in_bytes: CommonByteCountSchema,
    non_heap_init: t.Optional(CommonHumanReadableByteCountSchema),
    non_heap_init_in_bytes: CommonByteCountSchema,
    non_heap_max: t.Optional(CommonHumanReadableByteCountSchema),
    non_heap_max_in_bytes: CommonByteCountSchema,
  },
  { description: 'Provides JVM memory settings and statistics.' },
)

export const NodesInfoNodeJvmInfoSchema = t.Object(
  {
    gc_collectors: t.Optional(
      t.Array(t.String(), { description: 'The garbage collectors enabled in the JVM.' }),
    ),
    mem: NodesInfoNodeInfoJvmMemorySchema,
    memory_pools: t.Optional(
      t.Array(t.String(), { description: 'The memory pools available to the JVM.' }),
    ),
    pid: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The process identifier of the JVM.',
    }),
    start_time: t.Optional(CommonDateTimeSchema),
    start_time_in_millis: CommonUnitMillisSchema,
    version: t.Optional(CommonVersionStringSchema),
    vm_name: t.Optional(CommonNameSchema),
    vm_vendor: t.Optional(t.String({ description: 'The vendor of the JVM.' })),
    vm_version: t.Optional(CommonVersionStringSchema),
    bundled_jdk: t.Boolean({ description: 'Whether the JDK is bundled with OpenSearch.' }),
    using_bundled_jdk: t.Optional(
      t.Union([t.Boolean({ description: 'Whether the node is using the bundled JDK.' }), t.Null()]),
    ),
    using_compressed_ordinary_object_pointers: t.Optional(CommonStringifiedBooleanSchema),
    input_arguments: t.Optional(
      t.Array(t.String(), { description: 'The command line arguments passed to the JVM.' }),
    ),
  },
  { description: 'Provides JVM-specific information for the node.' },
)

export const NodesInfoNodeInfoNetworkInterfaceSchema = t.Object(
  {
    address: t.String({ description: 'The IP address of the interface.' }),
    mac_address: t.String({ description: 'The MAC address of the interface.' }),
    name: CommonNameSchema,
  },
  { description: 'Describes a network interface on the node.' },
)

export const NodesInfoNodeInfoNetworkSchema = t.Object(
  {
    primary_interface: NodesInfoNodeInfoNetworkInterfaceSchema,
    refresh_interval: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The interval for refreshing network information.',
    }),
  },
  { description: 'Provides network-related information for the node.' },
)

export const NodesInfoNodeInfoOSCPUSchema = t.Object(
  {
    cache_size: CommonHumanReadableByteCountSchema,
    cache_size_in_bytes: CommonByteCountSchema,
    cores_per_socket: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of cores per CPU socket.',
    }),
    mhz: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The CPU clock speed in MHz.',
    }),
    model: t.String({ description: 'The CPU model name.' }),
    total_cores: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of CPU cores.',
    }),
    total_sockets: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of CPU sockets.',
    }),
    vendor: t.String({ description: 'The CPU vendor name.' }),
  },
  { description: 'Provides CPU information for the node.' },
)

export const NodesInfoNodeInfoMemorySchema = t.Object(
  { total: CommonHumanReadableByteCountSchema, total_in_bytes: CommonByteCountSchema },
  { description: 'Provides memory information for the node.' },
)

export const NodesInfoNodeOperatingSystemInfoSchema = t.Object(
  {
    arch: t.Optional(
      t.String({ description: 'Name of the JVM architecture, for example `amd64` or `x86`.' }),
    ),
    available_processors: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of processors available to the Java virtual machine.',
    }),
    allocated_processors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of processors actually used to calculate thread pool size. This number can be set with the `node.processors` setting of a node and defaults to the number of processors reported by the OS.',
      }),
    ),
    name: t.Optional(CommonNameSchema),
    pretty_name: t.Optional(CommonNameSchema),
    refresh_interval: t.Optional(CommonDurationSchema),
    refresh_interval_in_millis: CommonUnitMillisSchema,
    version: t.Optional(CommonVersionStringSchema),
    cpu: t.Optional(NodesInfoNodeInfoOSCPUSchema),
    mem: t.Optional(NodesInfoNodeInfoMemorySchema),
    swap: t.Optional(NodesInfoNodeInfoMemorySchema),
  },
  { description: 'Provides operating system information for the node.' },
)

export const NodesInfoNodeProcessInfoSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The process identifier (PID)',
    }),
    mlockall: t.Boolean({
      description: 'Indicates if the process address space has been successfully locked in memory.',
    }),
    refresh_interval: t.Optional(CommonDurationSchema),
    refresh_interval_in_millis: CommonUnitMillisSchema,
  },
  { description: 'Provides process-related information for the node.' },
)

export const NodesInfoNodeInfoSettingsClusterElectionSchema = t.Object(
  { strategy: CommonNameSchema },
  { description: 'The cluster election strategy configuration.' },
)

export const NodesInfoNodeInfoSettingsDeprecationIndexingSchema = t.Object(
  { enabled: CommonStringifiedBooleanSchema },
  { description: 'Controls deprecation notice indexing behavior.' },
)

export const NodesInfoNodeInfoSettingsClusterSchema = t.Object(
  {
    name: CommonNameSchema,
    routing: t.Optional(IndicesCommonIndexRoutingSchema),
    election: t.Optional(NodesInfoNodeInfoSettingsClusterElectionSchema),
    initial_cluster_manager_nodes: t.Optional(CommonStringOrStringArraySchema),
    initial_master_nodes: t.Optional(CommonStringOrStringArraySchema),
    deprecation_indexing: t.Optional(NodesInfoNodeInfoSettingsDeprecationIndexingSchema),
  },
  { description: 'Provides cluster-level settings information.' },
)

export const NodesInfoNodeInfoSettingsNodeSchema = t.Object(
  {
    name: CommonNameSchema,
    attr: t.Optional(t.Object({}, { description: 'The custom attributes assigned to the node.' })),
    max_local_storage_nodes: t.Optional(
      t.String({ description: 'The maximum number of nodes allowed to store data locally' }),
    ),
  },
  { description: 'The node-specific configuration settings.' },
)

export const NodesInfoNodeInfoPathSchema = t.Object(
  {
    logs: t.String({ description: 'The path to node log files.' }),
    home: t.String({ description: 'The OpenSearch home directory path.' }),
    repo: t.Optional(
      t.Array(t.String(), { description: 'The paths configured for snapshot repositories.' }),
    ),
    data: t.Optional(
      t.Array(t.String(), { description: 'The paths configured for data storage.' }),
    ),
  },
  { description: 'The `filesystem` path configurations for the node.' },
)

export const NodesInfoNodeInfoRepositoriesUrlSchema = t.Object(
  { allowed_urls: t.String({ description: 'The pattern for allowed repository URLs.' }) },
  { description: 'Specifies allowed repository URLs.' },
)

export const NodesInfoNodeInfoRepositoriesSchema = t.Object(
  { url: NodesInfoNodeInfoRepositoriesUrlSchema },
  { description: 'The repository configuration information.' },
)

export const NodesInfoNodeInfoDiscoverySchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'The discovery mechanism type.' })),
    seed_hosts: t.Optional(
      t.String({ description: 'The configured seed hosts for node discovery.' }),
    ),
  },
  { description: 'The node discovery configuration.' },
)

export const NodesInfoNodeInfoActionSchema = t.Object(
  {
    destructive_requires_name: t.String({
      description: 'Whether destructive actions require explicit names.',
    }),
  },
  { description: 'The action-related configuration settings.' },
)

export const NodesInfoNodeInfoClientSchema = t.Object(
  { type: t.String({ description: 'The type of client node configuration.' }) },
  { description: 'The client node configuration.' },
)

export const NodesInfoNodeInfoSettingsHttpTypeConfigSchema = t.Object(
  { default: t.Optional(t.String({ description: 'The default HTTP server implementation.' })) },
  { description: 'The HTTP server type configuration details.' },
)

export const NodesInfoNodeInfoSettingsHttpTypeSchema = t.Union(
  [t.String({ title: 'type' }), NodesInfoNodeInfoSettingsHttpTypeConfigSchema],
  { description: 'The HTTP server type configuration.' },
)

export const NodesInfoNodeInfoSettingsHttpSchema = t.Object(
  {
    type: NodesInfoNodeInfoSettingsHttpTypeSchema,
    'type.default': t.Optional(t.String({ description: 'The default HTTP server type.' })),
    compression: t.Optional(CommonStringifiedBooleanSchema),
    port: t.Optional(CommonStringifiedIntegerSchema),
  },
  { description: 'The HTTP server configuration.' },
)

export const NodesInfoNodeInfoBootstrapSchema = t.Object(
  { memory_lock: t.String({ description: 'The memory lock setting for the bootstrap process.' }) },
  { description: 'The bootstrap configuration settings for the node.' },
)

export const NodesInfoNodeInfoSettingsTransportTypeConfigSchema = t.Object(
  { default: t.Optional(t.String({ description: 'The default transport implementation.' })) },
  { description: 'The detailed transport type configuration.' },
)

export const NodesInfoNodeInfoSettingsTransportTypeSchema = t.Union(
  [t.String({ title: 'type' }), NodesInfoNodeInfoSettingsTransportTypeConfigSchema],
  { description: 'The transport layer type configuration.' },
)

export const NodesInfoNodeInfoSettingsTransportSchema = t.Object(
  {
    type: NodesInfoNodeInfoSettingsTransportTypeSchema,
    'type.default': t.Optional(t.String({ description: 'The default transport type.' })),
  },
  { description: 'The transport layer configuration settings.' },
)

export const NodesInfoNodeInfoSettingsNetworkSchema = t.Object(
  { host: CommonHostSchema },
  { description: 'The network configuration settings.' },
)

export const NodesInfoNodeInfoScriptSchema = t.Object(
  {
    allowed_types: t.String({ description: 'The types of scripts allowed.' }),
    disable_max_compilations_rate: t.String({
      description: 'The setting to disable maximum script compilation rate.',
    }),
  },
  { description: 'The script execution configuration.' },
)

export const NodesInfoNodeInfoSearchRemoteSchema = t.Object(
  { connect: t.String({ description: 'The remote connection settings.' }) },
  { description: 'The remote search connection configuration.' },
)

export const NodesInfoNodeInfoSearchSchema = t.Object(
  { remote: NodesInfoNodeInfoSearchRemoteSchema },
  { description: 'The search operation configuration.' },
)

export const NodesInfoNodeInfoIngestDownloaderSchema = t.Object(
  { enabled: t.String({ description: 'Whether the downloader is enabled.' }) },
  { description: 'The ingest processor download configuration.' },
)

export const NodesInfoNodeInfoIngestInfoSchema = t.Object(
  { downloader: NodesInfoNodeInfoIngestDownloaderSchema },
  { description: 'The ingest processor configuration details.' },
)

export const NodesInfoNodeInfoSettingsIngestSchema = t.Object(
  {
    attachment: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    append: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    csv: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    convert: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    date: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    date_index_name: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    dot_expander: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    enrich: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    fail: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    foreach: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    json: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    user_agent: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    kv: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    geoip: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    grok: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    gsub: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    join: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    lowercase: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    remove: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    rename: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    script: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    set: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    sort: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    split: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    trim: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    uppercase: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    urldecode: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    bytes: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    dissect: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    set_security_user: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    pipeline: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    drop: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    circle: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
    inference: t.Optional(NodesInfoNodeInfoIngestInfoSchema),
  },
  { description: 'The ingest processor configurations.' },
)

export const NodesInfoNodeInfoSettingsIndexStoreMmapSchema = t.Object(
  {
    extensions: t.Optional(
      t.Array(t.String(), { description: 'The file extensions configured for memory mapping.' }),
    ),
  },
  { description: 'The memory-mapped store configuration.' },
)

export const NodesInfoNodeInfoSettingsIndexHybridSchema = t.Object(
  { mmap: t.Optional(NodesInfoNodeInfoSettingsIndexStoreMmapSchema) },
  { description: 'The hybrid store configuration.' },
)

export const NodesInfoNodeInfoSettingsIndexStoreSchema = t.Object(
  { hybrid: t.Optional(NodesInfoNodeInfoSettingsIndexHybridSchema) },
  { description: 'The index store configuration.' },
)

export const NodesInfoNodeInfoSettingsIndexSchema = t.Object(
  { store: t.Optional(NodesInfoNodeInfoSettingsIndexStoreSchema) },
  { description: 'The index-level settings configuration.' },
)

export const NodesInfoNodeInfoSettingsPluginsSchema = t.Object(
  {},
  { description: 'The plugin-specific settings.' },
)

export const NodesInfoNodeInfoSettingsSchema = t.Object(
  {
    cluster: NodesInfoNodeInfoSettingsClusterSchema,
    node: NodesInfoNodeInfoSettingsNodeSchema,
    path: NodesInfoNodeInfoPathSchema,
    repositories: t.Optional(NodesInfoNodeInfoRepositoriesSchema),
    discovery: t.Optional(NodesInfoNodeInfoDiscoverySchema),
    action: t.Optional(NodesInfoNodeInfoActionSchema),
    client: NodesInfoNodeInfoClientSchema,
    http: NodesInfoNodeInfoSettingsHttpSchema,
    bootstrap: t.Optional(NodesInfoNodeInfoBootstrapSchema),
    transport: NodesInfoNodeInfoSettingsTransportSchema,
    network: t.Optional(NodesInfoNodeInfoSettingsNetworkSchema),
    script: t.Optional(NodesInfoNodeInfoScriptSchema),
    search: t.Optional(NodesInfoNodeInfoSearchSchema),
    ingest: t.Optional(NodesInfoNodeInfoSettingsIngestSchema),
    index: t.Optional(NodesInfoNodeInfoSettingsIndexSchema),
    plugins: t.Optional(NodesInfoNodeInfoSettingsPluginsSchema),
  },
  { description: 'The configuration settings for the node.' },
)

export const NodesInfoNodeThreadPoolInfoSchema = t.Object(
  {
    core: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The core number of threads.',
      }),
    ),
    keep_alive: t.Optional(CommonDurationSchema),
    max: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The maximum number of threads.',
      }),
    ),
    queue_size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The size of the task queue.',
    }),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The current size of the thread pool.',
      }),
    ),
    type: t.String({ description: 'The type of thread pool executor.' }),
  },
  { description: 'The thread pool configuration details.' },
)

export const NodesInfoNodeInfoTransportSchema = t.Object(
  {
    bound_address: t.Array(t.String(), {
      description: 'The addresses the node is bound to for transport traffic.',
    }),
    publish_address: t.String({ description: 'The published transport address.' }),
    profiles: t.Record(t.String(), t.String(), {
      description: 'The configured transport profiles.',
    }),
  },
  { description: 'The transport layer information.' },
)

export const NodesInfoNodeInfoIngestProcessorSchema = t.Object(
  { type: t.String({ description: 'The type of ingest processor.' }) },
  { description: 'The ingest processor configuration.' },
)

export const NodesInfoNodeInfoIngestSchema = t.Object(
  {
    processors: t.Array(NodesInfoNodeInfoIngestProcessorSchema, {
      description: 'The list of configured ingest processors.',
    }),
  },
  { description: 'The ingest pipeline configuration.' },
)

export const NodesInfoNodeInfoAggregationSchema = t.Object(
  { types: t.Array(t.String(), { description: 'The list of supported aggregation types.' }) },
  { description: 'The aggregation configuration.' },
)

export const NodesInfoNodeInfoSearchPipelineProcessorSchema = t.Object(
  { type: t.String({ description: 'The type of search pipeline processor.' }) },
  { description: 'The search pipeline processor configuration.' },
)

export const NodesInfoNodeInfoSearchPipelinesSchema = t.Object(
  {
    response_processors: t.Optional(
      t.Array(NodesInfoNodeInfoSearchPipelineProcessorSchema, {
        description: 'The list of response processors in the pipeline.',
      }),
    ),
    request_processors: t.Optional(
      t.Array(NodesInfoNodeInfoSearchPipelineProcessorSchema, {
        description: 'The list of request processors in the pipeline.',
      }),
    ),
    phase_results_processors: t.Optional(
      t.Array(NodesInfoNodeInfoSearchPipelineProcessorSchema, {
        description: 'The list of phase results processors in the pipeline.',
      }),
    ),
  },
  { description: 'The search pipeline configuration.' },
)

export const NodesInfoNodeInfoSchema = t.Object({
  attributes: t.Optional(
    t.Record(t.String(), t.String(), { description: 'The custom attributes of the node.' }),
  ),
  build_flavor: t.Optional(t.String()),
  build_hash: t.String({ description: 'Short hash of the last git commit in this release.' }),
  build_type: t.String({ description: 'The type of build, such as `tar`, `docker`, `rpm`.' }),
  host: t.Optional(CommonHostSchema),
  http: t.Optional(NodesInfoNodeInfoHttpSchema),
  ip: t.Optional(CommonIpSchema),
  jvm: t.Optional(NodesInfoNodeJvmInfoSchema),
  name: CommonNameSchema,
  network: t.Optional(NodesInfoNodeInfoNetworkSchema),
  os: t.Optional(NodesInfoNodeOperatingSystemInfoSchema),
  plugins: t.Optional(
    t.Array(CommonPluginStatsSchema, { description: 'The list of plugins installed on the node.' }),
  ),
  process: t.Optional(NodesInfoNodeProcessInfoSchema),
  roles: CommonNodeRolesSchema,
  settings: t.Optional(NodesInfoNodeInfoSettingsSchema),
  thread_pool: t.Optional(
    t.Record(t.String(), NodesInfoNodeThreadPoolInfoSchema, {
      description: 'Information about thread pool configurations.',
    }),
  ),
  total_indexing_buffer: t.Optional(
    t.Union([CommonByteCountSchema, CommonHumanReadableByteCountSchema], {
      description:
        'Total heap allowed to be used to hold recently indexed documents before they must be written to disk. This size is a shared pool across all shards on this node, and is controlled by Indexing Buffer settings.',
    }),
  ),
  total_indexing_buffer_in_bytes: t.Optional(
    t.Union([CommonHumanReadableByteCountSchema, CommonByteCountSchema]),
  ),
  transport: t.Optional(NodesInfoNodeInfoTransportSchema),
  transport_address: t.Optional(CommonTransportAddressSchema),
  version: CommonVersionStringSchema,
  modules: t.Optional(
    t.Array(CommonPluginStatsSchema, { description: 'The list of modules installed on the node.' }),
  ),
  ingest: t.Optional(NodesInfoNodeInfoIngestSchema),
  aggregations: t.Optional(
    t.Record(t.String(), NodesInfoNodeInfoAggregationSchema, {
      description: 'Information about available aggregation types.',
    }),
  ),
  search_pipelines: t.Optional(NodesInfoNodeInfoSearchPipelinesSchema),
})

export const NodesReloadSecureSettingsNodeReloadResponseSchema = t.Object({
  name: CommonNameSchema,
})

export const NodesReloadSecureSettingsNodeReloadErrorSchema = t.Intersect([
  NodesReloadSecureSettingsNodeReloadResponseSchema,
  t.Object({ reload_exception: t.Optional(CommonErrorCauseSchema) }),
])

export const NodesReloadSecureSettingsNodeReloadResultSchema = t.Union([
  NodesReloadSecureSettingsNodeReloadResponseSchema,
  NodesReloadSecureSettingsNodeReloadErrorSchema,
])

export const NodesStatsAdaptiveSelectionSchema = t.Object({
  avg_queue_size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The exponentially weighted moving average queue size of search requests on the keyed node.',
    }),
  ),
  avg_response_time: t.Optional(CommonDurationSchema),
  avg_response_time_ns: t.Optional(CommonUnitNanosSchema),
  avg_service_time: t.Optional(CommonDurationSchema),
  avg_service_time_ns: t.Optional(CommonUnitNanosSchema),
  outgoing_searches: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of outstanding search requests to the keyed node from the node these stats are for.',
    }),
  ),
  rank: t.Optional(
    t.String({
      description: 'The rank of this node; used for shard selection when routing search requests.',
    }),
  ),
})

export const NodesStatsBreakerSchema = t.Object({
  estimated_size: t.Optional(CommonHumanReadableByteCountSchema),
  estimated_size_in_bytes: t.Optional(CommonByteCountSchema),
  limit_size: t.Optional(CommonHumanReadableByteCountSchema),
  limit_size_in_bytes: t.Optional(CommonByteCountSchema),
  overhead: t.Optional(
    t.Number({
      format: 'double',
      description:
        'A constant that all estimates for the circuit breaker are multiplied with to calculate a final estimate.',
    }),
  ),
  tripped: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Total number of times the circuit breaker has been triggered and prevented an out of memory error.',
    }),
  ),
})

export const NodesStatsCacheStatsBaseSchema = t.Object({
  size: t.Optional(CommonHumanReadableByteCountSchema),
  size_in_bytes: t.Optional(CommonByteCountSchema),
  evictions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  hit_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  miss_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  item_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsCacheIndicesStatsSchema = t.Intersect([
  NodesStatsCacheStatsBaseSchema,
  t.Object({}),
])

export const NodesStatsCacheShardStatsSchema = t.Intersect([
  NodesStatsCacheStatsBaseSchema,
  t.Object({}),
])

export const NodesStatsCacheStatsSchema = t.Intersect([
  NodesStatsCacheStatsBaseSchema,
  t.Object({
    store_name: t.Optional(t.String()),
    indices: t.Optional(t.Record(t.String(), NodesStatsCacheIndicesStatsSchema)),
    shards: t.Optional(t.Record(t.String(), NodesStatsCacheShardStatsSchema)),
  }),
])

export const NodesStatsCachesStatsSchema = t.Record(t.String(), NodesStatsCacheStatsSchema)

export const NodesStatsCgroupCpuAcctStatsSchema = t.Object({
  control_group: t.Optional(
    t.String({
      description: 'The `cpuacct` control group to which the OpenSearch process belongs.',
    }),
  ),
  usage_nanos: t.Optional(CommonUnitNanosSchema),
})

export const NodesStatsCgroupCpuStatSchema = t.Object({
  number_of_elapsed_periods: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of reporting periods (as specified by `cfs_period_micros`) that have elapsed.',
    }),
  ),
  number_of_times_throttled: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of times all tasks in the same cgroup as the OpenSearch process have been throttled.',
    }),
  ),
  time_throttled_nanos: t.Optional(CommonUnitNanosSchema),
})

export const NodesStatsCgroupCpuStatsSchema = t.Object({
  control_group: t.Optional(
    t.String({ description: 'The `cpu` control group to which the OpenSearch process belongs.' }),
  ),
  cfs_period_micros: t.Optional(CommonUnitMicrosSchema),
  cfs_quota_micros: t.Optional(CommonUnitMicrosSchema),
  stat: t.Optional(NodesStatsCgroupCpuStatSchema),
})

export const NodesStatsCgroupMemoryStatsSchema = t.Object({
  control_group: t.Optional(
    t.String({
      description: 'The `memory` control group to which the OpenSearch process belongs.',
    }),
  ),
  limit_in_bytes: t.Optional(
    t.String({
      description:
        'The maximum amount of user memory (including file cache) allowed for all tasks in the same cgroup as the OpenSearch process.\nThis value can be too big to store in a `long`, so is returned as a string so that the value returned can exactly match what the underlying operating system interface returns.\nAny value that is too large to parse into a `long` almost certainly means no limit has been set for the cgroup.',
    }),
  ),
  usage_in_bytes: t.Optional(
    t.String({
      description:
        'The total current memory usage by processes in the cgroup, in bytes, by all tasks in the same cgroup as the OpenSearch process.\nThis value is stored as a string for consistency with `limit_in_bytes`.',
    }),
  ),
})

export const NodesStatsCgroupStatsSchema = t.Object({
  cpuacct: t.Optional(NodesStatsCgroupCpuAcctStatsSchema),
  cpu: t.Optional(NodesStatsCgroupCpuStatsSchema),
  memory: t.Optional(NodesStatsCgroupMemoryStatsSchema),
})

export const NodesStatsClusterStateOverallStatsSchema = t.Object({
  update_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_time_in_millis: t.Optional(CommonUnitMillisSchema),
  failed_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsClusterStateQueueSchema = t.Object({
  total: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of cluster states in queue.',
    }),
  ),
  pending: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of pending cluster states in queue.',
    }),
  ),
  committed: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of committed cluster states in queue.',
    }),
  ),
})

export const NodesStatsClusterStateStatsSchema = t.Object({
  overall: t.Optional(NodesStatsClusterStateOverallStatsSchema),
})

export const NodesStatsDataPathStatsSchema = t.Object({
  available: t.Optional(CommonHumanReadableByteCountSchema),
  available_in_bytes: t.Optional(CommonByteCountSchema),
  cache_reserved: t.Optional(CommonHumanReadableByteCountSchema),
  cache_reserved_in_bytes: t.Optional(CommonByteCountSchema),
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_in_bytes: t.Optional(CommonByteCountSchema),
  mount: t.Optional(
    t.String({ description: 'Mount point of the file store (for example: `/dev/sda2`).' }),
  ),
  path: t.Optional(t.String({ description: 'Path to the file store.' })),
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_in_bytes: t.Optional(CommonByteCountSchema),
  type: t.Optional(t.String({ description: 'Type of the file store (ex: ext4).' })),
})

export const NodesStatsPublishedClusterStatesSchema = t.Object({
  full_states: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of published cluster states.',
    }),
  ),
  incompatible_diffs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of incompatible differences between published cluster states.',
    }),
  ),
  compatible_diffs: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of compatible differences between published cluster states.',
    }),
  ),
})

export const NodesStatsDiscoverySchema = t.Object({
  cluster_state_queue: t.Optional(NodesStatsClusterStateQueueSchema),
  cluster_state_stats: t.Optional(NodesStatsClusterStateStatsSchema),
  published_cluster_states: t.Optional(NodesStatsPublishedClusterStatesSchema),
})

export const NodesStatsMemoryStatsBaseSchema = t.Object({
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_in_bytes: t.Optional(CommonByteCountSchema),
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_in_bytes: t.Optional(CommonByteCountSchema),
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_in_bytes: t.Optional(CommonByteCountSchema),
})

export const NodesStatsExtendedMemoryStatsSchema = t.Intersect([
  NodesStatsMemoryStatsBaseSchema,
  t.Object({
    free_percent: t.Optional(CommonPercentageNumberSchema),
    used_percent: t.Optional(CommonPercentageNumberSchema),
  }),
])

export const NodesStatsFileSystemTotalSchema = t.Object({
  available: t.Optional(CommonHumanReadableByteCountSchema),
  available_in_bytes: t.Optional(CommonByteCountSchema),
  free: t.Optional(CommonHumanReadableByteCountSchema),
  free_in_bytes: t.Optional(CommonByteCountSchema),
  total: t.Optional(CommonHumanReadableByteCountSchema),
  total_in_bytes: t.Optional(CommonByteCountSchema),
  cache_reserved: t.Optional(CommonHumanReadableByteCountSchema),
  cache_reserved_in_bytes: t.Optional(CommonByteCountSchema),
})

export const NodesStatsIoStatDeviceSchema = t.Object({
  device_name: t.Optional(t.String({ description: 'The Linux device name.' })),
  operations: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of read and write operations for the device completed since starting OpenSearch.',
    }),
  ),
  read_kilobytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of kilobytes read for the device since starting OpenSearch.',
    }),
  ),
  read_operations: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of read operations for the device completed since starting OpenSearch.',
    }),
  ),
  write_kilobytes: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of kilobytes written for the device since starting OpenSearch.',
    }),
  ),
  write_operations: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of write operations for the device completed since starting OpenSearch.',
    }),
  ),
  read_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  write_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  queue_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  io_time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsIoStatsSchema = t.Object({
  devices: t.Optional(
    t.Array(NodesStatsIoStatDeviceSchema, {
      description:
        'Array of disk metrics for each device that is backing an OpenSearch data path.\nThese disk metrics are probed periodically and averages between the last probe and the current probe are computed.',
    }),
  ),
  total: t.Optional(NodesStatsIoStatDeviceSchema),
})

export const NodesStatsFileSystemSchema = t.Object({
  data: t.Optional(
    t.Array(NodesStatsDataPathStatsSchema, { description: 'List of all file stores.' }),
  ),
  timestamp: t.Optional(CommonUnitMillisSchema),
  total: t.Optional(NodesStatsFileSystemTotalSchema),
  io_stats: t.Optional(NodesStatsIoStatsSchema),
})

export const NodesStatsGarbageCollectorTotalSchema = t.Object({
  collection_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of JVM garbage collectors that collect objects.',
    }),
  ),
  collection_time: t.Optional(CommonDurationSchema),
  collection_time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsGarbageCollectorSchema = t.Object({
  collectors: t.Optional(
    t.Record(t.String(), NodesStatsGarbageCollectorTotalSchema, {
      description: 'Contains statistics about JVM garbage collectors for the node.',
    }),
  ),
})

export const NodesStatsHttpSchema = t.Object({
  current_open: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Current number of open HTTP connections for the node.',
    }),
  ),
  total_opened: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of HTTP connections opened for the node.',
    }),
  ),
})

export const NodesStatsPressureMemorySchema = t.Object({
  all: t.Optional(CommonHumanReadableByteCountSchema),
  all_in_bytes: t.Optional(CommonByteCountSchema),
  combined_coordinating_and_primary: t.Optional(CommonHumanReadableByteCountSchema),
  combined_coordinating_and_primary_in_bytes: t.Optional(CommonByteCountSchema),
  coordinating: t.Optional(CommonHumanReadableByteCountSchema),
  coordinating_in_bytes: t.Optional(CommonByteCountSchema),
  primary: t.Optional(CommonHumanReadableByteCountSchema),
  primary_in_bytes: t.Optional(CommonByteCountSchema),
  replica: t.Optional(CommonHumanReadableByteCountSchema),
  replica_in_bytes: t.Optional(CommonByteCountSchema),
  coordinating_rejections: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of indexing requests rejected in the coordinating stage.',
    }),
  ),
  primary_rejections: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of indexing requests rejected in the primary stage.',
    }),
  ),
  replica_rejections: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of indexing requests rejected in the replica stage.',
    }),
  ),
})

export const NodesStatsIndexingPressureMemorySchema = t.Object({
  limit: t.Optional(CommonHumanReadableByteCountSchema),
  limit_in_bytes: t.Optional(CommonByteCountSchema),
  current: t.Optional(NodesStatsPressureMemorySchema),
  total: t.Optional(NodesStatsPressureMemorySchema),
})

export const NodesStatsIndexingPressureSchema = t.Object({
  memory: t.Optional(NodesStatsIndexingPressureMemorySchema),
})

export const NodesStatsIndexMetricSchema = t.UnionEnum(
  [
    '_all',
    'completion',
    'docs',
    'fielddata',
    'flush',
    'get',
    'indexing',
    'merge',
    'query_cache',
    'recovery',
    'refresh',
    'request_cache',
    'search',
    'segments',
    'store',
    'suggest',
    'translog',
    'warmer',
  ],
  { default: undefined },
)

export const NodesStatsProcessorSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of documents transformed by the processor.',
    }),
  ),
  current: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of documents currently being transformed by the processor.',
    }),
  ),
  failed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of failed operations for the processor.',
    }),
  ),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsKeyedProcessorSchema = t.Object({
  stats: t.Optional(NodesStatsProcessorSchema),
  type: t.Optional(t.String()),
})

export const NodesStatsIngestTotalSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of documents ingested during the lifetime of this node.',
    }),
  ),
  current: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of documents currently being ingested.',
    }),
  ),
  failed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of failed ingest operations during the lifetime of this node.',
    }),
  ),
  processors: t.Optional(
    t.Array(t.Record(t.String(), NodesStatsKeyedProcessorSchema), {
      description: 'Total number of ingest processors.',
    }),
  ),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsIngestSchema = t.Object({
  pipelines: t.Optional(
    t.Record(t.String(), NodesStatsIngestTotalSchema, {
      description: 'Contains statistics about ingest pipelines for the node.',
    }),
  ),
  total: t.Optional(NodesStatsIngestTotalSchema),
})

export const NodesStatsNodeBufferPoolSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of buffer pools.',
    }),
  ),
  total_capacity: t.Optional(CommonHumanReadableByteCountSchema),
  total_capacity_in_bytes: t.Optional(CommonByteCountSchema),
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_in_bytes: t.Optional(CommonByteCountSchema),
})

export const NodesStatsJvmClassesSchema = t.Object({
  current_loaded_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of classes currently loaded by JVM.',
    }),
  ),
  total_loaded_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of classes loaded since the JVM started.',
    }),
  ),
  total_unloaded_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of classes unloaded since the JVM started.',
    }),
  ),
})

export const NodesStatsLastGcStatsSchema = t.Object({
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_in_bytes: t.Optional(CommonByteCountSchema),
  max: t.Optional(CommonHumanReadableByteCountSchema),
  max_in_bytes: t.Optional(CommonByteCountSchema),
  usage_percent: t.Optional(CommonPercentageNumberSchema),
})

export const NodesStatsPoolSchema = t.Object({
  used: t.Optional(CommonHumanReadableByteCountSchema),
  used_in_bytes: t.Optional(CommonByteCountSchema),
  max: t.Optional(CommonHumanReadableByteCountSchema),
  max_in_bytes: t.Optional(CommonByteCountSchema),
  peak_used: t.Optional(CommonHumanReadableByteCountSchema),
  peak_used_in_bytes: t.Optional(CommonByteCountSchema),
  peak_max: t.Optional(CommonHumanReadableByteCountSchema),
  peak_max_in_bytes: t.Optional(CommonByteCountSchema),
  last_gc_stats: t.Optional(NodesStatsLastGcStatsSchema),
})

export const NodesStatsJvmMemoryStatsSchema = t.Object({
  heap_used: t.Optional(CommonHumanReadableByteCountSchema),
  heap_used_in_bytes: t.Optional(CommonByteCountSchema),
  heap_used_percent: t.Optional(CommonPercentageNumberSchema),
  heap_committed: t.Optional(CommonHumanReadableByteCountSchema),
  heap_committed_in_bytes: t.Optional(CommonByteCountSchema),
  heap_max: t.Optional(CommonHumanReadableByteCountSchema),
  heap_max_in_bytes: t.Optional(CommonByteCountSchema),
  non_heap_used: t.Optional(CommonHumanReadableByteCountSchema),
  non_heap_used_in_bytes: t.Optional(CommonByteCountSchema),
  non_heap_committed: t.Optional(CommonHumanReadableByteCountSchema),
  non_heap_committed_in_bytes: t.Optional(CommonByteCountSchema),
  pools: t.Optional(
    t.Record(t.String(), NodesStatsPoolSchema, {
      description: 'Contains statistics about heap memory usage for the node.',
    }),
  ),
})

export const NodesStatsJvmThreadsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of active threads in use by JVM.',
    }),
  ),
  peak_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Highest number of threads used by JVM.',
    }),
  ),
})

export const NodesStatsJvmSchema = t.Object({
  buffer_pools: t.Optional(
    t.Record(t.String(), NodesStatsNodeBufferPoolSchema, {
      description: 'Contains statistics about JVM buffer pools for the node.',
    }),
  ),
  classes: t.Optional(NodesStatsJvmClassesSchema),
  gc: t.Optional(NodesStatsGarbageCollectorSchema),
  mem: t.Optional(NodesStatsJvmMemoryStatsSchema),
  threads: t.Optional(NodesStatsJvmThreadsSchema),
  timestamp: t.Optional(CommonUnitMillisSchema),
  uptime: t.Optional(CommonDurationSchema),
  uptime_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsMemoryStatsSchema = t.Intersect([
  NodesStatsMemoryStatsBaseSchema,
  t.Object({}),
])

export const NodesStatsMetricSchema = t.UnionEnum(
  [
    '_all',
    'adaptive_selection',
    'admission_control',
    'breaker',
    'caches',
    'cluster_manager_throttling',
    'discovery',
    'file_cache',
    'fs',
    'http',
    'indexing_pressure',
    'indices',
    'ingest',
    'jvm',
    'os',
    'process',
    'repositories',
    'resource_usage_stats',
    'script',
    'script_cache',
    'search_backpressure',
    'search_pipeline',
    'segment_replication_backpressure',
    'shard_indexing_pressure',
    'task_cancellation',
    'thread_pool',
    'transport',
    'weighted_routing',
  ],
  { default: undefined },
)

export const NodesStatsNodeIndexShardStatsSchema = t.Intersect([
  IndicesStatsIndexShardStatsBaseSchema,
  t.Object({}),
])

export const NodesStatsNodeIndicesStatsSchema = t.Intersect([
  IndicesStatsIndexStatsBaseSchema,
  t.Object({
    indices: t.Optional(t.Record(t.String(), IndicesStatsIndexStatsSchema)),
    shards: t.Optional(
      t.Record(
        t.String(),
        t.Array(
          t.Record(t.String(), NodesStatsNodeIndexShardStatsSchema, {
            minProperties: 1,
            maxProperties: 1,
          }),
        ),
      ),
    ),
  }),
])

export const NodesStatsOperatingSystemCpuStatsSchema = t.Object({
  percent: t.Optional(CommonPercentageNumberSchema),
  load_average: t.Optional(t.Record(t.String(), t.Number({ format: 'double' }))),
})

export const NodesStatsOperatingSystemSchema = t.Object({
  cpu: t.Optional(NodesStatsOperatingSystemCpuStatsSchema),
  mem: t.Optional(NodesStatsExtendedMemoryStatsSchema),
  swap: t.Optional(NodesStatsMemoryStatsSchema),
  cgroup: t.Optional(NodesStatsCgroupStatsSchema),
  timestamp: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsProcessCpuStatsSchema = t.Object({
  percent: CommonPercentageNumberSchema,
  total: t.Optional(CommonDurationSchema),
  total_in_millis: CommonUnitMillisSchema,
})

export const NodesStatsProcessMemoryStatsSchema = t.Object({
  total_virtual: t.Optional(CommonHumanReadableByteCountSchema),
  total_virtual_in_bytes: t.Optional(CommonByteCountSchema),
})

export const NodesStatsProcessSchema = t.Object({
  cpu: t.Optional(NodesStatsProcessCpuStatsSchema),
  mem: t.Optional(NodesStatsProcessMemoryStatsSchema),
  open_file_descriptors: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of opened file descriptors associated with the current or `-1` if not supported.',
    }),
  ),
  max_file_descriptors: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Maximum number of file descriptors allowed on the system, or `-1` if not supported.',
    }),
  ),
  timestamp: t.Optional(CommonUnitMillisSchema),
})

export const NodesStatsRemoteStoreStatsSchema = t.Object({
  last_successful_fetch_of_pinned_timestamps: t.Optional(CommonUnitSecondsSchema),
})

export const NodesStatsRepositoryStatsSnapshotSchema = t.Object(
  {
    repository_name: t.Optional(t.String({ description: 'The name of the repository.' })),
    repository_type: t.Optional(t.String({ description: 'The type of the repository.' })),
    repository_location: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'The location configuration of the repository.',
      }),
    ),
    request_counts: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The count of requests by operation type (when detailed mode is disabled).',
      }),
    ),
    request_success_total: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The count of successful requests by operation type (when detailed mode is enabled).',
      }),
    ),
    request_failures_total: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The count of failed requests by operation type (when detailed mode is enabled).',
      }),
    ),
    request_time_in_millis: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'The total request time in milliseconds by operation type (when detailed mode is enabled).',
      }),
    ),
    request_retry_count_total: t.Optional(
      t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The total retry count by operation type (when detailed mode is enabled).',
      }),
    ),
  },
  { description: 'Statistics snapshot about a repository.' },
)

export const NodesStatsScriptStatsBaseSchema = t.Object({
  cache_evictions: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Total number of times the script cache has evicted old data.',
  }),
  compilations: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Total number of inline script compilations performed by the node.',
  }),
  compilation_limit_triggered: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Total number of times the script compilation circuit breaker has limited inline script compilations.',
  }),
})

export const NodesStatsScriptStatsSchema = t.Intersect([
  NodesStatsScriptStatsBaseSchema,
  t.Object({}),
])

export const NodesStatsScriptContextStatsSchema = t.Intersect([
  NodesStatsScriptStatsBaseSchema,
  t.Object({ context: t.String() }),
])

export const NodesStatsScriptCacheStatsSchema = t.Object({
  sum: NodesStatsScriptStatsSchema,
  contexts: t.Optional(t.Array(NodesStatsScriptContextStatsSchema)),
})

export const NodesStatsTransportUsageStatsSchema = t.Object({
  rejection_count: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
})

export const NodesStatsUsageStatsSchema = t.Object({
  transport: t.Optional(NodesStatsTransportUsageStatsSchema),
})

export const NodesStatsShardAdmissionControlStatsSchema = t.Object({
  global_io_usage: t.Optional(NodesStatsUsageStatsSchema),
  global_cpu_usage: t.Optional(NodesStatsUsageStatsSchema),
})

export const NodesStatsShardClusterManagerThrottlingStatsDetailSchema = t.Object({
  total_throttled_tasks: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  throttled_tasks_per_task_type: t.Record(
    t.String(),
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
})

export const NodesStatsShardClusterManagerThrottlingStatsSchema = t.Object({
  stats: t.Optional(NodesStatsShardClusterManagerThrottlingStatsDetailSchema),
})

export const NodesStatsShardIndexingPressurePerShardIndexingStatsSchema = t.Object({
  coordinating_time_in_millis: CommonUnitMillisSchema,
  coordinating_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  primary_time_in_millis: CommonUnitMillisSchema,
  primary_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  replica_time_in_millis: CommonUnitMillisSchema,
  replica_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const NodesStatsShardIndexingPressurePerShardLastSuccessfulTimestampSchema = t.Object({
  coordinating_last_successful_request_timestamp_in_millis: CommonUnitMillisSchema,
  primary_last_successful_request_timestamp_in_millis: CommonUnitMillisSchema,
  replica_last_successful_request_timestamp_in_millis: CommonUnitMillisSchema,
})

export const NodesStatsShardIndexingPressurePerShardMemoryAllocationCurrentStatsSchema = t.Object({
  current_coordinating_and_primary_bytes: CommonByteCountSchema,
  current_replica_bytes: CommonByteCountSchema,
})

export const NodesStatsShardIndexingPressurePerShardMemoryAllocationLimitStatsSchema = t.Object({
  current_coordinating_and_primary_limits_in_bytes: CommonByteCountSchema,
  current_replica_limits_in_bytes: CommonByteCountSchema,
})

export const NodesStatsShardIndexingPressurePerShardMemoryAllocationStatsSchema = t.Object({
  current: NodesStatsShardIndexingPressurePerShardMemoryAllocationCurrentStatsSchema,
  limit: NodesStatsShardIndexingPressurePerShardMemoryAllocationLimitStatsSchema,
})

export const NodesStatsShardIndexingPressurePerShardMemoryStatsDetailsSchema = t.Object({
  coordinating: t.Optional(CommonHumanReadableByteCountSchema),
  coordinating_in_bytes: CommonByteCountSchema,
  primary: t.Optional(CommonHumanReadableByteCountSchema),
  primary_in_bytes: CommonByteCountSchema,
  replica: t.Optional(CommonHumanReadableByteCountSchema),
  replica_in_bytes: CommonByteCountSchema,
})

export const NodesStatsShardIndexingPressurePerShardMemoryStatsSchema = t.Object({
  current: NodesStatsShardIndexingPressurePerShardMemoryStatsDetailsSchema,
  total: NodesStatsShardIndexingPressurePerShardMemoryStatsDetailsSchema,
})

export const NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema = t.Object({
  node_limits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  no_successful_request_limits: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  throughput_degradation_limits: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
})

export const NodesStatsShardIndexingPressurePerShardRejectionCoordinatingStatsSchema = t.Object({
  coordinating_rejections: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  breakup: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
  breakup_shadow_mode: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
})

export const NodesStatsShardIndexingPressurePerShardRejectionPrimaryStatsSchema = t.Object({
  primary_rejections: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  breakup: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
  breakup_shadow_mode: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
})

export const NodesStatsShardIndexingPressurePerShardRejectionReplicaStatsSchema = t.Object({
  replica_rejections: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  breakup: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
  breakup_shadow_mode: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
})

export const NodesStatsShardIndexingPressurePerShardRejectionStatsSchema = t.Object({
  coordinating: NodesStatsShardIndexingPressurePerShardRejectionCoordinatingStatsSchema,
  primary: NodesStatsShardIndexingPressurePerShardRejectionPrimaryStatsSchema,
  replica: NodesStatsShardIndexingPressurePerShardRejectionReplicaStatsSchema,
})

export const NodesStatsShardIndexingPressurePerShardStatsSchema = t.Object({
  memory: NodesStatsShardIndexingPressurePerShardMemoryStatsSchema,
  rejection: NodesStatsShardIndexingPressurePerShardRejectionStatsSchema,
  last_successful_timestamp: NodesStatsShardIndexingPressurePerShardLastSuccessfulTimestampSchema,
  indexing: NodesStatsShardIndexingPressurePerShardIndexingStatsSchema,
  memory_allocation: NodesStatsShardIndexingPressurePerShardMemoryAllocationStatsSchema,
})

export const NodesStatsShardIndexingPressureStatsSchema = t.Object({
  stats: t.Optional(t.Record(t.String(), NodesStatsShardIndexingPressurePerShardStatsSchema)),
  enabled: t.Optional(t.Boolean()),
  enforced: t.Optional(t.Boolean()),
  total_rejections_breakup: t.Optional(NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema),
  total_rejections_breakup_shadow_mode: t.Optional(
    NodesStatsShardIndexingPressureRejectionsBreakupStatsSchema,
  ),
})

export const NodesStatsShardRepositoriesStatsSchema = t.Array(
  NodesStatsRepositoryStatsSnapshotSchema,
)

export const NodesStatsShardResourceUsageStatsIoUsageStatsSchema = t.Object({
  max_io_utilization_percent: t.Optional(CommonPercentageStringSchema),
})

export const NodesStatsShardResourceUsageStatsDetailSchema = t.Object({
  timestamp: t.Optional(CommonUnitMillisSchema),
  cpu_utilization_percent: t.Optional(CommonPercentageStringSchema),
  memory_utilization_percent: t.Optional(CommonPercentageStringSchema),
  io_usage_stats: t.Optional(NodesStatsShardResourceUsageStatsIoUsageStatsSchema),
})

export const NodesStatsShardResourceUsageStatsSchema = t.Record(
  t.String(),
  NodesStatsShardResourceUsageStatsDetailSchema,
)

export const NodesStatsShardSearchBackpressureModeSchema = t.UnionEnum(
  ['disabled', 'enforced', 'monitor_only'],
  { default: undefined },
)

export const NodesStatsShardSearchBackpressureTaskResourceTrackerHeapUsageTrackerStatsSchema =
  t.Object({
    cancellation_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current_max: t.Optional(CommonHumanReadableByteCountSchema),
    current_max_bytes: t.Optional(CommonByteCountSchema),
    current_avg: t.Optional(CommonHumanReadableByteCountSchema),
    current_avg_bytes: t.Optional(CommonByteCountSchema),
    rolling_avg: t.Optional(CommonHumanReadableByteCountSchema),
    rolling_avg_bytes: t.Optional(CommonByteCountSchema),
  })

export const NodesStatsShardSearchBackpressureTaskResourceTrackerElapsedTimeTrackerStatsSchema =
  t.Object({
    cancellation_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current_max: t.Optional(CommonDurationSchema),
    current_max_millis: t.Optional(CommonUnitMillisSchema),
    current_avg: t.Optional(CommonDurationSchema),
    current_avg_millis: t.Optional(CommonUnitMillisSchema),
  })

export const NodesStatsShardSearchBackpressureTaskResourceTrackerCpuUsageTrackerStatsSchema =
  t.Object({
    cancellation_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current_max: t.Optional(CommonDurationSchema),
    current_max_millis: t.Optional(CommonUnitMillisSchema),
    current_avg: t.Optional(CommonDurationSchema),
    current_avg_millis: t.Optional(CommonUnitMillisSchema),
  })

export const NodesStatsShardSearchBackpressureTaskResourceTrackerStatsSchema = t.Object({
  heap_usage_tracker: t.Optional(
    NodesStatsShardSearchBackpressureTaskResourceTrackerHeapUsageTrackerStatsSchema,
  ),
  elapsed_time_tracker: t.Optional(
    NodesStatsShardSearchBackpressureTaskResourceTrackerElapsedTimeTrackerStatsSchema,
  ),
  cpu_usage_tracker: t.Optional(
    NodesStatsShardSearchBackpressureTaskResourceTrackerCpuUsageTrackerStatsSchema,
  ),
})

export const NodesStatsShardSearchBackpressureTaskCancellationStatsSchema = t.Object({
  cancellation_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  cancellation_limit_reached_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
  cancelled_task_percentage: t.Optional(CommonPercentageNumberSchema),
  current_cancellation_eligible_tasks_count: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ),
})

export const NodesStatsShardSearchBackpressureTaskStatsSchema = t.Object({
  resource_tracker_stats: t.Optional(
    NodesStatsShardSearchBackpressureTaskResourceTrackerStatsSchema,
  ),
  cancellation_stats: t.Optional(NodesStatsShardSearchBackpressureTaskCancellationStatsSchema),
  completion_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsShardSearchBackpressureStatsSchema = t.Object({
  search_task: t.Optional(NodesStatsShardSearchBackpressureTaskStatsSchema),
  search_shard_task: t.Optional(NodesStatsShardSearchBackpressureTaskStatsSchema),
  mode: t.Optional(NodesStatsShardSearchBackpressureModeSchema),
})

export const NodesStatsShardSearchPipelineOperationStatsSchema = t.Object({
  count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: t.Optional(CommonUnitMillisSchema),
  current: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  failed: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsShardSearchPipelinePerPipelineProcessorStatsSchema = t.Object({
  type: t.Optional(t.String()),
  stats: t.Optional(NodesStatsShardSearchPipelineOperationStatsSchema),
})

export const NodesStatsShardSearchPipelinePerPipelineStatsSchema = t.Object({
  request: t.Optional(NodesStatsShardSearchPipelineOperationStatsSchema),
  response: t.Optional(NodesStatsShardSearchPipelineOperationStatsSchema),
  request_processors: t.Optional(
    t.Array(NodesStatsShardSearchPipelinePerPipelineProcessorStatsSchema),
  ),
  response_processors: t.Optional(
    t.Array(
      t.Record(t.String(), NodesStatsShardSearchPipelinePerPipelineProcessorStatsSchema, {
        minProperties: 1,
        maxProperties: 1,
      }),
    ),
  ),
})

export const NodesStatsShardSearchPipelineStatsSchema = t.Object({
  total_request: t.Optional(NodesStatsShardSearchPipelineOperationStatsSchema),
  total_response: t.Optional(NodesStatsShardSearchPipelineOperationStatsSchema),
  pipelines: t.Optional(t.Record(t.String(), NodesStatsShardSearchPipelinePerPipelineStatsSchema)),
})

export const NodesStatsShardSegmentReplicationBackpressureStatsSchema = t.Object({
  total_rejected_requests: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsShardTaskCancellationStatsDetailSchema = t.Object({
  current_count_post_cancel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_count_post_cancel: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const NodesStatsShardTaskCancellationStatsSchema = t.Object({
  search_shard_task: t.Optional(NodesStatsShardTaskCancellationStatsDetailSchema),
  search_task: t.Optional(NodesStatsShardTaskCancellationStatsDetailSchema),
})

export const NodesStatsShardWeightedRoutingStatsDetailSchema = t.Object({
  fail_open_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const NodesStatsShardWeightedRoutingStatsSchema = t.Object({
  stats: t.Optional(NodesStatsShardWeightedRoutingStatsDetailSchema),
})

export const NodesStatsThreadCountSchema = t.Object({
  active: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of active threads in the thread pool.',
    }),
  ),
  completed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of tasks completed by the thread pool executor.',
    }),
  ),
  largest: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Highest number of active threads in the thread pool.',
    }),
  ),
  queue: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of tasks in queue for the thread pool.',
    }),
  ),
  rejected: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of tasks rejected by the thread pool executor.',
    }),
  ),
  threads: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of threads in the thread pool.',
    }),
  ),
  total_wait_time: t.Optional(CommonDurationSchema),
  total_wait_time_in_nanos: t.Optional(CommonUnitNanosSchema),
})

export const NodesStatsTransportSchema = t.Object({
  rx_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Total number of RX (receive) packets received by the node during internal cluster communication.',
    }),
  ),
  rx_size: t.Optional(CommonHumanReadableByteCountSchema),
  rx_size_in_bytes: t.Optional(CommonByteCountSchema),
  server_open: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Current number of inbound TCP connections used for internal communication between nodes.',
    }),
  ),
  tx_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Total number of TX (transmit) packets sent by the node during internal cluster communication.',
    }),
  ),
  tx_size: t.Optional(CommonHumanReadableByteCountSchema),
  tx_size_in_bytes: t.Optional(CommonByteCountSchema),
  total_outbound_connections: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The cumulative number of outbound transport connections that this node has opened since it started.\nEach transport connection may comprise multiple TCP connections but is only counted once in this statistic.\nTransport connections are typically long-lived so this statistic should remain constant in a stable cluster.',
    }),
  ),
})

export const NodesStatsStatsSchema = t.Object({
  adaptive_selection: t.Optional(
    t.Record(t.String(), NodesStatsAdaptiveSelectionSchema, {
      description: 'Statistics about adaptive replica selection.',
    }),
  ),
  breakers: t.Optional(
    t.Record(t.String(), NodesStatsBreakerSchema, {
      description: 'Statistics about the field data circuit breaker.',
    }),
  ),
  fs: t.Optional(NodesStatsFileSystemSchema),
  host: t.Optional(CommonHostSchema),
  http: t.Optional(NodesStatsHttpSchema),
  ingest: t.Optional(NodesStatsIngestSchema),
  ip: t.Optional(
    t.Union([CommonIpSchema, t.Array(CommonIpSchema)], {
      description: 'IP address and port for the node.',
    }),
  ),
  jvm: t.Optional(NodesStatsJvmSchema),
  name: t.Optional(CommonNameSchema),
  os: t.Optional(NodesStatsOperatingSystemSchema),
  process: t.Optional(NodesStatsProcessSchema),
  roles: t.Optional(CommonNodeRolesSchema),
  script: t.Optional(NodesStatsScriptStatsSchema),
  script_cache: t.Optional(NodesStatsScriptCacheStatsSchema),
  thread_pool: t.Optional(
    t.Record(t.String(), NodesStatsThreadCountSchema, {
      description:
        'Statistics about each thread pool, including current size, queue and rejected tasks.',
    }),
  ),
  timestamp: t.Optional(CommonUnitMillisSchema),
  transport: t.Optional(NodesStatsTransportSchema),
  transport_address: t.Optional(CommonTransportAddressSchema),
  attributes: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Contains a list of attributes for the node.',
    }),
  ),
  discovery: t.Optional(NodesStatsDiscoverySchema),
  indexing_pressure: t.Optional(NodesStatsIndexingPressureSchema),
  indices: t.Optional(NodesStatsNodeIndicesStatsSchema),
  shard_indexing_pressure: t.Optional(NodesStatsShardIndexingPressureStatsSchema),
  search_backpressure: t.Optional(NodesStatsShardSearchBackpressureStatsSchema),
  cluster_manager_throttling: t.Optional(NodesStatsShardClusterManagerThrottlingStatsSchema),
  weighted_routing: t.Optional(NodesStatsShardWeightedRoutingStatsSchema),
  task_cancellation: t.Optional(NodesStatsShardTaskCancellationStatsSchema),
  resource_usage_stats: t.Optional(NodesStatsShardResourceUsageStatsSchema),
  search_pipeline: t.Optional(NodesStatsShardSearchPipelineStatsSchema),
  segment_replication_backpressure: t.Optional(
    NodesStatsShardSegmentReplicationBackpressureStatsSchema,
  ),
  remote_store: t.Optional(NodesStatsRemoteStoreStatsSchema),
  repositories: t.Optional(NodesStatsShardRepositoriesStatsSchema),
  admission_control: t.Optional(NodesStatsShardAdmissionControlStatsSchema),
  caches: t.Optional(NodesStatsCachesStatsSchema),
})

export const NodesUsageMetricSchema = t.UnionEnum(['_all', 'aggregations', 'rest_actions'], {
  default: undefined,
})

export const NodesUsageNodeUsageSchema = t.Object({
  rest_actions: t.Optional(
    t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ),
  since: CommonUnitMillisSchema,
  timestamp: CommonUnitMillisSchema,
  aggregations: t.Optional(t.Object({})),
})

export const NotificationsCommonChimeSchema = t.Object({ url: t.String() })

export const NotificationsCommonRestStatusSchema = t.UnionEnum(
  [
    'ACCEPTED',
    'CREATED',
    'MULTI_STATUS',
    'NON_AUTHORITATIVE_INFORMATION',
    'NO_CONTENT',
    'OK',
    'PARTIAL_CONTENT',
    'RESET_CONTENT',
  ],
  { default: undefined },
)

export const NotificationsCommonDeleteResponseListSchema = t.Record(
  t.String(),
  NotificationsCommonRestStatusSchema,
)

export const NotificationsCommonDeleteConfigsResponseSchema = t.Object({
  delete_response_list: t.Optional(NotificationsCommonDeleteResponseListSchema),
})

export const NotificationsCommonDeliveryStatusSchema = t.Object({
  status_code: t.Optional(t.String()),
  status_text: t.Optional(t.String()),
})

export const NotificationsCommonRecipientListItemSchema = t.Object({
  recipient: t.Optional(t.String()),
})

export const NotificationsCommonEmailSchema = t.Object({
  email_account_id: t.String(),
  recipient_list: t.Optional(t.Array(NotificationsCommonRecipientListItemSchema)),
})

export const NotificationsCommonEmailEncryptionMethodSchema = t.UnionEnum(
  ['none', 'ssl', 'start_tls'],
  { default: undefined },
)

export const NotificationsCommonEmailGroupSchema = t.Object({
  recipient_list: t.Array(NotificationsCommonRecipientListItemSchema),
  email_group_id_list: t.Optional(t.Array(t.String())),
})

export const NotificationsCommonEmailRecipientStatusSchema = t.Object({
  recipient: t.Optional(t.String()),
  delivery_status: t.Optional(NotificationsCommonDeliveryStatusSchema),
})

export const NotificationsCommonSeverityTypeSchema = t.UnionEnum(['critical', 'high', 'info'], {
  default: undefined,
})

export const NotificationsCommonEventSourceSchema = t.Object({
  title: t.Optional(t.String()),
  reference_id: t.Optional(t.String()),
  severity: t.Optional(NotificationsCommonSeverityTypeSchema),
  tags: t.Optional(t.Array(t.String())),
})

export const NotificationsCommonNotificationConfigTypeSchema = t.UnionEnum(
  [
    'chime',
    'email',
    'email_group',
    'microsoft_teams',
    'ses_account',
    'slack',
    'smtp_account',
    'sns',
    'webhook',
  ],
  { description: 'Type of notification configuration.', default: undefined },
)

export const NotificationsCommonEventStatusSchema = t.Object({
  config_id: t.Optional(t.String()),
  config_name: t.Optional(t.String()),
  config_type: t.Optional(NotificationsCommonNotificationConfigTypeSchema),
  email_recipient_status: t.Optional(t.Array(NotificationsCommonEmailRecipientStatusSchema)),
  delivery_status: t.Optional(NotificationsCommonDeliveryStatusSchema),
})

export const NotificationsCommonTotalHitRelationSchema = t.UnionEnum(['eq', 'gte'], {
  default: undefined,
})

export const NotificationsCommonSnsItemSchema = t.Object({
  topic_arn: t.String(),
  role_arn: t.Optional(t.String()),
})

export const NotificationsCommonSlackItemSchema = t.Object({ url: t.String() })

export const NotificationsCommonHttpMethodTypeSchema = t.UnionEnum(['PATCH', 'POST', 'PUT'], {
  default: undefined,
})

export const NotificationsCommonHeaderParamsMapSchema = t.Record(
  t.String(),
  t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
)

export const NotificationsCommonWebhookSchema = t.Object({
  url: t.String(),
  method: t.Optional(NotificationsCommonHttpMethodTypeSchema),
  header_params: t.Optional(NotificationsCommonHeaderParamsMapSchema),
})

export const NotificationsCommonSmtpAccountSchema = t.Object({
  host: t.String(),
  port: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  method: NotificationsCommonEmailEncryptionMethodSchema,
  from_address: t.String(),
})

export const NotificationsCommonSesAccountSchema = t.Object({
  region: t.String(),
  role_arn: t.Optional(t.String()),
  from_address: t.String(),
})

export const NotificationsCommonMicrosoftTeamsItemSchema = t.Object({ url: t.String() })

export const NotificationsCommonNotificationsConfigItemSchema = t.Object({
  name: t.String(),
  description: t.Optional(t.String()),
  config_type: NotificationsCommonNotificationConfigTypeSchema,
  is_enabled: t.Optional(t.Boolean()),
  sns: t.Optional(NotificationsCommonSnsItemSchema),
  slack: t.Optional(NotificationsCommonSlackItemSchema),
  chime: t.Optional(NotificationsCommonChimeSchema),
  webhook: t.Optional(NotificationsCommonWebhookSchema),
  smtp_account: t.Optional(NotificationsCommonSmtpAccountSchema),
  ses_account: t.Optional(NotificationsCommonSesAccountSchema),
  email_group: t.Optional(NotificationsCommonEmailGroupSchema),
  email: t.Optional(NotificationsCommonEmailSchema),
  microsoft_teams: t.Optional(NotificationsCommonMicrosoftTeamsItemSchema),
})

export const NotificationsCommonNotificationsConfigsOutputItemSchema = t.Object({
  config_id: t.Optional(t.String()),
  last_updated_time_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_time_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  config: t.Optional(NotificationsCommonNotificationsConfigItemSchema),
})

export const NotificationsCommonGetConfigsResponseSchema = t.Object({
  start_index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_hits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_hit_relation: t.Optional(NotificationsCommonTotalHitRelationSchema),
  config_list: t.Optional(
    t.Array(NotificationsCommonNotificationsConfigsOutputItemSchema, { maxItems: 1 }),
  ),
})

export const NotificationsCommonNotificationChannelSchema = t.Object({
  config_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  config_type: t.Optional(NotificationsCommonNotificationConfigTypeSchema),
  is_enabled: t.Optional(t.Boolean()),
})

export const NotificationsCommonNotificationsConfigSchema = t.Object({
  config_id: t.Optional(t.String()),
  config: NotificationsCommonNotificationsConfigItemSchema,
})

export const NotificationsCommonNotificationsPluginFeaturesMapSchema = t.Record(
  t.String(),
  t.String(),
)

export const ObservabilityCommonVisualizationSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier of the visualization.' }),
    savedVisualizationId: t.String({ description: 'The identifier of the saved visualization.' }),
    x: t.Integer({
      maximum: 9007199254740991,
      description: 'The x-coordinate position of the visualization.',
    }),
    y: t.Integer({
      maximum: 9007199254740991,
      description: 'The y-coordinate position of the visualization.',
    }),
    w: t.Integer({ maximum: 9007199254740991, description: 'The width of the visualization.' }),
    h: t.Integer({ maximum: 9007199254740991, description: 'The height of the visualization.' }),
  },
  { description: 'The configuration for a single visualization.' },
)

export const ObservabilityCommonTimeRangeSchema = t.Object(
  {
    to: t.String({ description: 'The end time of the range.' }),
    from: t.String({ description: 'The start time of the range.' }),
  },
  { description: 'The time range configuration for queries and visualizations.' },
)

export const ObservabilityCommonQueryFilterSchema = t.Object(
  {
    query: t.String({ description: 'The query string.' }),
    language: t.String({ description: 'The query language used.' }),
  },
  { description: 'The filter configuration for queries.' },
)

export const ObservabilityCommonOperationalPanelSchema = t.Object(
  {
    name: t.String({ description: 'The name of the operational panel.' }),
    visualizations: t.Array(ObservabilityCommonVisualizationSchema, {
      description: 'The list of visualizations in the panel.',
    }),
    timeRange: ObservabilityCommonTimeRangeSchema,
    queryFilter: ObservabilityCommonQueryFilterSchema,
    applicationId: t.String({ description: 'The identifier of the associated application.' }),
  },
  { description: 'The panel configuration for operational visualizations.' },
)

export const ObservabilityCommonSelectedDateRangeSchema = t.Object(
  {
    start: t.String({ description: 'The start date of the range.' }),
    end: t.String({ description: 'The end date of the range.' }),
    text: t.String({ description: 'The text representation of the date range.' }),
  },
  { description: 'The date range selection configuration.' },
)

export const ObservabilityCommonSelectedTimestampSchema = t.Object(
  {
    name: t.String({ description: 'The name of the selected timestamp field.' }),
    type: t.String({ description: 'The type of the timestamp field.' }),
  },
  { description: 'The timestamp field selection configuration.' },
)

export const ObservabilityCommonTokenSchema = t.Object(
  {
    name: t.String({ description: 'The name of the token.' }),
    type: t.String({ description: 'The type of the token.' }),
  },
  { description: 'The configuration for a field token.' },
)

export const ObservabilityCommonSelectedFieldsSchema = t.Object(
  {
    text: t.String({ description: 'The text representation of selected fields.' }),
    tokens: t.Array(ObservabilityCommonTokenSchema, { description: 'The list of field tokens.' }),
  },
  { description: 'The field selection configuration.' },
)

export const ObservabilityCommonSavedVisualizationSchema = t.Object(
  {
    name: t.String({ description: 'The name of the saved visualization.' }),
    description: t.String({ description: 'The description of the saved visualization.' }),
    query: t.String({ description: 'The query associated with the visualization.' }),
    type: t.String({ description: 'The type of visualization.' }),
    selected_date_range: ObservabilityCommonSelectedDateRangeSchema,
    selected_timestamp: ObservabilityCommonSelectedTimestampSchema,
    selected_fields: ObservabilityCommonSelectedFieldsSchema,
  },
  { description: 'The configuration for a saved visualization.' },
)

export const ObservabilityCommonSavedQuerySchema = t.Object(
  {
    name: t.String({ description: 'The name of the saved query.' }),
    description: t.String({ description: 'The description of the saved query.' }),
    query: t.String({ description: 'The query string.' }),
    selected_date_range: ObservabilityCommonSelectedDateRangeSchema,
    selected_timestamp: ObservabilityCommonSelectedTimestampSchema,
    selected_fields: ObservabilityCommonSelectedFieldsSchema,
  },
  { description: 'The configuration for a saved query.' },
)

export const ObservabilityCommonObservabilityObjectSchema = t.Object(
  {
    objectId: t.String({ description: 'The unique identifier of the observability object.' }),
    lastUpdatedTimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When the object was last updated in milliseconds.',
      }),
    ),
    createdTimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'When the object was created in milliseconds.',
      }),
    ),
    tenant: t.Optional(
      t.String({ description: 'The tenant associated with the observability object.' }),
    ),
    operationalPanel: t.Optional(ObservabilityCommonOperationalPanelSchema),
    savedVisualization: t.Optional(ObservabilityCommonSavedVisualizationSchema),
    savedQuery: t.Optional(ObservabilityCommonSavedQuerySchema),
  },
  { description: 'The core observability object containing visualization and query data.' },
)

export const ObservabilityCommonObservabilityObjectListSchema = t.Object(
  {
    startIndex: t.Integer({
      maximum: 9007199254740991,
      description: 'The starting index of the returned objects.',
    }),
    totalHits: t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of matching objects.',
    }),
    totalHitRelation: t.String({ description: 'The relationship of total hits to the query.' }),
    observabilityObjectList: t.Array(ObservabilityCommonObservabilityObjectSchema, {
      description: 'The list of observability objects.',
    }),
  },
  { description: 'A list of observability objects with pagination details.' },
)

export const QueryCommonCredentialsSchema = t.Object({
  username: t.String({ description: 'The username for authentication.' }),
  password: t.String({ description: 'The username for authentication.' }),
})

export const QueryCommonDataSourceConfigurationSchema = t.Object({
  endpoint: t.String({ description: 'The connection endpoint for the data source.' }),
  credentials: QueryCommonCredentialsSchema,
})

export const QueryCommonDataSourceSchema = t.Object({
  name: t.String({ description: 'The name of the data source.' }),
  description: t.Optional(t.String({ description: 'The description of the data source.' })),
  connector: t.String({ description: 'The connector type for the data source.' }),
  allowedRoles: t.Optional(
    t.Array(t.String({ description: 'The roles allowed to access this data source.' })),
  ),
  properties: t.Object({}, { description: 'The configuration properties for the data source.' }),
  resultIndex: t.String({ description: 'The index where query results are stored.' }),
  status: t.String({ description: 'The current status of the data source.' }),
  configuration: t.Optional(QueryCommonDataSourceConfigurationSchema),
})

export const QueryCommonDataSourceListSchema = t.Array(QueryCommonDataSourceSchema)

export const QueryCommonDataSourceRetrieveSchema = t.Object(
  {
    name: t.String({ description: 'The name of the data source.' }),
    description: t.Optional(t.String({ description: 'The description of the data source.' })),
    connector: t.String({ description: 'The connector type for the data source.' }),
    allowedRoles: t.Optional(
      t.Array(t.String(), { description: 'The roles allowed to access this data source.' }),
    ),
    properties: t.Object({}, { description: 'The configuration properties for the data source.' }),
    resultIndex: t.String({ description: 'The index where query results are stored.' }),
    status: t.String({ description: 'The current status of the data source.' }),
    configuration: t.Optional(QueryCommonDataSourceConfigurationSchema),
  },
  { description: 'Represents the fundamental reason for an error.' },
)

export const RemoteStoreCommonRemoteStoreRestoreShardsInfoSchema = t.Object({
  total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  failed: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  successful: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RemoteStoreCommonRemoteStoreRestoreInfoSchema = t.Object({
  snapshot: t.Optional(t.String()),
  indices: t.Optional(t.Array(t.String())),
  shards: t.Optional(RemoteStoreCommonRemoteStoreRestoreShardsInfoSchema),
})

export const ReplicationCommonAutoFollowStatsSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the auto-follow pattern.' })),
  pattern: t.Optional(t.String({ description: 'The pattern used for auto-following indices.' })),
  num_success_start_replication: t.Optional(
    t.Number({ description: 'The number of successful replication starts for this pattern.' }),
  ),
  num_failed_start_replication: t.Optional(
    t.Number({ description: 'The number of failed replication starts for this pattern.' }),
  ),
  num_failed_leader_calls: t.Optional(
    t.Number({ description: 'The number of failed calls to the leader cluster for this pattern.' }),
  ),
  failed_indices: t.Optional(
    t.Array(t.String(), {
      description: 'The list of indices that failed to replicate for this pattern.',
    }),
  ),
  last_execution_time: t.Optional(
    t.Number({ description: 'When the last execution of this auto-follow pattern occurred.' }),
  ),
})

export const ReplicationCommonAutoFollowStatusSchema = t.Object({
  num_success_start_replication: t.Optional(
    t.Number({ description: 'The number of successful replication starts.' }),
  ),
  num_failed_start_replication: t.Optional(
    t.Number({ description: 'The number of failed replication starts.' }),
  ),
  num_failed_leader_calls: t.Optional(
    t.Number({ description: 'The number of failed calls to the leader cluster.' }),
  ),
  failed_indices: t.Optional(
    t.Array(t.String(), { description: 'The list of indices that failed to replicate.' }),
  ),
  autofollow_stats: t.Optional(t.Array(ReplicationCommonAutoFollowStatsSchema)),
})

export const ReplicationCommonUseRolesSchema = t.Object({
  leader_cluster_role: t.Optional(
    t.String({ description: 'The role used for the leader cluster during replication.' }),
  ),
  follower_cluster_role: t.Optional(
    t.String({ description: 'The role used for the follower cluster during replication.' }),
  ),
})

export const ReplicationCommonCreateReplicationRuleSchema = t.Object({
  leader_alias: t.Optional(CommonIndexAliasSchema),
  name: t.Optional(t.String({ description: 'The name of the replication rule.' })),
  pattern: t.Optional(
    t.String({ description: 'The pattern used to match indices for replication.' }),
  ),
  use_roles: t.Optional(ReplicationCommonUseRolesSchema),
})

export const ReplicationCommonDeleteReplicationRuleSchema = t.Object({
  leader_alias: t.Optional(CommonIndexAliasSchema),
  name: t.Optional(t.String({ description: 'The name of the replication rule to delete.' })),
})

export const ReplicationCommonIndexFollowerStatusSchema = t.Object({
  operations_written: t.Optional(
    t.Number({
      description: 'The number of operations written for this index during replication.',
    }),
  ),
  operations_read: t.Optional(
    t.Number({ description: 'The number of operations read for this index during replication.' }),
  ),
  failed_read_requests: t.Optional(
    t.Number({
      description: 'The number of failed read requests for this index during replication.',
    }),
  ),
  throttled_read_requests: t.Optional(
    t.Number({
      description: 'The number of throttled read requests for this index during replication.',
    }),
  ),
  failed_write_requests: t.Optional(
    t.Number({
      description: 'The number of failed write requests for this index during replication.',
    }),
  ),
  throttled_write_requests: t.Optional(
    t.Number({
      description: 'The number of throttled write requests for this index during replication.',
    }),
  ),
  follower_checkpoint: t.Optional(
    t.Number({ description: 'The current checkpoint of the follower index.' }),
  ),
  leader_checkpoint: t.Optional(
    t.Number({ description: 'The current checkpoint of the leader index.' }),
  ),
  total_write_time_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
})

export const ReplicationCommonFollowerStatusSchema = t.Object({
  num_syncing_indices: t.Optional(
    t.Number({ description: 'The number of indexes currently syncing.' }),
  ),
  num_bootstrapping_indices: t.Optional(
    t.Number({ description: 'The number of indexes currently bootstrapping.' }),
  ),
  num_paused_indices: t.Optional(
    t.Number({ description: 'The number of indexes currently paused.' }),
  ),
  num_failed_indices: t.Optional(
    t.Number({ description: 'The number of indexes that have failed replication.' }),
  ),
  num_shard_tasks: t.Optional(
    t.Number({ description: 'The number of active shard-level replication tasks.' }),
  ),
  num_index_tasks: t.Optional(
    t.Number({ description: 'The number of active index-level replication tasks.' }),
  ),
  operations_written: t.Optional(
    t.Number({ description: 'The total number of operations written during replication.' }),
  ),
  operations_read: t.Optional(
    t.Number({ description: 'The total number of operations read during replication.' }),
  ),
  failed_read_requests: t.Optional(
    t.Number({ description: 'The number of failed read requests during replication.' }),
  ),
  throttled_read_requests: t.Optional(
    t.Number({ description: 'The number of throttled read requests during replication.' }),
  ),
  failed_write_requests: t.Optional(
    t.Number({ description: 'The number of failed write requests during replication.' }),
  ),
  throttled_write_requests: t.Optional(
    t.Number({ description: 'The number of throttled write requests during replication.' }),
  ),
  follower_checkpoint: t.Optional(
    t.Number({ description: 'The current checkpoint of the follower index.' }),
  ),
  leader_checkpoint: t.Optional(
    t.Number({ description: 'The current checkpoint of the leader index.' }),
  ),
  total_write_time_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  index_stats: t.Optional(t.Record(t.String(), ReplicationCommonIndexFollowerStatusSchema)),
})

export const ReplicationCommonIndexSchemaSchema = t.Object({
  number_of_shards: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of shards for the index.' }),
  ),
  number_of_replicas: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of replicas for the index.' }),
  ),
})

export const ReplicationCommonIndexStatusSchema = t.Object({
  operations_read: t.Optional(
    t.Number({ description: 'The number of operations read for this index during replication.' }),
  ),
  translog_size_bytes: t.Optional(CommonByteCountSchema),
  operations_read_lucene: t.Optional(
    t.Number({
      description: 'The number of operations read from Lucene for this index during replication.',
    }),
  ),
  operations_read_translog: t.Optional(
    t.Number({
      description:
        'The number of operations read from the translog for this index during replication.',
    }),
  ),
  total_read_time_lucene_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  total_read_time_translog_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  bytes_read: t.Optional(CommonByteCountSchema),
})

export const ReplicationCommonLeaderStatusSchema = t.Object({
  num_replicated_indices: t.Optional(
    t.Number({ description: 'The number of indexes being replicated.' }),
  ),
  operations_read: t.Optional(
    t.Number({ description: 'The total number of operations read during replication.' }),
  ),
  translog_size_bytes: t.Optional(CommonByteCountSchema),
  operations_read_lucene: t.Optional(
    t.Number({ description: 'The number of operations read from Lucene during replication.' }),
  ),
  operations_read_translog: t.Optional(
    t.Number({
      description: 'The number of operations read from the translog during replication.',
    }),
  ),
  total_read_time_lucene_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  total_read_time_translog_millis: t.Optional(CommonStringifiedEpochTimeUnitMillisSchema),
  bytes_read: t.Optional(CommonByteCountSchema),
  index_stats: t.Optional(t.Record(t.String(), ReplicationCommonIndexStatusSchema)),
})

export const ReplicationCommonReplicationSchema = t.Object({
  leader_alias: t.Optional(CommonIndexAliasSchema),
  leader_index: t.Optional(CommonIndexNameSchema),
  use_roles: t.Optional(ReplicationCommonUseRolesSchema),
})

export const ReplicationCommonReplicationStatusSchema = t.UnionEnum(
  ['BOOTSTRAPPING', 'PAUSED', 'REPLICATION NOT IN PROGRESS', 'RUNNING', 'SYNCING'],
  { default: undefined },
)

export const ReplicationCommonSettingsBodySchema = t.Object({
  index: t.Optional(ReplicationCommonIndexSchemaSchema),
})

export const ReplicationCommonSyncingDetailsSchema = t.Object({
  leader_checkpoint: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The checkpoint of the leader index in the replication process.',
    }),
  ),
  follower_checkpoint: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The checkpoint of the follower index in the replication process.',
    }),
  ),
  seq_no: t.Optional(CommonSequenceNumberSchema),
})

export const ReplicationCommonStatusSchema = t.Object({
  status: t.Optional(ReplicationCommonReplicationStatusSchema),
  reason: t.Optional(t.String({ description: 'The reason for the current replication status.' })),
  leader_alias: t.Optional(CommonIndexAliasSchema),
  leader_index: t.Optional(CommonIndexNameSchema),
  follower_index: t.Optional(CommonIndexNameSchema),
  syncing_details: t.Optional(ReplicationCommonSyncingDetailsSchema),
})

export const ReplicationCommonUpdateSettingsSchema = t.Object({
  settings: t.Optional(
    t.Intersect([
      t.Object({
        'index.number_of_shards': t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of shards for the index.',
          }),
        ),
        'index.number_of_replicas': t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of replicas for the index.',
          }),
        ),
      }),
      ReplicationCommonSettingsBodySchema,
    ]),
  ),
})

export const RollupsCommonCronSchema = t.Object(
  {
    expression: t.Optional(
      t.String({ description: 'The cron expression that defines the schedule.' }),
    ),
    timezone: t.Optional(
      t.String({ description: 'The timezone for interpreting the cron expression.' }),
    ),
  },
  { description: 'Defines a cron schedule for the rollup job execution.' },
)

export const RollupsCommonDateHistogramDimensionSchema = t.Object(
  {
    fixed_interval: t.Optional(
      t.String({ description: 'The fixed interval for the date histogram.' }),
    ),
    calendar_interval: t.Optional(
      t.String({ description: 'The calendar interval for the date histogram.' }),
    ),
    timezone: t.Optional(
      t.String({ description: 'The timezone for the date histogram calculations.' }),
    ),
    source_field: t.Optional(
      t.String({
        description: 'The field from the source documents to use for the date histogram.',
      }),
    ),
    target_field: t.Optional(
      t.String({
        description: 'The field name to use in the target index for the date histogram results.',
      }),
    ),
    format: t.Optional(
      t.Union([
        t.String({ description: 'The date format pattern for the histogram values.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Configures a date histogram dimension for rollup aggregation.' },
)

export const RollupsCommonHistogramDimensionSchema = t.Object(
  {
    source_field: t.Optional(
      t.String({ description: 'The field from the source documents to use for the histogram.' }),
    ),
    target_field: t.Optional(
      t.String({
        description: 'The field name to use in the target index for the histogram results.',
      }),
    ),
    interval: t.Optional(t.String({ description: 'The interval for the histogram buckets.' })),
  },
  { description: 'Configures a numeric histogram dimension for rollup aggregation.' },
)

export const RollupsCommonTermsDimensionSchema = t.Object(
  {
    source_field: t.Optional(
      t.String({
        description: 'The field from the source documents to use for terms aggregation.',
      }),
    ),
    target_field: t.Optional(
      t.String({
        description: 'The field name to use in the target index for the terms aggregation results.',
      }),
    ),
  },
  { description: 'Configures a terms dimension for rollup aggregation.' },
)

export const RollupsCommonDimensionsConfigItemSchema = t.Object(
  {
    histogram: t.Optional(RollupsCommonHistogramDimensionSchema),
    date_histogram: t.Optional(RollupsCommonDateHistogramDimensionSchema),
    terms: t.Optional(RollupsCommonTermsDimensionSchema),
  },
  {
    minProperties: 1,
    maxProperties: 1,
    description: 'Defines a dimension for aggregating data in a rollup job.',
  },
)

export const RollupsCommonExplainSchema = t.Object(
  {
    metadata_id: t.Optional(
      t.Union([t.String({ description: 'The metadata ID for the rollup job.' }), t.Null()]),
    ),
    rollup_metadata: t.Optional(
      t.Union([
        t.Object({}, { description: 'The metadata associated with the rollup job execution.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Provides explanation details for a rollup job.' },
)

export const RollupsCommonExplainEntitiesSchema = t.Record(t.String(), RollupsCommonExplainSchema, {
  description: 'Maps rollup IDs to their explanation details.',
})

export const RollupsCommonIntervalSchema = t.Object(
  {
    start_time: t.Optional(
      t.Number({ description: 'When the rollup job should start, in epoch milliseconds.' }),
    ),
    period: t.Optional(
      t.Number({ description: 'The numerical value for the execution interval.' }),
    ),
    unit: t.Optional(
      t.String({
        description: 'The time unit for the execution interval, such as `MINUTES` or `HOURS`.',
      }),
    ),
    cron: t.Optional(
      t.Union([t.Array(RollupsCommonCronSchema), RollupsCommonCronSchema], {
        description: 'The cron schedule configuration for the rollup job.',
      }),
    ),
    schedule_delay: t.Optional(
      t.Number({ description: 'The delay in milliseconds before starting the rollup process.' }),
    ),
  },
  { description: 'Specifies the timing details for rollup job execution.' },
)

export const RollupsCommonMetricsConfigMetricsSchema = t.Object(
  {
    avg: t.Optional(t.Object({}, { description: 'Calculates the average value of a field.' })),
    sum: t.Optional(t.Object({}, { description: 'Calculates the sum of values for a field.' })),
    max: t.Optional(t.Object({}, { description: 'Finds the maximum value of a field.' })),
    min: t.Optional(t.Object({}, { description: 'Finds the minimum value of a field.' })),
    value_count: t.Optional(
      t.Object({}, { description: 'Counts the number of values for a field.' }),
    ),
  },
  {
    minProperties: 1,
    maxProperties: 1,
    description: 'Specifies a metric aggregation type to calculate.',
  },
)

export const RollupsCommonMetricsConfigItemSchema = t.Object(
  {
    source_field: t.Optional(
      t.String({ description: 'The field from the source documents to calculate metrics on.' }),
    ),
    target_field: t.Optional(
      t.String({
        description: 'The field name prefix to use in the target index for the metric results.',
      }),
    ),
    metrics: t.Optional(
      t.Array(RollupsCommonMetricsConfigMetricsSchema, {
        description: 'The list of metrics to calculate for the field.',
      }),
    ),
  },
  { description: 'Defines metric aggregations for a field in a rollup job.' },
)

export const RollupsCommonScheduleSchema = t.Object(
  { interval: t.Optional(RollupsCommonIntervalSchema) },
  { description: 'Defines the execution schedule for a rollup job.' },
)

export const RollupsCommonRollupSchema = t.Object(
  {
    rollup_id: t.Optional(t.String({ description: 'The ID for the rollup job.' })),
    enabled: t.Optional(t.Boolean({ description: 'Whether the rollup job is enabled.' })),
    schedule: t.Optional(RollupsCommonScheduleSchema),
    last_updated_time: t.Optional(
      t.Number({ description: 'When the rollup job was last updated.' }),
    ),
    enabled_time: t.Optional(t.Number({ description: 'When the rollup job was enabled.' })),
    description: t.Optional(t.String({ description: 'The description of the rollup job.' })),
    schema_version: t.Optional(t.Number({ description: 'The schema version for the rollup job.' })),
    source_index: t.Optional(
      t.String({ description: 'The source index pattern for the rollup job.' }),
    ),
    target_index: t.Optional(
      t.String({ description: 'The target index where rollup results are stored.' }),
    ),
    target_index_settings: t.Optional(IndicesCommonIndexSettingsSchema),
    metadata_id: t.Optional(
      t.Union([
        t.String({ description: 'The metadata ID associated with the rollup job.' }),
        t.Null(),
      ]),
    ),
    page_size: t.Optional(
      t.Number({ description: 'The number of documents to process per iteration.' }),
    ),
    delay: t.Optional(
      t.Number({
        description: 'The time delay in milliseconds between consecutive rollup executions.',
      }),
    ),
    continuous: t.Optional(t.Boolean({ description: 'Whether the rollup job runs continuously.' })),
    dimensions: t.Optional(
      t.Array(RollupsCommonDimensionsConfigItemSchema, {
        description: 'The dimensions to aggregate data in the rollup.',
      }),
    ),
    metrics: t.Optional(
      t.Array(RollupsCommonMetricsConfigItemSchema, {
        description: 'The metrics to calculate in the rollup.',
      }),
    ),
    error_notification: t.Optional(
      t.String({
        description:
          'Set up a Mustache message template for error notifications. For example, if an index rollup job fails, the system can send  a message to a Slack channel.',
      }),
    ),
  },
  { description: 'Defines the configuration for a rollup job.' },
)

export const RollupsCommonRollupEntitySchema = t.Object(
  {
    _id: t.Optional(CommonIdSchema),
    _seq_no: t.Optional(CommonSequenceNumberSchema),
    _primary_term: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The primary term of the document.',
      }),
    ),
    _version: t.Optional(CommonVersionNumberSchema),
    rollup: t.Optional(RollupsCommonRollupSchema),
  },
  { description: 'A rollup job entity with metadata.' },
)

export const SearchPipelineCommonAgenticContextResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  agent_steps_summary: t.Optional(
    t.Boolean({
      description:
        "Whether to include the agent's execution step summary in the response. Available for conversational agents only.",
      default: false,
    }),
  ),
  dsl_query: t.Optional(
    t.Boolean({
      description:
        'Whether to include the generated DSL query in the response. Available for both conversational and flow agents.',
      default: false,
    }),
  ),
})

export const SearchPipelineCommonAgenticQueryTranslatorRequestProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  agent_id: t.String({ description: 'The ID of the agent to use for query translation.' }),
})

export const SearchPipelineCommonCollapseResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  field: t.String(),
  context_prefix: t.Optional(t.String()),
})

export const SearchPipelineCommonFilterQueryRequestProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  query: t.Optional(CommonQueryDslQueryContainerSchema),
})

export const SearchPipelineCommonMLOpenSearchRerankerSchema = t.Object({ model_id: t.String() })

export const SearchPipelineCommonNeuralFieldMapSchema = t.Record(t.String(), t.String())

export const SearchPipelineCommonNeuralQueryEnricherRequestProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  default_model_id: t.Optional(t.String()),
  neural_field_default_id: t.Optional(SearchPipelineCommonNeuralFieldMapSchema),
})

export const SearchPipelineCommonScoreNormalizationTechniqueSchema = t.UnionEnum(
  ['l2', 'min_max'],
  { default: undefined },
)

export const SearchPipelineCommonScoreNormalizationSchema = t.Object({
  technique: t.Optional(SearchPipelineCommonScoreNormalizationTechniqueSchema),
})

export const SearchPipelineCommonScoreCombinationTechniqueSchema = t.UnionEnum(
  ['arithmetic_mean', 'geometric_mean', 'harmonic_mean'],
  { default: undefined },
)

export const SearchPipelineCommonScoreCombinationParametersSchema = t.Object({
  weights: t.Optional(t.Array(t.Number({ format: 'float' }))),
})

export const SearchPipelineCommonScoreCombinationSchema = t.Object({
  technique: t.Optional(SearchPipelineCommonScoreCombinationTechniqueSchema),
  parameters: t.Optional(SearchPipelineCommonScoreCombinationParametersSchema),
})

export const SearchPipelineCommonNormalizationPhaseResultsProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  normalization: t.Optional(SearchPipelineCommonScoreNormalizationSchema),
  combination: t.Optional(SearchPipelineCommonScoreCombinationSchema),
})

export const SearchPipelineCommonOversampleRequestProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  sample_factor: t.Number({ format: 'float' }),
  content_prefix: t.Optional(t.String()),
})

export const SearchPipelineCommonPersonalizeSearchRankingResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  campaign_arn: t.String(),
  recipe: t.String(),
  weight: t.Number({ format: 'float' }),
  item_id_field: t.Optional(t.String()),
  iam_role_arn: t.Optional(t.String()),
})

export const SearchPipelineCommonScoreRankerCombinationTechniqueSchema = t.Literal('rrf')

export const SearchPipelineCommonScoreRankerCombinationSchema = t.Object({
  technique: SearchPipelineCommonScoreRankerCombinationTechniqueSchema,
  rank_constant: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
})

export const SearchPipelineCommonScoreRankerPhaseResultsProcessorSchema = t.Object({
  combination: SearchPipelineCommonScoreRankerCombinationSchema,
})

export const SearchPipelineCommonPhaseResultsProcessorSchema = t.Union([
  t.Object(
    { 'normalization-processor': SearchPipelineCommonNormalizationPhaseResultsProcessorSchema },
    { title: 'normalization-processor' },
  ),
  t.Object(
    { 'score-ranker-processor': SearchPipelineCommonScoreRankerPhaseResultsProcessorSchema },
    { title: 'score-ranker-processor' },
  ),
])

export const SearchPipelineCommonRenameFieldResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  field: t.String(),
  target_field: t.String(),
})

export const SearchPipelineCommonSearchScriptRequestProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  source: t.String(),
  lang: t.Optional(t.String()),
})

export const SearchPipelineCommonRequestProcessorSchema = t.Union([
  t.Object(
    { agentic_query_translator: SearchPipelineCommonAgenticQueryTranslatorRequestProcessorSchema },
    { title: 'agentic_query_translator' },
  ),
  t.Object(
    { filter_query: SearchPipelineCommonFilterQueryRequestProcessorSchema },
    { title: 'filter_query' },
  ),
  t.Object(
    { neural_query_enricher: SearchPipelineCommonNeuralQueryEnricherRequestProcessorSchema },
    { title: 'neural_query_enricher' },
  ),
  t.Object({ script: SearchPipelineCommonSearchScriptRequestProcessorSchema }, { title: 'script' }),
  t.Object(
    { oversample: SearchPipelineCommonOversampleRequestProcessorSchema },
    { title: 'oversample' },
  ),
])

export const SearchPipelineCommonRerankContextSchema = t.Object({
  document_fields: t.Array(t.String()),
})

export const SearchPipelineCommonRerankResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  ml_opensearch: t.Optional(SearchPipelineCommonMLOpenSearchRerankerSchema),
  context: t.Optional(SearchPipelineCommonRerankContextSchema),
})

export const SearchPipelineCommonRetrievalAugmentedGenerationResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  model_id: t.String(),
  context_field_list: t.Array(t.String()),
  system_prompt: t.Optional(t.String()),
  user_instructions: t.Optional(t.String()),
})

export const SearchPipelineCommonTruncateHitsResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  target_size: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  context_prefix: t.Optional(t.String()),
})

export const SearchPipelineCommonSortResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  field: t.String(),
  order: t.Optional(t.String()),
  target_field: t.Optional(t.String()),
})

export const SearchPipelineCommonSplitResponseProcessorSchema = t.Object({
  tag: t.Optional(t.String()),
  description: t.Optional(t.String()),
  ignore_failure: t.Optional(t.Boolean()),
  field: t.String(),
  separator: t.String(),
  preserve_trailing: t.Optional(t.Boolean()),
  target_field: t.Optional(t.String()),
})

export const SearchPipelineCommonResponseProcessorSchema = t.Union([
  t.Object(
    { agentic_context: SearchPipelineCommonAgenticContextResponseProcessorSchema },
    { title: 'agentic_context' },
  ),
  t.Object(
    {
      personalize_search_ranking:
        SearchPipelineCommonPersonalizeSearchRankingResponseProcessorSchema,
    },
    { title: 'personalize_search_ranking' },
  ),
  t.Object(
    {
      retrieval_augmented_generation:
        SearchPipelineCommonRetrievalAugmentedGenerationResponseProcessorSchema,
    },
    { title: 'retrieval_augmented_generation' },
  ),
  t.Object(
    { rename_field: SearchPipelineCommonRenameFieldResponseProcessorSchema },
    { title: 'rename_field' },
  ),
  t.Object({ rerank: SearchPipelineCommonRerankResponseProcessorSchema }, { title: 'rerank' }),
  t.Object(
    { collapse: SearchPipelineCommonCollapseResponseProcessorSchema },
    { title: 'collapse' },
  ),
  t.Object(
    { truncate_hits: SearchPipelineCommonTruncateHitsResponseProcessorSchema },
    { title: 'truncate_hits' },
  ),
  t.Object({ sort: SearchPipelineCommonSortResponseProcessorSchema }, { title: 'sort' }),
  t.Object({ split: SearchPipelineCommonSplitResponseProcessorSchema }, { title: 'split' }),
])

export const SearchPipelineCommonSearchPipelineStructureSchema = t.Object({
  description: t.Optional(t.String()),
  version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  request_processors: t.Optional(t.Array(SearchPipelineCommonRequestProcessorSchema)),
  response_processors: t.Optional(t.Array(SearchPipelineCommonResponseProcessorSchema)),
  phase_results_processors: t.Optional(t.Array(SearchPipelineCommonPhaseResultsProcessorSchema)),
})

export const SearchPipelineCommonSearchPipelineMapSchema = t.Record(
  t.String(),
  SearchPipelineCommonSearchPipelineStructureSchema,
)

export const SearchRelevanceCommonPostQuerySetsRequestSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    sampling: t.Optional(t.String()),
    querySetSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'The schema for creating a query set.' },
)

export const SearchRelevanceCommonPostQuerySetsResponseSchema = t.Object({
  query_set_id: t.Optional(t.String()),
  query_set_result: t.Optional(t.String()),
})

export const SearchRelevanceCommonPostScheduledExperimentsRequestSchema = t.Object(
  { experimentId: t.Optional(t.String()), cronExpression: t.Optional(t.String()) },
  { description: 'The schema for scheduling experiments.' },
)

export const SearchRelevanceCommonPostScheduledExperimentsResponseSchema = t.Object({
  job_id: t.Optional(t.String()),
  job_result: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutExperimentResponseSchema = t.Object({
  experiment_id: t.Optional(t.String()),
  experiment_result: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutHybridOptimizerExperimentRequestSchema = t.Object(
  {
    querySetId: t.Optional(t.String()),
    searchConfigurationList: t.Optional(t.Array(t.String())),
    judgmentList: t.Optional(t.Array(t.String())),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
  },
  { description: 'The schema for a hybrid optimizer experiment.' },
)

export const SearchRelevanceCommonPutImportJudgmentsRequestSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    judgmentRatings: t.Optional(t.Array(t.Object({}))),
  },
  { description: 'The schema for an import judgment.' },
)

export const SearchRelevanceCommonPutJudgmentsResponseSchema = t.Object({
  judgment_id: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutLLMJudgmentsRequestSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    modelId: t.Optional(t.String()),
    querySetId: t.Optional(t.String()),
    searchConfigurationList: t.Optional(t.Array(t.String())),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ignoreFailure: t.Optional(t.Boolean()),
    contextFields: t.Optional(t.Array(t.String())),
  },
  { description: 'The schema for a LLM judgment.' },
)

export const SearchRelevanceCommonPutPairwiseExperimentRequestSchema = t.Object(
  {
    querySetId: t.Optional(t.String()),
    searchConfigurationList: t.Optional(t.Array(t.String())),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
  },
  { description: 'The schema for a pairwise experiment.' },
)

export const SearchRelevanceCommonPutPointwiseExperimentRequestSchema = t.Object(
  {
    querySetId: t.Optional(t.String()),
    searchConfigurationList: t.Optional(t.Array(t.String())),
    judgmentList: t.Optional(t.Array(t.String())),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.String()),
  },
  { description: 'The schema for a pointwise experiment.' },
)

export const SearchRelevanceCommonPutQuerySetsRequestSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    sampling: t.Optional(t.String()),
    querySetQueries: t.Optional(t.Array(t.Object({}))),
  },
  { description: 'The schema for updating a query set.' },
)

export const SearchRelevanceCommonPutQuerySetsResponseSchema = t.Object({
  query_set_id: t.Optional(t.String()),
  query_set_result: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutSearchConfigurationRequestSchema = t.Object({
  name: t.Optional(t.String()),
  index: t.Optional(t.String()),
  query: t.Optional(t.String()),
  searchPipeline: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutSearchConfigurationResponseSchema = t.Object({
  search_configuration_id: t.Optional(t.String()),
  search_configuration_result: t.Optional(t.String()),
})

export const SearchRelevanceCommonPutUBIJudgmentsRequestSchema = t.Object(
  {
    name: t.Optional(t.String()),
    description: t.Optional(t.String()),
    type: t.Optional(t.String()),
    clickModel: t.Optional(t.String()),
    maxRank: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: 'The schema for a UBI judgment.' },
)

export const SecurityAnalyticsAlertsActionExecutionResultSchema = t.Object({
  action_id: t.Optional(t.String()),
  last_execution_time: t.Optional(t.String()),
  throttled_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SecurityAnalyticsAlertsAlertStateSchema = t.UnionEnum(
  ['ACKNOWLEDGED', 'ACTIVE', 'COMPLETED', 'DELETED', 'ERROR'],
  { default: undefined },
)

export const SecurityAnalyticsAlertsAlertErrorSchema = t.Object({
  timestamp: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const SecurityAnalyticsAlertsAlertSchema = t.Object({
  detector_id: t.Optional(t.String()),
  id: t.Optional(t.String()),
  version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  schema_version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  trigger_id: t.Optional(t.String()),
  trigger_name: t.Optional(t.String()),
  finding_ids: t.Optional(t.Array(t.String())),
  related_doc_ids: t.Optional(t.Array(t.String())),
  state: t.Optional(SecurityAnalyticsAlertsAlertStateSchema),
  error_message: t.Optional(t.Union([t.String(), t.Null()])),
  alert_history: t.Optional(t.Array(SecurityAnalyticsAlertsAlertErrorSchema)),
  severity: t.Optional(t.String()),
  action_execution_results: t.Optional(t.Array(SecurityAnalyticsAlertsActionExecutionResultSchema)),
  start_time: t.Optional(t.String()),
  last_notification_time: t.Optional(t.String()),
  end_time: t.Optional(t.Union([t.String(), t.Null()])),
  acknowledged_time: t.Optional(t.Union([t.String(), t.Null()])),
})

export const SecurityAnalyticsAlertsAlertsSchema = t.Array(SecurityAnalyticsAlertsAlertSchema)

export const SecurityAnalyticsAlertsAlertSeverityLevelSchema = t.UnionEnum(
  ['1', '2', '3', '4', '5', 'ALL'],
  {
    description:
      'Severity level with 1 the highest and 5 the lowest. `ALL` designates no particular severity.',
    default: undefined,
  },
)

export const SecurityAnalyticsAlertsGetAlertsResponseSchema = t.Object({
  alerts: SecurityAnalyticsAlertsAlertsSchema,
  total_alerts: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const SecurityAnalyticsFindingsDetectionTypeSchema = t.UnionEnum(['rule', 'threat'], {
  default: undefined,
})

export const SecurityAnalyticsFindingsDocumentSchema = t.Object({
  index: t.Optional(t.String()),
  id: t.Optional(t.String()),
  found: t.Optional(t.Boolean()),
  document: t.Optional(t.String()),
})

export const SecurityAnalyticsFindingsQuerySchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  fields: t.Optional(t.Array(t.String())),
  query: t.Optional(t.String()),
  tags: t.Optional(t.Array(t.String())),
  query_field_names: t.Optional(t.Array(t.String())),
})

export const SecurityAnalyticsFindingsFindingSchema = t.Object({
  detectorId: t.Optional(t.String()),
  id: t.Optional(t.String()),
  related_doc_ids: t.Optional(t.Array(t.String())),
  index: t.Optional(t.String()),
  queries: t.Optional(t.Array(SecurityAnalyticsFindingsQuerySchema)),
  timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  document_list: t.Optional(t.Array(SecurityAnalyticsFindingsDocumentSchema)),
})

export const SecurityAnalyticsFindingsFindingsSchema = t.Array(
  SecurityAnalyticsFindingsFindingSchema,
)

export const SecurityAnalyticsFindingsFindingWithScoreSchema = t.Object({
  finding: t.Optional(t.String()),
  detector_type: t.Optional(t.String()),
  score: t.Optional(t.Number({ format: 'float' })),
  rules: t.Optional(t.Array(t.String())),
})

export const SecurityAnalyticsFindingsGetFindingsResponseSchema = t.Object({
  total_findings: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  findings: SecurityAnalyticsFindingsFindingsSchema,
})

export const SecurityAnalyticsFindingsRuleSeveritySchema = t.UnionEnum(
  ['critical', 'high', 'low', 'medium'],
  { default: undefined },
)

export const SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema = t.Object({
  findings: t.Array(SecurityAnalyticsFindingsFindingWithScoreSchema),
})

export const SecurityCommonUserTenantsSchema = t.Object({
  global_tenant: t.Optional(t.Boolean()),
  admin_tenant: t.Optional(t.Boolean()),
  admin: t.Optional(t.Boolean()),
})

export const SecurityCommonAccountDetailsSchema = t.Object({
  user_name: t.Optional(t.String()),
  is_reserved: t.Optional(t.Boolean()),
  is_hidden: t.Optional(t.Boolean()),
  is_internal_user: t.Optional(t.Boolean()),
  user_requested_tenant: t.Optional(t.Union([t.String(), t.Null()])),
  backend_roles: t.Optional(t.Array(t.String())),
  custom_attribute_names: t.Optional(t.Array(t.String())),
  tenants: t.Optional(SecurityCommonUserTenantsSchema),
  roles: t.Optional(t.Array(t.String())),
})

export const SecurityCommonActionGroupSchema = t.Object({
  reserved: t.Optional(t.Boolean()),
  hidden: t.Optional(t.Boolean()),
  allowed_actions: t.Optional(t.Array(t.String())),
  type: t.Optional(t.String()),
  description: t.Optional(t.String()),
  static: t.Optional(t.Boolean()),
})

export const SecurityCommonActionGroupsMapSchema = t.Record(
  t.String(),
  SecurityCommonActionGroupSchema,
)

export const SecurityCommonAllowListConfigSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  requests: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'An object with APIs as key and array of HTTP methods as values.',
    }),
  ),
})

export const SecurityCommonComplianceConfigSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  write_log_diffs: t.Optional(t.Boolean()),
  read_watched_fields: t.Optional(t.Unknown()),
  read_ignore_users: t.Optional(t.Array(t.String())),
  write_watched_indices: t.Optional(t.Array(t.String())),
  write_ignore_users: t.Optional(t.Array(t.String())),
  read_metadata_only: t.Optional(t.Boolean()),
  write_metadata_only: t.Optional(t.Boolean()),
  external_config: t.Optional(t.Boolean()),
  internal_config: t.Optional(t.Boolean()),
})

export const SecurityCommonAuditLogsConfigSchema = t.Object({
  ignore_users: t.Optional(t.Array(t.String())),
  ignore_requests: t.Optional(t.Array(t.String())),
  ignore_headers: t.Optional(t.Array(t.String())),
  ignore_url_params: t.Optional(t.Array(t.String())),
  disabled_rest_categories: t.Optional(t.Array(t.String())),
  disabled_transport_categories: t.Optional(t.Array(t.String())),
  log_request_body: t.Optional(t.Boolean()),
  resolve_indices: t.Optional(t.Boolean()),
  resolve_bulk_requests: t.Optional(t.Boolean()),
  exclude_sensitive_headers: t.Optional(t.Boolean()),
  enable_transport: t.Optional(t.Boolean()),
  enable_rest: t.Optional(t.Boolean()),
})

export const SecurityCommonAuditConfigSchema = t.Object({
  compliance: t.Optional(SecurityCommonComplianceConfigSchema),
  enabled: t.Optional(t.Boolean()),
  audit: t.Optional(SecurityCommonAuditLogsConfigSchema),
})

export const SecurityCommonAuditConfigWithReadOnlySchema = t.Object({
  _readonly: t.Optional(t.Array(t.String())),
  config: t.Optional(SecurityCommonAuditConfigSchema),
})

export const SecurityCommonAuthInfoSchema = t.Object({
  user: t.Optional(t.String({ description: 'A user object as a string.' })),
  user_name: t.Optional(t.String({ description: 'The username.' })),
  user_requested_tenant: t.Optional(
    t.Union([
      t.String({ description: 'The name of the tenant the user would like to switch to.' }),
      t.Null(),
    ]),
  ),
  remote_address: t.Optional(
    t.Union([t.String({ description: 'The IP address of remote user.' }), t.Null()]),
  ),
  backend_roles: t.Optional(
    t.Array(t.String(), { description: 'The backend roles associated with the user.' }),
  ),
  custom_attribute_names: t.Optional(
    t.Array(t.String(), { description: 'The name of the attributes associated with the user.' }),
  ),
  roles: t.Optional(t.Array(t.String(), { description: 'The roles associated with the user.' })),
  tenants: t.Optional(
    t.Record(t.String(), t.Boolean(), {
      description:
        'The tenants the user has access to with `read-write` or `read-only` access indicators.',
    }),
  ),
  principal: t.Optional(t.Union([t.String({ description: "The user's principal." }), t.Null()])),
  peer_certificates: t.Optional(
    t.Union([
      t.Number({ description: 'The number of peer certificates related to the user.' }),
      t.String({ description: 'The number of peer certificates related to the user.' }),
    ]),
  ),
  sso_logout_url: t.Optional(t.Union([t.String({ description: 'The logout URL.' }), t.Null()])),
  size_of_user: t.Optional(t.String({ description: 'The size of user contained in memory.' })),
  size_of_custom_attributes: t.Optional(
    t.String({ description: "The size of the user's custom attributes in bytes." }),
  ),
  size_of_backendroles: t.Optional(
    t.String({ description: "The size of the user's backend roles in bytes." }),
  ),
})

export const SecurityCommonCertificatesDetailSchema = t.Object({
  issuer_dn: t.Optional(t.String()),
  subject_dn: t.Optional(t.String()),
  san: t.Optional(t.String()),
  not_before: t.Optional(t.String()),
  not_after: t.Optional(t.String()),
})

export const SecurityCommonCertificateTypesSchema = t.Object({
  http: t.Optional(t.Array(t.Record(t.String(), SecurityCommonCertificatesDetailSchema))),
  transport: t.Optional(t.Array(t.Record(t.String(), SecurityCommonCertificatesDetailSchema))),
})

export const SecurityCommonCertificatesPerNodeSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the node.' })),
  certificates: t.Optional(t.Record(t.String(), SecurityCommonCertificateTypesSchema)),
})

export const SecurityCommonChangePasswordRequestContentSchema = t.Object({
  current_password: t.String({ description: 'The current password.' }),
  password: t.String({ description: 'The new password to set.' }),
})

export const SecurityCommonClientErrorSchema = t.Object({
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error: t.Optional(t.String()),
})

export const SecurityCommonConfigUpgradePayloadSchema = t.Object({
  config: t.Optional(t.Array(t.String(), { description: 'A list of configurations to upgrade.' })),
})

export const SecurityCommonCreatedSchema = t.Object({
  status: t.Optional(t.Union([t.Number(), t.String()])),
  message: t.Optional(
    t.String({ description: 'The message returned as part of a `CREATED` response.' }),
  ),
})

export const SecurityCommonCreateTenantParamsSchema = t.Object({
  description: t.Optional(t.String()),
})

export const SecurityCommonDashboardsInfoSchema = t.Object({
  user_name: t.Optional(t.String({ description: "User's name" })),
  not_fail_on_forbidden_enabled: t.Optional(
    t.Boolean({ description: 'Indicates whether `DNFOF` is enabled.' }),
  ),
  opensearch_dashboards_mt_enabled: t.Optional(
    t.Boolean({ description: 'Indicates whether multi-tenancy is enabled.' }),
  ),
  opensearch_dashboards_index: t.Optional(
    t.String({ description: "The name of the dashboard's index." }),
  ),
  opensearch_dashboards_server_user: t.Optional(
    t.String({ description: "The name of the user used to connect dashboard's to the server." }),
  ),
  multitenancy_enabled: t.Optional(
    t.Boolean({ description: 'Indicates whether multi-tenancy is enabled.' }),
  ),
  private_tenant_enabled: t.Optional(
    t.Boolean({ description: 'Indicates whether a private tenant is enabled for all users.' }),
  ),
  default_tenant: t.Optional(
    t.String({ description: 'The default tenant setting for the dashboard.' }),
  ),
  sign_in_options: t.Optional(
    t.Array(t.String(), { description: 'A list of available sign-in options.' }),
  ),
  password_validation_error_message: t.Optional(
    t.String({ description: 'The error message when a password validation fails.' }),
  ),
  password_validation_regex: t.Optional(
    t.String({ description: 'The regular expression used perform password validation.' }),
  ),
})

export const SecurityCommonDistinguishedNamesSchema = t.Object({
  nodes_dn: t.Optional(t.Array(t.String())),
})

export const SecurityCommonDistinguishedNamesMapSchema = t.Record(
  t.String(),
  SecurityCommonDistinguishedNamesSchema,
)

export const SecurityCommonDynamicOptionsSchema = t.Object({
  filtered_alias_mode: t.Optional(t.String()),
  disable_rest_auth: t.Optional(t.Boolean()),
  disable_intertransport_auth: t.Optional(t.Boolean()),
  respect_request_indices_options: t.Optional(t.Boolean()),
  'opensearch-dashboards': t.Optional(t.Object({})),
  kibana: t.Optional(t.Object({})),
  http: t.Optional(t.Object({})),
  authc: t.Optional(t.Object({})),
  authz: t.Optional(t.Object({})),
  auth_failure_listeners: t.Optional(t.Object({})),
  do_not_fail_on_forbidden: t.Optional(t.Boolean()),
  multi_rolespan_enabled: t.Optional(t.Boolean()),
  hosts_resolver_mode: t.Optional(t.String()),
  do_not_fail_on_forbidden_empty: t.Optional(t.Boolean()),
  on_behalf_of: t.Optional(t.Object({})),
})

export const SecurityCommonDynamicConfigSchema = t.Object({
  dynamic: t.Optional(SecurityCommonDynamicOptionsSchema),
})

export const SecurityCommonErrorStatusSchema = t.UnionEnum(
  [
    'BAD_REQUEST',
    'CONFLICT',
    'FORBIDDEN',
    'INTERNAL_SERVER_ERROR',
    'NOT_FOUND',
    'NOT_IMPLEMENTED',
    'UNAUTHORIZED',
  ],
  { default: undefined },
)

export const SecurityCommonErrorSchema = t.Object({
  status: t.Optional(SecurityCommonErrorStatusSchema),
  message: t.Optional(t.String()),
})

export const SecurityCommonGenerateOBOTokenSchema = t.Object({
  user: t.Optional(t.String({ description: 'The name of the entity requesting token.' })),
  authenticationToken: t.Optional(t.String({ description: 'The generated OBO token.' })),
  durationSeconds: t.Optional(
    t.String({ description: 'The duration of the token.', default: '300s' }),
  ),
})

export const SecurityCommonGetCertificatesSchema = t.Object({
  http_certificates_list: t.Optional(t.Array(SecurityCommonCertificatesDetailSchema)),
  transport_certificates_list: t.Optional(t.Array(SecurityCommonCertificatesDetailSchema)),
})

export const SecurityCommonGetCertificatesNewSchema = t.Intersect([
  NodesCommonNodesResponseBaseSchema,
  t.Object({
    cluster_name: t.Optional(t.String({ description: 'Name of this cluster.' })),
    nodes: t.Optional(t.Record(t.String(), SecurityCommonCertificatesPerNodeSchema)),
  }),
])

export const SecurityCommonHealthInfoSchema = t.Object({
  message: t.Optional(t.Union([t.String(), t.Null()])),
  mode: t.Optional(t.String()),
  status: t.Optional(t.String()),
  settings: t.Optional(t.Object({})),
})

export const SecurityCommonIndexPermissionSchema = t.Object({
  index_patterns: t.Optional(t.Array(t.String())),
  dls: t.Optional(t.String()),
  fls: t.Optional(t.Array(t.String())),
  masked_fields: t.Optional(t.Array(t.String())),
  allowed_actions: t.Optional(t.Array(t.String())),
})

export const SecurityCommonInternalServerErrorSchema = t.Object({
  error: t.Optional(t.String({ description: 'Error message during request execution.' })),
})

export const SecurityCommonMultiTenancyConfigSchema = t.Object({
  default_tenant: t.Optional(t.String()),
  private_tenant_enabled: t.Optional(t.Boolean()),
  multitenancy_enabled: t.Optional(t.Boolean()),
  sign_in_options: t.Optional(t.Array(t.String())),
})

export const SecurityCommonOBOTokenSchema = t.Object({
  description: t.String({
    description: 'The description supplied by the user to describe the token.',
  }),
  service: t.Optional(
    t.String({ description: 'The name of the service when generating a token for that service.' }),
  ),
  duration: t.Optional(t.String({ description: 'A duration in seconds.' })),
})

export const SecurityCommonOkSchema = t.Object({
  status: t.Optional(t.Union([t.Number(), t.String()])),
  message: t.Optional(
    t.String({ description: 'The message returned as part of an `OK` response.' }),
  ),
})

export const SecurityCommonPatchOperationSchema = t.Object({
  op: t.String({
    description:
      'The operation to perform, such as `remove`, `add`, `replace`, `move`, `copy`, or `test`.',
  }),
  path: t.String({ description: 'The path to the resource.' }),
  value: t.Optional(t.Unknown()),
})

export const SecurityCommonPermissionsInfoSchema = t.Object({
  user: t.Optional(t.String()),
  user_name: t.Optional(t.String()),
  has_api_access: t.Optional(t.Boolean()),
  disabled_endpoints: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'An object with disabled APIs as keys and an array of HTTP methods as values.',
    }),
  ),
})

export const SecurityCommonTenantPermissionSchema = t.Object({
  tenant_patterns: t.Optional(t.Array(t.String())),
  allowed_actions: t.Optional(t.Array(t.String())),
})

export const SecurityCommonRoleSchema = t.Object({
  reserved: t.Optional(t.Boolean()),
  hidden: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  cluster_permissions: t.Optional(t.Array(t.String())),
  index_permissions: t.Optional(t.Array(SecurityCommonIndexPermissionSchema)),
  tenant_permissions: t.Optional(t.Array(SecurityCommonTenantPermissionSchema)),
  static: t.Optional(t.Boolean()),
})

export const SecurityCommonRoleMappingSchema = t.Object({
  hosts: t.Optional(t.Array(t.String())),
  users: t.Optional(t.Array(t.String())),
  reserved: t.Optional(t.Boolean()),
  hidden: t.Optional(t.Boolean()),
  backend_roles: t.Optional(t.Array(t.String())),
  and_backend_roles: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
})

export const SecurityCommonRoleMappingsSchema = t.Record(
  t.String(),
  SecurityCommonRoleMappingSchema,
)

export const SecurityCommonRolesMapSchema = t.Record(t.String(), SecurityCommonRoleSchema)

export const SecurityCommonSecurityConfigSchema = t.Object({
  config: t.Optional(SecurityCommonDynamicConfigSchema),
})

export const SecurityCommonSSLInfoSchema = t.Object({
  principal: t.Union([t.String({ description: "The user's principal." }), t.Null()]),
  peer_certificates: t.Union([
    t.Number({ description: 'The number of certificates.' }),
    t.String({ description: 'The number of certificates.' }),
  ]),
  peer_certificates_list: t.Optional(
    t.Union([
      t.Array(t.String(), { description: 'A list of domain names from peer certificates.' }),
      t.Null(),
    ]),
  ),
  local_certificates_list: t.Optional(
    t.Array(t.String(), { description: 'A list of domain names from local certificates.' }),
  ),
  ssl_protocol: t.Union([t.String({ description: 'The protocol for this SSL setup.' }), t.Null()]),
  ssl_cipher: t.Union([t.String({ description: 'The cipher for this SSL setup.' }), t.Null()]),
  ssl_openssl_available: t.Optional(t.Boolean({ description: 'Whether OpenSSL is available.' })),
  ssl_openssl_version: t.Optional(
    t.Union([
      t.Number({ description: 'Version of OpenSSL.' }),
      t.String({ description: 'Version of OpenSSL.' }),
    ]),
  ),
  ssl_openssl_version_string: t.Optional(
    t.Union([
      t.String({ description: 'The full version string for the OpenSSL version.' }),
      t.Null(),
    ]),
  ),
  ssl_openssl_non_available_cause: t.Optional(
    t.Union([t.String({ description: 'The reason OpenSSL is unavailable.' }), t.Null()]),
  ),
  ssl_openssl_supports_key_manager_factory: t.Optional(
    t.Boolean({ description: 'Whether `KMF` is supported.' }),
  ),
  ssl_openssl_supports_hostname_validation: t.Optional(
    t.Boolean({ description: 'Whether the hostname validation is supported.' }),
  ),
  ssl_provider_http: t.Union([
    t.String({ description: "Returns the HTTP provider's name." }),
    t.Null(),
  ]),
  ssl_provider_transport_server: t.String({ description: "Returns the transport server's name." }),
  ssl_provider_transport_client: t.String({ description: "Returns the transport client's name." }),
})

export const SecurityCommonTenantSchema = t.Object({
  reserved: t.Optional(t.Boolean()),
  hidden: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  static: t.Optional(t.Boolean()),
})

export const SecurityCommonTenantInfoSchema = t.Record(t.String(), t.String())

export const SecurityCommonTenantsMapSchema = t.Record(t.String(), SecurityCommonTenantSchema)

export const SecurityCommonUpgradeCheckSchema = t.Object({
  status: t.Optional(t.String()),
  upgradeAvailable: t.Optional(t.Boolean()),
  upgradeActions: t.Optional(t.Record(t.String(), t.Record(t.String(), t.Array(t.String())))),
})

export const SecurityCommonUpgradePerformSchema = t.Object({
  status: t.Optional(t.String()),
  upgrades: t.Optional(t.Record(t.String(), t.Record(t.String(), t.Array(t.String())))),
})

export const SecurityCommonUserAttributesSchema = t.Record(t.String(), t.String())

export const SecurityCommonUserSchema = t.Object({
  password: t.Optional(t.String()),
  hash: t.Optional(t.String()),
  reserved: t.Optional(t.Boolean()),
  hidden: t.Optional(t.Boolean()),
  backend_roles: t.Optional(t.Array(t.String())),
  attributes: t.Optional(SecurityCommonUserAttributesSchema),
  description: t.Optional(t.String()),
  opendistro_security_roles: t.Optional(t.Array(t.String())),
  static: t.Optional(t.Boolean()),
})

export const SecurityCommonUsersMapSchema = t.Record(t.String(), SecurityCommonUserSchema)

export const SecurityCommonWhoAmISchema = t.Object({
  dn: t.Optional(t.Union([t.String(), t.Null()])),
  is_admin: t.Optional(t.Boolean()),
  is_node_certificate_request: t.Optional(t.Boolean()),
})

export const SmCommonCronExpressionSchema = t.Object({
  expression: t.String({ description: 'The cron expression that defines the schedule.' }),
  timezone: t.String({ description: 'The timezone used for the cron schedule.' }),
})

export const SmCommonCronScheduleSchema = t.Object({
  cron: t.Optional(SmCommonCronExpressionSchema),
})

export const SmCommonCreationConfigSchema = t.Object({
  schedule: SmCommonCronScheduleSchema,
  time_limit: t.Optional(
    t.String({ description: 'The maximum amount of time for allowed snapshot creation.' }),
  ),
})

export const SmCommonDeletionConditionSchema = t.Object({
  max_age: t.Optional(t.String()),
  max_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  min_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SmCommonDeletionConfigSchema = t.Object({
  schedule: t.Optional(SmCommonCronScheduleSchema),
  condition: t.Optional(SmCommonDeletionConditionSchema),
  time_limit: t.Optional(
    t.String({
      description: 'The maximum amount of time allowed for snapshot deletion operations.',
    }),
  ),
})

export const SmCommonSnapshotConfigSchema = t.Object({
  date_format: t.Optional(t.String({ description: 'Default "yyyy-MM-dd\'T\'HH:mm:ss"' })),
  timezone: t.Optional(t.String({ description: 'Default UTC' })),
  indices: t.Optional(t.String({ description: 'Default "*"' })),
  repository: t.String(),
  ignore_unavailable: t.Optional(t.Boolean({ description: 'Default false' })),
  include_global_state: t.Optional(t.Boolean({ description: 'Default true' })),
  partial: t.Optional(t.Boolean({ description: 'Default false' })),
  metadata: t.Optional(t.Record(t.String(), t.String())),
})

export const SmCommonNotificationChannelSchema = t.Object({ id: t.String() })

export const SmCommonNotificationConditionsSchema = t.Object({
  creation: t.Optional(
    t.Boolean({
      description: 'Whether to send notifications for a successful snapshot creation.',
      default: true,
    }),
  ),
  deletion: t.Optional(
    t.Boolean({
      description: 'Whether to send notifications for a successful snapshot deletion.',
      default: false,
    }),
  ),
  failure: t.Optional(
    t.Boolean({
      description: 'Whether to send notifications for failed operations.',
      default: false,
    }),
  ),
  time_limit_exceeded: t.Optional(
    t.Boolean({
      description: 'Whether to send notifications when operations exceed time limits.',
      default: false,
    }),
  ),
})

export const SmCommonNotificationConfigSchema = t.Object({
  channel: t.Optional(SmCommonNotificationChannelSchema),
  conditions: t.Optional(SmCommonNotificationConditionsSchema),
})

export const SmCommonCreateUpdatePolicyRequestSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'A user-provided description of the snapshot policy.' }),
  ),
  creation: SmCommonCreationConfigSchema,
  deletion: t.Optional(SmCommonDeletionConfigSchema),
  snapshot_config: SmCommonSnapshotConfigSchema,
  notification: t.Optional(SmCommonNotificationConfigSchema),
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the policy should be enabled at creation.', default: true }),
  ),
})

export const SmCommonExecutionInfoSchema = t.Object({
  message: t.Optional(
    t.String({ description: 'A detailed message about the policy execution result.' }),
  ),
  cause: t.Optional(
    t.String({ description: 'The reason policy execution failed, if applicable.' }),
  ),
})

export const SmCommonExecutionMetadataSchema = t.Object({
  info: t.Optional(SmCommonExecutionInfoSchema),
})

export const SmCommonTriggerMetadataSchema = t.Object({
  time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'When the policy was triggered.' }),
  ),
})

export const SmCommonRetryMetadataSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of retry attempts made.' }),
  ),
})

export const SmCommonStateMetadataSchema = t.Object({
  current_state: t.Optional(
    t.String({ description: 'The current state of the policy execution.' }),
  ),
  trigger: t.Optional(SmCommonTriggerMetadataSchema),
  latest_execution: t.Optional(SmCommonExecutionMetadataSchema),
  retry: t.Optional(SmCommonRetryMetadataSchema),
})

export const SmCommonExplainedPolicySchema = t.Object({
  name: t.Optional(t.String()),
  creation: t.Optional(SmCommonStateMetadataSchema),
  deletion: t.Optional(SmCommonStateMetadataSchema),
  policy_seq_no: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  policy_primary_term: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enabled: t.Optional(t.Boolean()),
})

export const SmCommonIntervalUnitSchema = t.UnionEnum(['Days', 'Hours', 'Minutes'], {
  default: undefined,
})

export const SmCommonIntervalConfigSchema = t.Object({
  start_time: t.Integer({
    maximum: 9007199254740991,
    description: 'When the interval schedule should start.',
  }),
  period: t.Integer({
    maximum: 9007199254740991,
    description: 'The number of time units between executions.',
  }),
  unit: SmCommonIntervalUnitSchema,
})

export const SmCommonIntervalScheduleSchema = t.Object({
  interval: t.Optional(SmCommonIntervalConfigSchema),
})

export const SmCommonSMPolicySchema = t.Object({
  name: t.String({ description: 'The unique identifier for the snapshot policy.' }),
  description: t.String(),
  schema_version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The version number of the policy schema.',
    }),
  ),
  creation: SmCommonCreationConfigSchema,
  deletion: t.Optional(SmCommonDeletionConfigSchema),
  snapshot_config: SmCommonSnapshotConfigSchema,
  notification: t.Optional(SmCommonNotificationConfigSchema),
  schedule: t.Optional(SmCommonIntervalScheduleSchema),
  enabled: t.Optional(t.Boolean()),
  last_updated_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'When the policy was last modified.' }),
  ),
  enabled_time: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'When the policy was last enabled.' }),
  ),
})

export const SmCommonListedPolicySchema = t.Object({
  _id: t.String({ description: 'The policy ID.' }),
  _seq_no: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The sequence number for optimistic concurrency control.',
    }),
  ),
  _primary_term: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The primary term for optimistic concurrency control.',
    }),
  ),
  sm_policy: SmCommonSMPolicySchema,
})

export const SmCommonGetPoliciesResponseSchema = t.Object({
  total_policies: t.Integer({
    maximum: 9007199254740991,
    description: 'The total number of policies found.',
  }),
  policies: t.Array(SmCommonListedPolicySchema, {
    description: 'A list of snapshot management policies.',
  }),
})

export const SmCommonPolicyExplanationSchema = t.Object({
  policies: t.Optional(t.Array(SmCommonExplainedPolicySchema)),
})

export const SmCommonPolicyResponseSchema = t.Object({
  _id: t.String({ description: 'The policy ID.' }),
  _version: t.Integer({
    maximum: 9007199254740991,
    description: 'The version number of the policy document.',
  }),
  _seq_no: t.Integer({
    maximum: 9007199254740991,
    description: 'The sequence number for optimistic concurrency control.',
  }),
  _primary_term: t.Integer({
    maximum: 9007199254740991,
    description: 'The primary term for optimistic concurrency control.',
  }),
  sm_policy: SmCommonSMPolicySchema,
})

export const SnapshotCommonFileCountSnapshotStatsSchema = t.Object({
  file_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of files in the snapshot.',
    }),
  ),
  size_in_bytes: t.Optional(CommonByteCountSchema),
})

export const SnapshotCommonRepositorySettingsSchema = t.Object(
  {
    chunk_size: t.Optional(t.String({ description: 'The chunk size for the repository.' })),
    compress: t.Optional(CommonStringifiedBooleanSchema),
    concurrent_streams: t.Optional(CommonStringifiedIntegerSchema),
    location: t.Optional(t.String({ description: 'The location where snapshots are stored.' })),
    read_only: t.Optional(CommonStringifiedBooleanSchema),
  },
  { description: 'The settings for the snapshot repository.' },
)

export const SnapshotCommonRepositorySchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'The type of the snapshot repository.' })),
    uuid: t.Optional(CommonUuidSchema),
    settings: t.Optional(SnapshotCommonRepositorySettingsSchema),
  },
  { description: 'The name of the repository to store the snapshot.' },
)

export const SnapshotCommonSnapshotShardsStatsStageSchema = t.Union([
  t.Literal('DONE', {
    description:
      'The number of shards in the snapshot that were successfully stored in the repository.',
  }),
  t.Literal('FAILURE', {
    description:
      'The number of shards in the snapshot that were not successfully stored in the repository.',
  }),
  t.Literal('FINALIZE', {
    description:
      'The number of shards in the snapshot that are in the finalizing stage of being stored in the repository.',
  }),
  t.Literal('INIT', {
    description:
      'The number of shards in the snapshot that are in the initializing stage of being stored in the repository.',
  }),
  t.Literal('STARTED', {
    description:
      'The number of shards in the snapshot that are in the started stage of being stored in the repository.',
  }),
])

export const SnapshotCommonSnapshotShardsStatsSummaryItemSchema = t.Object({
  file_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of files in the shard snapshot.',
    }),
  ),
  size_in_bytes: t.Optional(CommonByteCountSchema),
})

export const SnapshotCommonSnapshotShardsStatsSummarySchema = t.Object({
  incremental: t.Optional(SnapshotCommonSnapshotShardsStatsSummaryItemSchema),
  processed: t.Optional(SnapshotCommonSnapshotShardsStatsSummaryItemSchema),
  total: t.Optional(SnapshotCommonSnapshotShardsStatsSummaryItemSchema),
  start_time_in_millis: t.Optional(CommonUnitMillisSchema),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: t.Optional(CommonUnitMillisSchema),
})

export const SnapshotCommonSnapshotShardsStatusSchema = t.Object({
  node: t.Optional(CommonNodeIdSchema),
  reason: t.Optional(t.String({ description: 'The reason for the current shard status.' })),
  stage: SnapshotCommonSnapshotShardsStatsStageSchema,
  stats: SnapshotCommonSnapshotShardsStatsSummarySchema,
})

export const SnapshotCommonSnapshotShardsStatsSchema = t.Object({
  done: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of completed shard snapshots.',
    }),
  ),
  failed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of failed shard snapshots.',
    }),
  ),
  finalizing: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of finalizing shard snapshots.',
    }),
  ),
  initializing: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of initializing shard snapshots.',
    }),
  ),
  started: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of started shard snapshots.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The total number of shard snapshots.',
    }),
  ),
})

export const SnapshotCommonSnapshotStatsSchema = t.Object({
  incremental: t.Optional(SnapshotCommonFileCountSnapshotStatsSchema),
  processed: t.Optional(SnapshotCommonFileCountSnapshotStatsSchema),
  start_time_in_millis: t.Optional(CommonUnitMillisSchema),
  time: t.Optional(CommonDurationSchema),
  time_in_millis: t.Optional(CommonUnitMillisSchema),
  total: t.Optional(SnapshotCommonFileCountSnapshotStatsSchema),
})

export const SnapshotCommonSnapshotIndexStatsSchema = t.Object({
  shards: t.Optional(
    t.Record(t.String(), SnapshotCommonSnapshotShardsStatusSchema, {
      description: 'The status of individual shards in the snapshot.',
    }),
  ),
  shards_stats: t.Optional(SnapshotCommonSnapshotShardsStatsSchema),
  stats: t.Optional(SnapshotCommonSnapshotStatsSchema),
})

export const SnapshotCommonSnapshotShardFailureSchema = t.Object({
  index: t.Optional(CommonIndexNameSchema),
  node_id: t.Optional(CommonIdSchema),
  reason: t.Optional(t.String({ description: 'The reason for the shard failure.' })),
  shard_id: t.Optional(CommonIdSchema),
  status: t.Optional(t.String({ description: 'The status of the failed shard.' })),
})

export const SnapshotCommonSnapshotInfoSchema = t.Object({
  data_streams: t.Optional(
    t.Array(t.String(), { description: 'The list of data streams included in the snapshot.' }),
  ),
  duration: t.Optional(CommonDurationSchema),
  duration_in_millis: t.Optional(CommonUnitMillisSchema),
  end_time: t.Optional(CommonDateTimeSchema),
  end_time_in_millis: t.Optional(CommonUnitMillisSchema),
  failures: t.Optional(
    t.Array(SnapshotCommonSnapshotShardFailureSchema, {
      description: 'The list of shard failures that occurred during the snapshot.',
    }),
  ),
  include_global_state: t.Optional(
    t.Boolean({ description: 'Whether the snapshot includes the cluster state.' }),
  ),
  indices: t.Optional(
    t.Array(CommonIndexNameSchema, {
      description: 'The list of indexes included in the snapshot.',
    }),
  ),
  metadata: t.Optional(CommonMetadataSchema),
  pinned_timestamp: t.Optional(CommonUnitMillisSchema),
  reason: t.Optional(t.String({ description: 'The reason for the snapshot creation.' })),
  remote_store_index_shallow_copy: t.Optional(
    t.Boolean({ description: 'Whether the snapshot uses remote store index shallow copy.' }),
  ),
  snapshot: t.Optional(CommonNameSchema),
  shards: t.Optional(CommonShardStatisticsSchema),
  start_time: t.Optional(CommonDateTimeSchema),
  start_time_in_millis: t.Optional(CommonUnitMillisSchema),
  state: t.Optional(t.String({ description: 'The current state of the snapshot.' })),
  uuid: t.Optional(CommonUuidSchema),
  version: t.Optional(CommonVersionStringSchema),
  version_id: t.Optional(CommonVersionNumberSchema),
})

export const SnapshotCommonSnapshotStatusSchema = t.Object({
  include_global_state: t.Optional(
    t.Boolean({ description: 'Whether the snapshot includes the cluster state.' }),
  ),
  indices: t.Optional(
    t.Record(t.String(), SnapshotCommonSnapshotIndexStatsSchema, {
      description: 'The status of indexes in the snapshot.',
    }),
  ),
  repository: t.Optional(
    t.String({ description: 'The name of the repository containing the snapshot.' }),
  ),
  shards_stats: t.Optional(SnapshotCommonSnapshotShardsStatsSchema),
  snapshot: t.Optional(t.String({ description: 'The name of the snapshot.' })),
  state: t.Optional(t.String({ description: 'The current state of the snapshot.' })),
  stats: t.Optional(SnapshotCommonSnapshotStatsSchema),
  uuid: t.Optional(CommonUuidSchema),
})

export const SnapshotCleanupRepositoryCleanupRepositoryResultsSchema = t.Object({
  deleted_blobs: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of binary large objects (blobs) removed during cleanup.',
  }),
  deleted_bytes: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The number of bytes freed by cleanup operations.',
  }),
})

export const SnapshotRestoreSnapshotRestoreSchema = t.Object({
  indices: t.Array(CommonIndexNameSchema, {
    description: 'The list of indexes that were restored.',
  }),
  snapshot: t.String({ description: 'The name of the snapshot that was restored.' }),
  shards: CommonShardStatisticsSchema,
})

export const SnapshotVerifyRepositoryCompactNodeInfoSchema = t.Object({ name: CommonNameSchema })

export const SqlCommonCursorSchema = t.Object({
  keep_alive: t.Optional(t.String({ description: 'The time to keep cursors alive.' })),
})

export const SqlCommonExplainSchema = t.Object({
  query: t.Optional(t.String({ description: 'The SQL query to explain.' })),
  filter: t.Optional(
    t.Object({}, { description: 'The filter to apply when explaining the query.' }),
  ),
  fetch_size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of results to analyze.' }),
  ),
})

export const SqlCommonExplainBodySchema = t.Recursive((Self) =>
  t.Object({
    name: t.Optional(t.String({ description: 'The name of the execution step.' })),
    description: t.Optional(t.Object({}, { description: 'The details about the execution step.' })),
    children: t.Optional(t.Array(Self, { description: 'The child steps in the execution plan.' })),
  }),
)

export const SqlCommonExplainResponseSchema = t.Object({
  root: t.Optional(SqlCommonExplainBodySchema),
})

export const SqlCommonPplSchema = t.Object({
  enabled: t.Optional(
    t.Union([t.Boolean(), t.String()], { description: 'Whether the PPL plugin is enabled.' }),
  ),
})

export const SqlCommonPluginsQuerySchema = t.Object({
  memory_limit: t.Optional(t.String({ description: 'The maximum memory allowed for queries.' })),
  size_limit: t.Optional(
    t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description: 'The maximum result set size.',
    }),
  ),
})

export const SqlCommonSqlSchema = t.Object({
  enabled: t.Optional(
    t.Union([t.Boolean(), t.String()], { description: 'Whether the SQL plugin is enabled.' }),
  ),
  slowlog: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description: 'The threshold in milliseconds for logging slow queries.',
    }),
  ),
  cursor: t.Optional(SqlCommonCursorSchema),
})

export const SqlCommonPluginsSchema = t.Object({
  ppl: t.Optional(SqlCommonPplSchema),
  query: t.Optional(SqlCommonPluginsQuerySchema),
  sql: t.Optional(SqlCommonSqlSchema),
})

export const SqlCommonQuerySchema = t.Object({
  query: t.Optional(t.String({ description: 'The SQL query string to execute.' })),
  filter: t.Optional(t.Object({}, { description: 'The filter to apply to query results.' })),
  fetch_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of results to return in each response.',
    }),
  ),
})

export const SqlCommonQueryResponseSchema = t.Object({
  schema: t.Optional(t.Array(t.Object({}), { description: 'The schema of the query result.' })),
  datarows: t.Optional(
    t.Array(t.Array(t.Unknown()), { description: 'The rows of data returned by the query.' }),
  ),
  cursor: t.Optional(t.String({ description: 'The cursor identifier for pagination.' })),
  total: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The total number of hits.' }),
  ),
  size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of rows in the current response.',
    }),
  ),
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The status code of the response.' }),
  ),
})

export const SqlCommonSqlCloseSchema = t.Object({
  cursor: t.Optional(t.String({ description: 'The cursor identifier to close.' })),
})

export const SqlCommonSqlCloseResponseSchema = t.Object({
  succeeded: t.Optional(t.Boolean({ description: 'Whether the cursor was closed successfully.' })),
})

export const SqlCommonTransientSchema = t.Object({ plugins: t.Optional(SqlCommonPluginsSchema) })

export const SqlCommonSqlSettingsSchema = t.Object({
  transient: t.Optional(SqlCommonTransientSchema),
})

export const SqlCommonTransientPlainSchema = t.Object({
  'plugins.sql.enabled': t.Optional(
    t.Boolean({ description: 'Whether the SQL plugin is enabled.' }),
  ),
  'plugins.ppl.enabled': t.Optional(
    t.Boolean({ description: 'Whether the PPL plugin is enabled.' }),
  ),
  'plugins.sql.slowlog': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The threshold in milliseconds for logging slow queries.',
    }),
  ),
  'plugins.sql.cursor.keep_alive': t.Optional(
    t.String({ description: 'The time to keep cursors alive.' }),
  ),
  'plugins.query.memory_limit': t.Optional(
    t.String({ description: 'The maximum memory allowed for queries.' }),
  ),
  'plugins.query.size_limit': t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The maximum result set size.' }),
  ),
})

export const SqlCommonSqlSettingsPlainSchema = t.Object({
  transient: t.Optional(SqlCommonTransientPlainSchema),
})

export const SqlCommonSqlSettingsResponseSchema = t.Object({
  acknowledged: t.Optional(t.Boolean({ description: 'Whether the settings were acknowledged.' })),
  persistent: t.Optional(
    t.Object({}, { description: 'The permanent settings that persist through restarts.' }),
  ),
  transient: t.Optional(SqlCommonTransientSchema),
})

export const SqlCommonStatsSchema = t.Object({
  start_time: t.Optional(t.String({ description: 'When the query execution started.' })),
  end_time: t.Optional(t.Object({}, { description: 'When the query execution ended.' })),
  cluster_name: t.Optional(
    t.Object({}, { description: 'The name of the cluster executing the query.' }),
  ),
  index: t.Optional(t.Object({}, { description: 'The index information for the query.' })),
  query: t.Optional(t.Object({}, { description: 'The query information.' })),
  user: t.Optional(t.Object({}, { description: 'The user information.' })),
  execution_time: t.Optional(t.Object({}, { description: 'The time taken to execute the query.' })),
})

export const TasksCommonGroupBySchema = t.UnionEnum(['nodes', 'none', 'parents'], {
  default: undefined,
})

export const TasksCommonTaskExecutingNodeSchema = t.Intersect([
  CommonBaseNodeSchema,
  t.Object({ tasks: t.Record(t.String(), TasksCommonTaskInfoSchema) }),
])

export const TasksCommonTaskGroupSchema = t.Recursive((Self) =>
  t.Intersect([TasksCommonTaskInfoBaseSchema, t.Object({ children: t.Optional(t.Array(Self)) })]),
)

export const TasksCommonTaskInfosSchema = t.Union([
  t.Array(TasksCommonTaskInfoSchema, { title: 'grouped_by_none' }),
  t.Record(t.String(), TasksCommonTaskGroupSchema, { title: 'grouped_by_parents' }),
])

export const TasksCommonTaskListResponseBaseSchema = t.Object({
  node_failures: t.Optional(t.Array(CommonErrorCauseSchema)),
  task_failures: t.Optional(t.Array(CommonTaskFailureSchema)),
  nodes: t.Optional(
    t.Record(t.String(), TasksCommonTaskExecutingNodeSchema, {
      description:
        'Task information grouped by node, if `group_by` was set to `node` (the default).',
    }),
  ),
  tasks: t.Optional(TasksCommonTaskInfosSchema),
})

export const TasksCommonTaskResponseSchema = CommonBulkByScrollResponseBaseSchema

export const TransformsCommonContinuousStatsSchema = t.Object({
  last_timestamp: t.Optional(t.Number()),
  documents_behind: t.Optional(t.Record(t.String(), t.Number())),
})

export const TransformsCommonDateHistogramGroupSchema = t.Object({
  fixed_interval: t.Optional(t.String()),
  calendar_interval: t.Optional(t.String()),
  timezone: t.Optional(t.String()),
  source_field: t.Optional(t.String()),
  target_field: t.Optional(t.String()),
})

export const TransformsCommonExplainStatsSchema = t.Object({
  pages_processed: t.Optional(t.Number()),
  documents_processed: t.Optional(t.Number()),
  documents_indexed: t.Optional(t.Number()),
  index_time_in_millis: t.Optional(t.Number()),
  search_time_in_millis: t.Optional(t.Number()),
})

export const TransformsCommonTransformMetadataSchema = t.Object({
  continuous_stats: t.Optional(TransformsCommonContinuousStatsSchema),
  transform_id: t.Optional(t.String()),
  last_updated_at: t.Optional(t.Number()),
  status: t.Optional(t.String()),
  failure_reason: t.Optional(t.String()),
  stats: t.Optional(TransformsCommonExplainStatsSchema),
})

export const TransformsCommonExplainSchema = t.Object({
  metadata_id: t.Optional(t.Union([t.String(), t.Null()])),
  transform_metadata: t.Optional(t.Union([TransformsCommonTransformMetadataSchema, t.Null()])),
})

export const TransformsCommonExplainResponseSchema = t.Record(
  t.String(),
  TransformsCommonExplainSchema,
)

export const TransformsCommonHistogramGroupSchema = t.Object({
  source_field: t.Optional(t.String()),
  target_field: t.Optional(t.String()),
  interval: t.Optional(t.String()),
})

export const TransformsCommonTermsGroupSchema = t.Object({
  source_field: t.Optional(t.String()),
  target_field: t.Optional(t.String()),
})

export const TransformsCommonGroupsConfigItemSchema = t.Object(
  {
    histogram: t.Optional(TransformsCommonHistogramGroupSchema),
    date_histogram: t.Optional(TransformsCommonDateHistogramGroupSchema),
    terms: t.Optional(TransformsCommonTermsGroupSchema),
  },
  { minProperties: 1, maxProperties: 1 },
)

export const TransformsCommonPreviewSchema = t.Object({
  documents: t.Optional(t.Array(t.Object({}))),
})

export const TransformsCommonScheduleIntervalSchema = t.Object({
  start_time: t.Optional(t.Number()),
  period: t.Optional(t.Number()),
  unit: t.Optional(t.String()),
})

export const TransformsCommonScheduleSchema = t.Object({
  interval: TransformsCommonScheduleIntervalSchema,
})

export const TransformsCommonTransformSchema = t.Object({
  transform_id: t.Optional(t.String()),
  schema_version: t.Optional(t.Number()),
  continuous: t.Optional(t.Boolean()),
  schedule: t.Optional(TransformsCommonScheduleSchema),
  metadata_id: t.Optional(t.Union([t.String(), t.Null()])),
  updated_at: t.Optional(t.Number()),
  enabled: t.Optional(t.Boolean()),
  enabled_at: t.Optional(t.Union([t.Number(), t.Null()])),
  description: t.Optional(t.String()),
  source_index: t.Optional(t.String()),
  data_selection_query: t.Optional(CommonQueryDslQueryContainerSchema),
  target_index: t.Optional(t.String()),
  roles: t.Optional(t.Array(t.String())),
  page_size: t.Optional(t.Number()),
  groups: t.Optional(t.Array(TransformsCommonGroupsConfigItemSchema)),
  aggregations: t.Optional(t.Record(t.String(), TransformsCommonGroupsConfigItemSchema)),
})

export const TransformsCommonTransformRequestSchema = t.Object({
  transform: TransformsCommonTransformSchema,
})

export const TransformsCommonTransformResponseSchema = t.Object({
  _id: t.Optional(CommonIdSchema),
  _primary_term: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  _seq_no: t.Optional(CommonSequenceNumberSchema),
  _version: t.Optional(CommonVersionNumberSchema),
  transform: t.Optional(TransformsCommonTransformSchema),
})

export const TransformsCommonTransformsResponseSchema = t.Object({
  total_transforms: t.Optional(t.Number()),
  transforms: t.Optional(t.Array(TransformsCommonTransformResponseSchema)),
})

export const UbiCommonInitializeSchema = t.String()

export const WlmCommonResiliencyModeSchema = t.UnionEnum(['enforced', 'monitor', 'soft'], {
  default: undefined,
})

export const WlmCommonQueryGroupCreateSchema = t.Object({
  name: t.String(),
  resiliency_mode: WlmCommonResiliencyModeSchema,
  resource_limits: t.Union([
    t.Object({
      memory: t.Number({ format: 'double' }),
      cpu: t.Optional(t.Number({ format: 'double' })),
    }),
    t.Object({
      memory: t.Optional(t.Number({ format: 'double' })),
      cpu: t.Number({ format: 'double' }),
    }),
  ]),
})

export const WlmCommonQueryGroupResponseSchema = t.Object({
  _id: t.String({
    description:
      "The ID of the query group, which can be used to associate query requests with the group and enforce the group's resource limits.",
  }),
  name: t.String({ description: 'The name of the query group.' }),
  resiliency_mode: WlmCommonResiliencyModeSchema,
  updated_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The time at which the query group was last updated.',
  }),
  resource_limits: t.Union(
    [
      t.Object({
        memory: t.Number({ format: 'double' }),
        cpu: t.Optional(t.Number({ format: 'double' })),
      }),
      t.Object({
        memory: t.Optional(t.Number({ format: 'double' })),
        cpu: t.Number({ format: 'double' }),
      }),
    ],
    { description: 'The resource limits for query requests in the query group.' },
  ),
})

export const WlmCommonResourceLimitsSchemaSchema = t.Object({
  memory: t.Optional(t.Number({ format: 'double' })),
  cpu: t.Optional(t.Number({ format: 'double' })),
})

export const WlmCommonQueryGroupUpdateSchema = t.Object({
  resiliency_mode: t.Optional(WlmCommonResiliencyModeSchema),
  resource_limits: t.Optional(WlmCommonResourceLimitsSchemaSchema),
})

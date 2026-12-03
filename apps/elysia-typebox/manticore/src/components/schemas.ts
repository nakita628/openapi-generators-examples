import { t } from 'elysia'

export const AggCompositeTermSchema = t.Object(
  { field: t.String({ example: 'field1', description: 'Name of field to operate with' }) },
  {
    additionalProperties: false,
    description: 'Object representing a term to be used in composite aggregation.',
  },
)

export const AggCompositeSourceSchema = t.Object(
  { terms: AggCompositeTermSchema },
  {
    additionalProperties: false,
    description: 'Object containing terms used for composite aggregation.',
  },
)

export const AggHistogramSchema = t.Object(
  {
    field: t.String({ example: 'field', description: 'Field to group by' }),
    interval: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Interval of the histogram values',
    }),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Offset of the histogram values. Default value is 0.',
      }),
    ),
    keyed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  },
)

export const AggDateHistogramSchema = t.Object(
  {
    field: t.String({ example: 'field', description: 'Field to group by' }),
    calendar_interval: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Interval of the histogram values',
    }),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Offset of the histogram values. Default value is 0.',
      }),
    ),
    keyed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  },
)

export const RangeSchema = t.Object(
  { from: t.Optional(t.Unknown()), to: t.Optional(t.Unknown()) },
  { additionalProperties: false, description: 'An aggregation range.\n' },
)

export const AggRangeSchema = t.Object(
  {
    field: t.String({ example: 'price', description: 'Attribute to group by' }),
    ranges: t.Array(RangeSchema, { minItems: 1, description: 'Ordered list of ranges' }),
    keyed: t.Optional(
      t.Boolean({
        description:
          'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
  },
)

export const AggCompositeSchema = t.Object(
  {
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Maximum number of composite buckets in the result',
      }),
    ),
    sources: t.Optional(
      t.Array(
        t.Record(t.String(), AggCompositeSourceSchema, {
          description: 'List of objects that contain terms used for composite aggregation.',
        }),
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
  },
)

export const AggTermsSchema = t.Object(
  {
    field: t.String({ example: 'field1', description: 'Name of attribute to aggregate by' }),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1000,
        description: 'Maximum number of buckets in the result',
      }),
    ),
  },
  { additionalProperties: false, description: 'Object containing term fields to aggregate on' },
)

export const AggTDigestSchema = t.Object(
  {
    compression: t.Optional(
      t.Number({ example: 200, description: 'Accuracy/memory trade-off. Default is 200.' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'T-Digest settings for approximate statistical aggregations',
  },
)

export const AggPercentilesSchema = t.Object(
  {
    field: t.String({
      example: 'latency',
      description: 'Numeric field to calculate percentiles for',
    }),
    values: t.Optional(
      t.Array(t.Number(), {
        example: [5, 50, 95],
        description:
          'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
      }),
    ),
    keyed: t.Optional(
      t.Boolean({
        description:
          'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: t.Optional(AggTDigestSchema),
  },
  {
    additionalProperties: false,
    description:
      'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export const AggPercentileRanksSchema = t.Object(
  {
    field: t.String({
      example: 'latency',
      description: 'Numeric field to calculate percentile ranks for',
    }),
    values: t.Array(t.Number(), { example: [10, 150, 1500], description: 'Input values to rank' }),
    keyed: t.Optional(
      t.Boolean({
        description:
          'Return an object keyed by input value when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: t.Optional(AggTDigestSchema),
  },
  {
    additionalProperties: false,
    description:
      'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export const AggMedianAbsoluteDeviationSchema = t.Object(
  {
    field: t.String({ example: 'latency', description: 'Numeric field to calculate MAD for' }),
    tdigest: t.Optional(AggTDigestSchema),
  },
  {
    additionalProperties: false,
    description:
      'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export const AggMetricSchema = t.Object(
  { field: t.String({ example: 'rental_rate', description: 'Numeric field to aggregate' }) },
  { additionalProperties: false, description: 'Metric aggregation over a numeric field' },
)

export const AggregationSchema = t.Object(
  {
    terms: t.Optional(AggTermsSchema),
    sort: t.Optional(t.Array(t.Unknown())),
    composite: t.Optional(AggCompositeSchema),
    histogram: t.Optional(AggHistogramSchema),
    date_histogram: t.Optional(AggDateHistogramSchema),
    range: t.Optional(AggRangeSchema),
    date_range: t.Optional(AggRangeSchema),
    percentiles: t.Optional(AggPercentilesSchema),
    percentile_ranks: t.Optional(AggPercentileRanksSchema),
    median_absolute_deviation: t.Optional(AggMedianAbsoluteDeviationSchema),
    min: t.Optional(AggMetricSchema),
    max: t.Optional(AggMetricSchema),
    sum: t.Optional(AggMetricSchema),
    avg: t.Optional(AggMetricSchema),
  },
  { description: 'Object used for grouping search results' },
)

export const DocumentIdSchema = t.Integer({ format: 'uint64', maximum: 9007199254740991 })

export const FulltextFilterSchema = t.Object(
  {
    query_string: t.Optional(t.String({ description: 'Filter object defining a query string' })),
    match: t.Optional(
      t.Object(
        {},
        {
          description:
            'Filter object defining a match keyword passed as a string or in a Match object',
        },
      ),
    ),
    match_phrase: t.Optional(
      t.Object({}, { description: 'Filter object defining a match phrase' }),
    ),
    match_all: t.Optional(t.Object({}, { description: 'Filter object to select all documents' })),
  },
  {
    additionalProperties: false,
    description: 'Defines a type of filter for full-text search queries',
  },
)

export const GeoDistanceSchema = t.Object(
  {
    location_anchor: t.Optional(
      t.Object(
        {
          lat: t.Optional(t.Number({ description: 'Latitude of the anchor point' })),
          lon: t.Optional(t.Number({ description: 'Longitude of the anchor point' })),
        },
        {
          additionalProperties: false,
          description: 'Specifies the location of the pin point used for search',
        },
      ),
    ),
    location_source: t.Optional(
      t.String({ description: 'Field name in the document that contains location data' }),
    ),
    distance_type: t.Optional(
      t.UnionEnum(['adaptive', 'haversine'], {
        description: 'Algorithm used to calculate the distance',
        default: undefined,
      }),
    ),
    distance: t.Optional(
      t.String({
        pattern:
          '/^\\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$/',
        description: 'The distance from the anchor point to filter results by',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Object to perform geo-distance based filtering on queries',
  },
)

export const BoolFilterSchema = t.Recursive((Self) =>
  t.Object(
    {
      must: t.Optional(
        t.Array(
          t.Intersect(
            [
              FulltextFilterSchema,
              t.Object(
                {
                  bool: t.Optional(Self),
                  equals: t.Optional(t.Unknown()),
                  in: t.Optional(
                    t.Object(
                      {},
                      { description: 'Filter to match a given set of attribute values.' },
                    ),
                  ),
                  range: t.Optional(
                    t.Object(
                      {},
                      {
                        description:
                          'Filter to match a given range of attribute values passed in Range objects',
                      },
                    ),
                  ),
                  geo_distance: t.Optional(GeoDistanceSchema),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
            },
          ),
          { description: 'Query clauses that must match for the document to be included' },
        ),
      ),
      must_not: t.Optional(
        t.Array(
          t.Intersect(
            [
              FulltextFilterSchema,
              t.Object(
                {
                  bool: t.Optional(Self),
                  equals: t.Optional(t.Unknown()),
                  in: t.Optional(
                    t.Object(
                      {},
                      { description: 'Filter to match a given set of attribute values.' },
                    ),
                  ),
                  range: t.Optional(
                    t.Object(
                      {},
                      {
                        description:
                          'Filter to match a given range of attribute values passed in Range objects',
                      },
                    ),
                  ),
                  geo_distance: t.Optional(GeoDistanceSchema),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
            },
          ),
          { description: 'Query clauses that must not match for the document to be included' },
        ),
      ),
      should: t.Optional(
        t.Array(
          t.Intersect(
            [
              FulltextFilterSchema,
              t.Object(
                {
                  bool: t.Optional(Self),
                  equals: t.Optional(t.Unknown()),
                  in: t.Optional(
                    t.Object(
                      {},
                      { description: 'Filter to match a given set of attribute values.' },
                    ),
                  ),
                  range: t.Optional(
                    t.Object(
                      {},
                      {
                        description:
                          'Filter to match a given range of attribute values passed in Range objects',
                      },
                    ),
                  ),
                  geo_distance: t.Optional(GeoDistanceSchema),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
            },
          ),
          { description: 'Query clauses that should be matched, but are not required' },
        ),
      ),
    },
    { additionalProperties: false },
  ),
)

export const QueryFilterSchema = t.Intersect(
  [
    FulltextFilterSchema,
    t.Object(
      {
        bool: t.Optional(BoolFilterSchema),
        equals: t.Optional(t.Unknown()),
        in: t.Optional(
          t.Object({}, { description: 'Filter to match a given set of attribute values.' }),
        ),
        range: t.Optional(
          t.Object(
            {},
            {
              description:
                'Filter to match a given range of attribute values passed in Range objects',
            },
          ),
        ),
        geo_distance: t.Optional(GeoDistanceSchema),
      },
      { additionalProperties: false },
    ),
  ],
  {
    description:
      'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
  },
)

export const KnnSchema = t.Object(
  {
    field: t.String({ description: 'Field to perform the k-nearest neighbor search on' }),
    k: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Deprecated. Use the top-level `limit` parameter instead.',
        deprecated: true,
      }),
    ),
    query: t.Optional(t.Union([t.String(), t.Array(t.Number())])),
    query_vector: t.Optional(
      t.Array(t.Number(), { description: 'The vector used as input for the KNN search' }),
    ),
    doc_id: t.Optional(DocumentIdSchema),
    ef: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Optional parameter controlling the accuracy of the search',
      }),
    ),
    rescore: t.Optional(
      t.Boolean({ description: 'Optional parameter enabling KNN rescoring (disabled by default)' }),
    ),
    oversampling: t.Optional(
      t.Number({
        description:
          'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
      }),
    ),
    filter: t.Optional(QueryFilterSchema),
  },
  { description: 'Object representing a k-nearest neighbor search query' },
)

export const HighlightFieldsSchema = t.Union([t.Array(t.String()), t.Object({})], {
  description: 'List of fields available for highlighting',
})

export const HighlightFieldOptionSchema = t.Object(
  {
    fragment_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum size of the text fragments in highlighted snippets per field',
      }),
    ),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum size of snippets per field' }),
    ),
    limit_snippets: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum number of snippets per field' }),
    ),
    limit_words: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum number of words per field' }),
    ),
    number_of_fragments: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of highlighted fragments per field',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Options for controlling the behavior of highlighting on a per-field basis',
  },
)

export const HighlightSchema = t.Intersect([
  t.Object(
    {
      after_match: t.Optional(
        t.String({
          description: 'Text inserted after the matched term, typically used for HTML formatting',
          default: '</strong>',
        }),
      ),
      allow_empty: t.Optional(
        t.Boolean({
          description:
            'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
        }),
      ),
      around: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of words around the match to include in the highlight',
        }),
      ),
      before_match: t.Optional(
        t.String({
          description: 'Text inserted before the match, typically used for HTML formatting',
          default: '<strong>',
        }),
      ),
      emit_zones: t.Optional(
        t.Boolean({
          description:
            'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
        }),
      ),
      encoder: t.Optional(
        t.UnionEnum(['default', 'html'], {
          description: "If set to 'html', retains HTML markup when highlighting",
          default: undefined,
        }),
      ),
      fields: t.Optional(HighlightFieldsSchema),
      force_all_words: t.Optional(
        t.Boolean({
          description: 'Ignores the length limit until the result includes all keywords',
        }),
      ),
      force_snippets: t.Optional(
        t.Boolean({
          description:
            'Forces snippet generation even if limits allow highlighting the entire text',
        }),
      ),
      highlight_query: t.Optional(
        t.Union([t.Unknown(), QueryFilterSchema], {
          description: 'Optional query object to customize highlighting behavior',
        }),
      ),
      html_strip_mode: t.Optional(
        t.UnionEnum(['none', 'strip', 'index', 'retain'], {
          description: 'Defines the mode for handling HTML markup in the highlight',
          default: undefined,
        }),
      ),
      limits_per_field: t.Optional(
        t.Boolean({
          description:
            "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
        }),
      ),
      no_match_size: t.Optional(
        t.UnionEnum([0, 1], {
          description:
            'If set to 1, allows an empty string to be returned as a highlighting result',
          default: undefined,
        }),
      ),
      order: t.Optional(
        t.UnionEnum(['asc', 'desc', 'score'], {
          description: 'Sets the sorting order of highlighted snippets',
          default: undefined,
        }),
      ),
      pre_tags: t.Optional(
        t.String({
          description: 'Text inserted before each highlighted snippet',
          default: '<strong>',
        }),
      ),
      post_tags: t.Optional(
        t.String({
          description: 'Text inserted after each highlighted snippet',
          default: '</strong>',
        }),
      ),
      start_snippet_id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Sets the starting value of the %SNIPPET_ID% macro',
        }),
      ),
      use_boundaries: t.Optional(
        t.Boolean({
          description:
            'Defines whether to additionally break snippets by phrase boundary characters',
        }),
      ),
    },
    { description: 'Defines a query HIGHLIGHT expression to emphasize matched results' },
  ),
  HighlightFieldOptionSchema,
])

export const SearchQuerySchema = t.Intersect(
  [
    QueryFilterSchema,
    t.Object({ highlight: t.Optional(HighlightSchema) }, { additionalProperties: false }),
  ],
  { description: 'Defines a query structure for performing search operations' },
)

export const ChatSchema = t.Object(
  {
    query: t.String({
      example: 'What is vector search?',
      description: 'User question to send to the chat model',
    }),
    table: t.String({ example: 'docs', description: 'Vectorized table to retrieve context from' }),
    model_name: t.String({ example: 'assistant', description: 'Name of the chat model' }),
    conversation_uuid: t.Optional(
      t.String({
        example: 'docs-chat-001',
        description:
          'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
      }),
    ),
    vector_field: t.Optional(
      t.String({
        example: 'title_embedding',
        description:
          'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
      }),
    ),
    fields: t.Optional(
      t.String({
        description:
          'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      query: 'What is vector search?',
      table: 'docs',
      model_name: 'assistant',
      conversation_uuid: 'docs-chat-001',
      vector_field: 'embedding',
    },
    description:
      'Conversational search request handled by Manticore Buddy via `CALL CHAT`. When this object is set, the `/search` endpoint answers through an LLM using KNN-retrieved rows as context instead of returning regular search hits.\nRequired fields are `query`, `table`, and `model_name`. Chat model management (`CREATE CHAT MODEL`, etc.) remains SQL-only.\nFor more information see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#HTTP-JSON-syntax)\n',
  },
)

export const HybridSchema = t.Object(
  {
    query: t.String({ example: 'machine learning', description: 'Search query string' }),
    field: t.Optional(t.String({ example: 'vec', description: 'Vector field name.\n' })),
  },
  {
    additionalProperties: false,
    example: { query: 'machine learning', field: 'vec' },
    description:
      'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
  },
)

export const ScriptFieldScriptSchema = t.Object(
  { inline: t.String({ description: 'Expression to compute (same syntax as SQL expressions)' }) },
  { additionalProperties: false, description: 'Inline script used to compute a search expression' },
)

export const ScriptFieldSchema = t.Object(
  { script: ScriptFieldScriptSchema },
  { additionalProperties: false, description: 'Named expression computed at search time' },
)

export const FacetFilterModeSchema = t.UnionEnum(['strict', 'auto', 'max'], {
  description:
    'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
  default: undefined,
})

export const JoinCondSchema = t.Object(
  {
    field: t.String({ description: 'Field to join on' }),
    table: t.String({ description: 'Joined table' }),
    query: t.Optional(FulltextFilterSchema),
    type: t.Optional(t.Unknown()),
  },
  {
    additionalProperties: false,
    description: 'Object representing the conditions used to perform the join operation',
  },
)

export const JoinOnSchema = t.Intersect([
  t.Object({ right: t.Optional(JoinCondSchema) }, { additionalProperties: false }),
  t.Object({ left: t.Optional(JoinCondSchema) }, { additionalProperties: false }),
  t.Object(
    { operator: t.Optional(t.Literal('eq')) },
    { additionalProperties: false, description: 'Defines joined tables' },
  ),
])

export const JoinSchema = t.Object(
  {
    type: t.UnionEnum(['inner', 'left'], {
      description: 'Type of the join operation',
      default: undefined,
    }),
    on: t.Array(JoinOnSchema, { description: 'List of objects defining joined tables' }),
    query: t.Optional(FulltextFilterSchema),
    table: t.String({ description: 'Basic table of the join operation' }),
  },
  {
    additionalProperties: false,
    description: 'Object representing the join operation between two tables',
  },
)

export const SearchRequestSchema = t.Object(
  {
    table: t.Optional(t.String({ description: 'The table to perform the search on' })),
    chat: t.Optional(ChatSchema),
    query: t.Optional(SearchQuerySchema),
    join: t.Optional(
      t.Array(JoinSchema, {
        description: 'Join clause to combine search data from multiple tables',
      }),
    ),
    highlight: t.Optional(HighlightSchema),
    limit: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum number of results to return' }),
    ),
    knn: t.Optional(KnnSchema),
    hybrid: t.Optional(HybridSchema),
    facet_filter_mode: t.Optional(FacetFilterModeSchema),
    aggs: t.Optional(
      t.Record(t.String(), AggregationSchema, {
        example: {
          agg1: { terms: { field: 'field1', size: 1000, sort: [{ field1: null, order: 'asc' }] } },
        },
        description: 'Defines aggregation settings for grouping results',
      }),
    ),
    expressions: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { title_len: 'crc32(title)' },
        description:
          'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
      }),
    ),
    script_fields: t.Optional(
      t.Record(t.String(), ScriptFieldSchema, {
        example: {
          add_all: { script: { inline: '( gid * 10 ) | crc32(title)' } },
          title_len: { script: { inline: 'crc32(title)' } },
        },
        description:
          'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
      }),
    ),
    max_matches: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of matches allowed in the result',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting point for pagination of the result',
      }),
    ),
    options: t.Optional(t.Object({}, { description: 'Additional search options' })),
    profile: t.Optional(
      t.Boolean({ description: 'Enable or disable profiling of the search request' }),
    ),
    sort: t.Optional(t.Unknown()),
    _source: t.Optional(t.Unknown()),
    track_scores: t.Optional(
      t.Boolean({ description: 'Enable or disable result weight calculation used for sorting' }),
    ),
  },
  {
    example: { table: 'your_table', query: { query_string: 'your_query' } },
    description:
      'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
  },
)

export const QueryFilterAlias1Schema = QueryFilterSchema

export const QueryFilterAlias2Schema = QueryFilterSchema

export const AutocompleteRequestSchema = t.Object(
  {
    table: t.String({ description: 'The table to perform the search on' }),
    query: t.String({ description: 'The beginning of the string to autocomplete' }),
    options: t.Optional(
      t.Object(
        {},
        {
          description:
            'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
        },
      ),
    ),
  },
  {
    example: { table: 'test', query: 'Start', options: { layouts: 'us,uk', fuzziness: 0 } },
    description: 'Object containing the data for performing an autocomplete search.',
  },
)

export const BulkResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(t.Object({}), { description: 'List of results' })),
    errors: t.Optional(t.Boolean({ description: 'Errors occurred during the bulk operation' })),
    error: t.Optional(
      t.String({ description: 'Error message describing an error if such occurred' }),
    ),
    current_line: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of the row returned in the response',
      }),
    ),
    skipped_lines: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of rows skipped in the response',
      }),
    ),
  },
  { description: 'Success response for bulk search requests' },
)

export const DeleteDocumentRequestSchema = t.Object(
  {
    table: t.String({ description: 'Table name' }),
    cluster: t.Optional(t.String({ description: 'Cluster name' })),
    id: t.Optional(DocumentIdSchema),
    query: t.Optional(
      t.Object({}, { description: 'Defines the criteria to match documents for deletion' }),
    ),
  },
  {
    example: { table: 'test', id: 1 },
    description:
      'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
  },
)

export const DeleteResponseSchema = t.Object(
  {
    table: t.Optional(
      t.String({ description: 'The name of the table from which the document was deleted' }),
    ),
    deleted: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of documents deleted' }),
    ),
    id: t.Optional(DocumentIdSchema),
    found: t.Optional(
      t.Boolean({ description: 'Indicates whether any documents to be deleted were found' }),
    ),
    result: t.Optional(
      t.String({ description: "Result of the delete operation, typically 'deleted'" }),
    ),
  },
  {
    example: { table: 'test', deleted: 29 },
    description: 'Response object for successful delete request',
  },
)

export const HitsHitsSchema = t.Object(
  {
    _id: t.Optional(DocumentIdSchema),
    _score: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The score of the matched document' }),
    ),
    _source: t.Optional(t.Object({}, { description: 'The source data of the matched document' })),
    _knn_dist: t.Optional(
      t.Number({
        description: 'The knn distance of the matched document returned for knn queries',
      }),
    ),
    highlight: t.Optional(
      t.Object({}, { description: 'The highlighting-related data of the matched document' }),
    ),
    table: t.Optional(
      t.String({
        description: 'The table name of the matched document returned for percolate queries',
      }),
    ),
    '_type:': t.Optional(
      t.String({ description: 'The type of the matched document returned for percolate queries' }),
    ),
    fields: t.Optional(
      t.Object(
        {},
        {
          description:
            'The percolate-related fields of the matched document returned for percolate queries',
        },
      ),
    ),
  },
  { description: 'Search hit representing a matched document' },
)

export const InsertDocumentRequestSchema = t.Object(
  {
    table: t.String({ description: 'Name of the table to insert the document into' }),
    cluster: t.Optional(
      t.String({ description: 'Name of the cluster to insert the document into' }),
    ),
    id: t.Optional(DocumentIdSchema),
    doc: t.Object({}, { description: 'Object containing document data\n' }),
  },
  {
    example: { table: 'test', doc: { title: 'This is some title', gid: 100 } },
    description: 'Object containing data for inserting a new document into the table\n',
  },
)

export const MatchSchema = t.Object(
  {
    query: t.String(),
    operator: t.Optional(t.UnionEnum(['or', 'and'], { default: undefined })),
    boost: t.Optional(t.Number()),
  },
  { description: 'Filter helper object defining a match keyword and match options' },
)

export const MatchAllSchema = t.Object(
  { _all: t.Literal('{}') },
  { description: "Filter helper object defining the 'match all'' condition" },
)

export const RangeFilterSchema = t.Object(
  {
    lt: t.Optional(t.Unknown()),
    lte: t.Optional(t.Unknown()),
    gt: t.Optional(t.Unknown()),
    gte: t.Optional(t.Unknown()),
  },
  { description: "Filter helper object defining the 'range' condition" },
)

export const ReplaceDocumentRequestSchema = t.Object(
  {
    doc: t.Object(
      {},
      { description: 'Object containing the new document data to replace the existing one.' },
    ),
  },
  {
    example: { doc: { title: 'This is some title', gid: 100 } },
    description:
      'Object containing the document data for replacing an existing document in a table.',
  },
)

export const SourceRulesSchema = t.Object(
  {
    includes: t.Optional(
      t.Array(t.String(), {
        description: 'List of fields to include in the response',
        default: [],
      }),
    ),
    excludes: t.Optional(
      t.Array(t.String(), {
        description: 'List of fields to exclude from the response',
        default: [''],
      }),
    ),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    example: { includes: ['attr1', 'attri*'], excludes: ['desc*'] },
    description: 'Defines which fields to include or exclude in the response for a search query',
  },
)

export const SuccessResponseSchema = t.Object(
  {
    table: t.Optional(t.String({ description: 'Name of the document table' })),
    id: t.Optional(DocumentIdSchema),
    created: t.Optional(
      t.Boolean({
        description: 'Indicates whether the document was created as a result of the operation',
      }),
    ),
    result: t.Optional(
      t.String({
        description: "Result of the operation, typically 'created', 'updated', or 'deleted'",
      }),
    ),
    found: t.Optional(
      t.Boolean({ description: 'Indicates whether the document was found in the table' }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP status code representing the result of the operation',
      }),
    ),
  },
  {
    example: { table: 'test', id: 1, result: 'created', created: true, status: 201 },
    description:
      'Response object indicating the success of an operation, such as inserting or updating a document',
  },
)

export const PercolateRequestSchema = t.Object(
  {
    query: t.Object(
      { percolate: t.Object({}, { description: 'Object representing the document to percolate' }) },
      { example: { percolate: { document: { title: 'some text to match' } } } },
    ),
  },
  {
    description:
      'Object containing the query for percolating documents against stored queries in a percolate table',
  },
)

export const FacetBucketStatusSchema = t.UnionEnum(['selected', 'available', 'unavailable'], {
  description:
    'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
  default: undefined,
})

export const AggBucketSchema = t.Object(
  {
    key: t.Optional(t.Unknown()),
    doc_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of documents in the bucket',
    }),
    status: t.Optional(FacetBucketStatusSchema),
  },
  { description: 'Single bucket in an aggregation result' },
)

export const AggBucketsResultSchema = t.Object(
  {
    buckets: t.Optional(t.Unknown()),
    after_key: t.Optional(
      t.Object({}, { description: 'Pagination cursor returned by composite aggregations' }),
    ),
    value: t.Optional(t.Unknown()),
    value_as_string: t.Optional(
      t.String({
        description:
          'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
      }),
    ),
    values: t.Optional(t.Unknown()),
  },
  {
    description:
      'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
  },
)

export const SearchResponseSchema = t.Object(
  {
    took: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Time taken to execute the search' }),
    ),
    timed_out: t.Optional(
      t.Boolean({ description: 'Indicates whether the search operation timed out' }),
    ),
    aggregations: t.Optional(
      t.Record(t.String(), AggBucketsResultSchema, {
        example: {
          sizes: {
            buckets: [
              { key: 'small', doc_count: 1, status: 'selected' },
              { key: 'large', doc_count: 1, status: 'available' },
            ],
          },
          colors: {
            buckets: [
              { key: 10, doc_count: 1019 },
              { key: 9, doc_count: 954, status: 'unavailable' },
            ],
          },
          avg_price: { value: 30.5 },
          price_percentiles: { values: [{ key: 50, value: 30.5, value_as_string: '30.5' }] },
        },
        description:
          'Aggregated search results, keyed by aggregation name. A bucket aggregation contributes a `buckets` array (or keyed map) of bucket objects; a metric aggregation contributes a `value` or `values` instead. See `aggBucketsResult`.\n',
      }),
    ),
    hits: t.Optional(
      t.Object(
        {
          max_score: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Maximum score among the matched documents',
            }),
          ),
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total number of matched documents',
            }),
          ),
          total_relation: t.Optional(
            t.String({
              description: 'Indicates whether the total number of hits is accurate or an estimate',
            }),
          ),
          hits: t.Optional(
            t.Array(HitsHitsSchema, {
              description: 'Array of hit objects, each representing a matched document',
            }),
          ),
        },
        {
          example: {
            total: 2,
            hits: [
              { _id: 1, _score: 1, _source: { gid: 11 } },
              { _id: 2, _score: 1, _source: { gid: 20 } },
            ],
          },
          description:
            'Object containing the search hits, which represent the documents that matched the query.',
        },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {},
        { description: 'Profile information about the search execution, if profiling is enabled' },
      ),
    ),
    scroll: t.Optional(t.String({ description: 'Scroll token to be used fo pagination' })),
    warning: t.Optional(
      t.Object({}, { description: 'Warnings encountered during the search operation' }),
    ),
    conversation_uuid: t.Optional(
      t.String({
        example: 'docs-chat-001',
        description: 'Existing or generated conversation id (conversational search)',
      }),
    ),
    user_query: t.Optional(
      t.String({
        example: 'What is vector search?',
        description: 'Original user query (conversational search)',
      }),
    ),
    search_query: t.Optional(
      t.String({
        example: 'vector search, embeddings, similarity search',
        description: 'Standalone search query used for KNN retrieval (conversational search)',
      }),
    ),
    response: t.Optional(
      t.String({
        example: 'Vector search finds similar items by comparing embeddings...',
        description: 'LLM answer as generated (conversational search)',
      }),
    ),
    sources: t.Optional(
      t.String({
        example: '[{"id":1,"title":"Vector Search","content":"...","knn_dist":0.12}]',
        description:
          'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
      }),
    ),
  },
  {
    description:
      'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
  },
)

export const ResponseErrorDetailsSchema = t.Object(
  {
    type: t.String({ description: 'Type or category of the error' }),
    reason: t.Optional(
      t.Union([
        t.String({ description: 'Detailed explanation of why the error occurred' }),
        t.Null(),
      ]),
    ),
    table: t.Optional(
      t.Union([
        t.String({ description: 'The table related to the error, if applicable' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Detailed error information returned in case of an error response' },
)

export const ResponseErrorTextSchema = t.String({
  description: 'Error message text returned in case of an error',
})

export const ResponseErrorSchema = t.Union([ResponseErrorDetailsSchema, ResponseErrorTextSchema])

export const ErrorResponseSchema = t.Object(
  {
    error: ResponseErrorSchema,
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP status code of the error response',
        default: 500,
      }),
    ),
  },
  {
    example: { status: 500, error: 'an error occured' },
    description: 'Error response object containing information about the error and a status code',
  },
)

export const SqlRawResponseSchema = t.Array(t.Object({}))

export const SqlObjResponseSchema = t.Object({
  hits: t.Object({}),
  took: t.Optional(t.Number()),
  timed_out: t.Optional(t.Boolean()),
  scroll: t.Optional(t.String({ description: 'Scroll token to be used fo pagination' })),
})

export const SqlResponseSchema = t.Union([SqlRawResponseSchema, SqlObjResponseSchema], {
  example: [{ total: 0, error: null }],
  description: 'List of responses from executed SQL queries',
})

export const TokenRequestSchema = t.Object(
  {},
  {
    additionalProperties: false,
    example: {},
    description:
      'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
  },
)

export const TokenResponseSchema = t.String({
  example: '115za1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2',
  description: 'Raw bearer token string.\n',
})

export const UpdateDocumentRequestSchema = t.Object(
  {
    table: t.String({ description: 'Name of the document table' }),
    cluster: t.Optional(t.String({ description: 'Name of the document cluster' })),
    doc: t.Object(
      {},
      { example: { gid: 10 }, description: 'Object containing the document fields to update' },
    ),
    id: t.Optional(DocumentIdSchema),
    query: t.Optional(
      t.Union([t.Unknown(), QueryFilterSchema], {
        example: { query: { match: { title: 'match me' } } },
        description: 'Object defining conditions to perform the updates',
      }),
    ),
  },
  { description: 'Payload for updating a document or multiple documents in a table' },
)

export const UpdateResponseSchema = t.Object(
  {
    table: t.Optional(t.String({ description: 'Name of the document table' })),
    updated: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of documents updated' }),
    ),
    id: t.Optional(DocumentIdSchema),
    result: t.Optional(
      t.String({ description: "Result of the update operation, typically 'updated'" }),
    ),
  },
  {
    example: { table: 'test', updated: 29 },
    description: 'Success response returned after updating one or more documents',
  },
)

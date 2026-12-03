import { Type, type Static } from 'typebox'

export const AggCompositeTermSchema = Type.Object(
  { field: Type.String({ description: 'Name of field to operate with', examples: ['field1'] }) },
  {
    ref: 'aggCompositeTerm',
    additionalProperties: false,
    description: 'Object representing a term to be used in composite aggregation.',
  },
)

export type AggCompositeTerm = Static<typeof AggCompositeTermSchema>

export const AggCompositeSourceSchema = Type.Object(
  { terms: AggCompositeTermSchema },
  {
    ref: 'aggCompositeSource',
    additionalProperties: false,
    description: 'Object containing terms used for composite aggregation.',
  },
)

export type AggCompositeSource = Static<typeof AggCompositeSourceSchema>

export const AggHistogramSchema = Type.Object(
  {
    field: Type.String({ description: 'Field to group by', examples: ['field'] }),
    interval: Type.Integer({ description: 'Interval of the histogram values', examples: [10] }),
    offset: Type.Optional(
      Type.Integer({
        description: 'Offset of the histogram values. Default value is 0.',
        examples: [1],
      }),
    ),
    keyed: Type.Optional(
      Type.Boolean({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'aggHistogram',
    additionalProperties: false,
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  },
)

export type AggHistogram = Static<typeof AggHistogramSchema>

export const AggDateHistogramSchema = Type.Object(
  {
    field: Type.String({ description: 'Field to group by', examples: ['field'] }),
    calendar_interval: Type.Integer({
      description: 'Interval of the histogram values',
      examples: [10],
    }),
    offset: Type.Optional(
      Type.Integer({
        description: 'Offset of the histogram values. Default value is 0.',
        examples: [1],
      }),
    ),
    keyed: Type.Optional(
      Type.Boolean({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'aggDateHistogram',
    additionalProperties: false,
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  },
)

export type AggDateHistogram = Static<typeof AggDateHistogramSchema>

export const RangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Any({
        description:
          'Lower bound (inclusive). Numeric for `range`; date math expression for `date_range`.\n',
      }),
    ),
    to: Type.Optional(
      Type.Any({
        description:
          'Upper bound (exclusive). Numeric for `range`; date math expression for `date_range`.\n',
      }),
    ),
  },
  { ref: 'range', additionalProperties: false, description: 'An aggregation range.\n' },
)

export type Range = Static<typeof RangeSchema>

export const AggRangeSchema = Type.Object(
  {
    field: Type.String({ description: 'Attribute to group by', examples: ['price'] }),
    ranges: Type.Array(RangeSchema, { minItems: 1, description: 'Ordered list of ranges' }),
    keyed: Type.Optional(
      Type.Boolean({
        description:
          'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
      }),
    ),
  },
  {
    ref: 'aggRange',
    additionalProperties: false,
    description:
      'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
  },
)

export type AggRange = Static<typeof AggRangeSchema>

export const AggCompositeSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Integer({
        description: 'Maximum number of composite buckets in the result',
        examples: [1000],
      }),
    ),
    sources: Type.Optional(
      Type.Array(
        Type.Record(Type.String(), AggCompositeSourceSchema, {
          description: 'List of objects that contain terms used for composite aggregation.',
        }),
      ),
    ),
  },
  {
    ref: 'aggComposite',
    additionalProperties: false,
    description:
      'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
  },
)

export type AggComposite = Static<typeof AggCompositeSchema>

export const AggTermsSchema = Type.Object(
  {
    field: Type.String({ description: 'Name of attribute to aggregate by', examples: ['field1'] }),
    size: Type.Optional(
      Type.Integer({ description: 'Maximum number of buckets in the result', examples: [1000] }),
    ),
  },
  {
    ref: 'aggTerms',
    additionalProperties: false,
    description: 'Object containing term fields to aggregate on',
  },
)

export type AggTerms = Static<typeof AggTermsSchema>

export const AggTDigestSchema = Type.Object(
  {
    compression: Type.Optional(
      Type.Number({ description: 'Accuracy/memory trade-off. Default is 200.', examples: [200] }),
    ),
  },
  {
    ref: 'aggTDigest',
    additionalProperties: false,
    description: 'T-Digest settings for approximate statistical aggregations',
  },
)

export type AggTDigest = Static<typeof AggTDigestSchema>

export const AggPercentilesSchema = Type.Object(
  {
    field: Type.String({
      description: 'Numeric field to calculate percentiles for',
      examples: ['latency'],
    }),
    values: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
        examples: [[5, 50, 95]],
      }),
    ),
    keyed: Type.Optional(
      Type.Boolean({
        description:
          'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: Type.Optional(AggTDigestSchema),
  },
  {
    ref: 'aggPercentiles',
    additionalProperties: false,
    description:
      'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export type AggPercentiles = Static<typeof AggPercentilesSchema>

export const AggPercentileRanksSchema = Type.Object(
  {
    field: Type.String({
      description: 'Numeric field to calculate percentile ranks for',
      examples: ['latency'],
    }),
    values: Type.Array(Type.Number(), {
      description: 'Input values to rank',
      examples: [[10, 150, 1500]],
    }),
    keyed: Type.Optional(
      Type.Boolean({
        description:
          'Return an object keyed by input value when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: Type.Optional(AggTDigestSchema),
  },
  {
    ref: 'aggPercentileRanks',
    additionalProperties: false,
    description:
      'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export type AggPercentileRanks = Static<typeof AggPercentileRanksSchema>

export const AggMedianAbsoluteDeviationSchema = Type.Object(
  {
    field: Type.String({
      description: 'Numeric field to calculate MAD for',
      examples: ['latency'],
    }),
    tdigest: Type.Optional(AggTDigestSchema),
  },
  {
    ref: 'aggMedianAbsoluteDeviation',
    additionalProperties: false,
    description:
      'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  },
)

export type AggMedianAbsoluteDeviation = Static<typeof AggMedianAbsoluteDeviationSchema>

export const AggMetricSchema = Type.Object(
  { field: Type.String({ description: 'Numeric field to aggregate', examples: ['rental_rate'] }) },
  {
    ref: 'aggMetric',
    additionalProperties: false,
    description: 'Metric aggregation over a numeric field',
  },
)

export type AggMetric = Static<typeof AggMetricSchema>

export const AggregationSchema = Type.Object(
  {
    terms: Type.Optional(AggTermsSchema),
    sort: Type.Optional(Type.Array(Type.Any())),
    composite: Type.Optional(AggCompositeSchema),
    histogram: Type.Optional(AggHistogramSchema),
    date_histogram: Type.Optional(AggDateHistogramSchema),
    range: Type.Optional(AggRangeSchema),
    date_range: Type.Optional(AggRangeSchema),
    percentiles: Type.Optional(AggPercentilesSchema),
    percentile_ranks: Type.Optional(AggPercentileRanksSchema),
    median_absolute_deviation: Type.Optional(AggMedianAbsoluteDeviationSchema),
    min: Type.Optional(AggMetricSchema),
    max: Type.Optional(AggMetricSchema),
    sum: Type.Optional(AggMetricSchema),
    avg: Type.Optional(AggMetricSchema),
  },
  { description: 'Object used for grouping search results' },
)

export type Aggregation = Static<typeof AggregationSchema>

export const DocumentIdSchema = Type.Integer({ ref: 'documentId' })

export type DocumentId = Static<typeof DocumentIdSchema>

export const FulltextFilterSchema = Type.Object(
  {
    query_string: Type.Optional(
      Type.String({ description: 'Filter object defining a query string' }),
    ),
    match: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Filter object defining a match keyword passed as a string or in a Match object',
        },
      ),
    ),
    match_phrase: Type.Optional(
      Type.Object({}, { description: 'Filter object defining a match phrase' }),
    ),
    match_all: Type.Optional(
      Type.Object({}, { description: 'Filter object to select all documents' }),
    ),
  },
  {
    ref: 'fulltextFilter',
    additionalProperties: false,
    description: 'Defines a type of filter for full-text search queries',
  },
)

export type FulltextFilter = Static<typeof FulltextFilterSchema>

export const GeoDistanceSchema = Type.Object(
  {
    location_anchor: Type.Optional(
      Type.Object(
        {
          lat: Type.Optional(Type.Number({ description: 'Latitude of the anchor point' })),
          lon: Type.Optional(Type.Number({ description: 'Longitude of the anchor point' })),
        },
        {
          additionalProperties: false,
          description: 'Specifies the location of the pin point used for search',
        },
      ),
    ),
    location_source: Type.Optional(
      Type.String({ description: 'Field name in the document that contains location data' }),
    ),
    distance_type: Type.Optional(
      Type.Union([Type.Literal('adaptive'), Type.Literal('haversine')], {
        description: 'Algorithm used to calculate the distance',
      }),
    ),
    distance: Type.Optional(
      Type.String({
        pattern:
          '/^\\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$/',
        description: 'The distance from the anchor point to filter results by',
      }),
    ),
  },
  {
    ref: 'geoDistance',
    additionalProperties: false,
    description: 'Object to perform geo-distance based filtering on queries',
  },
)

export type GeoDistance = Static<typeof GeoDistanceSchema>

export const QueryFilterSchema = Type.Cyclic(
  {
    BoolFilterSchema: Type.Object(
      {
        must: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that must match for the document to be included',
          }),
        ),
        must_not: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that must not match for the document to be included',
          }),
        ),
        should: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that should be matched, but are not required',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    QueryFilterSchema: Type.Intersect(
      [
        FulltextFilterSchema,
        Type.Object(
          {
            bool: Type.Optional(Type.Ref('BoolFilterSchema')),
            equals: Type.Optional(
              Type.Any({ description: 'Filter to match exact attribute values.' }),
            ),
            in: Type.Optional(
              Type.Object({}, { description: 'Filter to match a given set of attribute values.' }),
            ),
            range: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Filter to match a given range of attribute values passed in Range objects',
                },
              ),
            ),
            geo_distance: Type.Optional(GeoDistanceSchema),
          },
          { additionalProperties: false },
        ),
      ],
      {
        description:
          'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
      },
    ),
  },
  'QueryFilterSchema',
  { ref: 'queryFilter' },
)

export type QueryFilter = Static<typeof QueryFilterSchema>

export const BoolFilterSchema = Type.Cyclic(
  {
    QueryFilterSchema: Type.Intersect(
      [
        FulltextFilterSchema,
        Type.Object(
          {
            bool: Type.Optional(Type.Ref('BoolFilterSchema')),
            equals: Type.Optional(
              Type.Any({ description: 'Filter to match exact attribute values.' }),
            ),
            in: Type.Optional(
              Type.Object({}, { description: 'Filter to match a given set of attribute values.' }),
            ),
            range: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Filter to match a given range of attribute values passed in Range objects',
                },
              ),
            ),
            geo_distance: Type.Optional(GeoDistanceSchema),
          },
          { additionalProperties: false },
        ),
      ],
      {
        description:
          'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
      },
    ),
    BoolFilterSchema: Type.Object(
      {
        must: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that must match for the document to be included',
          }),
        ),
        must_not: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that must not match for the document to be included',
          }),
        ),
        should: Type.Optional(
          Type.Array(Type.Ref('QueryFilterSchema'), {
            description: 'Query clauses that should be matched, but are not required',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'BoolFilterSchema',
  { ref: 'boolFilter' },
)

export type BoolFilter = Static<typeof BoolFilterSchema>

export const KnnSchema = Type.Object(
  {
    field: Type.String({ description: 'Field to perform the k-nearest neighbor search on' }),
    k: Type.Optional(
      Type.Integer({
        description: 'Deprecated. Use the top-level `limit` parameter instead.',
        deprecated: true,
      }),
    ),
    query: Type.Optional(Type.Union([Type.String(), Type.Array(Type.Number())])),
    query_vector: Type.Optional(
      Type.Array(Type.Number(), { description: 'The vector used as input for the KNN search' }),
    ),
    doc_id: Type.Optional(DocumentIdSchema),
    ef: Type.Optional(
      Type.Integer({ description: 'Optional parameter controlling the accuracy of the search' }),
    ),
    rescore: Type.Optional(
      Type.Boolean({
        description: 'Optional parameter enabling KNN rescoring (disabled by default)',
      }),
    ),
    oversampling: Type.Optional(
      Type.Number({
        description:
          'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
      }),
    ),
    filter: Type.Optional(QueryFilterSchema),
  },
  { ref: 'knn', description: 'Object representing a k-nearest neighbor search query' },
)

export type Knn = Static<typeof KnnSchema>

export const HighlightFieldsSchema = Type.Union([Type.Array(Type.String()), Type.Object({})], {
  ref: 'highlightFields',
  description: 'List of fields available for highlighting',
})

export type HighlightFields = Static<typeof HighlightFieldsSchema>

export const HighlightFieldOptionSchema = Type.Object(
  {
    fragment_size: Type.Optional(
      Type.Integer({
        description: 'Maximum size of the text fragments in highlighted snippets per field',
      }),
    ),
    limit: Type.Optional(Type.Integer({ description: 'Maximum size of snippets per field' })),
    limit_snippets: Type.Optional(
      Type.Integer({ description: 'Maximum number of snippets per field' }),
    ),
    limit_words: Type.Optional(Type.Integer({ description: 'Maximum number of words per field' })),
    number_of_fragments: Type.Optional(
      Type.Integer({ description: 'Total number of highlighted fragments per field' }),
    ),
  },
  {
    ref: 'highlightFieldOption',
    additionalProperties: false,
    description: 'Options for controlling the behavior of highlighting on a per-field basis',
  },
)

export type HighlightFieldOption = Static<typeof HighlightFieldOptionSchema>

export const HighlightSchema = Type.Intersect(
  [
    Type.Object(
      {
        after_match: Type.Optional(
          Type.String({
            description: 'Text inserted after the matched term, typically used for HTML formatting',
            default: '</strong>',
          }),
        ),
        allow_empty: Type.Optional(
          Type.Boolean({
            description:
              'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
          }),
        ),
        around: Type.Optional(
          Type.Integer({
            description: 'Number of words around the match to include in the highlight',
          }),
        ),
        before_match: Type.Optional(
          Type.String({
            description: 'Text inserted before the match, typically used for HTML formatting',
            default: '<strong>',
          }),
        ),
        emit_zones: Type.Optional(
          Type.Boolean({
            description:
              'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
          }),
        ),
        encoder: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('html')], {
            description: "If set to 'html', retains HTML markup when highlighting",
          }),
        ),
        fields: Type.Optional(HighlightFieldsSchema),
        force_all_words: Type.Optional(
          Type.Boolean({
            description: 'Ignores the length limit until the result includes all keywords',
          }),
        ),
        force_snippets: Type.Optional(
          Type.Boolean({
            description:
              'Forces snippet generation even if limits allow highlighting the entire text',
          }),
        ),
        highlight_query: Type.Optional(
          Type.Union([Type.Any(), QueryFilterSchema], {
            description: 'Optional query object to customize highlighting behavior',
          }),
        ),
        html_strip_mode: Type.Optional(
          Type.Union(
            [
              Type.Literal('none'),
              Type.Literal('strip'),
              Type.Literal('index'),
              Type.Literal('retain'),
            ],
            { description: 'Defines the mode for handling HTML markup in the highlight' },
          ),
        ),
        limits_per_field: Type.Optional(
          Type.Boolean({
            description:
              "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
          }),
        ),
        no_match_size: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'If set to 1, allows an empty string to be returned as a highlighting result',
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc'), Type.Literal('score')], {
            description: 'Sets the sorting order of highlighted snippets',
          }),
        ),
        pre_tags: Type.Optional(
          Type.String({
            description: 'Text inserted before each highlighted snippet',
            default: '<strong>',
          }),
        ),
        post_tags: Type.Optional(
          Type.String({
            description: 'Text inserted after each highlighted snippet',
            default: '</strong>',
          }),
        ),
        start_snippet_id: Type.Optional(
          Type.Integer({ description: 'Sets the starting value of the %SNIPPET_ID% macro' }),
        ),
        use_boundaries: Type.Optional(
          Type.Boolean({
            description:
              'Defines whether to additionally break snippets by phrase boundary characters',
          }),
        ),
      },
      { description: 'Defines a query HIGHLIGHT expression to emphasize matched results' },
    ),
    HighlightFieldOptionSchema,
  ],
  { ref: 'highlight' },
)

export type Highlight = Static<typeof HighlightSchema>

export const SearchQuerySchema = Type.Intersect(
  [
    QueryFilterSchema,
    Type.Object({ highlight: Type.Optional(HighlightSchema) }, { additionalProperties: false }),
  ],
  { ref: 'searchQuery', description: 'Defines a query structure for performing search operations' },
)

export type SearchQuery = Static<typeof SearchQuerySchema>

export const ChatSchema = Type.Object(
  {
    query: Type.String({
      description: 'User question to send to the chat model',
      examples: ['What is vector search?'],
    }),
    table: Type.String({
      description: 'Vectorized table to retrieve context from',
      examples: ['docs'],
    }),
    model_name: Type.String({ description: 'Name of the chat model', examples: ['assistant'] }),
    conversation_uuid: Type.Optional(
      Type.String({
        description:
          'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
        examples: ['docs-chat-001'],
      }),
    ),
    vector_field: Type.Optional(
      Type.String({
        description:
          'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
        examples: ['title_embedding'],
      }),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
      }),
    ),
  },
  {
    ref: 'chat',
    additionalProperties: false,
    description:
      'Conversational search request handled by Manticore Buddy via `CALL CHAT`. When this object is set, the `/search` endpoint answers through an LLM using KNN-retrieved rows as context instead of returning regular search hits.\nRequired fields are `query`, `table`, and `model_name`. Chat model management (`CREATE CHAT MODEL`, etc.) remains SQL-only.\nFor more information see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#HTTP-JSON-syntax)\n',
    examples: [
      {
        query: 'What is vector search?',
        table: 'docs',
        model_name: 'assistant',
        conversation_uuid: 'docs-chat-001',
        vector_field: 'embedding',
      },
    ],
  },
)

export type Chat = Static<typeof ChatSchema>

export const HybridSchema = Type.Object(
  {
    query: Type.String({ description: 'Search query string', examples: ['machine learning'] }),
    field: Type.Optional(Type.String({ description: 'Vector field name.\n', examples: ['vec'] })),
  },
  {
    ref: 'hybrid',
    additionalProperties: false,
    description:
      'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
    examples: [{ query: 'machine learning', field: 'vec' }],
  },
)

export type Hybrid = Static<typeof HybridSchema>

export const ScriptFieldScriptSchema = Type.Object(
  {
    inline: Type.String({ description: 'Expression to compute (same syntax as SQL expressions)' }),
  },
  {
    ref: 'scriptFieldScript',
    additionalProperties: false,
    description: 'Inline script used to compute a search expression',
  },
)

export type ScriptFieldScript = Static<typeof ScriptFieldScriptSchema>

export const ScriptFieldSchema = Type.Object(
  { script: ScriptFieldScriptSchema },
  {
    ref: 'scriptField',
    additionalProperties: false,
    description: 'Named expression computed at search time',
  },
)

export type ScriptField = Static<typeof ScriptFieldSchema>

export const FacetFilterModeSchema = Type.Union(
  [Type.Literal('strict'), Type.Literal('auto'), Type.Literal('max')],
  {
    ref: 'facetFilterMode',
    description:
      'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
  },
)

export type FacetFilterMode = Static<typeof FacetFilterModeSchema>

export const JoinCondSchema = Type.Object(
  {
    field: Type.String({ description: 'Field to join on' }),
    table: Type.String({ description: 'Joined table' }),
    query: Type.Optional(FulltextFilterSchema),
    type: Type.Optional(Type.Any()),
  },
  {
    ref: 'joinCond',
    additionalProperties: false,
    description: 'Object representing the conditions used to perform the join operation',
  },
)

export type JoinCond = Static<typeof JoinCondSchema>

export const JoinOnSchema = Type.Intersect(
  [
    Type.Object({ right: Type.Optional(JoinCondSchema) }, { additionalProperties: false }),
    Type.Object({ left: Type.Optional(JoinCondSchema) }, { additionalProperties: false }),
    Type.Object(
      { operator: Type.Optional(Type.Literal('eq')) },
      { additionalProperties: false, description: 'Defines joined tables' },
    ),
  ],
  { ref: 'joinOn' },
)

export type JoinOn = Static<typeof JoinOnSchema>

export const JoinSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('inner'), Type.Literal('left')], {
      description: 'Type of the join operation',
    }),
    on: Type.Array(JoinOnSchema, { description: 'List of objects defining joined tables' }),
    query: Type.Optional(FulltextFilterSchema),
    table: Type.String({ description: 'Basic table of the join operation' }),
  },
  {
    additionalProperties: false,
    description: 'Object representing the join operation between two tables',
  },
)

export type Join = Static<typeof JoinSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SearchRequestSchema = Type.Object(
  {
    table: Type.Optional(Type.String({ description: 'The table to perform the search on' })),
    chat: Type.Optional(ChatSchema),
    query: Type.Optional(SearchQuerySchema),
    join: Type.Optional(
      Type.Array(JoinSchema, {
        description: 'Join clause to combine search data from multiple tables',
      }),
    ),
    highlight: Type.Optional(HighlightSchema),
    limit: Type.Optional(Type.Integer({ description: 'Maximum number of results to return' })),
    knn: Type.Optional(KnnSchema),
    hybrid: Type.Optional(HybridSchema),
    facet_filter_mode: Type.Optional(FacetFilterModeSchema),
    aggs: Type.Optional(
      Type.Record(Type.String(), AggregationSchema, {
        description: 'Defines aggregation settings for grouping results',
        examples: [
          {
            agg1: {
              terms: { field: 'field1', size: 1000, sort: [{ field1: null, order: 'asc' }] },
            },
          },
        ],
      }),
    ),
    expressions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
        examples: [{ title_len: 'crc32(title)' }],
      }),
    ),
    script_fields: Type.Optional(
      Type.Record(Type.String(), ScriptFieldSchema, {
        description:
          'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
        examples: [
          {
            add_all: { script: { inline: '( gid * 10 ) | crc32(title)' } },
            title_len: { script: { inline: 'crc32(title)' } },
          },
        ],
      }),
    ),
    max_matches: Type.Optional(
      Type.Integer({ description: 'Maximum number of matches allowed in the result' }),
    ),
    offset: Type.Optional(
      Type.Integer({ description: 'Starting point for pagination of the result' }),
    ),
    options: Type.Optional(Type.Object({}, { description: 'Additional search options' })),
    profile: Type.Optional(
      Type.Boolean({ description: 'Enable or disable profiling of the search request' }),
    ),
    sort: Type.Optional(Type.Any({ description: 'Sorting criteria for the search results' })),
    _source: Type.Optional(
      Type.Any({ description: 'Specify which fields to include or exclude in the response' }),
    ),
    track_scores: Type.Optional(
      Type.Boolean({ description: 'Enable or disable result weight calculation used for sorting' }),
    ),
  },
  {
    ref: 'searchRequest',
    if: Type.Any(),
    then: Type.Any(),
    description:
      'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
    examples: [{ table: 'your_table', query: { query_string: 'your_query' } }],
  },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const QueryFilterAlias1Schema = QueryFilterSchema

export type QueryFilterAlias1 = Static<typeof QueryFilterAlias1Schema>

export const QueryFilterAlias2Schema = QueryFilterSchema

export type QueryFilterAlias2 = Static<typeof QueryFilterAlias2Schema>

export const AutocompleteRequestSchema = Type.Object(
  {
    table: Type.String({ description: 'The table to perform the search on' }),
    query: Type.String({ description: 'The beginning of the string to autocomplete' }),
    options: Type.Optional(
      Type.Any({
        description:
          'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
      }),
    ),
  },
  {
    ref: 'autocompleteRequest',
    description: 'Object containing the data for performing an autocomplete search.',
    examples: [{ table: 'test', query: 'Start', options: { layouts: 'us,uk', fuzziness: 0 } }],
  },
)

export type AutocompleteRequest = Static<typeof AutocompleteRequestSchema>

export const BulkResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(Type.Object({}), { description: 'List of results' })),
    errors: Type.Optional(
      Type.Boolean({ description: 'Errors occurred during the bulk operation' }),
    ),
    error: Type.Optional(
      Type.String({ description: 'Error message describing an error if such occurred' }),
    ),
    current_line: Type.Optional(
      Type.Integer({ description: 'Number of the row returned in the response' }),
    ),
    skipped_lines: Type.Optional(
      Type.Integer({ description: 'Number of rows skipped in the response' }),
    ),
  },
  { ref: 'bulkResponse', description: 'Success response for bulk search requests' },
)

export type BulkResponse = Static<typeof BulkResponseSchema>

export const DeleteDocumentRequestSchema = Type.Object(
  {
    table: Type.String({ description: 'Table name' }),
    cluster: Type.Optional(Type.String({ description: 'Cluster name' })),
    id: Type.Optional(DocumentIdSchema),
    query: Type.Optional(
      Type.Object({}, { description: 'Defines the criteria to match documents for deletion' }),
    ),
  },
  {
    ref: 'deleteDocumentRequest',
    description:
      'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
    examples: [{ table: 'test', id: 1 }],
  },
)

export type DeleteDocumentRequest = Static<typeof DeleteDocumentRequestSchema>

export const DeleteResponseSchema = Type.Object(
  {
    table: Type.Optional(
      Type.String({ description: 'The name of the table from which the document was deleted' }),
    ),
    deleted: Type.Optional(Type.Integer({ description: 'Number of documents deleted' })),
    id: Type.Optional(DocumentIdSchema),
    found: Type.Optional(
      Type.Boolean({ description: 'Indicates whether any documents to be deleted were found' }),
    ),
    result: Type.Optional(
      Type.String({ description: "Result of the delete operation, typically 'deleted'" }),
    ),
  },
  {
    ref: 'deleteResponse',
    description: 'Response object for successful delete request',
    examples: [{ table: 'test', deleted: 29 }],
  },
)

export type DeleteResponse = Static<typeof DeleteResponseSchema>

export const HitsHitsSchema = Type.Object(
  {
    _id: Type.Optional(DocumentIdSchema),
    _score: Type.Optional(Type.Integer({ description: 'The score of the matched document' })),
    _source: Type.Optional(
      Type.Object({}, { description: 'The source data of the matched document' }),
    ),
    _knn_dist: Type.Optional(
      Type.Number({
        description: 'The knn distance of the matched document returned for knn queries',
      }),
    ),
    highlight: Type.Optional(
      Type.Object({}, { description: 'The highlighting-related data of the matched document' }),
    ),
    table: Type.Optional(
      Type.String({
        description: 'The table name of the matched document returned for percolate queries',
      }),
    ),
    '_type:': Type.Optional(
      Type.String({
        description: 'The type of the matched document returned for percolate queries',
      }),
    ),
    fields: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The percolate-related fields of the matched document returned for percolate queries',
        },
      ),
    ),
  },
  { ref: 'hitsHits', description: 'Search hit representing a matched document' },
)

export type HitsHits = Static<typeof HitsHitsSchema>

export const InsertDocumentRequestSchema = Type.Object(
  {
    table: Type.String({ description: 'Name of the table to insert the document into' }),
    cluster: Type.Optional(
      Type.String({ description: 'Name of the cluster to insert the document into' }),
    ),
    id: Type.Optional(DocumentIdSchema),
    doc: Type.Any({ description: 'Object containing document data\n' }),
  },
  {
    ref: 'insertDocumentRequest',
    description: 'Object containing data for inserting a new document into the table\n',
    examples: [{ table: 'test', doc: { title: 'This is some title', gid: 100 } }],
  },
)

export type InsertDocumentRequest = Static<typeof InsertDocumentRequestSchema>

export const MatchSchema = Type.Object(
  {
    query: Type.String(),
    operator: Type.Optional(Type.Union([Type.Literal('or'), Type.Literal('and')])),
    boost: Type.Optional(Type.Number()),
  },
  { ref: '_match', description: 'Filter helper object defining a match keyword and match options' },
)

export type Match = Static<typeof MatchSchema>

export const MatchAllSchema = Type.Object(
  { _all: Type.Literal('{}') },
  { ref: 'match_all', description: "Filter helper object defining the 'match all'' condition" },
)

export type MatchAll = Static<typeof MatchAllSchema>

export const RangeFilterSchema = Type.Object(
  {
    lt: Type.Optional(Type.Any({ description: '<Less than> condition value' })),
    lte: Type.Optional(Type.Any({ description: '<Less than or equal> condition value' })),
    gt: Type.Optional(Type.Any({ description: '<Greater than> condition value' })),
    gte: Type.Optional(Type.Any({ description: '<Greater than or equal> condition value' })),
  },
  { ref: 'rangeFilter', description: "Filter helper object defining the 'range' condition" },
)

export type RangeFilter = Static<typeof RangeFilterSchema>

export const ReplaceDocumentRequestSchema = Type.Object(
  {
    doc: Type.Any({
      description: 'Object containing the new document data to replace the existing one.',
    }),
  },
  {
    ref: 'replaceDocumentRequest',
    description:
      'Object containing the document data for replacing an existing document in a table.',
    examples: [{ doc: { title: 'This is some title', gid: 100 } }],
  },
)

export type ReplaceDocumentRequest = Static<typeof ReplaceDocumentRequestSchema>

export const SourceRulesSchema = Type.Object(
  {
    includes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of fields to include in the response',
        default: [],
      }),
    ),
    excludes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of fields to exclude from the response',
        default: [''],
      }),
    ),
  },
  {
    ref: 'sourceRules',
    additionalProperties: false,
    minProperties: 1,
    description: 'Defines which fields to include or exclude in the response for a search query',
    examples: [{ includes: ['attr1', 'attri*'], excludes: ['desc*'] }],
  },
)

export type SourceRules = Static<typeof SourceRulesSchema>

export const SuccessResponseSchema = Type.Object(
  {
    table: Type.Optional(Type.String({ description: 'Name of the document table' })),
    id: Type.Optional(DocumentIdSchema),
    created: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the document was created as a result of the operation',
      }),
    ),
    result: Type.Optional(
      Type.String({
        description: "Result of the operation, typically 'created', 'updated', or 'deleted'",
      }),
    ),
    found: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the document was found in the table' }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'HTTP status code representing the result of the operation' }),
    ),
  },
  {
    ref: 'successResponse',
    description:
      'Response object indicating the success of an operation, such as inserting or updating a document',
    examples: [{ table: 'test', id: 1, result: 'created', created: true, status: 201 }],
  },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const PercolateRequestSchema = Type.Object(
  {
    query: Type.Object(
      {
        percolate: Type.Object(
          {},
          { description: 'Object representing the document to percolate' },
        ),
      },
      { examples: [{ percolate: { document: { title: 'some text to match' } } }] },
    ),
  },
  {
    ref: 'percolateRequest',
    description:
      'Object containing the query for percolating documents against stored queries in a percolate table',
  },
)

export type PercolateRequest = Static<typeof PercolateRequestSchema>

export const FacetBucketStatusSchema = Type.Union(
  [Type.Literal('selected'), Type.Literal('available'), Type.Literal('unavailable')],
  {
    ref: 'facetBucketStatus',
    description:
      'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
  },
)

export type FacetBucketStatus = Static<typeof FacetBucketStatusSchema>

export const AggBucketSchema = Type.Object(
  {
    key: Type.Optional(Type.Any({ description: 'Aggregated bucket value' })),
    doc_count: Type.Integer({ description: 'Number of documents in the bucket' }),
    status: Type.Optional(FacetBucketStatusSchema),
  },
  { ref: 'aggBucket', description: 'Single bucket in an aggregation result' },
)

export type AggBucket = Static<typeof AggBucketSchema>

export const AggBucketsResultSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Any({
        description:
          'Bucket list when `keyed` is false (array of bucket objects), or a keyed map of bucket objects when `keyed` is true. Each bucket has `key` and `doc_count`, plus `from`/`to` for `range` and `date_range`, `key_as_string` for `date_histogram`, and an optional `status`. Returned by `terms`, `histogram`, `date_histogram`, `range`, `date_range` and `composite`.\n',
      }),
    ),
    after_key: Type.Optional(
      Type.Any({ description: 'Pagination cursor returned by composite aggregations' }),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          'Returned by `min`, `max`, `sum`, `avg` and `median_absolute_deviation`. Untyped like `buckets` and `values`, because the JSON type follows the aggregation: an integer one returns an exact integer, which for `sum` or `max` over an int64 attribute can exceed what a double holds exactly, while a float one returns a floating-point number. `value_as_string` carries the exact rendering when the engine sends it.\n',
      }),
    ),
    value_as_string: Type.Optional(
      Type.String({
        description:
          'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
      }),
    ),
    values: Type.Optional(
      Type.Any({
        description:
          "Returned by `percentiles` and `percentile_ranks`. Like `buckets`, the shape follows the request's `keyed` flag: an array of `{key, value, value_as_string}` objects when false, a map of requested point to value when true.\n",
      }),
    ),
  },
  {
    ref: 'aggBucketsResult',
    description:
      'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
  },
)

export type AggBucketsResult = Static<typeof AggBucketsResultSchema>

export const SearchResponseSchema = Type.Object(
  {
    took: Type.Optional(Type.Integer({ description: 'Time taken to execute the search' })),
    timed_out: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the search operation timed out' }),
    ),
    aggregations: Type.Optional(
      Type.Record(Type.String(), AggBucketsResultSchema, {
        description:
          'Aggregated search results, keyed by aggregation name. A bucket aggregation contributes a `buckets` array (or keyed map) of bucket objects; a metric aggregation contributes a `value` or `values` instead. See `aggBucketsResult`.\n',
        examples: [
          {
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
        ],
      }),
    ),
    hits: Type.Optional(
      Type.Object(
        {
          max_score: Type.Optional(
            Type.Integer({ description: 'Maximum score among the matched documents' }),
          ),
          total: Type.Optional(Type.Integer({ description: 'Total number of matched documents' })),
          total_relation: Type.Optional(
            Type.String({
              description: 'Indicates whether the total number of hits is accurate or an estimate',
            }),
          ),
          hits: Type.Optional(
            Type.Array(HitsHitsSchema, {
              description: 'Array of hit objects, each representing a matched document',
            }),
          ),
        },
        {
          description:
            'Object containing the search hits, which represent the documents that matched the query.',
          examples: [
            {
              total: 2,
              hits: [
                { _id: 1, _score: 1, _source: { gid: 11 } },
                { _id: 2, _score: 1, _source: { gid: 20 } },
              ],
            },
          ],
        },
      ),
    ),
    profile: Type.Optional(
      Type.Object(
        {},
        { description: 'Profile information about the search execution, if profiling is enabled' },
      ),
    ),
    scroll: Type.Optional(Type.String({ description: 'Scroll token to be used fo pagination' })),
    warning: Type.Optional(
      Type.Any({ description: 'Warnings encountered during the search operation' }),
    ),
    conversation_uuid: Type.Optional(
      Type.String({
        description: 'Existing or generated conversation id (conversational search)',
        examples: ['docs-chat-001'],
      }),
    ),
    user_query: Type.Optional(
      Type.String({
        description: 'Original user query (conversational search)',
        examples: ['What is vector search?'],
      }),
    ),
    search_query: Type.Optional(
      Type.String({
        description: 'Standalone search query used for KNN retrieval (conversational search)',
        examples: ['vector search, embeddings, similarity search'],
      }),
    ),
    response: Type.Optional(
      Type.String({
        description: 'LLM answer as generated (conversational search)',
        examples: ['Vector search finds similar items by comparing embeddings...'],
      }),
    ),
    sources: Type.Optional(
      Type.String({
        description:
          'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
        examples: ['[{"id":1,"title":"Vector Search","content":"...","knn_dist":0.12}]'],
      }),
    ),
  },
  {
    ref: 'searchResponse',
    description:
      'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
  },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const ResponseErrorDetailsSchema = Type.Object(
  {
    type: Type.String({ description: 'Type or category of the error' }),
    reason: Type.Optional(
      Type.Union([
        Type.String({ description: 'Detailed explanation of why the error occurred' }),
        Type.Null(),
      ]),
    ),
    table: Type.Optional(
      Type.Union([
        Type.String({ description: 'The table related to the error, if applicable' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'responseErrorDetails',
    description: 'Detailed error information returned in case of an error response',
  },
)

export type ResponseErrorDetails = Static<typeof ResponseErrorDetailsSchema>

export const ResponseErrorTextSchema = Type.String({
  ref: 'responseErrorText',
  description: 'Error message text returned in case of an error',
})

export type ResponseErrorText = Static<typeof ResponseErrorTextSchema>

export const ResponseErrorSchema = Type.Union(
  [ResponseErrorDetailsSchema, ResponseErrorTextSchema],
  { ref: 'responseError' },
)

export type ResponseError = Static<typeof ResponseErrorSchema>

export const ErrorResponseSchema = Type.Object(
  {
    error: ResponseErrorSchema,
    status: Type.Optional(
      Type.Integer({ description: 'HTTP status code of the error response', default: 500 }),
    ),
  },
  {
    ref: 'errorResponse',
    description: 'Error response object containing information about the error and a status code',
    examples: [{ status: 500, error: 'an error occured' }],
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const SqlRawResponseSchema = Type.Array(Type.Object({}), { ref: 'sqlRawResponse' })

export type SqlRawResponse = Static<typeof SqlRawResponseSchema>

export const SqlObjResponseSchema = Type.Object(
  {
    hits: Type.Object({}),
    took: Type.Optional(Type.Number()),
    timed_out: Type.Optional(Type.Boolean()),
    scroll: Type.Optional(Type.String({ description: 'Scroll token to be used fo pagination' })),
  },
  { ref: 'sqlObjResponse' },
)

export type SqlObjResponse = Static<typeof SqlObjResponseSchema>

export const SqlResponseSchema = Type.Union([SqlRawResponseSchema, SqlObjResponseSchema], {
  ref: 'sqlResponse',
  description: 'List of responses from executed SQL queries',
  examples: [[{ total: 0, error: null }]],
})

export type SqlResponse = Static<typeof SqlResponseSchema>

export const TokenRequestSchema = Type.Object(
  {},
  {
    ref: 'tokenRequest',
    additionalProperties: false,
    description:
      'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
    examples: [{}],
  },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TokenResponseSchema = Type.String({
  ref: 'tokenResponse',
  description: 'Raw bearer token string.\n',
  examples: ['115za1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2'],
})

export type TokenResponse = Static<typeof TokenResponseSchema>

export const UpdateDocumentRequestSchema = Type.Object(
  {
    table: Type.String({ description: 'Name of the document table' }),
    cluster: Type.Optional(Type.String({ description: 'Name of the document cluster' })),
    doc: Type.Any({
      description: 'Object containing the document fields to update',
      examples: [{ gid: 10 }],
    }),
    id: Type.Optional(DocumentIdSchema),
    query: Type.Optional(
      Type.Union([Type.Any(), QueryFilterSchema], {
        description: 'Object defining conditions to perform the updates',
        examples: [{ query: { match: { title: 'match me' } } }],
      }),
    ),
  },
  {
    ref: 'updateDocumentRequest',
    description: 'Payload for updating a document or multiple documents in a table',
  },
)

export type UpdateDocumentRequest = Static<typeof UpdateDocumentRequestSchema>

export const UpdateResponseSchema = Type.Object(
  {
    table: Type.Optional(Type.String({ description: 'Name of the document table' })),
    updated: Type.Optional(Type.Integer({ description: 'Number of documents updated' })),
    id: Type.Optional(DocumentIdSchema),
    result: Type.Optional(
      Type.String({ description: "Result of the update operation, typically 'updated'" }),
    ),
  },
  {
    ref: 'updateResponse',
    description: 'Success response returned after updating one or more documents',
    examples: [{ table: 'test', updated: 29 }],
  },
)

export type UpdateResponse = Static<typeof UpdateResponseSchema>

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'HTTP Basic authentication with a Manticore user name and password. Required for `POST /token` when authentication and authorization is enabled.\n',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Bearer authentication. The token is returned by the `POST /token` endpoint.\n',
}

export const ObjectExampleExample = { value: 'www', summary: 'A sample object' }

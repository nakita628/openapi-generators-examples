import * as v from 'valibot'

export const AggCompositeTermSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Name of field to operate with'),
        v.metadata({ examples: ['field1'] }),
      ),
    }),
    v.description('Object representing a term to be used in composite aggregation.'),
  ),
  v.metadata({ ref: 'aggCompositeTerm' }),
)

export type AggCompositeTerm = v.InferOutput<typeof AggCompositeTermSchema>

export const AggCompositeSourceSchema = v.pipe(
  v.pipe(
    v.strictObject({ terms: AggCompositeTermSchema }),
    v.description('Object containing terms used for composite aggregation.'),
  ),
  v.metadata({ ref: 'aggCompositeSource' }),
)

export type AggCompositeSource = v.InferOutput<typeof AggCompositeSourceSchema>

export const AggHistogramSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Field to group by'),
        v.metadata({ examples: ['field'] }),
      ),
      interval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Interval of the histogram values'),
        v.metadata({ examples: [10] }),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Offset of the histogram values. Default value is 0.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      keyed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description(
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
    ),
  ),
  v.metadata({ ref: 'aggHistogram' }),
)

export type AggHistogram = v.InferOutput<typeof AggHistogramSchema>

export const AggDateHistogramSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Field to group by'),
        v.metadata({ examples: ['field'] }),
      ),
      calendar_interval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Interval of the histogram values'),
        v.metadata({ examples: [10] }),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Offset of the histogram values. Default value is 0.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      keyed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description(
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
    ),
  ),
  v.metadata({ ref: 'aggDateHistogram' }),
)

export type AggDateHistogram = v.InferOutput<typeof AggDateHistogramSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        from: v.pipe(
          v.any(),
          v.description(
            'Lower bound (inclusive). Numeric for `range`; date math expression for `date_range`.\n',
          ),
        ),
        to: v.pipe(
          v.any(),
          v.description(
            'Upper bound (exclusive). Numeric for `range`; date math expression for `date_range`.\n',
          ),
        ),
      }),
    ),
    v.description('An aggregation range.\n'),
  ),
  v.metadata({ ref: 'range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const AggRangeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Attribute to group by'),
        v.metadata({ examples: ['price'] }),
      ),
      ranges: v.pipe(
        v.pipe(v.array(RangeSchema), v.minLength(1)),
        v.description('Ordered list of ranges'),
      ),
      keyed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
          ),
        ),
      ),
    }),
    v.description(
      'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
    ),
  ),
  v.metadata({ ref: 'aggRange' }),
)

export type AggRange = v.InferOutput<typeof AggRangeSchema>

export const AggCompositeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of composite buckets in the result'),
          v.metadata({ examples: [1000] }),
        ),
        sources: v.array(
          v.pipe(
            v.record(v.string(), AggCompositeSourceSchema),
            v.description('List of objects that contain terms used for composite aggregation.'),
          ),
        ),
      }),
    ),
    v.description(
      'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
    ),
  ),
  v.metadata({ ref: 'aggComposite' }),
)

export type AggComposite = v.InferOutput<typeof AggCompositeSchema>

export const AggTermsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Name of attribute to aggregate by'),
        v.metadata({ examples: ['field1'] }),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of buckets in the result'),
          v.metadata({ examples: [1000] }),
        ),
      ),
    }),
    v.description('Object containing term fields to aggregate on'),
  ),
  v.metadata({ ref: 'aggTerms' }),
)

export type AggTerms = v.InferOutput<typeof AggTermsSchema>

export const AggTDigestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        compression: v.pipe(
          v.number(),
          v.description('Accuracy/memory trade-off. Default is 200.'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('T-Digest settings for approximate statistical aggregations'),
  ),
  v.metadata({ ref: 'aggTDigest' }),
)

export type AggTDigest = v.InferOutput<typeof AggTDigestSchema>

export const AggPercentilesSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Numeric field to calculate percentiles for'),
        v.metadata({ examples: ['latency'] }),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description(
            'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
          ),
          v.metadata({ examples: [[5, 50, 95]] }),
        ),
      ),
      keyed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
          ),
        ),
      ),
      tdigest: v.optional(AggTDigestSchema),
    }),
    v.description(
      'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
    ),
  ),
  v.metadata({ ref: 'aggPercentiles' }),
)

export type AggPercentiles = v.InferOutput<typeof AggPercentilesSchema>

export const AggPercentileRanksSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Numeric field to calculate percentile ranks for'),
        v.metadata({ examples: ['latency'] }),
      ),
      values: v.pipe(
        v.array(v.number()),
        v.description('Input values to rank'),
        v.metadata({ examples: [[10, 150, 1500]] }),
      ),
      keyed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Return an object keyed by input value when true, or an array when false. Default is false.\n',
          ),
        ),
      ),
      tdigest: v.optional(AggTDigestSchema),
    }),
    v.description(
      'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
    ),
  ),
  v.metadata({ ref: 'aggPercentileRanks' }),
)

export type AggPercentileRanks = v.InferOutput<typeof AggPercentileRanksSchema>

export const AggMedianAbsoluteDeviationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Numeric field to calculate MAD for'),
        v.metadata({ examples: ['latency'] }),
      ),
      tdigest: v.optional(AggTDigestSchema),
    }),
    v.description(
      'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
    ),
  ),
  v.metadata({ ref: 'aggMedianAbsoluteDeviation' }),
)

export type AggMedianAbsoluteDeviation = v.InferOutput<typeof AggMedianAbsoluteDeviationSchema>

export const AggMetricSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(
        v.string(),
        v.description('Numeric field to aggregate'),
        v.metadata({ examples: ['rental_rate'] }),
      ),
    }),
    v.description('Metric aggregation over a numeric field'),
  ),
  v.metadata({ ref: 'aggMetric' }),
)

export type AggMetric = v.InferOutput<typeof AggMetricSchema>

export const AggregationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        terms: AggTermsSchema,
        sort: v.array(v.any()),
        composite: AggCompositeSchema,
        histogram: AggHistogramSchema,
        date_histogram: AggDateHistogramSchema,
        range: AggRangeSchema,
        date_range: AggRangeSchema,
        percentiles: AggPercentilesSchema,
        percentile_ranks: AggPercentileRanksSchema,
        median_absolute_deviation: AggMedianAbsoluteDeviationSchema,
        min: AggMetricSchema,
        max: AggMetricSchema,
        sum: AggMetricSchema,
        avg: AggMetricSchema,
      }),
    ),
    v.description('Object used for grouping search results'),
  ),
  v.metadata({ ref: 'aggregation' }),
)

export type Aggregation = v.InferOutput<typeof AggregationSchema>

export const DocumentIdSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(0n),
    v.maxValue(18446744073709551615n),
  ),
  v.metadata({ ref: 'documentId' }),
)

export type DocumentId = v.InferOutput<typeof DocumentIdSchema>

export const FulltextFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        query_string: v.pipe(v.string(), v.description('Filter object defining a query string')),
        match: v.pipe(
          v.object({}),
          v.description(
            'Filter object defining a match keyword passed as a string or in a Match object',
          ),
        ),
        match_phrase: v.pipe(v.object({}), v.description('Filter object defining a match phrase')),
        match_all: v.pipe(v.object({}), v.description('Filter object to select all documents')),
      }),
    ),
    v.description('Defines a type of filter for full-text search queries'),
  ),
  v.metadata({ ref: 'fulltextFilter' }),
)

export type FulltextFilter = v.InferOutput<typeof FulltextFilterSchema>

export const GeoDistanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        location_anchor: v.pipe(
          v.partial(
            v.strictObject({
              lat: v.pipe(v.number(), v.description('Latitude of the anchor point')),
              lon: v.pipe(v.number(), v.description('Longitude of the anchor point')),
            }),
          ),
          v.description('Specifies the location of the pin point used for search'),
        ),
        location_source: v.pipe(
          v.string(),
          v.description('Field name in the document that contains location data'),
        ),
        distance_type: v.pipe(
          v.picklist(['adaptive', 'haversine']),
          v.description('Algorithm used to calculate the distance'),
        ),
        distance: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /\/^\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$\//,
            ),
          ),
          v.description('The distance from the anchor point to filter results by'),
        ),
      }),
    ),
    v.description('Object to perform geo-distance based filtering on queries'),
  ),
  v.metadata({ ref: 'geoDistance' }),
)

export type GeoDistance = v.InferOutput<typeof GeoDistanceSchema>

type QueryFilterType = v.InferOutput<typeof FulltextFilterSchema> & {
  bool?: v.InferOutput<typeof BoolFilterSchema> | undefined
  equals?: unknown | undefined
  in?: { [key: string]: unknown } | undefined
  range?: { [key: string]: unknown } | undefined
  geo_distance?: v.InferOutput<typeof GeoDistanceSchema> | undefined
}

export const QueryFilterSchema: v.GenericSchema<QueryFilterType> = v.pipe(
  v.pipe(
    v.intersect([
      FulltextFilterSchema,
      v.partial(
        v.strictObject({
          bool: v.lazy(() => BoolFilterSchema),
          equals: v.pipe(v.any(), v.description('Filter to match exact attribute values.')),
          in: v.pipe(
            v.object({}),
            v.description('Filter to match a given set of attribute values.'),
          ),
          range: v.pipe(
            v.object({}),
            v.description(
              'Filter to match a given range of attribute values passed in Range objects',
            ),
          ),
          geo_distance: GeoDistanceSchema,
        }),
      ),
    ]),
    v.description(
      'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
    ),
  ),
  v.metadata({ ref: 'queryFilter' }),
)

export type QueryFilter = v.InferOutput<typeof QueryFilterSchema>

type BoolFilterType = {
  must?: v.InferOutput<typeof QueryFilterSchema>[] | undefined
  must_not?: v.InferOutput<typeof QueryFilterSchema>[] | undefined
  should?: v.InferOutput<typeof QueryFilterSchema>[] | undefined
}

export const BoolFilterSchema: v.GenericSchema<BoolFilterType> = v.pipe(
  v.partial(
    v.strictObject({
      must: v.pipe(
        v.array(v.lazy(() => QueryFilterSchema)),
        v.description('Query clauses that must match for the document to be included'),
      ),
      must_not: v.pipe(
        v.array(v.lazy(() => QueryFilterSchema)),
        v.description('Query clauses that must not match for the document to be included'),
      ),
      should: v.pipe(
        v.array(v.lazy(() => QueryFilterSchema)),
        v.description('Query clauses that should be matched, but are not required'),
      ),
    }),
  ),
  v.metadata({ ref: 'boolFilter' }),
)

export type BoolFilter = v.InferOutput<typeof BoolFilterSchema>

export const KnnSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(v.string(), v.description('Field to perform the k-nearest neighbor search on')),
      k: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Deprecated. Use the top-level `limit` parameter instead.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      query: v.optional(v.union([v.string(), v.array(v.number())])),
      query_vector: v.optional(
        v.pipe(v.array(v.number()), v.description('The vector used as input for the KNN search')),
      ),
      doc_id: v.optional(
        v.pipe(DocumentIdSchema, v.description('The document ID used as input for the KNN search')),
      ),
      ef: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Optional parameter controlling the accuracy of the search'),
        ),
      ),
      rescore: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Optional parameter enabling KNN rescoring (disabled by default)'),
        ),
      ),
      oversampling: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
          ),
        ),
      ),
      filter: v.optional(QueryFilterSchema),
    }),
    v.description('Object representing a k-nearest neighbor search query'),
  ),
  v.metadata({ ref: 'knn' }),
)

export type Knn = v.InferOutput<typeof KnnSchema>

export const HighlightFieldsSchema = v.pipe(
  v.pipe(
    v.union([v.array(v.string()), v.object({})]),
    v.description('List of fields available for highlighting'),
  ),
  v.metadata({ ref: 'highlightFields' }),
)

export type HighlightFields = v.InferOutput<typeof HighlightFieldsSchema>

export const HighlightFieldOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        fragment_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum size of the text fragments in highlighted snippets per field'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum size of snippets per field'),
        ),
        limit_snippets: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of snippets per field'),
        ),
        limit_words: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum number of words per field'),
        ),
        number_of_fragments: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of highlighted fragments per field'),
        ),
      }),
    ),
    v.description('Options for controlling the behavior of highlighting on a per-field basis'),
  ),
  v.metadata({ ref: 'highlightFieldOption' }),
)

export type HighlightFieldOption = v.InferOutput<typeof HighlightFieldOptionSchema>

export const HighlightSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.object({
        after_match: v.pipe(
          v.optional(v.string(), '</strong>'),
          v.description('Text inserted after the matched term, typically used for HTML formatting'),
        ),
        allow_empty: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
            ),
          ),
        ),
        around: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of words around the match to include in the highlight'),
          ),
        ),
        before_match: v.pipe(
          v.optional(v.string(), '<strong>'),
          v.description('Text inserted before the match, typically used for HTML formatting'),
        ),
        emit_zones: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
            ),
          ),
        ),
        encoder: v.optional(
          v.pipe(
            v.picklist(['default', 'html']),
            v.description("If set to 'html', retains HTML markup when highlighting"),
          ),
        ),
        fields: v.optional(HighlightFieldsSchema),
        force_all_words: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Ignores the length limit until the result includes all keywords'),
          ),
        ),
        force_snippets: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Forces snippet generation even if limits allow highlighting the entire text',
            ),
          ),
        ),
        highlight_query: v.optional(
          v.pipe(
            v.union([v.any(), QueryFilterSchema]),
            v.description('Optional query object to customize highlighting behavior'),
          ),
        ),
        html_strip_mode: v.optional(
          v.pipe(
            v.picklist(['none', 'strip', 'index', 'retain']),
            v.description('Defines the mode for handling HTML markup in the highlight'),
          ),
        ),
        limits_per_field: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
            ),
          ),
        ),
        no_match_size: v.optional(
          v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description(
              'If set to 1, allows an empty string to be returned as a highlighting result',
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.picklist(['asc', 'desc', 'score']),
            v.description('Sets the sorting order of highlighted snippets'),
          ),
        ),
        pre_tags: v.pipe(
          v.optional(v.string(), '<strong>'),
          v.description('Text inserted before each highlighted snippet'),
        ),
        post_tags: v.pipe(
          v.optional(v.string(), '</strong>'),
          v.description('Text inserted after each highlighted snippet'),
        ),
        start_snippet_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Sets the starting value of the %SNIPPET_ID% macro'),
          ),
        ),
        use_boundaries: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Defines whether to additionally break snippets by phrase boundary characters',
            ),
          ),
        ),
      }),
      v.description('Defines a query HIGHLIGHT expression to emphasize matched results'),
    ),
    HighlightFieldOptionSchema,
  ]),
  v.metadata({ ref: 'highlight' }),
)

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const SearchQuerySchema = v.pipe(
  v.pipe(
    v.intersect([QueryFilterSchema, v.partial(v.strictObject({ highlight: HighlightSchema }))]),
    v.description('Defines a query structure for performing search operations'),
  ),
  v.metadata({ ref: 'searchQuery' }),
)

export type SearchQuery = v.InferOutput<typeof SearchQuerySchema>

export const ChatSchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('User question to send to the chat model'),
        v.metadata({ examples: ['What is vector search?'] }),
      ),
      table: v.pipe(
        v.string(),
        v.description('Vectorized table to retrieve context from'),
        v.metadata({ examples: ['docs'] }),
      ),
      model_name: v.pipe(
        v.string(),
        v.description('Name of the chat model'),
        v.metadata({ examples: ['assistant'] }),
      ),
      conversation_uuid: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
          ),
          v.metadata({ examples: ['docs-chat-001'] }),
        ),
      ),
      vector_field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
          ),
          v.metadata({ examples: ['title_embedding'] }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
          ),
        ),
      ),
    }),
    v.description(
      'Conversational search request handled by Manticore Buddy via `CALL CHAT`. When this object is set, the `/search` endpoint answers through an LLM using KNN-retrieved rows as context instead of returning regular search hits.\nRequired fields are `query`, `table`, and `model_name`. Chat model management (`CREATE CHAT MODEL`, etc.) remains SQL-only.\nFor more information see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#HTTP-JSON-syntax)\n',
    ),
    v.metadata({
      examples: [
        {
          query: 'What is vector search?',
          table: 'docs',
          model_name: 'assistant',
          conversation_uuid: 'docs-chat-001',
          vector_field: 'embedding',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'chat' }),
)

export type Chat = v.InferOutput<typeof ChatSchema>

export const HybridSchema = v.pipe(
  v.pipe(
    v.strictObject({
      query: v.pipe(
        v.string(),
        v.description('Search query string'),
        v.metadata({ examples: ['machine learning'] }),
      ),
      field: v.optional(
        v.pipe(
          v.string(),
          v.description('Vector field name.\n'),
          v.metadata({ examples: ['vec'] }),
        ),
      ),
    }),
    v.description(
      'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
    ),
    v.metadata({ examples: [{ query: 'machine learning', field: 'vec' }] }),
  ),
  v.metadata({ ref: 'hybrid' }),
)

export type Hybrid = v.InferOutput<typeof HybridSchema>

export const ScriptFieldScriptSchema = v.pipe(
  v.pipe(
    v.strictObject({
      inline: v.pipe(
        v.string(),
        v.description('Expression to compute (same syntax as SQL expressions)'),
      ),
    }),
    v.description('Inline script used to compute a search expression'),
  ),
  v.metadata({ ref: 'scriptFieldScript' }),
)

export type ScriptFieldScript = v.InferOutput<typeof ScriptFieldScriptSchema>

export const ScriptFieldSchema = v.pipe(
  v.pipe(
    v.strictObject({ script: ScriptFieldScriptSchema }),
    v.description('Named expression computed at search time'),
  ),
  v.metadata({ ref: 'scriptField' }),
)

export type ScriptField = v.InferOutput<typeof ScriptFieldSchema>

export const FacetFilterModeSchema = v.pipe(
  v.pipe(
    v.picklist(['strict', 'auto', 'max']),
    v.description(
      'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
    ),
  ),
  v.metadata({ ref: 'facetFilterMode' }),
)

export type FacetFilterMode = v.InferOutput<typeof FacetFilterModeSchema>

export const JoinCondSchema = v.pipe(
  v.pipe(
    v.strictObject({
      field: v.pipe(v.string(), v.description('Field to join on')),
      table: v.pipe(v.string(), v.description('Joined table')),
      query: v.optional(FulltextFilterSchema),
      type: v.optional(v.any()),
    }),
    v.description('Object representing the conditions used to perform the join operation'),
  ),
  v.metadata({ ref: 'joinCond' }),
)

export type JoinCond = v.InferOutput<typeof JoinCondSchema>

export const JoinOnSchema = v.pipe(
  v.intersect([
    v.partial(v.strictObject({ right: JoinCondSchema })),
    v.partial(v.strictObject({ left: JoinCondSchema })),
    v.pipe(
      v.partial(v.strictObject({ operator: v.literal('eq') })),
      v.description('Defines joined tables'),
    ),
  ]),
  v.metadata({ ref: 'joinOn' }),
)

export type JoinOn = v.InferOutput<typeof JoinOnSchema>

export const JoinSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.picklist(['inner', 'left']), v.description('Type of the join operation')),
      on: v.pipe(v.array(JoinOnSchema), v.description('List of objects defining joined tables')),
      query: v.optional(FulltextFilterSchema),
      table: v.pipe(v.string(), v.description('Basic table of the join operation')),
    }),
    v.description('Object representing the join operation between two tables'),
  ),
  v.metadata({ ref: 'join' }),
)

export type Join = v.InferOutput<typeof JoinSchema>

export const SearchRequestSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(
        v.looseObject({
          table: v.pipe(v.string(), v.description('The table to perform the search on')),
          chat: ChatSchema,
          query: SearchQuerySchema,
          join: v.pipe(
            v.array(JoinSchema),
            v.description('Join clause to combine search data from multiple tables'),
          ),
          highlight: HighlightSchema,
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of results to return'),
          ),
          knn: v.pipe(
            KnnSchema,
            v.description(
              'K-nearest neighbor search settings. Pass a single `knn` object or an array of objects for multi-vector search.\n',
            ),
          ),
          hybrid: HybridSchema,
          facet_filter_mode: FacetFilterModeSchema,
          aggs: v.pipe(
            v.record(v.string(), AggregationSchema),
            v.description('Defines aggregation settings for grouping results'),
            v.metadata({
              examples: [
                {
                  agg1: {
                    terms: { field: 'field1', size: 1000, sort: [{ field1: null, order: 'asc' }] },
                  },
                },
              ],
            }),
          ),
          expressions: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
            ),
            v.metadata({ examples: [{ title_len: 'crc32(title)' }] }),
          ),
          script_fields: v.pipe(
            v.record(v.string(), ScriptFieldSchema),
            v.description(
              'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
            ),
            v.metadata({
              examples: [
                {
                  add_all: { script: { inline: '( gid * 10 ) | crc32(title)' } },
                  title_len: { script: { inline: 'crc32(title)' } },
                },
              ],
            }),
          ),
          max_matches: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of matches allowed in the result'),
          ),
          offset: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Starting point for pagination of the result'),
          ),
          options: v.pipe(v.object({}), v.description('Additional search options')),
          profile: v.pipe(
            v.boolean(),
            v.description('Enable or disable profiling of the search request'),
          ),
          sort: v.pipe(v.any(), v.description('Sorting criteria for the search results')),
          _source: v.pipe(
            v.any(),
            v.description('Specify which fields to include or exclude in the response'),
          ),
          track_scores: v.pipe(
            v.boolean(),
            v.description('Enable or disable result weight calculation used for sorting'),
          ),
        }),
      ),
      v.check(
        (input) =>
          !v.safeParse(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
            input,
          ).success || v.safeParse(v.any(), input).success,
      ),
    ),
    v.description(
      'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
    ),
    v.metadata({ examples: [{ table: 'your_table', query: { query_string: 'your_query' } }] }),
  ),
  v.metadata({ ref: 'searchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const QueryFilterAlias1Schema = QueryFilterSchema

export type QueryFilterAlias1 = v.InferOutput<typeof QueryFilterAlias1Schema>

export const QueryFilterAlias2Schema = QueryFilterSchema

export type QueryFilterAlias2 = v.InferOutput<typeof QueryFilterAlias2Schema>

export const AutocompleteRequestSchema = v.pipe(
  v.pipe(
    v.object({
      table: v.pipe(v.string(), v.description('The table to perform the search on')),
      query: v.pipe(v.string(), v.description('The beginning of the string to autocomplete')),
      options: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
          ),
        ),
      ),
    }),
    v.description('Object containing the data for performing an autocomplete search.'),
    v.metadata({
      examples: [{ table: 'test', query: 'Start', options: { layouts: 'us,uk', fuzziness: 0 } }],
    }),
  ),
  v.metadata({ ref: 'autocompleteRequest' }),
)

export type AutocompleteRequest = v.InferOutput<typeof AutocompleteRequestSchema>

export const BulkResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.pipe(v.array(v.object({})), v.description('List of results')),
        errors: v.pipe(v.boolean(), v.description('Errors occurred during the bulk operation')),
        error: v.pipe(
          v.string(),
          v.description('Error message describing an error if such occurred'),
        ),
        current_line: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of the row returned in the response'),
        ),
        skipped_lines: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of rows skipped in the response'),
        ),
      }),
    ),
    v.description('Success response for bulk search requests'),
  ),
  v.metadata({ ref: 'bulkResponse' }),
)

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const DeleteDocumentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      table: v.pipe(v.string(), v.description('Table name')),
      cluster: v.optional(v.pipe(v.string(), v.description('Cluster name'))),
      id: v.optional(v.pipe(DocumentIdSchema, v.description('The ID of document for deletion'))),
      query: v.optional(
        v.pipe(v.object({}), v.description('Defines the criteria to match documents for deletion')),
      ),
    }),
    v.description(
      'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
    ),
    v.metadata({ examples: [{ table: 'test', id: 1 }] }),
  ),
  v.metadata({ ref: 'deleteDocumentRequest' }),
)

export type DeleteDocumentRequest = v.InferOutput<typeof DeleteDocumentRequestSchema>

export const DeleteResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        table: v.pipe(
          v.string(),
          v.description('The name of the table from which the document was deleted'),
        ),
        deleted: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of documents deleted'),
        ),
        id: v.pipe(
          DocumentIdSchema,
          v.description(
            'The ID of the deleted document. If multiple documents are deleted, the ID of the first deleted document is returned\n',
          ),
        ),
        found: v.pipe(
          v.boolean(),
          v.description('Indicates whether any documents to be deleted were found'),
        ),
        result: v.pipe(
          v.string(),
          v.description("Result of the delete operation, typically 'deleted'"),
        ),
      }),
    ),
    v.description('Response object for successful delete request'),
    v.metadata({ examples: [{ table: 'test', deleted: 29 }] }),
  ),
  v.metadata({ ref: 'deleteResponse' }),
)

export type DeleteResponse = v.InferOutput<typeof DeleteResponseSchema>

export const HitsHitsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        _id: v.pipe(DocumentIdSchema, v.description('The ID of the matched document')),
        _score: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The score of the matched document'),
        ),
        _source: v.pipe(v.object({}), v.description('The source data of the matched document')),
        _knn_dist: v.pipe(
          v.number(),
          v.description('The knn distance of the matched document returned for knn queries'),
        ),
        highlight: v.pipe(
          v.object({}),
          v.description('The highlighting-related data of the matched document'),
        ),
        table: v.pipe(
          v.string(),
          v.description('The table name of the matched document returned for percolate queries'),
        ),
        '_type:': v.pipe(
          v.string(),
          v.description('The type of the matched document returned for percolate queries'),
        ),
        fields: v.pipe(
          v.object({}),
          v.description(
            'The percolate-related fields of the matched document returned for percolate queries',
          ),
        ),
      }),
    ),
    v.description('Search hit representing a matched document'),
  ),
  v.metadata({ ref: 'hitsHits' }),
)

export type HitsHits = v.InferOutput<typeof HitsHitsSchema>

export const InsertDocumentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      table: v.pipe(v.string(), v.description('Name of the table to insert the document into')),
      cluster: v.optional(
        v.pipe(v.string(), v.description('Name of the cluster to insert the document into')),
      ),
      id: v.optional(
        v.pipe(
          DocumentIdSchema,
          v.description('Document ID. If not provided, an ID will be auto-generated\n'),
        ),
      ),
      doc: v.pipe(v.any(), v.description('Object containing document data\n')),
    }),
    v.description('Object containing data for inserting a new document into the table\n'),
    v.metadata({ examples: [{ table: 'test', doc: { title: 'This is some title', gid: 100 } }] }),
  ),
  v.metadata({ ref: 'insertDocumentRequest' }),
)

export type InsertDocumentRequest = v.InferOutput<typeof InsertDocumentRequestSchema>

export const MatchSchema = v.pipe(
  v.pipe(
    v.object({
      query: v.string(),
      operator: v.optional(v.picklist(['or', 'and'])),
      boost: v.optional(v.number()),
    }),
    v.description('Filter helper object defining a match keyword and match options'),
  ),
  v.metadata({ ref: '_match' }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const MatchAllSchema = v.pipe(
  v.pipe(
    v.object({ _all: v.literal('{}') }),
    v.description("Filter helper object defining the 'match all'' condition"),
  ),
  v.metadata({ ref: 'match_all' }),
)

export type MatchAll = v.InferOutput<typeof MatchAllSchema>

export const RangeFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lt: v.pipe(v.any(), v.description('<Less than> condition value')),
        lte: v.pipe(v.any(), v.description('<Less than or equal> condition value')),
        gt: v.pipe(v.any(), v.description('<Greater than> condition value')),
        gte: v.pipe(v.any(), v.description('<Greater than or equal> condition value')),
      }),
    ),
    v.description("Filter helper object defining the 'range' condition"),
  ),
  v.metadata({ ref: 'rangeFilter' }),
)

export type RangeFilter = v.InferOutput<typeof RangeFilterSchema>

export const ReplaceDocumentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      doc: v.pipe(
        v.any(),
        v.description('Object containing the new document data to replace the existing one.'),
      ),
    }),
    v.description(
      'Object containing the document data for replacing an existing document in a table.',
    ),
    v.metadata({ examples: [{ doc: { title: 'This is some title', gid: 100 } }] }),
  ),
  v.metadata({ ref: 'replaceDocumentRequest' }),
)

export type ReplaceDocumentRequest = v.InferOutput<typeof ReplaceDocumentRequestSchema>

export const SourceRulesSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.strictObject({
        includes: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('List of fields to include in the response'),
        ),
        excludes: v.pipe(
          v.optional(v.array(v.string()), ['']),
          v.description('List of fields to exclude from the response'),
        ),
      }),
      v.check((input) => Object.keys(input).length >= 1),
    ),
    v.description('Defines which fields to include or exclude in the response for a search query'),
    v.metadata({ examples: [{ includes: ['attr1', 'attri*'], excludes: ['desc*'] }] }),
  ),
  v.metadata({ ref: 'sourceRules' }),
)

export type SourceRules = v.InferOutput<typeof SourceRulesSchema>

export const SuccessResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        table: v.pipe(v.string(), v.description('Name of the document table')),
        id: v.pipe(
          DocumentIdSchema,
          v.description('ID of the document affected by the request operation'),
        ),
        created: v.pipe(
          v.boolean(),
          v.description('Indicates whether the document was created as a result of the operation'),
        ),
        result: v.pipe(
          v.string(),
          v.description("Result of the operation, typically 'created', 'updated', or 'deleted'"),
        ),
        found: v.pipe(
          v.boolean(),
          v.description('Indicates whether the document was found in the table'),
        ),
        status: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code representing the result of the operation'),
        ),
      }),
    ),
    v.description(
      'Response object indicating the success of an operation, such as inserting or updating a document',
    ),
    v.metadata({
      examples: [{ table: 'test', id: 1, result: 'created', created: true, status: 201 }],
    }),
  ),
  v.metadata({ ref: 'successResponse' }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const PercolateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      query: v.pipe(
        v.looseObject({
          percolate: v.pipe(
            v.object({}),
            v.description('Object representing the document to percolate'),
          ),
        }),
        v.metadata({ examples: [{ percolate: { document: { title: 'some text to match' } } }] }),
      ),
    }),
    v.description(
      'Object containing the query for percolating documents against stored queries in a percolate table',
    ),
  ),
  v.metadata({ ref: 'percolateRequest' }),
)

export type PercolateRequest = v.InferOutput<typeof PercolateRequestSchema>

export const FacetBucketStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['selected', 'available', 'unavailable']),
    v.description(
      'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
    ),
  ),
  v.metadata({ ref: 'facetBucketStatus' }),
)

export type FacetBucketStatus = v.InferOutput<typeof FacetBucketStatusSchema>

export const AggBucketSchema = v.pipe(
  v.pipe(
    v.looseObject({
      key: v.optional(v.pipe(v.any(), v.description('Aggregated bucket value'))),
      doc_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of documents in the bucket'),
      ),
      status: v.optional(FacetBucketStatusSchema),
    }),
    v.description('Single bucket in an aggregation result'),
  ),
  v.metadata({ ref: 'aggBucket' }),
)

export type AggBucket = v.InferOutput<typeof AggBucketSchema>

export const AggBucketsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        buckets: v.pipe(
          v.any(),
          v.description(
            'Bucket list when `keyed` is false (array of bucket objects), or a keyed map of bucket objects when `keyed` is true. Each bucket has `key` and `doc_count`, plus `from`/`to` for `range` and `date_range`, `key_as_string` for `date_histogram`, and an optional `status`. Returned by `terms`, `histogram`, `date_histogram`, `range`, `date_range` and `composite`.\n',
          ),
        ),
        after_key: v.pipe(
          v.any(),
          v.description('Pagination cursor returned by composite aggregations'),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'Returned by `min`, `max`, `sum`, `avg` and `median_absolute_deviation`. Untyped like `buckets` and `values`, because the JSON type follows the aggregation: an integer one returns an exact integer, which for `sum` or `max` over an int64 attribute can exceed what a double holds exactly, while a float one returns a floating-point number. `value_as_string` carries the exact rendering when the engine sends it.\n',
          ),
        ),
        value_as_string: v.pipe(
          v.string(),
          v.description(
            'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
          ),
        ),
        values: v.pipe(
          v.any(),
          v.description(
            "Returned by `percentiles` and `percentile_ranks`. Like `buckets`, the shape follows the request's `keyed` flag: an array of `{key, value, value_as_string}` objects when false, a map of requested point to value when true.\n",
          ),
        ),
      }),
    ),
    v.description(
      'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
    ),
  ),
  v.metadata({ ref: 'aggBucketsResult' }),
)

export type AggBucketsResult = v.InferOutput<typeof AggBucketsResultSchema>

export const SearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        took: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time taken to execute the search'),
        ),
        timed_out: v.pipe(
          v.boolean(),
          v.description('Indicates whether the search operation timed out'),
        ),
        aggregations: v.pipe(
          v.record(v.string(), AggBucketsResultSchema),
          v.description(
            'Aggregated search results, keyed by aggregation name. A bucket aggregation contributes a `buckets` array (or keyed map) of bucket objects; a metric aggregation contributes a `value` or `values` instead. See `aggBucketsResult`.\n',
          ),
          v.metadata({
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
        hits: v.pipe(
          v.partial(
            v.object({
              max_score: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Maximum score among the matched documents'),
              ),
              total: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of matched documents'),
              ),
              total_relation: v.pipe(
                v.string(),
                v.description(
                  'Indicates whether the total number of hits is accurate or an estimate',
                ),
              ),
              hits: v.pipe(
                v.array(HitsHitsSchema),
                v.description('Array of hit objects, each representing a matched document'),
              ),
            }),
          ),
          v.description(
            'Object containing the search hits, which represent the documents that matched the query.',
          ),
          v.metadata({
            examples: [
              {
                total: 2,
                hits: [
                  { _id: 1, _score: 1, _source: { gid: 11 } },
                  { _id: 2, _score: 1, _source: { gid: 20 } },
                ],
              },
            ],
          }),
        ),
        profile: v.pipe(
          v.object({}),
          v.description('Profile information about the search execution, if profiling is enabled'),
        ),
        scroll: v.pipe(v.string(), v.description('Scroll token to be used fo pagination')),
        warning: v.pipe(v.any(), v.description('Warnings encountered during the search operation')),
        conversation_uuid: v.pipe(
          v.string(),
          v.description('Existing or generated conversation id (conversational search)'),
          v.metadata({ examples: ['docs-chat-001'] }),
        ),
        user_query: v.pipe(
          v.string(),
          v.description('Original user query (conversational search)'),
          v.metadata({ examples: ['What is vector search?'] }),
        ),
        search_query: v.pipe(
          v.string(),
          v.description('Standalone search query used for KNN retrieval (conversational search)'),
          v.metadata({ examples: ['vector search, embeddings, similarity search'] }),
        ),
        response: v.pipe(
          v.string(),
          v.description('LLM answer as generated (conversational search)'),
          v.metadata({
            examples: ['Vector search finds similar items by comparing embeddings...'],
          }),
        ),
        sources: v.pipe(
          v.string(),
          v.description(
            'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
          ),
          v.metadata({
            examples: ['[{"id":1,"title":"Vector Search","content":"...","knn_dist":0.12}]'],
          }),
        ),
      }),
    ),
    v.description(
      'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
    ),
  ),
  v.metadata({ ref: 'searchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const ResponseErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.string(), v.description('Type or category of the error')),
      reason: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Detailed explanation of why the error occurred'),
        ),
      ),
      table: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The table related to the error, if applicable'),
        ),
      ),
    }),
    v.description('Detailed error information returned in case of an error response'),
  ),
  v.metadata({ ref: 'responseErrorDetails' }),
)

export type ResponseErrorDetails = v.InferOutput<typeof ResponseErrorDetailsSchema>

export const ResponseErrorTextSchema = v.pipe(
  v.pipe(v.string(), v.description('Error message text returned in case of an error')),
  v.metadata({ ref: 'responseErrorText' }),
)

export type ResponseErrorText = v.InferOutput<typeof ResponseErrorTextSchema>

export const ResponseErrorSchema = v.pipe(
  v.union([ResponseErrorDetailsSchema, ResponseErrorTextSchema]),
  v.metadata({ ref: 'responseError' }),
)

export type ResponseError = v.InferOutput<typeof ResponseErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      error: ResponseErrorSchema,
      status: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 500),
        v.description('HTTP status code of the error response'),
      ),
    }),
    v.description('Error response object containing information about the error and a status code'),
    v.metadata({ examples: [{ status: 500, error: 'an error occured' }] }),
  ),
  v.metadata({ ref: 'errorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const SqlRawResponseSchema = v.pipe(
  v.array(v.object({})),
  v.metadata({ ref: 'sqlRawResponse' }),
)

export type SqlRawResponse = v.InferOutput<typeof SqlRawResponseSchema>

export const SqlObjResponseSchema = v.pipe(
  v.object({
    hits: v.object({}),
    took: v.optional(v.number()),
    timed_out: v.optional(v.boolean()),
    scroll: v.optional(v.pipe(v.string(), v.description('Scroll token to be used fo pagination'))),
  }),
  v.metadata({ ref: 'sqlObjResponse' }),
)

export type SqlObjResponse = v.InferOutput<typeof SqlObjResponseSchema>

export const SqlResponseSchema = v.pipe(
  v.pipe(
    v.union([SqlRawResponseSchema, SqlObjResponseSchema]),
    v.description('List of responses from executed SQL queries'),
    v.metadata({ examples: [[{ total: 0, error: null }]] }),
  ),
  v.metadata({ ref: 'sqlResponse' }),
)

export type SqlResponse = v.InferOutput<typeof SqlResponseSchema>

export const TokenRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description(
      'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
    ),
    v.metadata({ examples: [{}] }),
  ),
  v.metadata({ ref: 'tokenRequest' }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TokenResponseSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Raw bearer token string.\n'),
    v.metadata({
      examples: ['115za1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2'],
    }),
  ),
  v.metadata({ ref: 'tokenResponse' }),
)

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const UpdateDocumentRequestSchema = v.pipe(
  v.pipe(
    v.object({
      table: v.pipe(v.string(), v.description('Name of the document table')),
      cluster: v.optional(v.pipe(v.string(), v.description('Name of the document cluster'))),
      doc: v.pipe(
        v.any(),
        v.description('Object containing the document fields to update'),
        v.metadata({ examples: [{ gid: 10 }] }),
      ),
      id: v.optional(v.pipe(DocumentIdSchema, v.description('Document ID'))),
      query: v.optional(
        v.pipe(
          v.union([v.any(), QueryFilterSchema]),
          v.description('Object defining conditions to perform the updates'),
          v.metadata({ examples: [{ query: { match: { title: 'match me' } } }] }),
        ),
      ),
    }),
    v.description('Payload for updating a document or multiple documents in a table'),
  ),
  v.metadata({ ref: 'updateDocumentRequest' }),
)

export type UpdateDocumentRequest = v.InferOutput<typeof UpdateDocumentRequestSchema>

export const UpdateResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        table: v.pipe(v.string(), v.description('Name of the document table')),
        updated: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of documents updated'),
        ),
        id: v.pipe(DocumentIdSchema, v.description('Document ID')),
        result: v.pipe(
          v.string(),
          v.description("Result of the update operation, typically 'updated'"),
        ),
      }),
    ),
    v.description('Success response returned after updating one or more documents'),
    v.metadata({ examples: [{ table: 'test', updated: 29 }] }),
  ),
  v.metadata({ ref: 'updateResponse' }),
)

export type UpdateResponse = v.InferOutput<typeof UpdateResponseSchema>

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

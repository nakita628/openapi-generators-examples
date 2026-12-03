import * as z from 'zod'

export const AggCompositeTermSchema = z
  .strictObject({
    field: z.string().meta({ description: 'Name of field to operate with', examples: ['field1'] }),
  })
  .meta({ description: 'Object representing a term to be used in composite aggregation.' })
  .meta({ ref: 'aggCompositeTerm' })

export type AggCompositeTerm = z.infer<typeof AggCompositeTermSchema>

export const AggCompositeSourceSchema = z
  .strictObject({ terms: AggCompositeTermSchema })
  .meta({ description: 'Object containing terms used for composite aggregation.' })
  .meta({ ref: 'aggCompositeSource' })

export type AggCompositeSource = z.infer<typeof AggCompositeSourceSchema>

export const AggHistogramSchema = z
  .strictObject({
    field: z.string().meta({ description: 'Field to group by', examples: ['field'] }),
    interval: z.int().meta({ description: 'Interval of the histogram values', examples: [10] }),
    offset: z
      .int()
      .meta({ description: 'Offset of the histogram values. Default value is 0.', examples: [1] })
      .exactOptional(),
    keyed: z
      .boolean()
      .meta({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  })
  .meta({ ref: 'aggHistogram' })

export type AggHistogram = z.infer<typeof AggHistogramSchema>

export const AggDateHistogramSchema = z
  .strictObject({
    field: z.string().meta({ description: 'Field to group by', examples: ['field'] }),
    calendar_interval: z
      .int()
      .meta({ description: 'Interval of the histogram values', examples: [10] }),
    offset: z
      .int()
      .meta({ description: 'Offset of the histogram values. Default value is 0.', examples: [1] })
      .exactOptional(),
    keyed: z
      .boolean()
      .meta({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  })
  .meta({ ref: 'aggDateHistogram' })

export type AggDateHistogram = z.infer<typeof AggDateHistogramSchema>

export const RangeSchema = z
  .strictObject({
    from: z
      .any()
      .meta({
        description:
          'Lower bound (inclusive). Numeric for `range`; date math expression for `date_range`.\n',
      })
      .exactOptional(),
    to: z
      .any()
      .meta({
        description:
          'Upper bound (exclusive). Numeric for `range`; date math expression for `date_range`.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'An aggregation range.\n' })
  .meta({ ref: 'range' })

export type Range = z.infer<typeof RangeSchema>

export const AggRangeSchema = z
  .strictObject({
    field: z.string().meta({ description: 'Attribute to group by', examples: ['price'] }),
    ranges: z.array(RangeSchema).min(1).meta({ description: 'Ordered list of ranges' }),
    keyed: z
      .boolean()
      .meta({
        description:
          'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
  })
  .meta({ ref: 'aggRange' })

export type AggRange = z.infer<typeof AggRangeSchema>

export const AggCompositeSchema = z
  .strictObject({
    size: z
      .int()
      .meta({ description: 'Maximum number of composite buckets in the result', examples: [1000] })
      .exactOptional(),
    sources: z
      .array(
        z
          .record(z.string(), AggCompositeSourceSchema)
          .meta({
            description: 'List of objects that contain terms used for composite aggregation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
  })
  .meta({ ref: 'aggComposite' })

export type AggComposite = z.infer<typeof AggCompositeSchema>

export const AggTermsSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'Name of attribute to aggregate by', examples: ['field1'] }),
    size: z
      .int()
      .meta({ description: 'Maximum number of buckets in the result', examples: [1000] })
      .exactOptional(),
  })
  .meta({ description: 'Object containing term fields to aggregate on' })
  .meta({ ref: 'aggTerms' })

export type AggTerms = z.infer<typeof AggTermsSchema>

export const AggTDigestSchema = z
  .strictObject({
    compression: z
      .number()
      .meta({ description: 'Accuracy/memory trade-off. Default is 200.', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'T-Digest settings for approximate statistical aggregations' })
  .meta({ ref: 'aggTDigest' })

export type AggTDigest = z.infer<typeof AggTDigestSchema>

export const AggPercentilesSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'Numeric field to calculate percentiles for', examples: ['latency'] }),
    values: z
      .array(z.number())
      .meta({
        description:
          'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
        examples: [[5, 50, 95]],
      })
      .exactOptional(),
    keyed: z
      .boolean()
      .meta({
        description:
          'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
      })
      .exactOptional(),
    tdigest: AggTDigestSchema.exactOptional(),
  })
  .meta({
    description:
      'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .meta({ ref: 'aggPercentiles' })

export type AggPercentiles = z.infer<typeof AggPercentilesSchema>

export const AggPercentileRanksSchema = z
  .strictObject({
    field: z
      .string()
      .meta({
        description: 'Numeric field to calculate percentile ranks for',
        examples: ['latency'],
      }),
    values: z
      .array(z.number())
      .meta({ description: 'Input values to rank', examples: [[10, 150, 1500]] }),
    keyed: z
      .boolean()
      .meta({
        description:
          'Return an object keyed by input value when true, or an array when false. Default is false.\n',
      })
      .exactOptional(),
    tdigest: AggTDigestSchema.exactOptional(),
  })
  .meta({
    description:
      'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .meta({ ref: 'aggPercentileRanks' })

export type AggPercentileRanks = z.infer<typeof AggPercentileRanksSchema>

export const AggMedianAbsoluteDeviationSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'Numeric field to calculate MAD for', examples: ['latency'] }),
    tdigest: AggTDigestSchema.exactOptional(),
  })
  .meta({
    description:
      'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .meta({ ref: 'aggMedianAbsoluteDeviation' })

export type AggMedianAbsoluteDeviation = z.infer<typeof AggMedianAbsoluteDeviationSchema>

export const AggMetricSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'Numeric field to aggregate', examples: ['rental_rate'] }),
  })
  .meta({ description: 'Metric aggregation over a numeric field' })
  .meta({ ref: 'aggMetric' })

export type AggMetric = z.infer<typeof AggMetricSchema>

export const AggregationSchema = z
  .object({
    terms: AggTermsSchema.exactOptional(),
    sort: z.array(z.any()).exactOptional(),
    composite: AggCompositeSchema.exactOptional(),
    histogram: AggHistogramSchema.exactOptional(),
    date_histogram: AggDateHistogramSchema.exactOptional(),
    range: AggRangeSchema.exactOptional(),
    date_range: AggRangeSchema.exactOptional(),
    percentiles: AggPercentilesSchema.exactOptional(),
    percentile_ranks: AggPercentileRanksSchema.exactOptional(),
    median_absolute_deviation: AggMedianAbsoluteDeviationSchema.exactOptional(),
    min: AggMetricSchema.exactOptional(),
    max: AggMetricSchema.exactOptional(),
    sum: AggMetricSchema.exactOptional(),
    avg: AggMetricSchema.exactOptional(),
  })
  .meta({ description: 'Object used for grouping search results' })
  .meta({ ref: 'aggregation' })

export type Aggregation = z.infer<typeof AggregationSchema>

export const DocumentIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.uint64())
  .meta({ ref: 'documentId' })

export type DocumentId = z.infer<typeof DocumentIdSchema>

export const FulltextFilterSchema = z
  .strictObject({
    query_string: z
      .string()
      .meta({ description: 'Filter object defining a query string' })
      .exactOptional(),
    match: z
      .object({})
      .meta({
        description:
          'Filter object defining a match keyword passed as a string or in a Match object',
      })
      .exactOptional(),
    match_phrase: z
      .object({})
      .meta({ description: 'Filter object defining a match phrase' })
      .exactOptional(),
    match_all: z
      .object({})
      .meta({ description: 'Filter object to select all documents' })
      .exactOptional(),
  })
  .meta({ description: 'Defines a type of filter for full-text search queries' })
  .meta({ ref: 'fulltextFilter' })

export type FulltextFilter = z.infer<typeof FulltextFilterSchema>

export const GeoDistanceSchema = z
  .strictObject({
    location_anchor: z
      .strictObject({
        lat: z.number().meta({ description: 'Latitude of the anchor point' }).exactOptional(),
        lon: z.number().meta({ description: 'Longitude of the anchor point' }).exactOptional(),
      })
      .meta({ description: 'Specifies the location of the pin point used for search' })
      .exactOptional(),
    location_source: z
      .string()
      .meta({ description: 'Field name in the document that contains location data' })
      .exactOptional(),
    distance_type: z
      .enum(['adaptive', 'haversine'])
      .meta({ description: 'Algorithm used to calculate the distance' })
      .exactOptional(),
    distance: z
      .string()
      .regex(
        /\/^\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$\//,
      )
      .meta({ description: 'The distance from the anchor point to filter results by' })
      .exactOptional(),
  })
  .meta({ description: 'Object to perform geo-distance based filtering on queries' })
  .meta({ ref: 'geoDistance' })

export type GeoDistance = z.infer<typeof GeoDistanceSchema>

type QueryFilterType = z.infer<typeof FulltextFilterSchema> & {
  bool?: z.infer<typeof BoolFilterSchema>
  equals?: unknown
  in?: { [key: string]: unknown }
  range?: { [key: string]: unknown }
  geo_distance?: z.infer<typeof GeoDistanceSchema>
}

export const QueryFilterSchema: z.ZodType<QueryFilterType> = z
  .intersection(
    FulltextFilterSchema,
    z.strictObject({
      bool: z.lazy(() => BoolFilterSchema).exactOptional(),
      equals: z
        .any()
        .meta({ description: 'Filter to match exact attribute values.' })
        .exactOptional(),
      in: z
        .object({})
        .meta({ description: 'Filter to match a given set of attribute values.' })
        .exactOptional(),
      range: z
        .object({})
        .meta({
          description: 'Filter to match a given range of attribute values passed in Range objects',
        })
        .exactOptional(),
      geo_distance: GeoDistanceSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
  })
  .meta({ ref: 'queryFilter' })

export type QueryFilter = z.infer<typeof QueryFilterSchema>

type BoolFilterType = {
  must?: z.infer<typeof QueryFilterSchema>[]
  must_not?: z.infer<typeof QueryFilterSchema>[]
  should?: z.infer<typeof QueryFilterSchema>[]
}

export const BoolFilterSchema: z.ZodType<BoolFilterType> = z
  .strictObject({
    must: z
      .array(z.lazy(() => QueryFilterSchema))
      .meta({ description: 'Query clauses that must match for the document to be included' })
      .exactOptional(),
    must_not: z
      .array(z.lazy(() => QueryFilterSchema))
      .meta({ description: 'Query clauses that must not match for the document to be included' })
      .exactOptional(),
    should: z
      .array(z.lazy(() => QueryFilterSchema))
      .meta({ description: 'Query clauses that should be matched, but are not required' })
      .exactOptional(),
  })
  .meta({ ref: 'boolFilter' })

export type BoolFilter = z.infer<typeof BoolFilterSchema>

export const KnnSchema = z
  .object({
    field: z.string().meta({ description: 'Field to perform the k-nearest neighbor search on' }),
    k: z
      .int()
      .meta({
        description: 'Deprecated. Use the top-level `limit` parameter instead.',
        deprecated: true,
      })
      .exactOptional(),
    query: z.xor([z.string(), z.array(z.number())]).exactOptional(),
    query_vector: z
      .array(z.number())
      .meta({ description: 'The vector used as input for the KNN search' })
      .exactOptional(),
    doc_id: DocumentIdSchema.meta({
      description: 'The document ID used as input for the KNN search',
    }).exactOptional(),
    ef: z
      .int()
      .meta({ description: 'Optional parameter controlling the accuracy of the search' })
      .exactOptional(),
    rescore: z
      .boolean()
      .meta({ description: 'Optional parameter enabling KNN rescoring (disabled by default)' })
      .exactOptional(),
    oversampling: z
      .number()
      .meta({
        description:
          'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
      })
      .exactOptional(),
    filter: QueryFilterSchema.exactOptional(),
  })
  .meta({ description: 'Object representing a k-nearest neighbor search query' })
  .meta({ ref: 'knn' })

export type Knn = z.infer<typeof KnnSchema>

export const HighlightFieldsSchema = z
  .xor([z.array(z.string()), z.object({})])
  .meta({ description: 'List of fields available for highlighting' })
  .meta({ ref: 'highlightFields' })

export type HighlightFields = z.infer<typeof HighlightFieldsSchema>

export const HighlightFieldOptionSchema = z
  .strictObject({
    fragment_size: z
      .int()
      .meta({ description: 'Maximum size of the text fragments in highlighted snippets per field' })
      .exactOptional(),
    limit: z.int().meta({ description: 'Maximum size of snippets per field' }).exactOptional(),
    limit_snippets: z
      .int()
      .meta({ description: 'Maximum number of snippets per field' })
      .exactOptional(),
    limit_words: z.int().meta({ description: 'Maximum number of words per field' }).exactOptional(),
    number_of_fragments: z
      .int()
      .meta({ description: 'Total number of highlighted fragments per field' })
      .exactOptional(),
  })
  .meta({
    description: 'Options for controlling the behavior of highlighting on a per-field basis',
  })
  .meta({ ref: 'highlightFieldOption' })

export type HighlightFieldOption = z.infer<typeof HighlightFieldOptionSchema>

export const HighlightSchema = z
  .intersection(
    z
      .object({
        after_match: z
          .string()
          .default('</strong>')
          .meta({
            description: 'Text inserted after the matched term, typically used for HTML formatting',
          })
          .exactOptional(),
        allow_empty: z
          .boolean()
          .meta({
            description:
              'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
          })
          .exactOptional(),
        around: z
          .int()
          .meta({ description: 'Number of words around the match to include in the highlight' })
          .exactOptional(),
        before_match: z
          .string()
          .default('<strong>')
          .meta({
            description: 'Text inserted before the match, typically used for HTML formatting',
          })
          .exactOptional(),
        emit_zones: z
          .boolean()
          .meta({
            description:
              'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
          })
          .exactOptional(),
        encoder: z
          .enum(['default', 'html'])
          .meta({ description: "If set to 'html', retains HTML markup when highlighting" })
          .exactOptional(),
        fields: HighlightFieldsSchema.exactOptional(),
        force_all_words: z
          .boolean()
          .meta({ description: 'Ignores the length limit until the result includes all keywords' })
          .exactOptional(),
        force_snippets: z
          .boolean()
          .meta({
            description:
              'Forces snippet generation even if limits allow highlighting the entire text',
          })
          .exactOptional(),
        highlight_query: z
          .xor([z.any(), QueryFilterSchema])
          .meta({ description: 'Optional query object to customize highlighting behavior' })
          .exactOptional(),
        html_strip_mode: z
          .enum(['none', 'strip', 'index', 'retain'])
          .meta({ description: 'Defines the mode for handling HTML markup in the highlight' })
          .exactOptional(),
        limits_per_field: z
          .boolean()
          .meta({
            description:
              "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
          })
          .exactOptional(),
        no_match_size: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'If set to 1, allows an empty string to be returned as a highlighting result',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc', 'score'])
          .meta({ description: 'Sets the sorting order of highlighted snippets' })
          .exactOptional(),
        pre_tags: z
          .string()
          .default('<strong>')
          .meta({ description: 'Text inserted before each highlighted snippet' })
          .exactOptional(),
        post_tags: z
          .string()
          .default('</strong>')
          .meta({ description: 'Text inserted after each highlighted snippet' })
          .exactOptional(),
        start_snippet_id: z
          .int()
          .meta({ description: 'Sets the starting value of the %SNIPPET_ID% macro' })
          .exactOptional(),
        use_boundaries: z
          .boolean()
          .meta({
            description:
              'Defines whether to additionally break snippets by phrase boundary characters',
          })
          .exactOptional(),
      })
      .meta({ description: 'Defines a query HIGHLIGHT expression to emphasize matched results' }),
    HighlightFieldOptionSchema,
  )
  .meta({ ref: 'highlight' })

export type Highlight = z.infer<typeof HighlightSchema>

export const SearchQuerySchema = z
  .intersection(QueryFilterSchema, z.strictObject({ highlight: HighlightSchema.exactOptional() }))
  .meta({ description: 'Defines a query structure for performing search operations' })
  .meta({ ref: 'searchQuery' })

export type SearchQuery = z.infer<typeof SearchQuerySchema>

export const ChatSchema = z
  .strictObject({
    query: z
      .string()
      .meta({
        description: 'User question to send to the chat model',
        examples: ['What is vector search?'],
      }),
    table: z
      .string()
      .meta({ description: 'Vectorized table to retrieve context from', examples: ['docs'] }),
    model_name: z.string().meta({ description: 'Name of the chat model', examples: ['assistant'] }),
    conversation_uuid: z
      .string()
      .meta({
        description:
          'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
        examples: ['docs-chat-001'],
      })
      .exactOptional(),
    vector_field: z
      .string()
      .meta({
        description:
          'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
        examples: ['title_embedding'],
      })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'chat' })

export type Chat = z.infer<typeof ChatSchema>

export const HybridSchema = z
  .strictObject({
    query: z.string().meta({ description: 'Search query string', examples: ['machine learning'] }),
    field: z
      .string()
      .meta({ description: 'Vector field name.\n', examples: ['vec'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
    examples: [{ query: 'machine learning', field: 'vec' }],
  })
  .meta({ ref: 'hybrid' })

export type Hybrid = z.infer<typeof HybridSchema>

export const ScriptFieldScriptSchema = z
  .strictObject({
    inline: z
      .string()
      .meta({ description: 'Expression to compute (same syntax as SQL expressions)' }),
  })
  .meta({ description: 'Inline script used to compute a search expression' })
  .meta({ ref: 'scriptFieldScript' })

export type ScriptFieldScript = z.infer<typeof ScriptFieldScriptSchema>

export const ScriptFieldSchema = z
  .strictObject({ script: ScriptFieldScriptSchema })
  .meta({ description: 'Named expression computed at search time' })
  .meta({ ref: 'scriptField' })

export type ScriptField = z.infer<typeof ScriptFieldSchema>

export const FacetFilterModeSchema = z
  .enum(['strict', 'auto', 'max'])
  .meta({
    description:
      'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
  })
  .meta({ ref: 'facetFilterMode' })

export type FacetFilterMode = z.infer<typeof FacetFilterModeSchema>

export const JoinCondSchema = z
  .strictObject({
    field: z.string().meta({ description: 'Field to join on' }),
    table: z.string().meta({ description: 'Joined table' }),
    query: FulltextFilterSchema.exactOptional(),
    type: z.any().exactOptional(),
  })
  .meta({ description: 'Object representing the conditions used to perform the join operation' })
  .meta({ ref: 'joinCond' })

export type JoinCond = z.infer<typeof JoinCondSchema>

export const JoinOnSchema = z
  .intersection(
    z.intersection(
      z.strictObject({ right: JoinCondSchema.exactOptional() }),
      z.strictObject({ left: JoinCondSchema.exactOptional() }),
    ),
    z
      .strictObject({ operator: z.literal('eq').exactOptional() })
      .meta({ description: 'Defines joined tables' }),
  )
  .meta({ ref: 'joinOn' })

export type JoinOn = z.infer<typeof JoinOnSchema>

export const JoinSchema = z
  .strictObject({
    type: z.enum(['inner', 'left']).meta({ description: 'Type of the join operation' }),
    on: z.array(JoinOnSchema).meta({ description: 'List of objects defining joined tables' }),
    query: FulltextFilterSchema.exactOptional(),
    table: z.string().meta({ description: 'Basic table of the join operation' }),
  })
  .meta({ description: 'Object representing the join operation between two tables' })
  .meta({ ref: 'join' })

export type Join = z.infer<typeof JoinSchema>

export const SearchRequestSchema = z
  .looseObject({
    table: z.string().meta({ description: 'The table to perform the search on' }).exactOptional(),
    chat: ChatSchema.exactOptional(),
    query: SearchQuerySchema.exactOptional(),
    join: z
      .array(JoinSchema)
      .meta({ description: 'Join clause to combine search data from multiple tables' })
      .exactOptional(),
    highlight: HighlightSchema.exactOptional(),
    limit: z.int().meta({ description: 'Maximum number of results to return' }).exactOptional(),
    knn: KnnSchema.meta({
      description:
        'K-nearest neighbor search settings. Pass a single `knn` object or an array of objects for multi-vector search.\n',
    }).exactOptional(),
    hybrid: HybridSchema.exactOptional(),
    facet_filter_mode: FacetFilterModeSchema.exactOptional(),
    aggs: z
      .record(z.string(), AggregationSchema)
      .meta({
        description: 'Defines aggregation settings for grouping results',
        examples: [
          {
            agg1: {
              terms: { field: 'field1', size: 1000, sort: [{ field1: null, order: 'asc' }] },
            },
          },
        ],
      })
      .exactOptional(),
    expressions: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
        examples: [{ title_len: 'crc32(title)' }],
      })
      .exactOptional(),
    script_fields: z
      .record(z.string(), ScriptFieldSchema)
      .meta({
        description:
          'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
        examples: [
          {
            add_all: { script: { inline: '( gid * 10 ) | crc32(title)' } },
            title_len: { script: { inline: 'crc32(title)' } },
          },
        ],
      })
      .exactOptional(),
    max_matches: z
      .int()
      .meta({ description: 'Maximum number of matches allowed in the result' })
      .exactOptional(),
    offset: z
      .int()
      .meta({ description: 'Starting point for pagination of the result' })
      .exactOptional(),
    options: z.object({}).meta({ description: 'Additional search options' }).exactOptional(),
    profile: z
      .boolean()
      .meta({ description: 'Enable or disable profiling of the search request' })
      .exactOptional(),
    sort: z.any().meta({ description: 'Sorting criteria for the search results' }).exactOptional(),
    _source: z
      .any()
      .meta({ description: 'Specify which fields to include or exclude in the response' })
      .exactOptional(),
    track_scores: z
      .boolean()
      .meta({ description: 'Enable or disable result weight calculation used for sorting' })
      .exactOptional(),
  })
  .refine((val) => !z.any().safeParse(val).success || z.any().safeParse(val).success)
  .meta({
    description:
      'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
    examples: [{ table: 'your_table', query: { query_string: 'your_query' } }],
  })
  .meta({ ref: 'searchRequest' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const QueryFilterAlias1Schema = QueryFilterSchema

export type QueryFilterAlias1 = z.infer<typeof QueryFilterAlias1Schema>

export const QueryFilterAlias2Schema = QueryFilterSchema

export type QueryFilterAlias2 = z.infer<typeof QueryFilterAlias2Schema>

export const AutocompleteRequestSchema = z
  .object({
    table: z.string().meta({ description: 'The table to perform the search on' }),
    query: z.string().meta({ description: 'The beginning of the string to autocomplete' }),
    options: z
      .any()
      .meta({
        description:
          'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Object containing the data for performing an autocomplete search.',
    examples: [{ table: 'test', query: 'Start', options: { layouts: 'us,uk', fuzziness: 0 } }],
  })
  .meta({ ref: 'autocompleteRequest' })

export type AutocompleteRequest = z.infer<typeof AutocompleteRequestSchema>

export const BulkResponseSchema = z
  .object({
    items: z.array(z.object({})).meta({ description: 'List of results' }).exactOptional(),
    errors: z
      .boolean()
      .meta({ description: 'Errors occurred during the bulk operation' })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message describing an error if such occurred' })
      .exactOptional(),
    current_line: z
      .int()
      .meta({ description: 'Number of the row returned in the response' })
      .exactOptional(),
    skipped_lines: z
      .int()
      .meta({ description: 'Number of rows skipped in the response' })
      .exactOptional(),
  })
  .meta({ description: 'Success response for bulk search requests' })
  .meta({ ref: 'bulkResponse' })

export type BulkResponse = z.infer<typeof BulkResponseSchema>

export const DeleteDocumentRequestSchema = z
  .object({
    table: z.string().meta({ description: 'Table name' }),
    cluster: z.string().meta({ description: 'Cluster name' }).exactOptional(),
    id: DocumentIdSchema.meta({ description: 'The ID of document for deletion' }).exactOptional(),
    query: z
      .object({})
      .meta({ description: 'Defines the criteria to match documents for deletion' })
      .exactOptional(),
  })
  .meta({
    description:
      'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
    examples: [{ table: 'test', id: 1 }],
  })
  .meta({ ref: 'deleteDocumentRequest' })

export type DeleteDocumentRequest = z.infer<typeof DeleteDocumentRequestSchema>

export const DeleteResponseSchema = z
  .object({
    table: z
      .string()
      .meta({ description: 'The name of the table from which the document was deleted' })
      .exactOptional(),
    deleted: z.int().meta({ description: 'Number of documents deleted' }).exactOptional(),
    id: DocumentIdSchema.meta({
      description:
        'The ID of the deleted document. If multiple documents are deleted, the ID of the first deleted document is returned\n',
    }).exactOptional(),
    found: z
      .boolean()
      .meta({ description: 'Indicates whether any documents to be deleted were found' })
      .exactOptional(),
    result: z
      .string()
      .meta({ description: "Result of the delete operation, typically 'deleted'" })
      .exactOptional(),
  })
  .meta({
    description: 'Response object for successful delete request',
    examples: [{ table: 'test', deleted: 29 }],
  })
  .meta({ ref: 'deleteResponse' })

export type DeleteResponse = z.infer<typeof DeleteResponseSchema>

export const HitsHitsSchema = z
  .looseObject({
    _id: DocumentIdSchema.meta({ description: 'The ID of the matched document' }).exactOptional(),
    _score: z.int().meta({ description: 'The score of the matched document' }).exactOptional(),
    _source: z
      .object({})
      .meta({ description: 'The source data of the matched document' })
      .exactOptional(),
    _knn_dist: z
      .number()
      .meta({ description: 'The knn distance of the matched document returned for knn queries' })
      .exactOptional(),
    highlight: z
      .object({})
      .meta({ description: 'The highlighting-related data of the matched document' })
      .exactOptional(),
    table: z
      .string()
      .meta({
        description: 'The table name of the matched document returned for percolate queries',
      })
      .exactOptional(),
    '_type:': z
      .string()
      .meta({ description: 'The type of the matched document returned for percolate queries' })
      .exactOptional(),
    fields: z
      .object({})
      .meta({
        description:
          'The percolate-related fields of the matched document returned for percolate queries',
      })
      .exactOptional(),
  })
  .meta({ description: 'Search hit representing a matched document' })
  .meta({ ref: 'hitsHits' })

export type HitsHits = z.infer<typeof HitsHitsSchema>

export const InsertDocumentRequestSchema = z
  .object({
    table: z.string().meta({ description: 'Name of the table to insert the document into' }),
    cluster: z
      .string()
      .meta({ description: 'Name of the cluster to insert the document into' })
      .exactOptional(),
    id: DocumentIdSchema.meta({
      description: 'Document ID. If not provided, an ID will be auto-generated\n',
    }).exactOptional(),
    doc: z.any().meta({ description: 'Object containing document data\n' }),
  })
  .meta({
    description: 'Object containing data for inserting a new document into the table\n',
    examples: [{ table: 'test', doc: { title: 'This is some title', gid: 100 } }],
  })
  .meta({ ref: 'insertDocumentRequest' })

export type InsertDocumentRequest = z.infer<typeof InsertDocumentRequestSchema>

export const MatchSchema = z
  .object({
    query: z.string(),
    operator: z.enum(['or', 'and']).exactOptional(),
    boost: z.number().exactOptional(),
  })
  .meta({ description: 'Filter helper object defining a match keyword and match options' })
  .meta({ ref: '_match' })

export type Match = z.infer<typeof MatchSchema>

export const MatchAllSchema = z
  .object({ _all: z.literal('{}') })
  .meta({ description: "Filter helper object defining the 'match all'' condition" })
  .meta({ ref: 'match_all' })

export type MatchAll = z.infer<typeof MatchAllSchema>

export const RangeFilterSchema = z
  .object({
    lt: z.any().meta({ description: '<Less than> condition value' }).exactOptional(),
    lte: z.any().meta({ description: '<Less than or equal> condition value' }).exactOptional(),
    gt: z.any().meta({ description: '<Greater than> condition value' }).exactOptional(),
    gte: z.any().meta({ description: '<Greater than or equal> condition value' }).exactOptional(),
  })
  .meta({ description: "Filter helper object defining the 'range' condition" })
  .meta({ ref: 'rangeFilter' })

export type RangeFilter = z.infer<typeof RangeFilterSchema>

export const ReplaceDocumentRequestSchema = z
  .object({
    doc: z
      .any()
      .meta({
        description: 'Object containing the new document data to replace the existing one.',
      }),
  })
  .meta({
    description:
      'Object containing the document data for replacing an existing document in a table.',
    examples: [{ doc: { title: 'This is some title', gid: 100 } }],
  })
  .meta({ ref: 'replaceDocumentRequest' })

export type ReplaceDocumentRequest = z.infer<typeof ReplaceDocumentRequestSchema>

export const SourceRulesSchema = z
  .strictObject({
    includes: z
      .array(z.string())
      .default([])
      .meta({ description: 'List of fields to include in the response' })
      .exactOptional(),
    excludes: z
      .array(z.string())
      .default([''])
      .meta({ description: 'List of fields to exclude from the response' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description: 'Defines which fields to include or exclude in the response for a search query',
    examples: [{ includes: ['attr1', 'attri*'], excludes: ['desc*'] }],
  })
  .meta({ ref: 'sourceRules' })

export type SourceRules = z.infer<typeof SourceRulesSchema>

export const SuccessResponseSchema = z
  .object({
    table: z.string().meta({ description: 'Name of the document table' }).exactOptional(),
    id: DocumentIdSchema.meta({
      description: 'ID of the document affected by the request operation',
    }).exactOptional(),
    created: z
      .boolean()
      .meta({
        description: 'Indicates whether the document was created as a result of the operation',
      })
      .exactOptional(),
    result: z
      .string()
      .meta({
        description: "Result of the operation, typically 'created', 'updated', or 'deleted'",
      })
      .exactOptional(),
    found: z
      .boolean()
      .meta({ description: 'Indicates whether the document was found in the table' })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'HTTP status code representing the result of the operation' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response object indicating the success of an operation, such as inserting or updating a document',
    examples: [{ table: 'test', id: 1, result: 'created', created: true, status: 201 }],
  })
  .meta({ ref: 'successResponse' })

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const PercolateRequestSchema = z
  .object({
    query: z
      .looseObject({
        percolate: z
          .object({})
          .meta({ description: 'Object representing the document to percolate' }),
      })
      .meta({ examples: [{ percolate: { document: { title: 'some text to match' } } }] }),
  })
  .meta({
    description:
      'Object containing the query for percolating documents against stored queries in a percolate table',
  })
  .meta({ ref: 'percolateRequest' })

export type PercolateRequest = z.infer<typeof PercolateRequestSchema>

export const FacetBucketStatusSchema = z
  .enum(['selected', 'available', 'unavailable'])
  .meta({
    description:
      'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
  })
  .meta({ ref: 'facetBucketStatus' })

export type FacetBucketStatus = z.infer<typeof FacetBucketStatusSchema>

export const AggBucketSchema = z
  .looseObject({
    key: z.any().meta({ description: 'Aggregated bucket value' }).exactOptional(),
    doc_count: z.int().meta({ description: 'Number of documents in the bucket' }),
    status: FacetBucketStatusSchema.exactOptional(),
  })
  .meta({ description: 'Single bucket in an aggregation result' })
  .meta({ ref: 'aggBucket' })

export type AggBucket = z.infer<typeof AggBucketSchema>

export const AggBucketsResultSchema = z
  .looseObject({
    buckets: z
      .any()
      .meta({
        description:
          'Bucket list when `keyed` is false (array of bucket objects), or a keyed map of bucket objects when `keyed` is true. Each bucket has `key` and `doc_count`, plus `from`/`to` for `range` and `date_range`, `key_as_string` for `date_histogram`, and an optional `status`. Returned by `terms`, `histogram`, `date_histogram`, `range`, `date_range` and `composite`.\n',
      })
      .exactOptional(),
    after_key: z
      .any()
      .meta({ description: 'Pagination cursor returned by composite aggregations' })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'Returned by `min`, `max`, `sum`, `avg` and `median_absolute_deviation`. Untyped like `buckets` and `values`, because the JSON type follows the aggregation: an integer one returns an exact integer, which for `sum` or `max` over an int64 attribute can exceed what a double holds exactly, while a float one returns a floating-point number. `value_as_string` carries the exact rendering when the engine sends it.\n',
      })
      .exactOptional(),
    value_as_string: z
      .string()
      .meta({
        description:
          'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
      })
      .exactOptional(),
    values: z
      .any()
      .meta({
        description:
          "Returned by `percentiles` and `percentile_ranks`. Like `buckets`, the shape follows the request's `keyed` flag: an array of `{key, value, value_as_string}` objects when false, a map of requested point to value when true.\n",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
  })
  .meta({ ref: 'aggBucketsResult' })

export type AggBucketsResult = z.infer<typeof AggBucketsResultSchema>

export const SearchResponseSchema = z
  .object({
    took: z.int().meta({ description: 'Time taken to execute the search' }).exactOptional(),
    timed_out: z
      .boolean()
      .meta({ description: 'Indicates whether the search operation timed out' })
      .exactOptional(),
    aggregations: z
      .record(z.string(), AggBucketsResultSchema)
      .meta({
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
      })
      .exactOptional(),
    hits: z
      .object({
        max_score: z
          .int()
          .meta({ description: 'Maximum score among the matched documents' })
          .exactOptional(),
        total: z.int().meta({ description: 'Total number of matched documents' }).exactOptional(),
        total_relation: z
          .string()
          .meta({
            description: 'Indicates whether the total number of hits is accurate or an estimate',
          })
          .exactOptional(),
        hits: z
          .array(HitsHitsSchema)
          .meta({ description: 'Array of hit objects, each representing a matched document' })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    profile: z
      .object({})
      .meta({
        description: 'Profile information about the search execution, if profiling is enabled',
      })
      .exactOptional(),
    scroll: z
      .string()
      .meta({ description: 'Scroll token to be used fo pagination' })
      .exactOptional(),
    warning: z
      .any()
      .meta({ description: 'Warnings encountered during the search operation' })
      .exactOptional(),
    conversation_uuid: z
      .string()
      .meta({
        description: 'Existing or generated conversation id (conversational search)',
        examples: ['docs-chat-001'],
      })
      .exactOptional(),
    user_query: z
      .string()
      .meta({
        description: 'Original user query (conversational search)',
        examples: ['What is vector search?'],
      })
      .exactOptional(),
    search_query: z
      .string()
      .meta({
        description: 'Standalone search query used for KNN retrieval (conversational search)',
        examples: ['vector search, embeddings, similarity search'],
      })
      .exactOptional(),
    response: z
      .string()
      .meta({
        description: 'LLM answer as generated (conversational search)',
        examples: ['Vector search finds similar items by comparing embeddings...'],
      })
      .exactOptional(),
    sources: z
      .string()
      .meta({
        description:
          'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
        examples: ['[{"id":1,"title":"Vector Search","content":"...","knn_dist":0.12}]'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
  })
  .meta({ ref: 'searchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const ResponseErrorDetailsSchema = z
  .object({
    type: z.string().meta({ description: 'Type or category of the error' }),
    reason: z
      .string()
      .nullable()
      .meta({ description: 'Detailed explanation of why the error occurred' })
      .exactOptional(),
    table: z
      .string()
      .nullable()
      .meta({ description: 'The table related to the error, if applicable' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed error information returned in case of an error response' })
  .meta({ ref: 'responseErrorDetails' })

export type ResponseErrorDetails = z.infer<typeof ResponseErrorDetailsSchema>

export const ResponseErrorTextSchema = z
  .string()
  .meta({ description: 'Error message text returned in case of an error' })
  .meta({ ref: 'responseErrorText' })

export type ResponseErrorText = z.infer<typeof ResponseErrorTextSchema>

export const ResponseErrorSchema = z
  .xor([ResponseErrorDetailsSchema, ResponseErrorTextSchema])
  .meta({ ref: 'responseError' })

export type ResponseError = z.infer<typeof ResponseErrorSchema>

export const ErrorResponseSchema = z
  .object({
    error: ResponseErrorSchema,
    status: z
      .int()
      .default(500)
      .meta({ description: 'HTTP status code of the error response' })
      .exactOptional(),
  })
  .meta({
    description: 'Error response object containing information about the error and a status code',
    examples: [{ status: 500, error: 'an error occured' }],
  })
  .meta({ ref: 'errorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const SqlRawResponseSchema = z.array(z.object({})).meta({ ref: 'sqlRawResponse' })

export type SqlRawResponse = z.infer<typeof SqlRawResponseSchema>

export const SqlObjResponseSchema = z
  .object({
    hits: z.object({}),
    took: z.number().exactOptional(),
    timed_out: z.boolean().exactOptional(),
    scroll: z
      .string()
      .meta({ description: 'Scroll token to be used fo pagination' })
      .exactOptional(),
  })
  .meta({ ref: 'sqlObjResponse' })

export type SqlObjResponse = z.infer<typeof SqlObjResponseSchema>

export const SqlResponseSchema = z
  .xor([SqlRawResponseSchema, SqlObjResponseSchema])
  .meta({
    description: 'List of responses from executed SQL queries',
    examples: [[{ total: 0, error: null }]],
  })
  .meta({ ref: 'sqlResponse' })

export type SqlResponse = z.infer<typeof SqlResponseSchema>

export const TokenRequestSchema = z
  .strictObject({})
  .meta({
    description:
      'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
    examples: [{}],
  })
  .meta({ ref: 'tokenRequest' })

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenResponseSchema = z
  .string()
  .meta({
    description: 'Raw bearer token string.\n',
    examples: ['115za1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2'],
  })
  .meta({ ref: 'tokenResponse' })

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const UpdateDocumentRequestSchema = z
  .object({
    table: z.string().meta({ description: 'Name of the document table' }),
    cluster: z.string().meta({ description: 'Name of the document cluster' }).exactOptional(),
    doc: z
      .any()
      .meta({
        description: 'Object containing the document fields to update',
        examples: [{ gid: 10 }],
      }),
    id: DocumentIdSchema.meta({ description: 'Document ID' }).exactOptional(),
    query: z
      .xor([z.any(), QueryFilterSchema])
      .meta({
        description: 'Object defining conditions to perform the updates',
        examples: [{ query: { match: { title: 'match me' } } }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload for updating a document or multiple documents in a table' })
  .meta({ ref: 'updateDocumentRequest' })

export type UpdateDocumentRequest = z.infer<typeof UpdateDocumentRequestSchema>

export const UpdateResponseSchema = z
  .object({
    table: z.string().meta({ description: 'Name of the document table' }).exactOptional(),
    updated: z.int().meta({ description: 'Number of documents updated' }).exactOptional(),
    id: DocumentIdSchema.meta({ description: 'Document ID' }).exactOptional(),
    result: z
      .string()
      .meta({ description: "Result of the update operation, typically 'updated'" })
      .exactOptional(),
  })
  .meta({
    description: 'Success response returned after updating one or more documents',
    examples: [{ table: 'test', updated: 29 }],
  })
  .meta({ ref: 'updateResponse' })

export type UpdateResponse = z.infer<typeof UpdateResponseSchema>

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

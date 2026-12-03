import { Effect, Schema, SchemaTransformation } from 'effect'

export const AggCompositeTermSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Name of field to operate with',
      jsonSchemaExamples: ['field1'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['field'].includes(key))))
  .annotate({ description: 'Object representing a term to be used in composite aggregation.' })
  .annotate({ identifier: 'aggCompositeTerm' })

export type AggCompositeTerm = Schema.Schema.Type<typeof AggCompositeTermSchema>

export const AggCompositeSourceSchema = Schema.StructWithRest(
  Schema.Struct({ terms: AggCompositeTermSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['terms'].includes(key))))
  .annotate({ description: 'Object containing terms used for composite aggregation.' })
  .annotate({ identifier: 'aggCompositeSource' })

export type AggCompositeSource = Schema.Schema.Type<typeof AggCompositeSourceSchema>

export const AggHistogramSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Field to group by',
      jsonSchemaExamples: ['field'],
    }),
    interval: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Interval of the histogram values',
      jsonSchemaExamples: [10],
    }),
    offset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Offset of the histogram values. Default value is 0.',
        jsonSchemaExamples: [1],
      }),
    ),
    keyed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'interval', 'offset', 'keyed'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  })
  .annotate({ identifier: 'aggHistogram' })

export type AggHistogram = Schema.Schema.Type<typeof AggHistogramSchema>

export const AggDateHistogramSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Field to group by',
      jsonSchemaExamples: ['field'],
    }),
    calendar_interval: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Interval of the histogram values',
      jsonSchemaExamples: [10],
    }),
    offset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Offset of the histogram values. Default value is 0.',
        jsonSchemaExamples: [1],
      }),
    ),
    keyed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['field', 'calendar_interval', 'offset', 'keyed'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  })
  .annotate({ identifier: 'aggDateHistogram' })

export type AggDateHistogram = Schema.Schema.Type<typeof AggDateHistogramSchema>

export const RangeSchema = Schema.StructWithRest(
  Schema.Struct({
    from: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Lower bound (inclusive). Numeric for `range`; date math expression for `date_range`.\n',
      }),
    ),
    to: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Upper bound (exclusive). Numeric for `range`; date math expression for `date_range`.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['from', 'to'].includes(key))),
  )
  .annotate({ description: 'An aggregation range.\n' })
  .annotate({ identifier: 'range' })

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const AggRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Attribute to group by',
      jsonSchemaExamples: ['price'],
    }),
    ranges: Schema.Array(RangeSchema)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Ordered list of ranges' }),
    keyed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'ranges', 'keyed'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
  })
  .annotate({ identifier: 'aggRange' })

export type AggRange = Schema.Schema.Type<typeof AggRangeSchema>

export const AggCompositeSchema = Schema.StructWithRest(
  Schema.Struct({
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of composite buckets in the result',
        jsonSchemaExamples: [1000],
      }),
    ),
    sources: Schema.optionalKey(
      Schema.Array(
        Schema.Record(Schema.String, AggCompositeSourceSchema).annotate({
          description: 'List of objects that contain terms used for composite aggregation.',
        }),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['size', 'sources'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
  })
  .annotate({ identifier: 'aggComposite' })

export type AggComposite = Schema.Schema.Type<typeof AggCompositeSchema>

export const AggTermsSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Name of attribute to aggregate by',
      jsonSchemaExamples: ['field1'],
    }),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of buckets in the result',
        jsonSchemaExamples: [1000],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'size'].includes(key)),
    ),
  )
  .annotate({ description: 'Object containing term fields to aggregate on' })
  .annotate({ identifier: 'aggTerms' })

export type AggTerms = Schema.Schema.Type<typeof AggTermsSchema>

export const AggTDigestSchema = Schema.StructWithRest(
  Schema.Struct({
    compression: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Accuracy/memory trade-off. Default is 200.',
        jsonSchemaExamples: [200],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['compression'].includes(key))),
  )
  .annotate({ description: 'T-Digest settings for approximate statistical aggregations' })
  .annotate({ identifier: 'aggTDigest' })

export type AggTDigest = Schema.Schema.Type<typeof AggTDigestSchema>

export const AggPercentilesSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Numeric field to calculate percentiles for',
      jsonSchemaExamples: ['latency'],
    }),
    values: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
        jsonSchemaExamples: [[5, 50, 95]],
      }),
    ),
    keyed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: Schema.optionalKey(AggTDigestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'values', 'keyed', 'tdigest'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .annotate({ identifier: 'aggPercentiles' })

export type AggPercentiles = Schema.Schema.Type<typeof AggPercentilesSchema>

export const AggPercentileRanksSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Numeric field to calculate percentile ranks for',
      jsonSchemaExamples: ['latency'],
    }),
    values: Schema.Array(Schema.Number).annotate({
      description: 'Input values to rank',
      jsonSchemaExamples: [[10, 150, 1500]],
    }),
    keyed: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Return an object keyed by input value when true, or an array when false. Default is false.\n',
      }),
    ),
    tdigest: Schema.optionalKey(AggTDigestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'values', 'keyed', 'tdigest'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .annotate({ identifier: 'aggPercentileRanks' })

export type AggPercentileRanks = Schema.Schema.Type<typeof AggPercentileRanksSchema>

export const AggMedianAbsoluteDeviationSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Numeric field to calculate MAD for',
      jsonSchemaExamples: ['latency'],
    }),
    tdigest: Schema.optionalKey(AggTDigestSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'tdigest'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  })
  .annotate({ identifier: 'aggMedianAbsoluteDeviation' })

export type AggMedianAbsoluteDeviation = Schema.Schema.Type<typeof AggMedianAbsoluteDeviationSchema>

export const AggMetricSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Numeric field to aggregate',
      jsonSchemaExamples: ['rental_rate'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['field'].includes(key))))
  .annotate({ description: 'Metric aggregation over a numeric field' })
  .annotate({ identifier: 'aggMetric' })

export type AggMetric = Schema.Schema.Type<typeof AggMetricSchema>

export const AggregationSchema = Schema.Struct({
  terms: Schema.optionalKey(AggTermsSchema),
  sort: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  composite: Schema.optionalKey(AggCompositeSchema),
  histogram: Schema.optionalKey(AggHistogramSchema),
  date_histogram: Schema.optionalKey(AggDateHistogramSchema),
  range: Schema.optionalKey(AggRangeSchema),
  date_range: Schema.optionalKey(AggRangeSchema),
  percentiles: Schema.optionalKey(AggPercentilesSchema),
  percentile_ranks: Schema.optionalKey(AggPercentileRanksSchema),
  median_absolute_deviation: Schema.optionalKey(AggMedianAbsoluteDeviationSchema),
  min: Schema.optionalKey(AggMetricSchema),
  max: Schema.optionalKey(AggMetricSchema),
  sum: Schema.optionalKey(AggMetricSchema),
  avg: Schema.optionalKey(AggMetricSchema),
})
  .annotate({ description: 'Object used for grouping search results' })
  .annotate({ identifier: 'aggregation' })

export type Aggregation = Schema.Schema.Type<typeof AggregationSchema>

export const DocumentIdSchema = Schema.Union([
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
  .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
  .annotate({ identifier: 'documentId' })

export type DocumentId = Schema.Schema.Type<typeof DocumentIdSchema>

export const FulltextFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    query_string: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter object defining a query string' }),
    ),
    match: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Filter object defining a match keyword passed as a string or in a Match object',
      }),
    ),
    match_phrase: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Filter object defining a match phrase' }),
    ),
    match_all: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Filter object to select all documents' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['query_string', 'match', 'match_phrase', 'match_all'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines a type of filter for full-text search queries' })
  .annotate({ identifier: 'fulltextFilter' })

export type FulltextFilter = Schema.Schema.Type<typeof FulltextFilterSchema>

export const GeoDistanceSchema = Schema.StructWithRest(
  Schema.Struct({
    location_anchor: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          lat: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Latitude of the anchor point' }),
          ),
          lon: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Longitude of the anchor point' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['lat', 'lon'].includes(key)),
          ),
        )
        .annotate({ description: 'Specifies the location of the pin point used for search' }),
    ),
    location_source: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Field name in the document that contains location data',
      }),
    ),
    distance_type: Schema.optionalKey(
      Schema.Literals(['adaptive', 'haversine']).annotate({
        description: 'Algorithm used to calculate the distance',
      }),
    ),
    distance: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /\/^\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$\//,
        ),
      ).annotate({ description: 'The distance from the anchor point to filter results by' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['location_anchor', 'location_source', 'distance_type', 'distance'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Object to perform geo-distance based filtering on queries' })
  .annotate({ identifier: 'geoDistance' })

export type GeoDistance = Schema.Schema.Type<typeof GeoDistanceSchema>

type QueryFilterType = Schema.Schema.Type<typeof FulltextFilterSchema> & {
  bool?: Schema.Schema.Type<typeof BoolFilterSchema>
  equals?: unknown
  in?: { [key: string]: unknown }
  range?: { [key: string]: unknown }
  geo_distance?: Schema.Schema.Type<typeof GeoDistanceSchema>
}

export const QueryFilterSchema: Schema.Codec<QueryFilterType, unknown> = (() => {
  const M0 = FulltextFilterSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      bool: Schema.optionalKey(Schema.suspend(() => BoolFilterSchema)),
      equals: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'Filter to match exact attribute values.' }),
      ),
      in: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Filter to match a given set of attribute values.',
        }),
      ),
      range: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Filter to match a given range of attribute values passed in Range objects',
        }),
      ),
      geo_distance: Schema.optionalKey(GeoDistanceSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['bool', 'equals', 'in', 'range', 'geo_distance'].includes(key),
      ),
    ),
  )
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
  .annotate({
    description:
      'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
  })
  .annotate({ identifier: 'queryFilter' })

export type QueryFilter = Schema.Schema.Type<typeof QueryFilterSchema>

type BoolFilterType = {
  must?: readonly Schema.Schema.Type<typeof QueryFilterSchema>[]
  must_not?: readonly Schema.Schema.Type<typeof QueryFilterSchema>[]
  should?: readonly Schema.Schema.Type<typeof QueryFilterSchema>[]
}

export const BoolFilterSchema: Schema.Codec<BoolFilterType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    must: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => QueryFilterSchema)).annotate({
        description: 'Query clauses that must match for the document to be included',
      }),
    ),
    must_not: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => QueryFilterSchema)).annotate({
        description: 'Query clauses that must not match for the document to be included',
      }),
    ),
    should: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => QueryFilterSchema)).annotate({
        description: 'Query clauses that should be matched, but are not required',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['must', 'must_not', 'should'].includes(key)),
    ),
  )
  .annotate({ identifier: 'boolFilter' })

export type BoolFilter = Schema.Schema.Type<typeof BoolFilterSchema>

export const KnnSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'Field to perform the k-nearest neighbor search on',
  }),
  k: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Deprecated. Use the top-level `limit` parameter instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  query: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.Number)])),
  query_vector: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'The vector used as input for the KNN search',
    }),
  ),
  doc_id: Schema.optionalKey(
    DocumentIdSchema.annotate({ description: 'The document ID used as input for the KNN search' }),
  ),
  ef: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Optional parameter controlling the accuracy of the search',
    }),
  ),
  rescore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional parameter enabling KNN rescoring (disabled by default)',
    }),
  ),
  oversampling: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
    }),
  ),
  filter: Schema.optionalKey(QueryFilterSchema),
})
  .annotate({ description: 'Object representing a k-nearest neighbor search query' })
  .annotate({ identifier: 'knn' })

export type Knn = Schema.Schema.Type<typeof KnnSchema>

export const HighlightFieldsSchema = Schema.Union([Schema.Array(Schema.String), Schema.Struct({})])
  .annotate({ description: 'List of fields available for highlighting' })
  .annotate({ identifier: 'highlightFields' })

export type HighlightFields = Schema.Schema.Type<typeof HighlightFieldsSchema>

export const HighlightFieldOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    fragment_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum size of the text fragments in highlighted snippets per field',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum size of snippets per field',
      }),
    ),
    limit_snippets: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of snippets per field',
      }),
    ),
    limit_words: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of words per field',
      }),
    ),
    number_of_fragments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total number of highlighted fragments per field',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['fragment_size', 'limit', 'limit_snippets', 'limit_words', 'number_of_fragments'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description: 'Options for controlling the behavior of highlighting on a per-field basis',
  })
  .annotate({ identifier: 'highlightFieldOption' })

export type HighlightFieldOption = Schema.Schema.Type<typeof HighlightFieldOptionSchema>

export const HighlightSchema = (() => {
  const M0 = Schema.Struct({
    after_match: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('</strong>')),
    ).annotate({
      description: 'Text inserted after the matched term, typically used for HTML formatting',
    }),
    allow_empty: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
      }),
    ),
    around: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of words around the match to include in the highlight',
      }),
    ),
    before_match: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('<strong>')),
    ).annotate({
      description: 'Text inserted before the match, typically used for HTML formatting',
    }),
    emit_zones: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
      }),
    ),
    encoder: Schema.optionalKey(
      Schema.Literals(['default', 'html']).annotate({
        description: "If set to 'html', retains HTML markup when highlighting",
      }),
    ),
    fields: Schema.optionalKey(HighlightFieldsSchema),
    force_all_words: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Ignores the length limit until the result includes all keywords',
      }),
    ),
    force_snippets: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Forces snippet generation even if limits allow highlighting the entire text',
      }),
    ),
    highlight_query: Schema.optionalKey(
      Schema.Union([Schema.Unknown, QueryFilterSchema]).annotate({
        description: 'Optional query object to customize highlighting behavior',
      }),
    ),
    html_strip_mode: Schema.optionalKey(
      Schema.Literals(['none', 'strip', 'index', 'retain']).annotate({
        description: 'Defines the mode for handling HTML markup in the highlight',
      }),
    ),
    limits_per_field: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
      }),
    ),
    no_match_size: Schema.optionalKey(
      Schema.Literals([0, 1]).annotate({
        description: 'If set to 1, allows an empty string to be returned as a highlighting result',
      }),
    ),
    order: Schema.optionalKey(
      Schema.Literals(['asc', 'desc', 'score']).annotate({
        description: 'Sets the sorting order of highlighted snippets',
      }),
    ),
    pre_tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('<strong>'))).annotate({
      description: 'Text inserted before each highlighted snippet',
    }),
    post_tags: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('</strong>'))).annotate(
      { description: 'Text inserted after each highlighted snippet' },
    ),
    start_snippet_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Sets the starting value of the %SNIPPET_ID% macro',
      }),
    ),
    use_boundaries: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Defines whether to additionally break snippets by phrase boundary characters',
      }),
    ),
  }).annotate({ description: 'Defines a query HIGHLIGHT expression to emphasize matched results' })
  const M1 = HighlightFieldOptionSchema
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
})().annotate({ identifier: 'highlight' })

export type Highlight = Schema.Schema.Type<typeof HighlightSchema>

export const SearchQuerySchema = (() => {
  const M0 = QueryFilterSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ highlight: Schema.optionalKey(HighlightSchema) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['highlight'].includes(key))),
  )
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
  .annotate({ description: 'Defines a query structure for performing search operations' })
  .annotate({ identifier: 'searchQuery' })

export type SearchQuery = Schema.Schema.Type<typeof SearchQuerySchema>

export const ChatSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'User question to send to the chat model',
      jsonSchemaExamples: ['What is vector search?'],
    }),
    table: Schema.String.annotate({
      description: 'Vectorized table to retrieve context from',
      jsonSchemaExamples: ['docs'],
    }),
    model_name: Schema.String.annotate({
      description: 'Name of the chat model',
      jsonSchemaExamples: ['assistant'],
    }),
    conversation_uuid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
        jsonSchemaExamples: ['docs-chat-001'],
      }),
    ),
    vector_field: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
        jsonSchemaExamples: ['title_embedding'],
      }),
    ),
    fields: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['query', 'table', 'model_name', 'conversation_uuid', 'vector_field', 'fields'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'Conversational search request handled by Manticore Buddy via `CALL CHAT`. When this object is set, the `/search` endpoint answers through an LLM using KNN-retrieved rows as context instead of returning regular search hits.\nRequired fields are `query`, `table`, and `model_name`. Chat model management (`CREATE CHAT MODEL`, etc.) remains SQL-only.\nFor more information see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#HTTP-JSON-syntax)\n',
    jsonSchemaExamples: [
      {
        query: 'What is vector search?',
        table: 'docs',
        model_name: 'assistant',
        conversation_uuid: 'docs-chat-001',
        vector_field: 'embedding',
      },
    ],
  })
  .annotate({ identifier: 'chat' })

export type Chat = Schema.Schema.Type<typeof ChatSchema>

export const HybridSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.annotate({
      description: 'Search query string',
      jsonSchemaExamples: ['machine learning'],
    }),
    field: Schema.optionalKey(
      Schema.String.annotate({ description: 'Vector field name.\n', jsonSchemaExamples: ['vec'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['query', 'field'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
    jsonSchemaExamples: [{ query: 'machine learning', field: 'vec' }],
  })
  .annotate({ identifier: 'hybrid' })

export type Hybrid = Schema.Schema.Type<typeof HybridSchema>

export const ScriptFieldScriptSchema = Schema.StructWithRest(
  Schema.Struct({
    inline: Schema.String.annotate({
      description: 'Expression to compute (same syntax as SQL expressions)',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['inline'].includes(key))))
  .annotate({ description: 'Inline script used to compute a search expression' })
  .annotate({ identifier: 'scriptFieldScript' })

export type ScriptFieldScript = Schema.Schema.Type<typeof ScriptFieldScriptSchema>

export const ScriptFieldSchema = Schema.StructWithRest(
  Schema.Struct({ script: ScriptFieldScriptSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['script'].includes(key))))
  .annotate({ description: 'Named expression computed at search time' })
  .annotate({ identifier: 'scriptField' })

export type ScriptField = Schema.Schema.Type<typeof ScriptFieldSchema>

export const FacetFilterModeSchema = Schema.Literals(['strict', 'auto', 'max'])
  .annotate({
    description:
      'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
  })
  .annotate({ identifier: 'facetFilterMode' })

export type FacetFilterMode = Schema.Schema.Type<typeof FacetFilterModeSchema>

export const JoinCondSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({ description: 'Field to join on' }),
    table: Schema.String.annotate({ description: 'Joined table' }),
    query: Schema.optionalKey(FulltextFilterSchema),
    type: Schema.optionalKey(Schema.Unknown),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'table', 'query', 'type'].includes(key)),
    ),
  )
  .annotate({
    description: 'Object representing the conditions used to perform the join operation',
  })
  .annotate({ identifier: 'joinCond' })

export type JoinCond = Schema.Schema.Type<typeof JoinCondSchema>

export const JoinOnSchema = Schema.StructWithRest(
  Schema.Struct({ right: Schema.optionalKey(JoinCondSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['right'].includes(key))))
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.StructWithRest(Schema.Struct({ left: Schema.optionalKey(JoinCondSchema) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['left'].includes(key))),
        ),
      )(input),
    ),
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.StructWithRest(
          Schema.Struct({ operator: Schema.optionalKey(Schema.Literal('eq')) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['operator'].includes(key)),
            ),
          )
          .annotate({ description: 'Defines joined tables' }),
      )(input),
    ),
  )
  .annotate({ identifier: 'joinOn' })

export type JoinOn = Schema.Schema.Type<typeof JoinOnSchema>

export const JoinSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['inner', 'left']).annotate({
      description: 'Type of the join operation',
    }),
    on: Schema.Array(JoinOnSchema).annotate({
      description: 'List of objects defining joined tables',
    }),
    query: Schema.optionalKey(FulltextFilterSchema),
    table: Schema.String.annotate({ description: 'Basic table of the join operation' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'on', 'query', 'table'].includes(key)),
    ),
  )
  .annotate({ description: 'Object representing the join operation between two tables' })
  .annotate({ identifier: 'join' })

export type Join = Schema.Schema.Type<typeof JoinSchema>

export const SearchRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    table: Schema.optionalKey(
      Schema.String.annotate({ description: 'The table to perform the search on' }),
    ),
    chat: Schema.optionalKey(ChatSchema),
    query: Schema.optionalKey(SearchQuerySchema),
    join: Schema.optionalKey(
      Schema.Array(JoinSchema).annotate({
        description: 'Join clause to combine search data from multiple tables',
      }),
    ),
    highlight: Schema.optionalKey(HighlightSchema),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of results to return',
      }),
    ),
    knn: Schema.optionalKey(
      KnnSchema.annotate({
        description:
          'K-nearest neighbor search settings. Pass a single `knn` object or an array of objects for multi-vector search.\n',
      }),
    ),
    hybrid: Schema.optionalKey(HybridSchema),
    facet_filter_mode: Schema.optionalKey(FacetFilterModeSchema),
    aggs: Schema.optionalKey(
      Schema.Record(Schema.String, AggregationSchema).annotate({
        description: 'Defines aggregation settings for grouping results',
        jsonSchemaExamples: [
          {
            agg1: {
              terms: { field: 'field1', size: 1000, sort: [{ field1: null, order: 'asc' }] },
            },
          },
        ],
      }),
    ),
    expressions: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
        jsonSchemaExamples: [{ title_len: 'crc32(title)' }],
      }),
    ),
    script_fields: Schema.optionalKey(
      Schema.Record(Schema.String, ScriptFieldSchema).annotate({
        description:
          'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
        jsonSchemaExamples: [
          {
            add_all: { script: { inline: '( gid * 10 ) | crc32(title)' } },
            title_len: { script: { inline: 'crc32(title)' } },
          },
        ],
      }),
    ),
    max_matches: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Maximum number of matches allowed in the result',
      }),
    ),
    offset: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Starting point for pagination of the result',
      }),
    ),
    options: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'Additional search options' }),
    ),
    profile: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Enable or disable profiling of the search request' }),
    ),
    sort: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'Sorting criteria for the search results' }),
    ),
    _source: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'Specify which fields to include or exclude in the response',
      }),
    ),
    track_scores: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Enable or disable result weight calculation used for sorting',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter(
      (input) => !Schema.is(Schema.Unknown)(input) || Schema.is(Schema.Unknown)(input),
    ),
  )
  .annotate({
    description:
      'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
    jsonSchemaExamples: [{ table: 'your_table', query: { query_string: 'your_query' } }],
  })
  .annotate({ identifier: 'searchRequest' })

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const QueryFilterAlias1Schema = QueryFilterSchema

export type QueryFilterAlias1 = Schema.Schema.Type<typeof QueryFilterAlias1Schema>

export const QueryFilterAlias2Schema = QueryFilterSchema

export type QueryFilterAlias2 = Schema.Schema.Type<typeof QueryFilterAlias2Schema>

export const AutocompleteRequestSchema = Schema.Struct({
  table: Schema.String.annotate({ description: 'The table to perform the search on' }),
  query: Schema.String.annotate({ description: 'The beginning of the string to autocomplete' }),
  options: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
    }),
  ),
})
  .annotate({
    description: 'Object containing the data for performing an autocomplete search.',
    jsonSchemaExamples: [
      { table: 'test', query: 'Start', options: { layouts: 'us,uk', fuzziness: 0 } },
    ],
  })
  .annotate({ identifier: 'autocompleteRequest' })

export type AutocompleteRequest = Schema.Schema.Type<typeof AutocompleteRequestSchema>

export const BulkResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'List of results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Errors occurred during the bulk operation' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message describing an error if such occurred' }),
  ),
  current_line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of the row returned in the response',
    }),
  ),
  skipped_lines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of rows skipped in the response',
    }),
  ),
})
  .annotate({ description: 'Success response for bulk search requests' })
  .annotate({ identifier: 'bulkResponse' })

export type BulkResponse = Schema.Schema.Type<typeof BulkResponseSchema>

export const DeleteDocumentRequestSchema = Schema.Struct({
  table: Schema.String.annotate({ description: 'Table name' }),
  cluster: Schema.optionalKey(Schema.String.annotate({ description: 'Cluster name' })),
  id: Schema.optionalKey(
    DocumentIdSchema.annotate({ description: 'The ID of document for deletion' }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Defines the criteria to match documents for deletion',
    }),
  ),
})
  .annotate({
    description:
      'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
    jsonSchemaExamples: [{ table: 'test', id: 1 }],
  })
  .annotate({ identifier: 'deleteDocumentRequest' })

export type DeleteDocumentRequest = Schema.Schema.Type<typeof DeleteDocumentRequestSchema>

export const DeleteResponseSchema = Schema.Struct({
  table: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the table from which the document was deleted',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of documents deleted' }),
  ),
  id: Schema.optionalKey(
    DocumentIdSchema.annotate({
      description:
        'The ID of the deleted document. If multiple documents are deleted, the ID of the first deleted document is returned\n',
    }),
  ),
  found: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether any documents to be deleted were found',
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({ description: "Result of the delete operation, typically 'deleted'" }),
  ),
})
  .annotate({
    description: 'Response object for successful delete request',
    jsonSchemaExamples: [{ table: 'test', deleted: 29 }],
  })
  .annotate({ identifier: 'deleteResponse' })

export type DeleteResponse = Schema.Schema.Type<typeof DeleteResponseSchema>

export const HitsHitsSchema = Schema.Struct({
  _id: Schema.optionalKey(
    DocumentIdSchema.annotate({ description: 'The ID of the matched document' }),
  ),
  _score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The score of the matched document',
    }),
  ),
  _source: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The source data of the matched document' }),
  ),
  _knn_dist: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The knn distance of the matched document returned for knn queries',
    }),
  ),
  highlight: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The highlighting-related data of the matched document',
    }),
  ),
  table: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The table name of the matched document returned for percolate queries',
    }),
  ),
  '_type:': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the matched document returned for percolate queries',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The percolate-related fields of the matched document returned for percolate queries',
    }),
  ),
})
  .annotate({ description: 'Search hit representing a matched document' })
  .annotate({ identifier: 'hitsHits' })

export type HitsHits = Schema.Schema.Type<typeof HitsHitsSchema>

export const InsertDocumentRequestSchema = Schema.Struct({
  table: Schema.String.annotate({ description: 'Name of the table to insert the document into' }),
  cluster: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the cluster to insert the document into' }),
  ),
  id: Schema.optionalKey(
    DocumentIdSchema.annotate({
      description: 'Document ID. If not provided, an ID will be auto-generated\n',
    }),
  ),
  doc: Schema.Unknown.annotate({ description: 'Object containing document data\n' }),
})
  .annotate({
    description: 'Object containing data for inserting a new document into the table\n',
    jsonSchemaExamples: [{ table: 'test', doc: { title: 'This is some title', gid: 100 } }],
  })
  .annotate({ identifier: 'insertDocumentRequest' })

export type InsertDocumentRequest = Schema.Schema.Type<typeof InsertDocumentRequestSchema>

export const MatchSchema = Schema.Struct({
  query: Schema.String,
  operator: Schema.optionalKey(Schema.Literals(['or', 'and'])),
  boost: Schema.optionalKey(Schema.Number),
})
  .annotate({ description: 'Filter helper object defining a match keyword and match options' })
  .annotate({ identifier: '_match' })

export type Match = Schema.Schema.Type<typeof MatchSchema>

export const MatchAllSchema = Schema.Struct({ _all: Schema.Literal('{}') })
  .annotate({ description: "Filter helper object defining the 'match all'' condition" })
  .annotate({ identifier: 'match_all' })

export type MatchAll = Schema.Schema.Type<typeof MatchAllSchema>

export const RangeFilterSchema = Schema.Struct({
  lt: Schema.optionalKey(Schema.Unknown.annotate({ description: '<Less than> condition value' })),
  lte: Schema.optionalKey(
    Schema.Unknown.annotate({ description: '<Less than or equal> condition value' }),
  ),
  gt: Schema.optionalKey(
    Schema.Unknown.annotate({ description: '<Greater than> condition value' }),
  ),
  gte: Schema.optionalKey(
    Schema.Unknown.annotate({ description: '<Greater than or equal> condition value' }),
  ),
})
  .annotate({ description: "Filter helper object defining the 'range' condition" })
  .annotate({ identifier: 'rangeFilter' })

export type RangeFilter = Schema.Schema.Type<typeof RangeFilterSchema>

export const ReplaceDocumentRequestSchema = Schema.Struct({
  doc: Schema.Unknown.annotate({
    description: 'Object containing the new document data to replace the existing one.',
  }),
})
  .annotate({
    description:
      'Object containing the document data for replacing an existing document in a table.',
    jsonSchemaExamples: [{ doc: { title: 'This is some title', gid: 100 } }],
  })
  .annotate({ identifier: 'replaceDocumentRequest' })

export type ReplaceDocumentRequest = Schema.Schema.Type<typeof ReplaceDocumentRequestSchema>

export const SourceRulesSchema = Schema.StructWithRest(
  Schema.Struct({
    includes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([])))
      .annotate({ description: 'List of fields to include in the response' }),
    excludes: Schema.Array(Schema.String)
      .pipe(Schema.withDecodingDefault(Effect.succeed([''])))
      .annotate({ description: 'List of fields to exclude from the response' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['includes', 'excludes'].includes(key)),
    ),
  )
  .annotate({
    description: 'Defines which fields to include or exclude in the response for a search query',
    jsonSchemaExamples: [{ includes: ['attr1', 'attri*'], excludes: ['desc*'] }],
  })
  .annotate({ identifier: 'sourceRules' })

export type SourceRules = Schema.Schema.Type<typeof SourceRulesSchema>

export const SuccessResponseSchema = Schema.Struct({
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the document table' })),
  id: Schema.optionalKey(
    DocumentIdSchema.annotate({
      description: 'ID of the document affected by the request operation',
    }),
  ),
  created: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the document was created as a result of the operation',
    }),
  ),
  result: Schema.optionalKey(
    Schema.String.annotate({
      description: "Result of the operation, typically 'created', 'updated', or 'deleted'",
    }),
  ),
  found: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the document was found in the table',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP status code representing the result of the operation',
    }),
  ),
})
  .annotate({
    description:
      'Response object indicating the success of an operation, such as inserting or updating a document',
    jsonSchemaExamples: [{ table: 'test', id: 1, result: 'created', created: true, status: 201 }],
  })
  .annotate({ identifier: 'successResponse' })

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const PercolateRequestSchema = Schema.Struct({
  query: Schema.Struct({
    percolate: Schema.Struct({}).annotate({
      description: 'Object representing the document to percolate',
    }),
  }).annotate({
    jsonSchemaExamples: [{ percolate: { document: { title: 'some text to match' } } }],
  }),
})
  .annotate({
    description:
      'Object containing the query for percolating documents against stored queries in a percolate table',
  })
  .annotate({ identifier: 'percolateRequest' })

export type PercolateRequest = Schema.Schema.Type<typeof PercolateRequestSchema>

export const FacetBucketStatusSchema = Schema.Literals(['selected', 'available', 'unavailable'])
  .annotate({
    description:
      'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
  })
  .annotate({ identifier: 'facetBucketStatus' })

export type FacetBucketStatus = Schema.Schema.Type<typeof FacetBucketStatusSchema>

export const AggBucketSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.Unknown.annotate({ description: 'Aggregated bucket value' })),
  doc_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of documents in the bucket',
  }),
  status: Schema.optionalKey(FacetBucketStatusSchema),
})
  .annotate({ description: 'Single bucket in an aggregation result' })
  .annotate({ identifier: 'aggBucket' })

export type AggBucket = Schema.Schema.Type<typeof AggBucketSchema>

export const AggBucketsResultSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Bucket list when `keyed` is false (array of bucket objects), or a keyed map of bucket objects when `keyed` is true. Each bucket has `key` and `doc_count`, plus `from`/`to` for `range` and `date_range`, `key_as_string` for `date_histogram`, and an optional `status`. Returned by `terms`, `histogram`, `date_histogram`, `range`, `date_range` and `composite`.\n',
    }),
  ),
  after_key: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Pagination cursor returned by composite aggregations',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Returned by `min`, `max`, `sum`, `avg` and `median_absolute_deviation`. Untyped like `buckets` and `values`, because the JSON type follows the aggregation: an integer one returns an exact integer, which for `sum` or `max` over an int64 attribute can exceed what a double holds exactly, while a float one returns a floating-point number. `value_as_string` carries the exact rendering when the engine sends it.\n',
    }),
  ),
  value_as_string: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Returned by `percentiles` and `percentile_ranks`. Like `buckets`, the shape follows the request's `keyed` flag: an array of `{key, value, value_as_string}` objects when false, a map of requested point to value when true.\n",
    }),
  ),
})
  .annotate({
    description:
      'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
  })
  .annotate({ identifier: 'aggBucketsResult' })

export type AggBucketsResult = Schema.Schema.Type<typeof AggBucketsResultSchema>

export const SearchResponseSchema = Schema.Struct({
  took: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time taken to execute the search',
    }),
  ),
  timed_out: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the search operation timed out' }),
  ),
  aggregations: Schema.optionalKey(
    Schema.Record(Schema.String, AggBucketsResultSchema).annotate({
      description:
        'Aggregated search results, keyed by aggregation name. A bucket aggregation contributes a `buckets` array (or keyed map) of bucket objects; a metric aggregation contributes a `value` or `values` instead. See `aggBucketsResult`.\n',
      jsonSchemaExamples: [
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
  hits: Schema.optionalKey(
    Schema.Struct({
      max_score: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum score among the matched documents',
        }),
      ),
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of matched documents',
        }),
      ),
      total_relation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Indicates whether the total number of hits is accurate or an estimate',
        }),
      ),
      hits: Schema.optionalKey(
        Schema.Array(HitsHitsSchema).annotate({
          description: 'Array of hit objects, each representing a matched document',
        }),
      ),
    }).annotate({
      description:
        'Object containing the search hits, which represent the documents that matched the query.',
      jsonSchemaExamples: [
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
  profile: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Profile information about the search execution, if profiling is enabled',
    }),
  ),
  scroll: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scroll token to be used fo pagination' }),
  ),
  warning: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Warnings encountered during the search operation' }),
  ),
  conversation_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Existing or generated conversation id (conversational search)',
      jsonSchemaExamples: ['docs-chat-001'],
    }),
  ),
  user_query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Original user query (conversational search)',
      jsonSchemaExamples: ['What is vector search?'],
    }),
  ),
  search_query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Standalone search query used for KNN retrieval (conversational search)',
      jsonSchemaExamples: ['vector search, embeddings, similarity search'],
    }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LLM answer as generated (conversational search)',
      jsonSchemaExamples: ['Vector search finds similar items by comparing embeddings...'],
    }),
  ),
  sources: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
      jsonSchemaExamples: ['[{"id":1,"title":"Vector Search","content":"...","knn_dist":0.12}]'],
    }),
  ),
})
  .annotate({
    description:
      'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
  })
  .annotate({ identifier: 'searchResponse' })

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const ResponseErrorDetailsSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type or category of the error' }),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed explanation of why the error occurred',
    }),
  ),
  table: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The table related to the error, if applicable',
    }),
  ),
})
  .annotate({ description: 'Detailed error information returned in case of an error response' })
  .annotate({ identifier: 'responseErrorDetails' })

export type ResponseErrorDetails = Schema.Schema.Type<typeof ResponseErrorDetailsSchema>

export const ResponseErrorTextSchema = Schema.String.annotate({
  description: 'Error message text returned in case of an error',
}).annotate({ identifier: 'responseErrorText' })

export type ResponseErrorText = Schema.Schema.Type<typeof ResponseErrorTextSchema>

export const ResponseErrorSchema = Schema.Union([
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
]).annotate({ identifier: 'responseError' })

export type ResponseError = Schema.Schema.Type<typeof ResponseErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: ResponseErrorSchema,
  status: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({ description: 'HTTP status code of the error response' }),
})
  .annotate({
    description: 'Error response object containing information about the error and a status code',
    jsonSchemaExamples: [{ status: 500, error: 'an error occured' }],
  })
  .annotate({ identifier: 'errorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const SqlRawResponseSchema = Schema.Array(Schema.Struct({})).annotate({
  identifier: 'sqlRawResponse',
})

export type SqlRawResponse = Schema.Schema.Type<typeof SqlRawResponseSchema>

export const SqlObjResponseSchema = Schema.Struct({
  hits: Schema.Struct({}),
  took: Schema.optionalKey(Schema.Number),
  timed_out: Schema.optionalKey(Schema.Boolean),
  scroll: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scroll token to be used fo pagination' }),
  ),
}).annotate({ identifier: 'sqlObjResponse' })

export type SqlObjResponse = Schema.Schema.Type<typeof SqlObjResponseSchema>

export const SqlResponseSchema = Schema.Union([SqlRawResponseSchema, SqlObjResponseSchema])
  .annotate({
    description: 'List of responses from executed SQL queries',
    jsonSchemaExamples: [[{ total: 0, error: null }]],
  })
  .annotate({ identifier: 'sqlResponse' })

export type SqlResponse = Schema.Schema.Type<typeof SqlResponseSchema>

export const TokenRequestSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({
    description:
      'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
    jsonSchemaExamples: [{}],
  })
  .annotate({ identifier: 'tokenRequest' })

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TokenResponseSchema = Schema.String.annotate({
  description: 'Raw bearer token string.\n',
  jsonSchemaExamples: ['115za1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a7b8c9d0e1f2'],
}).annotate({ identifier: 'tokenResponse' })

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const UpdateDocumentRequestSchema = Schema.Struct({
  table: Schema.String.annotate({ description: 'Name of the document table' }),
  cluster: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the document cluster' }),
  ),
  doc: Schema.Unknown.annotate({
    description: 'Object containing the document fields to update',
    jsonSchemaExamples: [{ gid: 10 }],
  }),
  id: Schema.optionalKey(DocumentIdSchema.annotate({ description: 'Document ID' })),
  query: Schema.optionalKey(
    Schema.Union([Schema.Unknown, QueryFilterSchema]).annotate({
      description: 'Object defining conditions to perform the updates',
      jsonSchemaExamples: [{ query: { match: { title: 'match me' } } }],
    }),
  ),
})
  .annotate({ description: 'Payload for updating a document or multiple documents in a table' })
  .annotate({ identifier: 'updateDocumentRequest' })

export type UpdateDocumentRequest = Schema.Schema.Type<typeof UpdateDocumentRequestSchema>

export const UpdateResponseSchema = Schema.Struct({
  table: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the document table' })),
  updated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of documents updated' }),
  ),
  id: Schema.optionalKey(DocumentIdSchema.annotate({ description: 'Document ID' })),
  result: Schema.optionalKey(
    Schema.String.annotate({ description: "Result of the update operation, typically 'updated'" }),
  ),
})
  .annotate({
    description: 'Success response returned after updating one or more documents',
    jsonSchemaExamples: [{ table: 'test', updated: 29 }],
  })
  .annotate({ identifier: 'updateResponse' })

export type UpdateResponse = Schema.Schema.Type<typeof UpdateResponseSchema>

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

import { t } from 'elysia'

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const StringSchema = t.String()

export const SearchStatusSchema = t.Object(
  {
    timems: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    rid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  },
)

export const FieldValueSchema = t.Array(StringSchema)

export const FieldsSchema = t.Record(t.String(), FieldValueSchema)

export const ExprsSchema = t.Record(t.String(), StringSchema)

export const HighlightsSchema = t.Record(t.String(), StringSchema)

export const HitSchema = t.Object(
  {
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    fields: t.Optional(t.Intersect([FieldsSchema, t.Unknown()])),
    exprs: t.Optional(t.Intersect([ExprsSchema, t.Unknown()])),
    highlights: t.Optional(t.Intersect([HighlightsSchema, t.Unknown()])),
  },
  { description: 'Information about a document that matches the search request.' },
)

export const HitListSchema = t.Array(HitSchema)

export const HitsSchema = t.Object(
  {
    found: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    start: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    cursor: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    hit: t.Optional(t.Intersect([HitListSchema, t.Unknown()])),
  },
  { description: 'The collection of documents that match the search request.' },
)

export const BucketSchema = t.Object(
  {
    value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'A container for facet information. ' },
)

export const BucketListSchema = t.Array(BucketSchema)

export const BucketInfoSchema = t.Object(
  { buckets: t.Optional(t.Intersect([BucketListSchema, t.Unknown()])) },
  { description: 'A container for the calculated facet values and counts.' },
)

export const FacetsSchema = t.Record(t.String(), BucketInfoSchema)

export const DoubleSchema = t.Number({ format: 'double' })

export const FieldStatsSchema = t.Object(
  {
    min: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    max: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    missing: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    sum: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    sumOfSquares: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    mean: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stddev: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  { description: 'The statistics for a field calculated in the request.' },
)

export const StatsSchema = t.Record(t.String(), FieldStatsSchema, {
  description: 'The statistics calculated in the request.',
})

export const SearchResponseSchema = t.Object(
  {
    status: t.Optional(t.Intersect([SearchStatusSchema, t.Unknown()])),
    hits: t.Optional(t.Intersect([HitsSchema, t.Unknown()])),
    facets: t.Optional(t.Intersect([FacetsSchema, t.Unknown()])),
    stats: t.Optional(t.Intersect([StatsSchema, t.Unknown()])),
  },
  {
    description:
      'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
  },
)

export const SearchExceptionSchema = t.Object(
  { message: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'Information about any problems encountered while processing a search request.' },
)

export const SuggestStatusSchema = t.Object(
  {
    timems: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    rid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  },
)

export const SuggestionMatchSchema = t.Object(
  {
    suggestion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
  },
)

export const SuggestionsSchema = t.Array(SuggestionMatchSchema)

export const SuggestModelSchema = t.Object(
  {
    query: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    found: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    suggestions: t.Optional(t.Intersect([SuggestionsSchema, t.Unknown()])),
  },
  {
    description:
      'Container for the suggestion information returned in a <code>SuggestResponse</code>.',
  },
)

export const SuggestResponseSchema = t.Object(
  {
    status: t.Optional(t.Intersect([SuggestStatusSchema, t.Unknown()])),
    suggest: t.Optional(t.Intersect([SuggestModelSchema, t.Unknown()])),
  },
  { description: 'Contains the response to a <code>Suggest</code> request.' },
)

export const AddsSchema = t.Integer({ maximum: 9007199254740991 })

export const DeletesSchema = t.Integer({ maximum: 9007199254740991 })

export const DocumentServiceWarningSchema = t.Object(
  { message: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      'A warning returned by the document service when an issue is discovered while processing an upload request.',
  },
)

export const DocumentServiceWarningsSchema = t.Array(DocumentServiceWarningSchema)

export const UploadDocumentsResponseSchema = t.Object(
  {
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    adds: t.Optional(t.Intersect([AddsSchema, t.Unknown()])),
    deletes: t.Optional(t.Intersect([DeletesSchema, t.Unknown()])),
    warnings: t.Optional(t.Intersect([DocumentServiceWarningsSchema, t.Unknown()])),
  },
  { description: 'Contains the response to an <code>UploadDocuments</code> request.' },
)

export const DocumentServiceExceptionSchema = t.Object(
  {
    status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about any problems encountered while processing an upload request.' },
)

export const BlobSchema = t.String()

export const ContentTypeSchema = t.UnionEnum(['application/json', 'application/xml'], {
  default: undefined,
})

export const CursorSchema = t.String()

export const ExprSchema = t.String()

export const FacetSchema = t.String()

export const FilterQuerySchema = t.String()

export const HighlightSchema = t.String()

export const PartialSchema = t.Boolean()

export const QuerySchema = t.String()

export const QueryOptionsSchema = t.String()

export const QueryParserSchema = t.UnionEnum(['simple', 'structured', 'lucene', 'dismax'], {
  default: undefined,
})

export const ReturnSchema = t.String()

export const SizeSchema = t.Integer({ maximum: 9007199254740991 })

export const SortSchema = t.String()

export const StartSchema = t.Integer({ maximum: 9007199254740991 })

export const StatSchema = t.String()

export const SearchRequestSchema = t.Object(
  {},
  {
    title: 'SearchRequest',
    description: 'Container for the parameters to the <code>Search</code> request.',
  },
)

export const SuggesterSchema = t.String()

export const SuggestionsSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const SuggestRequestSchema = t.Object(
  {},
  {
    title: 'SuggestRequest',
    description: 'Container for the parameters to the <code>Suggest</code> request.',
  },
)

export const UploadDocumentsRequestSchema = t.Object(
  { documents: t.Intersect([BlobSchema, t.Unknown()]) },
  {
    title: 'UploadDocumentsRequest',
    description: 'Container for the parameters to the <code>UploadDocuments</code> request.',
  },
)

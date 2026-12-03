import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const SearchStatusSchema = Type.Object(
  {
    timems: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'How long it took to process the request, in milliseconds.' }),
      ]),
    ),
    rid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The encrypted resource ID for the request.' }),
      ]),
    ),
  },
  {
    ref: 'SearchStatus',
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  },
)

export type SearchStatus = Static<typeof SearchStatusSchema>

export const FieldValueSchema = Type.Array(StringSchema, { ref: 'FieldValue' })

export type FieldValue = Static<typeof FieldValueSchema>

export const FieldsSchema = Type.Record(Type.String(), FieldValueSchema, { ref: 'Fields' })

export type Fields = Static<typeof FieldsSchema>

export const ExprsSchema = Type.Record(Type.String(), StringSchema, { ref: 'Exprs' })

export type Exprs = Static<typeof ExprsSchema>

export const HighlightsSchema = Type.Record(Type.String(), StringSchema, { ref: 'Highlights' })

export type Highlights = Static<typeof HighlightsSchema>

export const HitSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The document ID of a document that matches the search request.' }),
      ]),
    ),
    fields: Type.Optional(
      Type.Intersect([
        FieldsSchema,
        Type.Any({
          description: 'The fields returned from a document that matches the search request.',
        }),
      ]),
    ),
    exprs: Type.Optional(
      Type.Intersect([
        ExprsSchema,
        Type.Any({
          description: 'The expressions returned from a document that matches the search request.',
        }),
      ]),
    ),
    highlights: Type.Optional(
      Type.Intersect([
        HighlightsSchema,
        Type.Any({
          description: 'The highlights returned from a document that matches the search request.',
        }),
      ]),
    ),
  },
  { ref: 'Hit', description: 'Information about a document that matches the search request.' },
)

export type Hit = Static<typeof HitSchema>

export const HitListSchema = Type.Array(HitSchema, { ref: 'HitList' })

export type HitList = Static<typeof HitListSchema>

export const HitsSchema = Type.Object(
  {
    found: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The total number of documents that match the search request.' }),
      ]),
    ),
    start: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The index of the first matching document.' }),
      ]),
    ),
    cursor: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A cursor that can be used to retrieve the next set of matching documents when you want to page through a large result set.',
        }),
      ]),
    ),
    hit: Type.Optional(
      Type.Intersect([
        HitListSchema,
        Type.Any({ description: 'A document that matches the search request.' }),
      ]),
    ),
  },
  { ref: 'Hits', description: 'The collection of documents that match the search request.' },
)

export type Hits = Static<typeof HitsSchema>

export const BucketSchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The facet value being counted.' })]),
    ),
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of hits that contain the facet value in the specified facet field.',
        }),
      ]),
    ),
  },
  { ref: 'Bucket', description: 'A container for facet information. ' },
)

export type Bucket = Static<typeof BucketSchema>

export const BucketListSchema = Type.Array(BucketSchema, { ref: 'BucketList' })

export type BucketList = Static<typeof BucketListSchema>

export const BucketInfoSchema = Type.Object(
  {
    buckets: Type.Optional(
      Type.Intersect([
        BucketListSchema,
        Type.Any({ description: 'A list of the calculated facet values and counts.' }),
      ]),
    ),
  },
  { ref: 'BucketInfo', description: 'A container for the calculated facet values and counts.' },
)

export type BucketInfo = Static<typeof BucketInfoSchema>

export const FacetsSchema = Type.Record(Type.String(), BucketInfoSchema, { ref: 'Facets' })

export type Facets = Static<typeof FacetsSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const FieldStatsSchema = Type.Object(
  {
    min: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The minimum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>min</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>min</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
        }),
      ]),
    ),
    max: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The maximum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>max</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>max</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of documents that contain a value in the specified field in the result set.',
        }),
      ]),
    ),
    missing: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of documents that do not contain a value in the specified field in the result set.',
        }),
      ]),
    ),
    sum: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The sum of the field values across the documents in the result set. <code>null</code> for date fields.',
        }),
      ]),
    ),
    sumOfSquares: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The sum of all field values in the result set squared.' }),
      ]),
    ),
    mean: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The average of the values found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>mean</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>mean</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
        }),
      ]),
    ),
    stddev: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The standard deviation of the values in the specified field in the result set.',
        }),
      ]),
    ),
  },
  { ref: 'FieldStats', description: 'The statistics for a field calculated in the request.' },
)

export type FieldStats = Static<typeof FieldStatsSchema>

export const StatsSchema = Type.Record(Type.String(), FieldStatsSchema, {
  ref: 'Stats',
  description: 'The statistics calculated in the request.',
})

export type Stats = Static<typeof StatsSchema>

export const SearchResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        SearchStatusSchema,
        Type.Any({ description: 'The status information returned for the search request.' }),
      ]),
    ),
    hits: Type.Optional(
      Type.Intersect([
        HitsSchema,
        Type.Any({ description: 'The documents that match the search criteria.' }),
      ]),
    ),
    facets: Type.Optional(
      Type.Intersect([FacetsSchema, Type.Any({ description: 'The requested facet information.' })]),
    ),
    stats: Type.Optional(
      Type.Intersect([
        StatsSchema,
        Type.Any({ description: 'The requested field statistics information.' }),
      ]),
    ),
  },
  {
    ref: 'SearchResponse',
    description:
      'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
  },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SearchExceptionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the error returned by the search service.' }),
      ]),
    ),
  },
  {
    ref: 'SearchException',
    description: 'Information about any problems encountered while processing a search request.',
  },
)

export type SearchException = Static<typeof SearchExceptionSchema>

export const SuggestStatusSchema = Type.Object(
  {
    timems: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'How long it took to process the request, in milliseconds.' }),
      ]),
    ),
    rid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The encrypted resource ID for the request.' }),
      ]),
    ),
  },
  {
    ref: 'SuggestStatus',
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  },
)

export type SuggestStatus = Static<typeof SuggestStatusSchema>

export const SuggestionMatchSchema = Type.Object(
  {
    suggestion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The string that matches the query string specified in the <code>SuggestRequest</code>. ',
        }),
      ]),
    ),
    score: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The relevance score of a suggested match.' }),
      ]),
    ),
    id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The document ID of the suggested document.' }),
      ]),
    ),
  },
  {
    ref: 'SuggestionMatch',
    description:
      'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
  },
)

export type SuggestionMatch = Static<typeof SuggestionMatchSchema>

export const SuggestionsSchema = Type.Array(SuggestionMatchSchema, { ref: 'Suggestions' })

export type Suggestions = Static<typeof SuggestionsSchema>

export const SuggestModelSchema = Type.Object(
  {
    query: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The query string specified in the suggest request.' }),
      ]),
    ),
    found: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The number of documents that were found to match the query string.',
        }),
      ]),
    ),
    suggestions: Type.Optional(
      Type.Intersect([
        SuggestionsSchema,
        Type.Any({ description: 'The documents that match the query string.' }),
      ]),
    ),
  },
  {
    ref: 'SuggestModel',
    description:
      'Container for the suggestion information returned in a <code>SuggestResponse</code>.',
  },
)

export type SuggestModel = Static<typeof SuggestModelSchema>

export const SuggestResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        SuggestStatusSchema,
        Type.Any({
          description:
            'The status of a <code>SuggestRequest</code>. Contains the resource ID (<code>rid</code>) and how long it took to process the request (<code>timems</code>).',
        }),
      ]),
    ),
    suggest: Type.Optional(
      Type.Intersect([
        SuggestModelSchema,
        Type.Any({ description: 'Container for the matching search suggestion information.' }),
      ]),
    ),
  },
  {
    ref: 'SuggestResponse',
    description: 'Contains the response to a <code>Suggest</code> request.',
  },
)

export type SuggestResponse = Static<typeof SuggestResponseSchema>

export const AddsSchema = Type.Integer({ ref: 'Adds' })

export type Adds = Static<typeof AddsSchema>

export const DeletesSchema = Type.Integer({ ref: 'Deletes' })

export type Deletes = Static<typeof DeletesSchema>

export const DocumentServiceWarningSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The description for a warning returned by the document service.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentServiceWarning',
    description:
      'A warning returned by the document service when an issue is discovered while processing an upload request.',
  },
)

export type DocumentServiceWarning = Static<typeof DocumentServiceWarningSchema>

export const DocumentServiceWarningsSchema = Type.Array(DocumentServiceWarningSchema, {
  ref: 'DocumentServiceWarnings',
})

export type DocumentServiceWarnings = Static<typeof DocumentServiceWarningsSchema>

export const UploadDocumentsResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of an <code>UploadDocumentsRequest</code>.' }),
      ]),
    ),
    adds: Type.Optional(
      Type.Intersect([
        AddsSchema,
        Type.Any({ description: 'The number of documents that were added to the search domain.' }),
      ]),
    ),
    deletes: Type.Optional(
      Type.Intersect([
        DeletesSchema,
        Type.Any({
          description: 'The number of documents that were deleted from the search domain.',
        }),
      ]),
    ),
    warnings: Type.Optional(
      Type.Intersect([
        DocumentServiceWarningsSchema,
        Type.Any({
          description:
            'Any warnings returned by the document service about the documents being uploaded.',
        }),
      ]),
    ),
  },
  {
    ref: 'UploadDocumentsResponse',
    description: 'Contains the response to an <code>UploadDocuments</code> request.',
  },
)

export type UploadDocumentsResponse = Static<typeof UploadDocumentsResponseSchema>

export const DocumentServiceExceptionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The return status of a document upload request, <code>error</code> or <code>success</code>.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The description of the errors returned by the document service.',
        }),
      ]),
    ),
  },
  {
    ref: 'DocumentServiceException',
    description: 'Information about any problems encountered while processing an upload request.',
  },
)

export type DocumentServiceException = Static<typeof DocumentServiceExceptionSchema>

export const BlobSchema = Type.String({ ref: 'Blob' })

export type Blob = Static<typeof BlobSchema>

export const ContentTypeSchema = Type.Union(
  [Type.Literal('application/json'), Type.Literal('application/xml')],
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const CursorSchema = Type.String({ ref: 'Cursor' })

export type Cursor = Static<typeof CursorSchema>

export const ExprSchema = Type.String({ ref: 'Expr' })

export type Expr = Static<typeof ExprSchema>

export const FacetSchema = Type.String({ ref: 'Facet' })

export type Facet = Static<typeof FacetSchema>

export const FilterQuerySchema = Type.String({ ref: 'FilterQuery' })

export type FilterQuery = Static<typeof FilterQuerySchema>

export const HighlightSchema = Type.String({ ref: 'Highlight' })

export type Highlight = Static<typeof HighlightSchema>

export const PartialSchema = Type.Boolean({ ref: 'Partial' })

export type Partial = Static<typeof PartialSchema>

export const QuerySchema = Type.String({ ref: 'Query' })

export type Query = Static<typeof QuerySchema>

export const QueryOptionsSchema = Type.String({ ref: 'QueryOptions' })

export type QueryOptions = Static<typeof QueryOptionsSchema>

export const QueryParserSchema = Type.Union(
  [
    Type.Literal('simple'),
    Type.Literal('structured'),
    Type.Literal('lucene'),
    Type.Literal('dismax'),
  ],
  { ref: 'QueryParser' },
)

export type QueryParser = Static<typeof QueryParserSchema>

export const ReturnSchema = Type.String({ ref: 'Return' })

export type Return = Static<typeof ReturnSchema>

export const SizeSchema = Type.Integer({ ref: 'Size' })

export type Size = Static<typeof SizeSchema>

export const SortSchema = Type.String({ ref: 'Sort' })

export type Sort = Static<typeof SortSchema>

export const StartSchema = Type.Integer({ ref: 'Start' })

export type Start = Static<typeof StartSchema>

export const StatSchema = Type.String({ ref: 'Stat' })

export type Stat = Static<typeof StatSchema>

export const SearchRequestSchema = Type.Object(
  {},
  {
    ref: 'SearchRequest',
    description: 'Container for the parameters to the <code>Search</code> request.',
  },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SuggesterSchema = Type.String({ ref: 'Suggester' })

export type Suggester = Static<typeof SuggesterSchema>

export const SuggestionsSizeSchema = Type.Integer({ ref: 'SuggestionsSize' })

export type SuggestionsSize = Static<typeof SuggestionsSizeSchema>

export const SuggestRequestSchema = Type.Object(
  {},
  {
    ref: 'SuggestRequest',
    description: 'Container for the parameters to the <code>Suggest</code> request.',
  },
)

export type SuggestRequest = Static<typeof SuggestRequestSchema>

export const UploadDocumentsRequestSchema = Type.Object(
  {
    documents: Type.Intersect([
      BlobSchema,
      Type.Any({ description: 'A batch of documents formatted in JSON or HTML.' }),
    ]),
  },
  {
    ref: 'UploadDocumentsRequest',
    description: 'Container for the parameters to the <code>UploadDocuments</code> request.',
  },
)

export type UploadDocumentsRequest = Static<typeof UploadDocumentsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

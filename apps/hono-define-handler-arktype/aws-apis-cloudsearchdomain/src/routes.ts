import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const SearchStatusSchema = type({
  'timems?': type(LongSchema).and(
    type('unknown').describe('How long it took to process the request, in milliseconds.'),
  ),
  'rid?': type(StringSchema).and(
    type('unknown').describe('The encrypted resource ID for the request.'),
  ),
}).describe(
  'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
)

export type SearchStatus = typeof SearchStatusSchema.infer

export const FieldValueSchema = type(StringSchema).array()

export type FieldValue = typeof FieldValueSchema.infer

export const FieldsSchema = type({ '[string]': FieldValueSchema })

export type Fields = typeof FieldsSchema.infer

export const ExprsSchema = type({ '[string]': StringSchema })

export type Exprs = typeof ExprsSchema.infer

export const HighlightsSchema = type({ '[string]': StringSchema })

export type Highlights = typeof HighlightsSchema.infer

export const HitSchema = type({
  'id?': type(StringSchema).and(
    type('unknown').describe('The document ID of a document that matches the search request.'),
  ),
  'fields?': type(FieldsSchema).and(
    type('unknown').describe(
      'The fields returned from a document that matches the search request.',
    ),
  ),
  'exprs?': type(ExprsSchema).and(
    type('unknown').describe(
      'The expressions returned from a document that matches the search request.',
    ),
  ),
  'highlights?': type(HighlightsSchema).and(
    type('unknown').describe(
      'The highlights returned from a document that matches the search request.',
    ),
  ),
}).describe('Information about a document that matches the search request.')

export type Hit = typeof HitSchema.infer

export const HitListSchema = type(HitSchema).array()

export type HitList = typeof HitListSchema.infer

export const HitsSchema = type({
  'found?': type(LongSchema).and(
    type('unknown').describe('The total number of documents that match the search request.'),
  ),
  'start?': type(LongSchema).and(
    type('unknown').describe('The index of the first matching document.'),
  ),
  'cursor?': type(StringSchema).and(
    type('unknown').describe(
      'A cursor that can be used to retrieve the next set of matching documents when you want to page through a large result set.',
    ),
  ),
  'hit?': type(HitListSchema).and(
    type('unknown').describe('A document that matches the search request.'),
  ),
}).describe('The collection of documents that match the search request.')

export type Hits = typeof HitsSchema.infer

export const BucketSchema = type({
  'value?': type(StringSchema).and(type('unknown').describe('The facet value being counted.')),
  'count?': type(LongSchema).and(
    type('unknown').describe(
      'The number of hits that contain the facet value in the specified facet field.',
    ),
  ),
}).describe('A container for facet information. ')

export type Bucket = typeof BucketSchema.infer

export const BucketListSchema = type(BucketSchema).array()

export type BucketList = typeof BucketListSchema.infer

export const BucketInfoSchema = type({
  'buckets?': type(BucketListSchema).and(
    type('unknown').describe('A list of the calculated facet values and counts.'),
  ),
}).describe('A container for the calculated facet values and counts.')

export type BucketInfo = typeof BucketInfoSchema.infer

export const FacetsSchema = type({ '[string]': BucketInfoSchema })

export type Facets = typeof FacetsSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const FieldStatsSchema = type({
  'min?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The minimum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>min</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>min</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
    ),
  ),
  'max?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The maximum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>max</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>max</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
    ),
  ),
  'count?': type(LongSchema).and(
    type('unknown').describe(
      'The number of documents that contain a value in the specified field in the result set.',
    ),
  ),
  'missing?': type(LongSchema).and(
    type('unknown').describe(
      'The number of documents that do not contain a value in the specified field in the result set.',
    ),
  ),
  'sum?': type(DoubleSchema).and(
    type('unknown').describe(
      'The sum of the field values across the documents in the result set. <code>null</code> for date fields.',
    ),
  ),
  'sumOfSquares?': type(DoubleSchema).and(
    type('unknown').describe('The sum of all field values in the result set squared.'),
  ),
  'mean?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The average of the values found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>mean</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>mean</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
    ),
  ),
  'stddev?': type(DoubleSchema).and(
    type('unknown').describe(
      'The standard deviation of the values in the specified field in the result set.',
    ),
  ),
}).describe('The statistics for a field calculated in the request.')

export type FieldStats = typeof FieldStatsSchema.infer

export const StatsSchema = type({ '[string]': FieldStatsSchema }).describe(
  'The statistics calculated in the request.',
)

export type Stats = typeof StatsSchema.infer

export const SearchResponseSchema = type({
  'status?': type(SearchStatusSchema).and(
    type('unknown').describe('The status information returned for the search request.'),
  ),
  'hits?': type(HitsSchema).and(
    type('unknown').describe('The documents that match the search criteria.'),
  ),
  'facets?': type(FacetsSchema).and(type('unknown').describe('The requested facet information.')),
  'stats?': type(StatsSchema).and(
    type('unknown').describe('The requested field statistics information.'),
  ),
}).describe(
  'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
)

export type SearchResponse = typeof SearchResponseSchema.infer

export const SearchExceptionSchema = type({
  'message?': type(StringSchema).and(
    type('unknown').describe('A description of the error returned by the search service.'),
  ),
}).describe('Information about any problems encountered while processing a search request.')

export type SearchException = typeof SearchExceptionSchema.infer

export const SuggestStatusSchema = type({
  'timems?': type(LongSchema).and(
    type('unknown').describe('How long it took to process the request, in milliseconds.'),
  ),
  'rid?': type(StringSchema).and(
    type('unknown').describe('The encrypted resource ID for the request.'),
  ),
}).describe(
  'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
)

export type SuggestStatus = typeof SuggestStatusSchema.infer

export const SuggestionMatchSchema = type({
  'suggestion?': type(StringSchema).and(
    type('unknown').describe(
      'The string that matches the query string specified in the <code>SuggestRequest</code>. ',
    ),
  ),
  'score?': type(LongSchema).and(
    type('unknown').describe('The relevance score of a suggested match.'),
  ),
  'id?': type(StringSchema).and(
    type('unknown').describe('The document ID of the suggested document.'),
  ),
}).describe(
  'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
)

export type SuggestionMatch = typeof SuggestionMatchSchema.infer

export const SuggestionsSchema = type(SuggestionMatchSchema).array()

export type Suggestions = typeof SuggestionsSchema.infer

export const SuggestModelSchema = type({
  'query?': type(StringSchema).and(
    type('unknown').describe('The query string specified in the suggest request.'),
  ),
  'found?': type(LongSchema).and(
    type('unknown').describe('The number of documents that were found to match the query string.'),
  ),
  'suggestions?': type(SuggestionsSchema).and(
    type('unknown').describe('The documents that match the query string.'),
  ),
}).describe('Container for the suggestion information returned in a <code>SuggestResponse</code>.')

export type SuggestModel = typeof SuggestModelSchema.infer

export const SuggestResponseSchema = type({
  'status?': type(SuggestStatusSchema).and(
    type('unknown').describe(
      'The status of a <code>SuggestRequest</code>. Contains the resource ID (<code>rid</code>) and how long it took to process the request (<code>timems</code>).',
    ),
  ),
  'suggest?': type(SuggestModelSchema).and(
    type('unknown').describe('Container for the matching search suggestion information.'),
  ),
}).describe('Contains the response to a <code>Suggest</code> request.')

export type SuggestResponse = typeof SuggestResponseSchema.infer

export const AddsSchema = type('number.integer')

export type Adds = typeof AddsSchema.infer

export const DeletesSchema = type('number.integer')

export type Deletes = typeof DeletesSchema.infer

export const DocumentServiceWarningSchema = type({
  'message?': type(StringSchema).and(
    type('unknown').describe('The description for a warning returned by the document service.'),
  ),
}).describe(
  'A warning returned by the document service when an issue is discovered while processing an upload request.',
)

export type DocumentServiceWarning = typeof DocumentServiceWarningSchema.infer

export const DocumentServiceWarningsSchema = type(DocumentServiceWarningSchema).array()

export type DocumentServiceWarnings = typeof DocumentServiceWarningsSchema.infer

export const UploadDocumentsResponseSchema = type({
  'status?': type(StringSchema).and(
    type('unknown').describe('The status of an <code>UploadDocumentsRequest</code>.'),
  ),
  'adds?': type(AddsSchema).and(
    type('unknown').describe('The number of documents that were added to the search domain.'),
  ),
  'deletes?': type(DeletesSchema).and(
    type('unknown').describe('The number of documents that were deleted from the search domain.'),
  ),
  'warnings?': type(DocumentServiceWarningsSchema).and(
    type('unknown').describe(
      'Any warnings returned by the document service about the documents being uploaded.',
    ),
  ),
}).describe('Contains the response to an <code>UploadDocuments</code> request.')

export type UploadDocumentsResponse = typeof UploadDocumentsResponseSchema.infer

export const DocumentServiceExceptionSchema = type({
  'status?': type(StringSchema).and(
    type('unknown').describe(
      'The return status of a document upload request, <code>error</code> or <code>success</code>.',
    ),
  ),
  'message?': type(StringSchema).and(
    type('unknown').describe('The description of the errors returned by the document service.'),
  ),
}).describe('Information about any problems encountered while processing an upload request.')

export type DocumentServiceException = typeof DocumentServiceExceptionSchema.infer

export const BlobSchema = type('string')

export type Blob = typeof BlobSchema.infer

export const ContentTypeSchema = type("'application/json' | 'application/xml'")

export type ContentType = typeof ContentTypeSchema.infer

export const CursorSchema = type('string')

export type Cursor = typeof CursorSchema.infer

export const ExprSchema = type('string')

export type Expr = typeof ExprSchema.infer

export const FacetSchema = type('string')

export type Facet = typeof FacetSchema.infer

export const FilterQuerySchema = type('string')

export type FilterQuery = typeof FilterQuerySchema.infer

export const HighlightSchema = type('string')

export type Highlight = typeof HighlightSchema.infer

export const PartialSchema = type('boolean')

export type Partial = typeof PartialSchema.infer

export const QuerySchema = type('string')

export type Query = typeof QuerySchema.infer

export const QueryOptionsSchema = type('string')

export type QueryOptions = typeof QueryOptionsSchema.infer

export const QueryParserSchema = type("'simple' | 'structured' | 'lucene' | 'dismax'")

export type QueryParser = typeof QueryParserSchema.infer

export const ReturnSchema = type('string')

export type Return = typeof ReturnSchema.infer

export const SizeSchema = type('number.integer')

export type Size = typeof SizeSchema.infer

export const SortSchema = type('string')

export type Sort = typeof SortSchema.infer

export const StartSchema = type('number.integer')

export type Start = typeof StartSchema.infer

export const StatSchema = type('string')

export type Stat = typeof StatSchema.infer

export const SearchRequestSchema = type({}).describe(
  'Container for the parameters to the <code>Search</code> request.',
)

export type SearchRequest = typeof SearchRequestSchema.infer

export const SuggesterSchema = type('string')

export type Suggester = typeof SuggesterSchema.infer

export const SuggestionsSizeSchema = type('number.integer')

export type SuggestionsSize = typeof SuggestionsSizeSchema.infer

export const SuggestRequestSchema = type({}).describe(
  'Container for the parameters to the <code>Suggest</code> request.',
)

export type SuggestRequest = typeof SuggestRequestSchema.infer

export const UploadDocumentsRequestSchema = type({
  documents: type(BlobSchema).and(
    type('unknown').describe('A batch of documents formatted in JSON or HTML.'),
  ),
}).describe('Container for the parameters to the <code>UploadDocuments</code> request.')

export type UploadDocumentsRequest = typeof UploadDocumentsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const get20130101SearchFormatSdkPrettyTrueQHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'expr?': 'string',
      'facet?': 'string',
      'fq?': 'string',
      'highlight?': 'string',
      'partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      q: 'string',
      'q.options?': 'string',
      'q.parser?': "'simple' | 'structured' | 'lucene' | 'dismax'",
      'return?': 'string',
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stats?': 'string',
      format: "'sdk'",
      pretty: "'true'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const get20130101SuggestFormatSdkPrettyTrueQSuggesterHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      suggester: 'string',
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: "'sdk'",
      pretty: "'true'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': SuggestResponseSchema['~standard'] },
})

export const post20130101DocumentsBatchFormatSdkContentTypeHandler = defineHandler({
  query: { '~standard': type({ format: "'sdk'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'content-type': "'application/json' | 'application/xml'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      documents: type('string').describe('A batch of documents formatted in JSON or HTML.'),
    })['~standard'],
  },
  response: { '~standard': UploadDocumentsResponseSchema['~standard'] },
})

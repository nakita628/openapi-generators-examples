import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const SearchStatusSchema = v.pipe(
  v.partial(
    v.object({
      timems: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('How long it took to process the request, in milliseconds.')),
      ]),
      rid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The encrypted resource ID for the request.')),
      ]),
    }),
  ),
  v.description(
    'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  ),
)

export type SearchStatus = v.InferOutput<typeof SearchStatusSchema>

export const FieldValueSchema = v.array(StringSchema)

export type FieldValue = v.InferOutput<typeof FieldValueSchema>

export const FieldsSchema = v.record(v.string(), FieldValueSchema)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const ExprsSchema = v.record(v.string(), StringSchema)

export type Exprs = v.InferOutput<typeof ExprsSchema>

export const HighlightsSchema = v.record(v.string(), StringSchema)

export type Highlights = v.InferOutput<typeof HighlightsSchema>

export const HitSchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The document ID of a document that matches the search request.'),
        ),
      ]),
      fields: v.intersect([
        FieldsSchema,
        v.pipe(
          v.any(),
          v.description('The fields returned from a document that matches the search request.'),
        ),
      ]),
      exprs: v.intersect([
        ExprsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expressions returned from a document that matches the search request.',
          ),
        ),
      ]),
      highlights: v.intersect([
        HighlightsSchema,
        v.pipe(
          v.any(),
          v.description('The highlights returned from a document that matches the search request.'),
        ),
      ]),
    }),
  ),
  v.description('Information about a document that matches the search request.'),
)

export type Hit = v.InferOutput<typeof HitSchema>

export const HitListSchema = v.array(HitSchema)

export type HitList = v.InferOutput<typeof HitListSchema>

export const HitsSchema = v.pipe(
  v.partial(
    v.object({
      found: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The total number of documents that match the search request.'),
        ),
      ]),
      start: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The index of the first matching document.')),
      ]),
      cursor: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A cursor that can be used to retrieve the next set of matching documents when you want to page through a large result set.',
          ),
        ),
      ]),
      hit: v.intersect([
        HitListSchema,
        v.pipe(v.any(), v.description('A document that matches the search request.')),
      ]),
    }),
  ),
  v.description('The collection of documents that match the search request.'),
)

export type Hits = v.InferOutput<typeof HitsSchema>

export const BucketSchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The facet value being counted.')),
      ]),
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of hits that contain the facet value in the specified facet field.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A container for facet information. '),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const BucketListSchema = v.array(BucketSchema)

export type BucketList = v.InferOutput<typeof BucketListSchema>

export const BucketInfoSchema = v.pipe(
  v.partial(
    v.object({
      buckets: v.intersect([
        BucketListSchema,
        v.pipe(v.any(), v.description('A list of the calculated facet values and counts.')),
      ]),
    }),
  ),
  v.description('A container for the calculated facet values and counts.'),
)

export type BucketInfo = v.InferOutput<typeof BucketInfoSchema>

export const FacetsSchema = v.record(v.string(), BucketInfoSchema)

export type Facets = v.InferOutput<typeof FacetsSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const FieldStatsSchema = v.pipe(
  v.partial(
    v.object({
      min: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The minimum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>min</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>min</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          ),
        ),
      ]),
      max: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>max</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>max</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          ),
        ),
      ]),
      count: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents that contain a value in the specified field in the result set.',
          ),
        ),
      ]),
      missing: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents that do not contain a value in the specified field in the result set.',
          ),
        ),
      ]),
      sum: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sum of the field values across the documents in the result set. <code>null</code> for date fields.',
          ),
        ),
      ]),
      sumOfSquares: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The sum of all field values in the result set squared.')),
      ]),
      mean: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The average of the values found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>mean</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>mean</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          ),
        ),
      ]),
      stddev: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The standard deviation of the values in the specified field in the result set.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The statistics for a field calculated in the request.'),
)

export type FieldStats = v.InferOutput<typeof FieldStatsSchema>

export const StatsSchema = v.pipe(
  v.record(v.string(), FieldStatsSchema),
  v.description('The statistics calculated in the request.'),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        SearchStatusSchema,
        v.pipe(v.any(), v.description('The status information returned for the search request.')),
      ]),
      hits: v.intersect([
        HitsSchema,
        v.pipe(v.any(), v.description('The documents that match the search criteria.')),
      ]),
      facets: v.intersect([
        FacetsSchema,
        v.pipe(v.any(), v.description('The requested facet information.')),
      ]),
      stats: v.intersect([
        StatsSchema,
        v.pipe(v.any(), v.description('The requested field statistics information.')),
      ]),
    }),
  ),
  v.description(
    'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
  ),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SearchExceptionSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A description of the error returned by the search service.'),
        ),
      ]),
    }),
  ),
  v.description('Information about any problems encountered while processing a search request.'),
)

export type SearchException = v.InferOutput<typeof SearchExceptionSchema>

export const SuggestStatusSchema = v.pipe(
  v.partial(
    v.object({
      timems: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('How long it took to process the request, in milliseconds.')),
      ]),
      rid: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The encrypted resource ID for the request.')),
      ]),
    }),
  ),
  v.description(
    'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  ),
)

export type SuggestStatus = v.InferOutput<typeof SuggestStatusSchema>

export const SuggestionMatchSchema = v.pipe(
  v.partial(
    v.object({
      suggestion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string that matches the query string specified in the <code>SuggestRequest</code>. ',
          ),
        ),
      ]),
      score: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The relevance score of a suggested match.')),
      ]),
      id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The document ID of the suggested document.')),
      ]),
    }),
  ),
  v.description(
    'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
  ),
)

export type SuggestionMatch = v.InferOutput<typeof SuggestionMatchSchema>

export const SuggestionsSchema = v.array(SuggestionMatchSchema)

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>

export const SuggestModelSchema = v.pipe(
  v.partial(
    v.object({
      query: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The query string specified in the suggest request.')),
      ]),
      found: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of documents that were found to match the query string.'),
        ),
      ]),
      suggestions: v.intersect([
        SuggestionsSchema,
        v.pipe(v.any(), v.description('The documents that match the query string.')),
      ]),
    }),
  ),
  v.description(
    'Container for the suggestion information returned in a <code>SuggestResponse</code>.',
  ),
)

export type SuggestModel = v.InferOutput<typeof SuggestModelSchema>

export const SuggestResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        SuggestStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of a <code>SuggestRequest</code>. Contains the resource ID (<code>rid</code>) and how long it took to process the request (<code>timems</code>).',
          ),
        ),
      ]),
      suggest: v.intersect([
        SuggestModelSchema,
        v.pipe(v.any(), v.description('Container for the matching search suggestion information.')),
      ]),
    }),
  ),
  v.description('Contains the response to a <code>Suggest</code> request.'),
)

export type SuggestResponse = v.InferOutput<typeof SuggestResponseSchema>

export const AddsSchema = v.pipe(v.number(), v.integer())

export type Adds = v.InferOutput<typeof AddsSchema>

export const DeletesSchema = v.pipe(v.number(), v.integer())

export type Deletes = v.InferOutput<typeof DeletesSchema>

export const DocumentServiceWarningSchema = v.pipe(
  v.partial(
    v.object({
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The description for a warning returned by the document service.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A warning returned by the document service when an issue is discovered while processing an upload request.',
  ),
)

export type DocumentServiceWarning = v.InferOutput<typeof DocumentServiceWarningSchema>

export const DocumentServiceWarningsSchema = v.array(DocumentServiceWarningSchema)

export type DocumentServiceWarnings = v.InferOutput<typeof DocumentServiceWarningsSchema>

export const UploadDocumentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of an <code>UploadDocumentsRequest</code>.')),
      ]),
      adds: v.intersect([
        AddsSchema,
        v.pipe(
          v.any(),
          v.description('The number of documents that were added to the search domain.'),
        ),
      ]),
      deletes: v.intersect([
        DeletesSchema,
        v.pipe(
          v.any(),
          v.description('The number of documents that were deleted from the search domain.'),
        ),
      ]),
      warnings: v.intersect([
        DocumentServiceWarningsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Any warnings returned by the document service about the documents being uploaded.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the response to an <code>UploadDocuments</code> request.'),
)

export type UploadDocumentsResponse = v.InferOutput<typeof UploadDocumentsResponseSchema>

export const DocumentServiceExceptionSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The return status of a document upload request, <code>error</code> or <code>success</code>.',
          ),
        ),
      ]),
      message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The description of the errors returned by the document service.'),
        ),
      ]),
    }),
  ),
  v.description('Information about any problems encountered while processing an upload request.'),
)

export type DocumentServiceException = v.InferOutput<typeof DocumentServiceExceptionSchema>

export const BlobSchema = v.string()

export type Blob = v.InferOutput<typeof BlobSchema>

export const ContentTypeSchema = v.picklist(['application/json', 'application/xml'])

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const CursorSchema = v.string()

export type Cursor = v.InferOutput<typeof CursorSchema>

export const ExprSchema = v.string()

export type Expr = v.InferOutput<typeof ExprSchema>

export const FacetSchema = v.string()

export type Facet = v.InferOutput<typeof FacetSchema>

export const FilterQuerySchema = v.string()

export type FilterQuery = v.InferOutput<typeof FilterQuerySchema>

export const HighlightSchema = v.string()

export type Highlight = v.InferOutput<typeof HighlightSchema>

export const PartialSchema = v.boolean()

export type Partial = v.InferOutput<typeof PartialSchema>

export const QuerySchema = v.string()

export type Query = v.InferOutput<typeof QuerySchema>

export const QueryOptionsSchema = v.string()

export type QueryOptions = v.InferOutput<typeof QueryOptionsSchema>

export const QueryParserSchema = v.picklist(['simple', 'structured', 'lucene', 'dismax'])

export type QueryParser = v.InferOutput<typeof QueryParserSchema>

export const ReturnSchema = v.string()

export type Return = v.InferOutput<typeof ReturnSchema>

export const SizeSchema = v.pipe(v.number(), v.integer())

export type Size = v.InferOutput<typeof SizeSchema>

export const SortSchema = v.string()

export type Sort = v.InferOutput<typeof SortSchema>

export const StartSchema = v.pipe(v.number(), v.integer())

export type Start = v.InferOutput<typeof StartSchema>

export const StatSchema = v.string()

export type Stat = v.InferOutput<typeof StatSchema>

export const SearchRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Container for the parameters to the <code>Search</code> request.'),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SuggesterSchema = v.string()

export type Suggester = v.InferOutput<typeof SuggesterSchema>

export const SuggestionsSizeSchema = v.pipe(v.number(), v.integer())

export type SuggestionsSize = v.InferOutput<typeof SuggestionsSizeSchema>

export const SuggestRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Container for the parameters to the <code>Suggest</code> request.'),
)

export type SuggestRequest = v.InferOutput<typeof SuggestRequestSchema>

export const UploadDocumentsRequestSchema = v.pipe(
  v.object({
    documents: v.intersect([
      BlobSchema,
      v.pipe(v.any(), v.description('A batch of documents formatted in JSON or HTML.')),
    ]),
  }),
  v.description('Container for the parameters to the <code>UploadDocuments</code> request.'),
)

export type UploadDocumentsRequest = v.InferOutput<typeof UploadDocumentsRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const get20130101SearchFormatSdkPrettyTrueQHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    expr: v.optional(v.string()),
    facet: v.optional(v.string()),
    fq: v.optional(v.string()),
    highlight: v.optional(v.string()),
    partial: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    q: v.string(),
    'q.options': v.optional(v.string()),
    'q.parser': v.optional(v.picklist(['simple', 'structured', 'lucene', 'dismax'])),
    return: v.optional(v.string()),
    size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.string()),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    stats: v.optional(v.string()),
    format: v.literal('sdk'),
    pretty: v.literal('true'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: SearchResponseSchema,
})

export const get20130101SuggestFormatSdkPrettyTrueQSuggesterHandler = defineHandler({
  query: v.object({
    q: v.string(),
    suggester: v.string(),
    size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    format: v.literal('sdk'),
    pretty: v.literal('true'),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: SuggestResponseSchema,
})

export const post20130101DocumentsBatchFormatSdkContentTypeHandler = defineHandler({
  query: v.object({ format: v.literal('sdk') }),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'content-type': v.picklist(['application/json', 'application/xml']),
  }),
  json: v.object({
    documents: v.pipe(v.string(), v.description('A batch of documents formatted in JSON or HTML.')),
  }),
  response: UploadDocumentsResponseSchema,
})

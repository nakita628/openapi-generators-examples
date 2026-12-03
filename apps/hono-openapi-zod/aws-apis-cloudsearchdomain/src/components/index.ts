import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const SearchStatusSchema = z
  .object({
    timems: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'How long it took to process the request, in milliseconds.' }),
      )
      .exactOptional(),
    rid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The encrypted resource ID for the request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  })
  .meta({ ref: 'SearchStatus' })

export type SearchStatus = z.infer<typeof SearchStatusSchema>

export const FieldValueSchema = z.array(StringSchema).meta({ ref: 'FieldValue' })

export type FieldValue = z.infer<typeof FieldValueSchema>

export const FieldsSchema = z.record(z.string(), FieldValueSchema).meta({ ref: 'Fields' })

export type Fields = z.infer<typeof FieldsSchema>

export const ExprsSchema = z.record(z.string(), StringSchema).meta({ ref: 'Exprs' })

export type Exprs = z.infer<typeof ExprsSchema>

export const HighlightsSchema = z.record(z.string(), StringSchema).meta({ ref: 'Highlights' })

export type Highlights = z.infer<typeof HighlightsSchema>

export const HitSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The document ID of a document that matches the search request.' }),
      )
      .exactOptional(),
    fields: z
      .intersection(
        FieldsSchema,
        z
          .any()
          .meta({
            description: 'The fields returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
    exprs: z
      .intersection(
        ExprsSchema,
        z
          .any()
          .meta({
            description:
              'The expressions returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
    highlights: z
      .intersection(
        HighlightsSchema,
        z
          .any()
          .meta({
            description: 'The highlights returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a document that matches the search request.' })
  .meta({ ref: 'Hit' })

export type Hit = z.infer<typeof HitSchema>

export const HitListSchema = z.array(HitSchema).meta({ ref: 'HitList' })

export type HitList = z.infer<typeof HitListSchema>

export const HitsSchema = z
  .object({
    found: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The total number of documents that match the search request.' }),
      )
      .exactOptional(),
    start: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The index of the first matching document.' }),
      )
      .exactOptional(),
    cursor: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A cursor that can be used to retrieve the next set of matching documents when you want to page through a large result set.',
          }),
      )
      .exactOptional(),
    hit: z
      .intersection(
        HitListSchema,
        z.any().meta({ description: 'A document that matches the search request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The collection of documents that match the search request.' })
  .meta({ ref: 'Hits' })

export type Hits = z.infer<typeof HitsSchema>

export const BucketSchema = z
  .object({
    value: z
      .intersection(StringSchema, z.any().meta({ description: 'The facet value being counted.' }))
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of hits that contain the facet value in the specified facet field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for facet information. ' })
  .meta({ ref: 'Bucket' })

export type Bucket = z.infer<typeof BucketSchema>

export const BucketListSchema = z.array(BucketSchema).meta({ ref: 'BucketList' })

export type BucketList = z.infer<typeof BucketListSchema>

export const BucketInfoSchema = z
  .object({
    buckets: z
      .intersection(
        BucketListSchema,
        z.any().meta({ description: 'A list of the calculated facet values and counts.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for the calculated facet values and counts.' })
  .meta({ ref: 'BucketInfo' })

export type BucketInfo = z.infer<typeof BucketInfoSchema>

export const FacetsSchema = z.record(z.string(), BucketInfoSchema).meta({ ref: 'Facets' })

export type Facets = z.infer<typeof FacetsSchema>

export const DoubleSchema = z.number().meta({ ref: 'Double' })

export type Double = z.infer<typeof DoubleSchema>

export const FieldStatsSchema = z
  .object({
    min: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>min</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>min</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    max: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>max</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>max</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that contain a value in the specified field in the result set.',
          }),
      )
      .exactOptional(),
    missing: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that do not contain a value in the specified field in the result set.',
          }),
      )
      .exactOptional(),
    sum: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The sum of the field values across the documents in the result set. <code>null</code> for date fields.',
          }),
      )
      .exactOptional(),
    sumOfSquares: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The sum of all field values in the result set squared.' }),
      )
      .exactOptional(),
    mean: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The average of the values found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>mean</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>mean</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    stddev: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The standard deviation of the values in the specified field in the result set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The statistics for a field calculated in the request.' })
  .meta({ ref: 'FieldStats' })

export type FieldStats = z.infer<typeof FieldStatsSchema>

export const StatsSchema = z
  .record(z.string(), FieldStatsSchema)
  .meta({ description: 'The statistics calculated in the request.' })
  .meta({ ref: 'Stats' })

export type Stats = z.infer<typeof StatsSchema>

export const SearchResponseSchema = z
  .object({
    status: z
      .intersection(
        SearchStatusSchema,
        z.any().meta({ description: 'The status information returned for the search request.' }),
      )
      .exactOptional(),
    hits: z
      .intersection(
        HitsSchema,
        z.any().meta({ description: 'The documents that match the search criteria.' }),
      )
      .exactOptional(),
    facets: z
      .intersection(FacetsSchema, z.any().meta({ description: 'The requested facet information.' }))
      .exactOptional(),
    stats: z
      .intersection(
        StatsSchema,
        z.any().meta({ description: 'The requested field statistics information.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
  })
  .meta({ ref: 'SearchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SearchExceptionSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the error returned by the search service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about any problems encountered while processing a search request.',
  })
  .meta({ ref: 'SearchException' })

export type SearchException = z.infer<typeof SearchExceptionSchema>

export const SuggestStatusSchema = z
  .object({
    timems: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'How long it took to process the request, in milliseconds.' }),
      )
      .exactOptional(),
    rid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The encrypted resource ID for the request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  })
  .meta({ ref: 'SuggestStatus' })

export type SuggestStatus = z.infer<typeof SuggestStatusSchema>

export const SuggestionMatchSchema = z
  .object({
    suggestion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that matches the query string specified in the <code>SuggestRequest</code>. ',
          }),
      )
      .exactOptional(),
    score: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The relevance score of a suggested match.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The document ID of the suggested document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
  })
  .meta({ ref: 'SuggestionMatch' })

export type SuggestionMatch = z.infer<typeof SuggestionMatchSchema>

export const SuggestionsSchema = z.array(SuggestionMatchSchema).meta({ ref: 'Suggestions' })

export type Suggestions = z.infer<typeof SuggestionsSchema>

export const SuggestModelSchema = z
  .object({
    query: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The query string specified in the suggest request.' }),
      )
      .exactOptional(),
    found: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of documents that were found to match the query string.',
          }),
      )
      .exactOptional(),
    suggestions: z
      .intersection(
        SuggestionsSchema,
        z.any().meta({ description: 'The documents that match the query string.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the suggestion information returned in a <code>SuggestResponse</code>.',
  })
  .meta({ ref: 'SuggestModel' })

export type SuggestModel = z.infer<typeof SuggestModelSchema>

export const SuggestResponseSchema = z
  .object({
    status: z
      .intersection(
        SuggestStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of a <code>SuggestRequest</code>. Contains the resource ID (<code>rid</code>) and how long it took to process the request (<code>timems</code>).',
          }),
      )
      .exactOptional(),
    suggest: z
      .intersection(
        SuggestModelSchema,
        z.any().meta({ description: 'Container for the matching search suggestion information.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>Suggest</code> request.' })
  .meta({ ref: 'SuggestResponse' })

export type SuggestResponse = z.infer<typeof SuggestResponseSchema>

export const AddsSchema = z.int().meta({ ref: 'Adds' })

export type Adds = z.infer<typeof AddsSchema>

export const DeletesSchema = z.int().meta({ ref: 'Deletes' })

export type Deletes = z.infer<typeof DeletesSchema>

export const DocumentServiceWarningSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The description for a warning returned by the document service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A warning returned by the document service when an issue is discovered while processing an upload request.',
  })
  .meta({ ref: 'DocumentServiceWarning' })

export type DocumentServiceWarning = z.infer<typeof DocumentServiceWarningSchema>

export const DocumentServiceWarningsSchema = z
  .array(DocumentServiceWarningSchema)
  .meta({ ref: 'DocumentServiceWarnings' })

export type DocumentServiceWarnings = z.infer<typeof DocumentServiceWarningsSchema>

export const UploadDocumentsResponseSchema = z
  .object({
    status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of an <code>UploadDocumentsRequest</code>.' }),
      )
      .exactOptional(),
    adds: z
      .intersection(
        AddsSchema,
        z
          .any()
          .meta({ description: 'The number of documents that were added to the search domain.' }),
      )
      .exactOptional(),
    deletes: z
      .intersection(
        DeletesSchema,
        z
          .any()
          .meta({
            description: 'The number of documents that were deleted from the search domain.',
          }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        DocumentServiceWarningsSchema,
        z
          .any()
          .meta({
            description:
              'Any warnings returned by the document service about the documents being uploaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to an <code>UploadDocuments</code> request.' })
  .meta({ ref: 'UploadDocumentsResponse' })

export type UploadDocumentsResponse = z.infer<typeof UploadDocumentsResponseSchema>

export const DocumentServiceExceptionSchema = z
  .object({
    status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The return status of a document upload request, <code>error</code> or <code>success</code>.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The description of the errors returned by the document service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about any problems encountered while processing an upload request.',
  })
  .meta({ ref: 'DocumentServiceException' })

export type DocumentServiceException = z.infer<typeof DocumentServiceExceptionSchema>

export const BlobSchema = z.string().meta({ ref: 'Blob' })

export type Blob = z.infer<typeof BlobSchema>

export const ContentTypeSchema = z
  .enum(['application/json', 'application/xml'])
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const CursorSchema = z.string().meta({ ref: 'Cursor' })

export type Cursor = z.infer<typeof CursorSchema>

export const ExprSchema = z.string().meta({ ref: 'Expr' })

export type Expr = z.infer<typeof ExprSchema>

export const FacetSchema = z.string().meta({ ref: 'Facet' })

export type Facet = z.infer<typeof FacetSchema>

export const FilterQuerySchema = z.string().meta({ ref: 'FilterQuery' })

export type FilterQuery = z.infer<typeof FilterQuerySchema>

export const HighlightSchema = z.string().meta({ ref: 'Highlight' })

export type Highlight = z.infer<typeof HighlightSchema>

export const PartialSchema = z.boolean().meta({ ref: 'Partial' })

export type Partial = z.infer<typeof PartialSchema>

export const QuerySchema = z.string().meta({ ref: 'Query' })

export type Query = z.infer<typeof QuerySchema>

export const QueryOptionsSchema = z.string().meta({ ref: 'QueryOptions' })

export type QueryOptions = z.infer<typeof QueryOptionsSchema>

export const QueryParserSchema = z
  .enum(['simple', 'structured', 'lucene', 'dismax'])
  .meta({ ref: 'QueryParser' })

export type QueryParser = z.infer<typeof QueryParserSchema>

export const ReturnSchema = z.string().meta({ ref: 'Return' })

export type Return = z.infer<typeof ReturnSchema>

export const SizeSchema = z.int().meta({ ref: 'Size' })

export type Size = z.infer<typeof SizeSchema>

export const SortSchema = z.string().meta({ ref: 'Sort' })

export type Sort = z.infer<typeof SortSchema>

export const StartSchema = z.int().meta({ ref: 'Start' })

export type Start = z.infer<typeof StartSchema>

export const StatSchema = z.string().meta({ ref: 'Stat' })

export type Stat = z.infer<typeof StatSchema>

export const SearchRequestSchema = z
  .object({})
  .meta({ description: 'Container for the parameters to the <code>Search</code> request.' })
  .meta({ ref: 'SearchRequest' })

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SuggesterSchema = z.string().meta({ ref: 'Suggester' })

export type Suggester = z.infer<typeof SuggesterSchema>

export const SuggestionsSizeSchema = z.int().meta({ ref: 'SuggestionsSize' })

export type SuggestionsSize = z.infer<typeof SuggestionsSizeSchema>

export const SuggestRequestSchema = z
  .object({})
  .meta({ description: 'Container for the parameters to the <code>Suggest</code> request.' })
  .meta({ ref: 'SuggestRequest' })

export type SuggestRequest = z.infer<typeof SuggestRequestSchema>

export const UploadDocumentsRequestSchema = z
  .object({
    documents: z.intersection(
      BlobSchema,
      z.any().meta({ description: 'A batch of documents formatted in JSON or HTML.' }),
    ),
  })
  .meta({
    description: 'Container for the parameters to the <code>UploadDocuments</code> request.',
  })
  .meta({ ref: 'UploadDocumentsRequest' })

export type UploadDocumentsRequest = z.infer<typeof UploadDocumentsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

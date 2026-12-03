import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AggCompositeTermSchema = type({
  field: type('string').describe('Name of field to operate with'),
  '+': 'reject',
})
  .describe('Object representing a term to be used in composite aggregation.')
  .configure({ ref: 'aggCompositeTerm' })

export type AggCompositeTerm = typeof AggCompositeTermSchema.infer

export const AggCompositeSourceSchema = type({ terms: AggCompositeTermSchema, '+': 'reject' })
  .describe('Object containing terms used for composite aggregation.')
  .configure({ ref: 'aggCompositeSource' })

export type AggCompositeSource = typeof AggCompositeSourceSchema.infer

export const AggHistogramSchema = type({
  field: type('string').describe('Field to group by'),
  interval: type('number.integer').describe('Interval of the histogram values'),
  'offset?': type('number.integer').describe('Offset of the histogram values. Default value is 0.'),
  'keyed?': type('boolean').describe(
    'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
  ),
  '+': 'reject',
})
  .describe(
    'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  )
  .configure({ ref: 'aggHistogram' })

export type AggHistogram = typeof AggHistogramSchema.infer

export const AggDateHistogramSchema = type({
  field: type('string').describe('Field to group by'),
  calendar_interval: type('number.integer').describe('Interval of the histogram values'),
  'offset?': type('number.integer').describe('Offset of the histogram values. Default value is 0.'),
  'keyed?': type('boolean').describe(
    'Flag that defines if a search response will be a dictionary with the bucket keys. Default value is false.',
  ),
  '+': 'reject',
})
  .describe(
    'Object to use histograms in aggregation, i.e., grouping search results by histogram values',
  )
  .configure({ ref: 'aggDateHistogram' })

export type AggDateHistogram = typeof AggDateHistogramSchema.infer

export const RangeSchema = type({
  'from?': type('unknown').describe(
    'Lower bound (inclusive). Numeric for `range`; date math expression for `date_range`.\n',
  ),
  'to?': type('unknown').describe(
    'Upper bound (exclusive). Numeric for `range`; date math expression for `date_range`.\n',
  ),
  '+': 'reject',
})
  .describe('An aggregation range.\n')
  .configure({ ref: 'range' })

export type Range = typeof RangeSchema.infer

export const AggRangeSchema = type({
  field: type('string').describe('Attribute to group by'),
  ranges: type(type(RangeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('Ordered list of ranges'),
  'keyed?': type('boolean').describe(
    'Return buckets as an object keyed by range label when true, or as an array when false. Default is false.\n',
  ),
  '+': 'reject',
})
  .describe(
    'Group documents into custom numeric or date ranges. Use with the `range` or `date_range` aggregation type.\n',
  )
  .configure({ ref: 'aggRange' })

export type AggRange = typeof AggRangeSchema.infer

export const AggCompositeSchema = type({
  'size?': type('number.integer').describe('Maximum number of composite buckets in the result'),
  'sources?': type(
    type({ '[string]': AggCompositeSourceSchema }).describe(
      'List of objects that contain terms used for composite aggregation.',
    ),
  ).array(),
  '+': 'reject',
})
  .describe(
    'Object to perform composite aggregation, i.e., grouping search results by multiple fields',
  )
  .configure({ ref: 'aggComposite' })

export type AggComposite = typeof AggCompositeSchema.infer

export const AggTermsSchema = type({
  field: type('string').describe('Name of attribute to aggregate by'),
  'size?': type('number.integer').describe('Maximum number of buckets in the result'),
  '+': 'reject',
})
  .describe('Object containing term fields to aggregate on')
  .configure({ ref: 'aggTerms' })

export type AggTerms = typeof AggTermsSchema.infer

export const AggTDigestSchema = type({
  'compression?': type('number').describe('Accuracy/memory trade-off. Default is 200.'),
  '+': 'reject',
})
  .describe('T-Digest settings for approximate statistical aggregations')
  .configure({ ref: 'aggTDigest' })

export type AggTDigest = typeof AggTDigestSchema.infer

export const AggPercentilesSchema = type({
  field: type('string').describe('Numeric field to calculate percentiles for'),
  'values?': type('number[]').describe(
    'Percentile points to compute (0-100). Defaults to 1, 5, 25, 50, 75, 95, and 99 when omitted.\n',
  ),
  'keyed?': type('boolean').describe(
    'Return an object keyed by percentile when true, or an array when false. Default is false.\n',
  ),
  'tdigest?': AggTDigestSchema,
  '+': 'reject',
})
  .describe(
    'Object to use percentile values in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  )
  .configure({ ref: 'aggPercentiles' })

export type AggPercentiles = typeof AggPercentilesSchema.infer

export const AggPercentileRanksSchema = type({
  field: type('string').describe('Numeric field to calculate percentile ranks for'),
  values: type('number[]').describe('Input values to rank'),
  'keyed?': type('boolean').describe(
    'Return an object keyed by input value when true, or an array when false. Default is false.\n',
  ),
  'tdigest?': AggTDigestSchema,
  '+': 'reject',
})
  .describe(
    'Object to use percentile ranks in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  )
  .configure({ ref: 'aggPercentileRanks' })

export type AggPercentileRanks = typeof AggPercentileRanksSchema.infer

export const AggMedianAbsoluteDeviationSchema = type({
  field: type('string').describe('Numeric field to calculate MAD for'),
  'tdigest?': AggTDigestSchema,
  '+': 'reject',
})
  .describe(
    'Object to use median absolute deviation in aggregation. For more information see [Grouping](https://manual.manticoresearch.com/Searching/Grouping#PERCENTILES(),-PERCENTILE_RANKS(),-MEDIAN_ABSOLUTE_DEVIATION())\n',
  )
  .configure({ ref: 'aggMedianAbsoluteDeviation' })

export type AggMedianAbsoluteDeviation = typeof AggMedianAbsoluteDeviationSchema.infer

export const AggMetricSchema = type({
  field: type('string').describe('Numeric field to aggregate'),
  '+': 'reject',
})
  .describe('Metric aggregation over a numeric field')
  .configure({ ref: 'aggMetric' })

export type AggMetric = typeof AggMetricSchema.infer

export const AggregationSchema = type({
  'terms?': AggTermsSchema,
  'sort?': 'unknown[]',
  'composite?': AggCompositeSchema,
  'histogram?': AggHistogramSchema,
  'date_histogram?': AggDateHistogramSchema,
  'range?': AggRangeSchema,
  'date_range?': AggRangeSchema,
  'percentiles?': AggPercentilesSchema,
  'percentile_ranks?': AggPercentileRanksSchema,
  'median_absolute_deviation?': AggMedianAbsoluteDeviationSchema,
  'min?': AggMetricSchema,
  'max?': AggMetricSchema,
  'sum?': AggMetricSchema,
  'avg?': AggMetricSchema,
})
  .describe('Object used for grouping search results')
  .configure({ ref: 'aggregation' })

export type Aggregation = typeof AggregationSchema.infer

export const DocumentIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
  .configure({ ref: 'documentId' })

export type DocumentId = typeof DocumentIdSchema.infer

export const FulltextFilterSchema = type({
  'query_string?': type('string').describe('Filter object defining a query string'),
  'match?': type({}).describe(
    'Filter object defining a match keyword passed as a string or in a Match object',
  ),
  'match_phrase?': type({}).describe('Filter object defining a match phrase'),
  'match_all?': type({}).describe('Filter object to select all documents'),
  '+': 'reject',
})
  .describe('Defines a type of filter for full-text search queries')
  .configure({ ref: 'fulltextFilter' })

export type FulltextFilter = typeof FulltextFilterSchema.infer

export const GeoDistanceSchema = type({
  'location_anchor?': type({
    'lat?': type('number').describe('Latitude of the anchor point'),
    'lon?': type('number').describe('Longitude of the anchor point'),
    '+': 'reject',
  }).describe('Specifies the location of the pin point used for search'),
  'location_source?': type('string').describe(
    'Field name in the document that contains location data',
  ),
  'distance_type?': type("'adaptive' | 'haversine'").describe(
    'Algorithm used to calculate the distance',
  ),
  'distance?': type('string')
    .and(
      /\/^\.+(km|m|cm|mm|mi|yd|ft|in|NM|nmi|kilometers|meters|centimeters|millimeters|miles|yards|foots|inches|nauticalmiles|)$\//,
    )
    .describe('The distance from the anchor point to filter results by'),
  '+': 'reject',
})
  .describe('Object to perform geo-distance based filtering on queries')
  .configure({ ref: 'geoDistance' })

export type GeoDistance = typeof GeoDistanceSchema.infer

export const QueryFilterSchema = scope({
  FulltextFilterSchema: FulltextFilterSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  QueryFilterSchema: [
    [
      'FulltextFilterSchema',
      '&',
      {
        'bool?': 'BoolFilterSchema',
        'equals?': ['unknown', '@', 'Filter to match exact attribute values.'],
        'in?': [{}, '@', 'Filter to match a given set of attribute values.'],
        'range?': [
          {},
          '@',
          'Filter to match a given range of attribute values passed in Range objects',
        ],
        'geo_distance?': 'GeoDistanceSchema',
        '+': 'reject',
      },
    ],
    '@',
    'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
  ],
  BoolFilterSchema: {
    'must?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that must match for the document to be included',
    ],
    'must_not?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that must not match for the document to be included',
    ],
    'should?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that should be matched, but are not required',
    ],
    '+': 'reject',
  },
})
  .export()
  .QueryFilterSchema.configure({ ref: 'queryFilter' })

export type QueryFilter = typeof QueryFilterSchema.infer

export const BoolFilterSchema = scope({
  FulltextFilterSchema: FulltextFilterSchema,
  GeoDistanceSchema: GeoDistanceSchema,
  QueryFilterSchema: [
    [
      'FulltextFilterSchema',
      '&',
      {
        'bool?': 'BoolFilterSchema',
        'equals?': ['unknown', '@', 'Filter to match exact attribute values.'],
        'in?': [{}, '@', 'Filter to match a given set of attribute values.'],
        'range?': [
          {},
          '@',
          'Filter to match a given range of attribute values passed in Range objects',
        ],
        'geo_distance?': 'GeoDistanceSchema',
        '+': 'reject',
      },
    ],
    '@',
    'Object used to apply various conditions, such as full-text matching or attribute filtering, to a search query',
  ],
  BoolFilterSchema: {
    'must?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that must match for the document to be included',
    ],
    'must_not?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that must not match for the document to be included',
    ],
    'should?': [
      'QueryFilterSchema[]',
      '@',
      'Query clauses that should be matched, but are not required',
    ],
    '+': 'reject',
  },
})
  .export()
  .BoolFilterSchema.configure({ ref: 'boolFilter' })

export type BoolFilter = typeof BoolFilterSchema.infer

export const KnnSchema = type({
  field: type('string').describe('Field to perform the k-nearest neighbor search on'),
  'k?': type('number.integer').describe('Deprecated. Use the top-level `limit` parameter instead.'),
  'query?': 'string | number[]',
  'query_vector?': type('number[]').describe('The vector used as input for the KNN search'),
  'doc_id?': DocumentIdSchema.describe('The document ID used as input for the KNN search'),
  'ef?': type('number.integer').describe(
    'Optional parameter controlling the accuracy of the search',
  ),
  'rescore?': type('boolean').describe(
    'Optional parameter enabling KNN rescoring (disabled by default)',
  ),
  'oversampling?': type('number').describe(
    'Optional parameter setting a factor by which k is multiplied when executing the KNN search',
  ),
  'filter?': QueryFilterSchema,
})
  .describe('Object representing a k-nearest neighbor search query')
  .configure({ ref: 'knn' })

export type Knn = typeof KnnSchema.infer

export const HighlightFieldsSchema = type('string[]')
  .or(type({}))
  .describe('List of fields available for highlighting')
  .configure({ ref: 'highlightFields' })

export type HighlightFields = typeof HighlightFieldsSchema.infer

export const HighlightFieldOptionSchema = type({
  'fragment_size?': type('number.integer').describe(
    'Maximum size of the text fragments in highlighted snippets per field',
  ),
  'limit?': type('number.integer').describe('Maximum size of snippets per field'),
  'limit_snippets?': type('number.integer').describe('Maximum number of snippets per field'),
  'limit_words?': type('number.integer').describe('Maximum number of words per field'),
  'number_of_fragments?': type('number.integer').describe(
    'Total number of highlighted fragments per field',
  ),
  '+': 'reject',
})
  .describe('Options for controlling the behavior of highlighting on a per-field basis')
  .configure({ ref: 'highlightFieldOption' })

export type HighlightFieldOption = typeof HighlightFieldOptionSchema.infer

export const HighlightSchema = type(
  type({
    'after_match?': type('string').describe(
      'Text inserted after the matched term, typically used for HTML formatting',
    ),
    'allow_empty?': type('boolean').describe(
      'Permits an empty string to be returned as the highlighting result. Otherwise, the beginning of the original text would be returned',
    ),
    'around?': type('number.integer').describe(
      'Number of words around the match to include in the highlight',
    ),
    'before_match?': type('string').describe(
      'Text inserted before the match, typically used for HTML formatting',
    ),
    'emit_zones?': type('boolean').describe(
      'Emits an HTML tag with the enclosing zone name before each highlighted snippet',
    ),
    'encoder?': type("'default' | 'html'").describe(
      "If set to 'html', retains HTML markup when highlighting",
    ),
    'fields?': HighlightFieldsSchema,
    'force_all_words?': type('boolean').describe(
      'Ignores the length limit until the result includes all keywords',
    ),
    'force_snippets?': type('boolean').describe(
      'Forces snippet generation even if limits allow highlighting the entire text',
    ),
    'highlight_query?': type('unknown')
      .or(QueryFilterSchema)
      .describe('Optional query object to customize highlighting behavior'),
    'html_strip_mode?': type("'none' | 'strip' | 'index' | 'retain'").describe(
      'Defines the mode for handling HTML markup in the highlight',
    ),
    'limits_per_field?': type('boolean').describe(
      "Determines whether the 'limit', 'limit_words', and 'limit_snippets' options operate as individual limits in each field of the document",
    ),
    'no_match_size?': type('0 | 1').describe(
      'If set to 1, allows an empty string to be returned as a highlighting result',
    ),
    'order?': type("'asc' | 'desc' | 'score'").describe(
      'Sets the sorting order of highlighted snippets',
    ),
    'pre_tags?': type('string').describe('Text inserted before each highlighted snippet'),
    'post_tags?': type('string').describe('Text inserted after each highlighted snippet'),
    'start_snippet_id?': type('number.integer').describe(
      'Sets the starting value of the %SNIPPET_ID% macro',
    ),
    'use_boundaries?': type('boolean').describe(
      'Defines whether to additionally break snippets by phrase boundary characters',
    ),
  }).describe('Defines a query HIGHLIGHT expression to emphasize matched results'),
)
  .and(HighlightFieldOptionSchema)
  .configure({ ref: 'highlight' })

export type Highlight = typeof HighlightSchema.infer

export const SearchQuerySchema = type(QueryFilterSchema)
  .and(type({ 'highlight?': HighlightSchema, '+': 'reject' }))
  .describe('Defines a query structure for performing search operations')
  .configure({ ref: 'searchQuery' })

export type SearchQuery = typeof SearchQuerySchema.infer

export const ChatSchema = type({
  query: type('string').describe('User question to send to the chat model'),
  table: type('string').describe('Vectorized table to retrieve context from'),
  model_name: type('string').describe('Name of the chat model'),
  'conversation_uuid?': type('string').describe(
    'Existing conversation id to continue the dialog, or an empty string to start a new conversation. If omitted, a new id is generated.\n',
  ),
  'vector_field?': type('string').describe(
    'A specific vector field to search by. If omitted, Buddy uses the first `FLOAT_VECTOR` field from `SHOW CREATE TABLE`.\n',
  ),
  'fields?': type('string').describe(
    'Legacy alias for `vector_field`. A request must not include both `vector_field` and `fields`.\n',
  ),
  '+': 'reject',
})
  .describe(
    'Conversational search request handled by Manticore Buddy via `CALL CHAT`. When this object is set, the `/search` endpoint answers through an LLM using KNN-retrieved rows as context instead of returning regular search hits.\nRequired fields are `query`, `table`, and `model_name`. Chat model management (`CREATE CHAT MODEL`, etc.) remains SQL-only.\nFor more information see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#HTTP-JSON-syntax)\n',
  )
  .configure({ ref: 'chat' })

export type Chat = typeof ChatSchema.infer

export const HybridSchema = type({
  query: type('string').describe('Search query string'),
  'field?': type('string').describe('Vector field name.\n'),
  '+': 'reject',
})
  .describe(
    'Perform hybrid search on tables with auto-embeddings. Runs full-text and vector search and fuses results with RRF.  For more information see [Hybrid search](https://manual.manticoresearch.com/Searching/Hybrid_search#Simplified-JSON-syntax:-hybrid)\n',
  )
  .configure({ ref: 'hybrid' })

export type Hybrid = typeof HybridSchema.infer

export const ScriptFieldScriptSchema = type({
  inline: type('string').describe('Expression to compute (same syntax as SQL expressions)'),
  '+': 'reject',
})
  .describe('Inline script used to compute a search expression')
  .configure({ ref: 'scriptFieldScript' })

export type ScriptFieldScript = typeof ScriptFieldScriptSchema.infer

export const ScriptFieldSchema = type({ script: ScriptFieldScriptSchema, '+': 'reject' })
  .describe('Named expression computed at search time')
  .configure({ ref: 'scriptField' })

export type ScriptField = typeof ScriptFieldSchema.infer

export const FacetFilterModeSchema = type("'strict' | 'auto' | 'max'")
  .describe(
    'Controls how facets inherit attribute filters from the main query. [Faceted search](https://manual.manticoresearch.com/Searching/Faceted_search#HTTP-JSON)\n',
  )
  .configure({ ref: 'facetFilterMode' })

export type FacetFilterMode = typeof FacetFilterModeSchema.infer

export const JoinCondSchema = type({
  field: type('string').describe('Field to join on'),
  table: type('string').describe('Joined table'),
  'query?': FulltextFilterSchema,
  'type?': 'unknown',
  '+': 'reject',
})
  .describe('Object representing the conditions used to perform the join operation')
  .configure({ ref: 'joinCond' })

export type JoinCond = typeof JoinCondSchema.infer

export const JoinOnSchema = type(
  type(type({ 'right?': JoinCondSchema, '+': 'reject' })).and(
    type({ 'left?': JoinCondSchema, '+': 'reject' }),
  ),
)
  .and(type({ 'operator?': "'eq'", '+': 'reject' }).describe('Defines joined tables'))
  .configure({ ref: 'joinOn' })

export type JoinOn = typeof JoinOnSchema.infer

export const JoinSchema = type({
  type: type("'inner' | 'left'").describe('Type of the join operation'),
  on: type(JoinOnSchema).array().describe('List of objects defining joined tables'),
  'query?': FulltextFilterSchema,
  table: type('string').describe('Basic table of the join operation'),
  '+': 'reject',
})
  .describe('Object representing the join operation between two tables')
  .configure({ ref: 'join' })

export type Join = typeof JoinSchema.infer

export const SearchRequestSchema = type({
  'table?': type('string').describe('The table to perform the search on'),
  'chat?': ChatSchema,
  'query?': SearchQuerySchema,
  'join?': type(JoinSchema)
    .array()
    .describe('Join clause to combine search data from multiple tables'),
  'highlight?': HighlightSchema,
  'limit?': type('number.integer').describe('Maximum number of results to return'),
  'knn?': KnnSchema.describe(
    'K-nearest neighbor search settings. Pass a single `knn` object or an array of objects for multi-vector search.\n',
  ),
  'hybrid?': HybridSchema,
  'facet_filter_mode?': FacetFilterModeSchema,
  'aggs?': type({ '[string]': AggregationSchema }).describe(
    'Defines aggregation settings for grouping results',
  ),
  'expressions?': type({ '[string]': 'string' }).describe(
    'Expressions to calculate additional values for the result. Simpler alternative to `script_fields`; expression names must be lowercase.\n',
  ),
  'script_fields?': type({ '[string]': ScriptFieldSchema }).describe(
    'Named expressions computed at search time. Each value defines an inline script whose result is stored under the field name. For more information see [Expressions](https://manual.manticoresearch.com/Searching/Expressions#script_fields)\n',
  ),
  'max_matches?': type('number.integer').describe(
    'Maximum number of matches allowed in the result',
  ),
  'offset?': type('number.integer').describe('Starting point for pagination of the result'),
  'options?': type({}).describe('Additional search options'),
  'profile?': type('boolean').describe('Enable or disable profiling of the search request'),
  'sort?': type('unknown').describe('Sorting criteria for the search results'),
  '_source?': type('unknown').describe(
    'Specify which fields to include or exclude in the response',
  ),
  'track_scores?': type('boolean').describe(
    'Enable or disable result weight calculation used for sorting',
  ),
})
  .narrow((data) => !type('unknown').allows(data) || type('unknown').allows(data))
  .describe(
    'Request object for search operation. Either `table` (regular search) or `chat` (conversational search) must be provided.\n',
  )
  .configure({ ref: 'searchRequest' })

export type SearchRequest = typeof SearchRequestSchema.infer

export const QueryFilterAlias1Schema = QueryFilterSchema

export type QueryFilterAlias1 = typeof QueryFilterAlias1Schema.infer

export const QueryFilterAlias2Schema = QueryFilterSchema

export type QueryFilterAlias2 = typeof QueryFilterAlias2Schema.infer

export const AutocompleteRequestSchema = type({
  table: type('string').describe('The table to perform the search on'),
  query: type('string').describe('The beginning of the string to autocomplete'),
  'options?': type('unknown').describe(
    'Autocomplete options\n  - layouts: A comma-separated string of keyboard layout codes to validate and check for spell correction. Available options - us, ru, ua, se, pt, no, it, gr, uk, fr, es, dk, de, ch, br, bg, be. By default, all are enabled.\n  - fuzziness: (0,1 or 2) Maximum Levenshtein distance for finding typos. Set to 0 to disable fuzzy matching. Default is 2\n  - prepend: true/false If true, adds an asterisk before the last word for prefix expansion (e.g., *word )\n  - append:  true/false If true, adds an asterisk after the last word for prefix expansion (e.g., word* )\n  - expansion_len: Number of characters to expand in the last word. Default is 10.\n',
  ),
})
  .describe('Object containing the data for performing an autocomplete search.')
  .configure({ ref: 'autocompleteRequest' })

export type AutocompleteRequest = typeof AutocompleteRequestSchema.infer

export const BulkResponseSchema = type({
  'items?': type(type({})).array().describe('List of results'),
  'errors?': type('boolean').describe('Errors occurred during the bulk operation'),
  'error?': type('string').describe('Error message describing an error if such occurred'),
  'current_line?': type('number.integer').describe('Number of the row returned in the response'),
  'skipped_lines?': type('number.integer').describe('Number of rows skipped in the response'),
})
  .describe('Success response for bulk search requests')
  .configure({ ref: 'bulkResponse' })

export type BulkResponse = typeof BulkResponseSchema.infer

export const DeleteDocumentRequestSchema = type({
  table: type('string').describe('Table name'),
  'cluster?': type('string').describe('Cluster name'),
  'id?': DocumentIdSchema.describe('The ID of document for deletion'),
  'query?': type({}).describe('Defines the criteria to match documents for deletion'),
})
  .describe(
    'Payload for delete request.\nDocuments can be deleted either one by one by specifying the document id or by providing a query object.\nFor more information see  [Delete API](https://manual.manticoresearch.com/Deleting_documents)\n',
  )
  .configure({ ref: 'deleteDocumentRequest' })

export type DeleteDocumentRequest = typeof DeleteDocumentRequestSchema.infer

export const DeleteResponseSchema = type({
  'table?': type('string').describe('The name of the table from which the document was deleted'),
  'deleted?': type('number.integer').describe('Number of documents deleted'),
  'id?': DocumentIdSchema.describe(
    'The ID of the deleted document. If multiple documents are deleted, the ID of the first deleted document is returned\n',
  ),
  'found?': type('boolean').describe('Indicates whether any documents to be deleted were found'),
  'result?': type('string').describe("Result of the delete operation, typically 'deleted'"),
})
  .describe('Response object for successful delete request')
  .configure({ ref: 'deleteResponse' })

export type DeleteResponse = typeof DeleteResponseSchema.infer

export const HitsHitsSchema = type({
  '_id?': DocumentIdSchema.describe('The ID of the matched document'),
  '_score?': type('number.integer').describe('The score of the matched document'),
  '_source?': type({}).describe('The source data of the matched document'),
  '_knn_dist?': type('number').describe(
    'The knn distance of the matched document returned for knn queries',
  ),
  'highlight?': type({}).describe('The highlighting-related data of the matched document'),
  'table?': type('string').describe(
    'The table name of the matched document returned for percolate queries',
  ),
  '_type:?': type('string').describe(
    'The type of the matched document returned for percolate queries',
  ),
  'fields?': type({}).describe(
    'The percolate-related fields of the matched document returned for percolate queries',
  ),
  '+': 'delete',
})
  .describe('Search hit representing a matched document')
  .configure({ ref: 'hitsHits' })

export type HitsHits = typeof HitsHitsSchema.infer

export const InsertDocumentRequestSchema = type({
  table: type('string').describe('Name of the table to insert the document into'),
  'cluster?': type('string').describe('Name of the cluster to insert the document into'),
  'id?': DocumentIdSchema.describe('Document ID. If not provided, an ID will be auto-generated\n'),
  doc: type('unknown').describe('Object containing document data\n'),
})
  .describe('Object containing data for inserting a new document into the table\n')
  .configure({ ref: 'insertDocumentRequest' })

export type InsertDocumentRequest = typeof InsertDocumentRequestSchema.infer

export const MatchSchema = type({
  query: 'string',
  'operator?': "'or' | 'and'",
  'boost?': 'number',
})
  .describe('Filter helper object defining a match keyword and match options')
  .configure({ ref: '_match' })

export type Match = typeof MatchSchema.infer

export const MatchAllSchema = type({ _all: "'{}'" })
  .describe("Filter helper object defining the 'match all'' condition")
  .configure({ ref: 'match_all' })

export type MatchAll = typeof MatchAllSchema.infer

export const RangeFilterSchema = type({
  'lt?': type('unknown').describe('<Less than> condition value'),
  'lte?': type('unknown').describe('<Less than or equal> condition value'),
  'gt?': type('unknown').describe('<Greater than> condition value'),
  'gte?': type('unknown').describe('<Greater than or equal> condition value'),
})
  .describe("Filter helper object defining the 'range' condition")
  .configure({ ref: 'rangeFilter' })

export type RangeFilter = typeof RangeFilterSchema.infer

export const ReplaceDocumentRequestSchema = type({
  doc: type('unknown').describe(
    'Object containing the new document data to replace the existing one.',
  ),
})
  .describe('Object containing the document data for replacing an existing document in a table.')
  .configure({ ref: 'replaceDocumentRequest' })

export type ReplaceDocumentRequest = typeof ReplaceDocumentRequestSchema.infer

export const SourceRulesSchema = type({
  'includes?': type('string[]').describe('List of fields to include in the response'),
  'excludes?': type('string[]').describe('List of fields to exclude from the response'),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe('Defines which fields to include or exclude in the response for a search query')
  .configure({ ref: 'sourceRules' })

export type SourceRules = typeof SourceRulesSchema.infer

export const SuccessResponseSchema = type({
  'table?': type('string').describe('Name of the document table'),
  'id?': DocumentIdSchema.describe('ID of the document affected by the request operation'),
  'created?': type('boolean').describe(
    'Indicates whether the document was created as a result of the operation',
  ),
  'result?': type('string').describe(
    "Result of the operation, typically 'created', 'updated', or 'deleted'",
  ),
  'found?': type('boolean').describe('Indicates whether the document was found in the table'),
  'status?': type('number.integer').describe(
    'HTTP status code representing the result of the operation',
  ),
})
  .describe(
    'Response object indicating the success of an operation, such as inserting or updating a document',
  )
  .configure({ ref: 'successResponse' })

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const PercolateRequestSchema = type({
  query: type({
    percolate: type({}).describe('Object representing the document to percolate'),
    '+': 'delete',
  }),
})
  .describe(
    'Object containing the query for percolating documents against stored queries in a percolate table',
  )
  .configure({ ref: 'percolateRequest' })

export type PercolateRequest = typeof PercolateRequestSchema.infer

export const FacetBucketStatusSchema = type("'selected' | 'available' | 'unavailable'")
  .describe(
    'Facet bucket availability marker returned when `facet_filter_mode` is `auto` or `max`. `selected` means the bucket value is already present in a same-facet value filter. `available` means selecting the bucket can produce results. `unavailable` means the bucket exists in the broad max count scope but selecting it would produce no results.\n',
  )
  .configure({ ref: 'facetBucketStatus' })

export type FacetBucketStatus = typeof FacetBucketStatusSchema.infer

export const AggBucketSchema = type({
  'key?': type('unknown').describe('Aggregated bucket value'),
  doc_count: type('number.integer').describe('Number of documents in the bucket'),
  'status?': FacetBucketStatusSchema,
  '+': 'delete',
})
  .describe('Single bucket in an aggregation result')
  .configure({ ref: 'aggBucket' })

export type AggBucket = typeof AggBucketSchema.infer

export const AggBucketsResultSchema = type({
  'buckets?': type('unknown').describe(
    'Bucket list when `keyed` is false (array of bucket objects), or a keyed map of bucket objects when `keyed` is true. Each bucket has `key` and `doc_count`, plus `from`/`to` for `range` and `date_range`, `key_as_string` for `date_histogram`, and an optional `status`. Returned by `terms`, `histogram`, `date_histogram`, `range`, `date_range` and `composite`.\n',
  ),
  'after_key?': type('unknown').describe('Pagination cursor returned by composite aggregations'),
  'value?': type('unknown').describe(
    'Returned by `min`, `max`, `sum`, `avg` and `median_absolute_deviation`. Untyped like `buckets` and `values`, because the JSON type follows the aggregation: an integer one returns an exact integer, which for `sum` or `max` over an int64 attribute can exceed what a double holds exactly, while a float one returns a floating-point number. `value_as_string` carries the exact rendering when the engine sends it.\n',
  ),
  'value_as_string?': type('string').describe(
    'String rendering of `value`, returned alongside it by `median_absolute_deviation`.\n',
  ),
  'values?': type('unknown').describe(
    "Returned by `percentiles` and `percentile_ranks`. Like `buckets`, the shape follows the request's `keyed` flag: an array of `{key, value, value_as_string}` objects when false, a map of requested point to value when true.\n",
  ),
  '+': 'delete',
})
  .describe(
    'One aggregation result. It is either BUCKET-shaped or METRIC-shaped, never both: which one depends on the aggregation that was requested.\n',
  )
  .configure({ ref: 'aggBucketsResult' })

export type AggBucketsResult = typeof AggBucketsResultSchema.infer

export const SearchResponseSchema = type({
  'took?': type('number.integer').describe('Time taken to execute the search'),
  'timed_out?': type('boolean').describe('Indicates whether the search operation timed out'),
  'aggregations?': type({ '[string]': AggBucketsResultSchema }).describe(
    'Aggregated search results, keyed by aggregation name. A bucket aggregation contributes a `buckets` array (or keyed map) of bucket objects; a metric aggregation contributes a `value` or `values` instead. See `aggBucketsResult`.\n',
  ),
  'hits?': type({
    'max_score?': type('number.integer').describe('Maximum score among the matched documents'),
    'total?': type('number.integer').describe('Total number of matched documents'),
    'total_relation?': type('string').describe(
      'Indicates whether the total number of hits is accurate or an estimate',
    ),
    'hits?': type(HitsHitsSchema)
      .array()
      .describe('Array of hit objects, each representing a matched document'),
  }).describe(
    'Object containing the search hits, which represent the documents that matched the query.',
  ),
  'profile?': type({}).describe(
    'Profile information about the search execution, if profiling is enabled',
  ),
  'scroll?': type('string').describe('Scroll token to be used fo pagination'),
  'warning?': type('unknown').describe('Warnings encountered during the search operation'),
  'conversation_uuid?': type('string').describe(
    'Existing or generated conversation id (conversational search)',
  ),
  'user_query?': type('string').describe('Original user query (conversational search)'),
  'search_query?': type('string').describe(
    'Standalone search query used for KNN retrieval (conversational search)',
  ),
  'response?': type('string').describe('LLM answer as generated (conversational search)'),
  'sources?': type('string').describe(
    'JSON string containing retrieved source rows used as LLM context (conversational search).\n',
  ),
})
  .describe(
    'Response object containing search results. For conversational search requests that include a `chat` object, the optional chat fields below are also populated.\nFor conversational search response fields see [Conversational search](https://manual.manticoresearch.com/Searching/Conversational_search#Response)\n',
  )
  .configure({ ref: 'searchResponse' })

export type SearchResponse = typeof SearchResponseSchema.infer

export const ResponseErrorDetailsSchema = type({
  type: type('string').describe('Type or category of the error'),
  'reason?': type('string | null').describe('Detailed explanation of why the error occurred'),
  'table?': type('string | null').describe('The table related to the error, if applicable'),
})
  .describe('Detailed error information returned in case of an error response')
  .configure({ ref: 'responseErrorDetails' })

export type ResponseErrorDetails = typeof ResponseErrorDetailsSchema.infer

export const ResponseErrorTextSchema = type('string')
  .describe('Error message text returned in case of an error')
  .configure({ ref: 'responseErrorText' })

export type ResponseErrorText = typeof ResponseErrorTextSchema.infer

export const ResponseErrorSchema = type(ResponseErrorDetailsSchema)
  .or(ResponseErrorTextSchema)
  .configure({ ref: 'responseError' })

export type ResponseError = typeof ResponseErrorSchema.infer

export const ErrorResponseSchema = type({
  error: ResponseErrorSchema,
  'status?': type('number.integer').describe('HTTP status code of the error response'),
})
  .describe('Error response object containing information about the error and a status code')
  .configure({ ref: 'errorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const SqlRawResponseSchema = type(type({})).array().configure({ ref: 'sqlRawResponse' })

export type SqlRawResponse = typeof SqlRawResponseSchema.infer

export const SqlObjResponseSchema = type({
  hits: type({}),
  'took?': 'number',
  'timed_out?': 'boolean',
  'scroll?': type('string').describe('Scroll token to be used fo pagination'),
}).configure({ ref: 'sqlObjResponse' })

export type SqlObjResponse = typeof SqlObjResponseSchema.infer

export const SqlResponseSchema = type(SqlRawResponseSchema)
  .or(SqlObjResponseSchema)
  .describe('List of responses from executed SQL queries')
  .configure({ ref: 'sqlResponse' })

export type SqlResponse = typeof SqlResponseSchema.infer

export const TokenRequestSchema = type({ '+': 'reject' })
  .describe(
    'Empty request body. Used to create or rotate a bearer token for the authenticated HTTP user.\n',
  )
  .configure({ ref: 'tokenRequest' })

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type('string')
  .describe('Raw bearer token string.\n')
  .configure({ ref: 'tokenResponse' })

export type TokenResponse = typeof TokenResponseSchema.infer

export const UpdateDocumentRequestSchema = type({
  table: type('string').describe('Name of the document table'),
  'cluster?': type('string').describe('Name of the document cluster'),
  doc: type('unknown').describe('Object containing the document fields to update'),
  'id?': DocumentIdSchema.describe('Document ID'),
  'query?': type('unknown')
    .or(QueryFilterSchema)
    .describe('Object defining conditions to perform the updates'),
})
  .describe('Payload for updating a document or multiple documents in a table')
  .configure({ ref: 'updateDocumentRequest' })

export type UpdateDocumentRequest = typeof UpdateDocumentRequestSchema.infer

export const UpdateResponseSchema = type({
  'table?': type('string').describe('Name of the document table'),
  'updated?': type('number.integer').describe('Number of documents updated'),
  'id?': DocumentIdSchema.describe('Document ID'),
  'result?': type('string').describe("Result of the update operation, typically 'updated'"),
})
  .describe('Success response returned after updating one or more documents')
  .configure({ ref: 'updateResponse' })

export type UpdateResponse = typeof UpdateResponseSchema.infer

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

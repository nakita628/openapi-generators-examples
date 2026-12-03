import { Elysia } from 'elysia'
import {
  AddsSchema,
  BucketSchema,
  BucketInfoSchema,
  BucketListSchema,
  DeletesSchema,
  DocumentServiceExceptionSchema,
  DocumentServiceWarningSchema,
  DocumentServiceWarningsSchema,
  DoubleSchema,
  ExprsSchema,
  FacetsSchema,
  FieldStatsSchema,
  FieldValueSchema,
  FieldsSchema,
  HighlightsSchema,
  HitSchema,
  HitListSchema,
  HitsSchema,
  LongSchema,
  SearchExceptionSchema,
  SearchResponseSchema,
  SearchStatusSchema,
  StatsSchema,
  StringSchema,
  SuggestModelSchema,
  SuggestResponseSchema,
  SuggestStatusSchema,
  SuggestionMatchSchema,
  SuggestionsSchema,
  UploadDocumentsResponseSchema,
} from '../../components/schemas'
import { _20130101Model } from './model'

export const _20130101 = new Elysia()
  .model({
    Adds: AddsSchema,
    Bucket: BucketSchema,
    BucketInfo: BucketInfoSchema,
    BucketList: BucketListSchema,
    Deletes: DeletesSchema,
    DocumentServiceException: DocumentServiceExceptionSchema,
    DocumentServiceWarning: DocumentServiceWarningSchema,
    DocumentServiceWarnings: DocumentServiceWarningsSchema,
    Double: DoubleSchema,
    Exprs: ExprsSchema,
    Facets: FacetsSchema,
    FieldStats: FieldStatsSchema,
    FieldValue: FieldValueSchema,
    Fields: FieldsSchema,
    Highlights: HighlightsSchema,
    Hit: HitSchema,
    HitList: HitListSchema,
    Hits: HitsSchema,
    Long: LongSchema,
    SearchException: SearchExceptionSchema,
    SearchResponse: SearchResponseSchema,
    SearchStatus: SearchStatusSchema,
    Stats: StatsSchema,
    String: StringSchema,
    SuggestModel: SuggestModelSchema,
    SuggestResponse: SuggestResponseSchema,
    SuggestStatus: SuggestStatusSchema,
    SuggestionMatch: SuggestionMatchSchema,
    Suggestions: SuggestionsSchema,
    UploadDocumentsResponse: UploadDocumentsResponseSchema,
  })
  .get('/2013-01-01/search#format=sdk&pretty=true&q', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20130101Model.SearchQuery,
    headers: _20130101Model.SearchHeaders,
    response: { 200: 'SearchResponse', 480: 'SearchException' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a list of documents that match the specified search criteria. How you specify the search criteria depends on which query parser you use. Amazon CloudSearch supports four query parsers:</p> <ul> <li><code>simple</code>: search all <code>text</code> and <code>text-array</code> fields for the specified string. Search for phrases, individual terms, and prefixes. </li> <li><code>structured</code>: search specific fields, construct compound queries using Boolean operators, and use advanced features such as term boosting and proximity searching.</li> <li><code>lucene</code>: specify search criteria using the Apache Lucene query parser syntax.</li> <li><code>dismax</code>: specify search criteria using the simplified subset of the Apache Lucene query parser syntax defined by the DisMax query parser.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/searching.html">Searching Your Data</a> in the <i>Amazon CloudSearch Developer Guide</i>.</p> <p>The endpoint for submitting <code>Search</code> requests is domain-specific. You submit search requests to a domain\'s search endpoint. To get the search endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p>',
      operationId: 'Search',
    },
  })
  .get('/2013-01-01/suggest#format=sdk&pretty=true&q&suggester', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _20130101Model.SuggestQuery,
    headers: _20130101Model.SuggestHeaders,
    response: { 200: 'SuggestResponse', 480: 'SearchException' },
    detail: {
      tags: [],
      description:
        '<p>Retrieves autocomplete suggestions for a partial query string. You can use suggestions enable you to display likely matches before users finish typing. In Amazon CloudSearch, suggestions are based on the contents of a particular text field. When you request suggestions, Amazon CloudSearch finds all of the documents whose values in the suggester field start with the specified query string. The beginning of the field must match the query string to be considered a match. </p> <p>For more information about configuring suggesters and retrieving suggestions, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html">Getting Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>. </p> <p>The endpoint for submitting <code>Suggest</code> requests is domain-specific. You submit suggest requests to a domain\'s search endpoint. To get the search endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p>',
      operationId: 'Suggest',
    },
  })
  .post('/2013-01-01/documents/batch#format=sdk&Content-Type', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: _20130101Model.UploadDocumentsQuery,
    headers: _20130101Model.UploadDocumentsHeaders,
    body: _20130101Model.UploadDocumentsBody,
    response: { 200: 'UploadDocumentsResponse', 480: 'DocumentServiceException' },
    detail: {
      tags: [],
      description:
        '<p>Posts a batch of documents to a search domain for indexing. A document batch is a collection of add and delete operations that represent the documents you want to add, update, or delete from your domain. Batches can be described in either JSON or XML. Each item that you want Amazon CloudSearch to return as a search result (such as a product) is represented as a document. Every document has a unique ID and one or more fields that contain the data that you want to search and return in results. Individual documents cannot contain more than 1 MB of data. The entire batch cannot exceed 5 MB. To get the best possible upload performance, group add and delete operations in batches that are close the 5 MB limit. Submitting a large volume of single-document batches can overload a domain\'s document service. </p> <p>The endpoint for submitting <code>UploadDocuments</code> requests is domain-specific. To get the document endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p> <p>For more information about formatting your data for Amazon CloudSearch, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/preparing-data.html">Preparing Your Data</a> in the <i>Amazon CloudSearch Developer Guide</i>. For more information about uploading data for indexing, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/uploading-data.html">Uploading Data</a> in the <i>Amazon CloudSearch Developer Guide</i>. </p>',
      operationId: 'UploadDocuments',
    },
  })

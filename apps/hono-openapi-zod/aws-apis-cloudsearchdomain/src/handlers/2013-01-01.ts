import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SearchResponseSchema,
  SearchExceptionSchema,
  SuggestResponseSchema,
  UploadDocumentsResponseSchema,
  DocumentServiceExceptionSchema,
} from '../components'

export const _20130101Handler = new Hono()
  .get(
    '/2013-01-01/search#format=sdk&pretty=true&q',
    describeRoute({
      operationId: 'Search',
      description:
        '<p>Retrieves a list of documents that match the specified search criteria. How you specify the search criteria depends on which query parser you use. Amazon CloudSearch supports four query parsers:</p> <ul> <li><code>simple</code>: search all <code>text</code> and <code>text-array</code> fields for the specified string. Search for phrases, individual terms, and prefixes. </li> <li><code>structured</code>: search specific fields, construct compound queries using Boolean operators, and use advanced features such as term boosting and proximity searching.</li> <li><code>lucene</code>: specify search criteria using the Apache Lucene query parser syntax.</li> <li><code>dismax</code>: specify search criteria using the simplified subset of the Apache Lucene query parser syntax defined by the DisMax query parser.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/searching.html">Searching Your Data</a> in the <i>Amazon CloudSearch Developer Guide</i>.</p> <p>The endpoint for submitting <code>Search</code> requests is domain-specific. You submit search requests to a domain\'s search endpoint. To get the search endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
        },
        '480': {
          description: 'SearchException',
          content: { 'application/json': { schema: resolver(SearchExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        facet: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        highlight: z.string().exactOptional(),
        partial: z.stringbool().exactOptional(),
        q: z.string(),
        'q.options': z.string().exactOptional(),
        'q.parser': z.enum(['simple', 'structured', 'lucene', 'dismax']).exactOptional(),
        return: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stats: z.string().exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester',
    describeRoute({
      operationId: 'Suggest',
      description:
        '<p>Retrieves autocomplete suggestions for a partial query string. You can use suggestions enable you to display likely matches before users finish typing. In Amazon CloudSearch, suggestions are based on the contents of a particular text field. When you request suggestions, Amazon CloudSearch finds all of the documents whose values in the suggester field start with the specified query string. The beginning of the field must match the query string to be considered a match. </p> <p>For more information about configuring suggesters and retrieving suggestions, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/getting-suggestions.html">Getting Suggestions</a> in the <i>Amazon CloudSearch Developer Guide</i>. </p> <p>The endpoint for submitting <code>Suggest</code> requests is domain-specific. You submit suggest requests to a domain\'s search endpoint. To get the search endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SuggestResponseSchema) } },
        },
        '480': {
          description: 'SearchException',
          content: { 'application/json': { schema: resolver(SearchExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        q: z.string(),
        suggester: z.string(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2013-01-01/documents/batch#format=sdk&Content-Type',
    describeRoute({
      operationId: 'UploadDocuments',
      description:
        '<p>Posts a batch of documents to a search domain for indexing. A document batch is a collection of add and delete operations that represent the documents you want to add, update, or delete from your domain. Batches can be described in either JSON or XML. Each item that you want Amazon CloudSearch to return as a search result (such as a product) is represented as a document. Every document has a unique ID and one or more fields that contain the data that you want to search and return in results. Individual documents cannot contain more than 1 MB of data. The entire batch cannot exceed 5 MB. To get the best possible upload performance, group add and delete operations in batches that are close the 5 MB limit. Submitting a large volume of single-document batches can overload a domain\'s document service. </p> <p>The endpoint for submitting <code>UploadDocuments</code> requests is domain-specific. To get the document endpoint for your domain, use the Amazon CloudSearch configuration service <code>DescribeDomains</code> action. A domain\'s endpoints are also displayed on the domain dashboard in the Amazon CloudSearch console. </p> <p>For more information about formatting your data for Amazon CloudSearch, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/preparing-data.html">Preparing Your Data</a> in the <i>Amazon CloudSearch Developer Guide</i>. For more information about uploading data for indexing, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/uploading-data.html">Uploading Data</a> in the <i>Amazon CloudSearch Developer Guide</i>. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UploadDocumentsResponseSchema) } },
        },
        '480': {
          description: 'DocumentServiceException',
          content: { 'application/json': { schema: resolver(DocumentServiceExceptionSchema) } },
        },
      },
    }),
    validator('query', z.object({ format: z.literal('sdk') })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'content-type': z.enum(['application/json', 'application/xml']),
      }),
    ),
    validator(
      'json',
      z.object({
        documents: z
          .string()
          .meta({ description: 'A batch of documents formatted in JSON or HTML.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

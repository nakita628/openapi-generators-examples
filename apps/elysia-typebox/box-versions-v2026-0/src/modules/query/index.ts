import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  QueryAncestorReferenceSchema,
  QueryOrderBySchema,
  QueryRequestBodySchema,
  QueryResultEntrySchema,
  QueryResultsSchema,
} from '../../components/schemas'
import { QueryModel } from './model'

export const query = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    QueryAncestorReference: QueryAncestorReferenceSchema,
    QueryOrderBy: QueryOrderBySchema,
    QueryRequestBody: QueryRequestBodySchema,
    QueryResultEntry: QueryResultEntrySchema,
    QueryResults: QueryResultsSchema,
  })
  .post('/query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueryModel.postQueryV20260Headers,
    body: 'QueryRequestBody',
    response: {
      200: 'QueryResults',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      500: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Query'],
      summary: 'Box Query',
      description:
        'Runs a query to discover Box items using a logical predicate, similar to a SQL\nWHERE clause. The predicate can filter across multiple metadata templates and\nitem fields in a single request. Results can be sorted, paginated with markers,\nand shaped with fields so each entry includes additional item or metadata\nattributes.\n\nThis is the item-retrieval endpoint in the Query API (version 2026.0). Unlike\nthe [Metadata Query API](https://developer.box.com/reference/post-metadata-queries-execute-read),\nit is not limited to a single metadata template or to files and folders. For\ntotals and grouped metrics over the same predicates, use\n[Query Insights](https://developer.box.com/reference/v2026.0/post-query-insights)\ninstead of paging through every matching item.\n\nFor predicate syntax, parameters, examples, pagination behavior, and error\ncodes, see the\n[Box Query guide](https://developer.box.com/guides/query/box-query). For shared\nresponse schemas, including Query results and result entries, see\n[Query resources](https://developer.box.com/reference/v2026.0/query-resources).',
      operationId: 'post_query_v2026.0',
    },
  })

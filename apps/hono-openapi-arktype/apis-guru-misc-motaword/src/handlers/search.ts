import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AsyncOperationStatusSchema, SearchEverywhereResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      description:
        'Search through everything in your account, from projects to documents, from source strings to translations...',
      operationId: 'searchEverywhere',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchEverywhereResultSchema) } },
          description: 'Search result for multiple entities and paging',
        },
      },
      summary: 'Search everything in your account',
      tags: ['Search'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'include[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'projects' | 'documents' | 'strings'").array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/documents/reindex',
    describeRoute({
      operationId: 'reindexDocuments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AsyncOperationStatusSchema) } },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Reindex for search all of the client source and translation documents.',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/documents/reindex/status',
    describeRoute({
      operationId: 'checkDocumentsReindex',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AsyncOperationStatusSchema) } },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check reindex status of the client source and translation documents.',
      tags: ['Search'],
    }),
    validator('query', type({ async_request_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

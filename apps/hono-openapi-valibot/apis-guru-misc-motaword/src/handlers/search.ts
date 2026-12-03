import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        query: v.string(),
        'include[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['projects', 'documents', 'strings'])),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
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
    validator('query', v.object({ async_request_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema, SqlResponseSchema } from '../components'

export const sqlHandler = new Hono().post(
  '/sql',
  describeRoute({
    summary: 'Perform SQL requests',
    description:
      'Run a query in SQL format.\nExpects a query string passed through `body` parameter and optional `raw_response` parameter that defines a format of response.\n`raw_response` can be set to `False` for Select queries only, e.g., `SELECT * FROM mytable`\nThe query string must stay as it is, no URL encoding is needed.\nThe response object depends on the query executed. In select mode the response has same format as `/search` operation.\n',
    operationId: 'sql',
    tags: ['Utils'],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/Connecting_to_the_server/HTTP#sql-api',
    },
    responses: {
      '200': {
        description:
          'In case of SELECT-only in mode none the response schema is the same as of `search`.\nIn case of `mode=raw` or `raw_response=true` the response depends on the query executed.\n',
        content: { 'application/json': { schema: resolver(SqlResponseSchema) } },
      },
      default: {
        description: 'error',
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
      },
    },
  }),
  validator('query', z.object({ raw_response: z.stringbool().default(true).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

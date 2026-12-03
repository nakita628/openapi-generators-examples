import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    describeRoute({
      deprecated: false,
      operationId: 'GetAppStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: '',
        },
      },
      summary: 'Get-App-Stats',
      tags: ['Health'],
    }),
    validator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/db',
    describeRoute({
      deprecated: false,
      operationId: 'GetDbStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.object({})) },
            'text/plain': { schema: resolver(v.string()) },
          },
          description: '',
        },
      },
      summary: 'Get-DB-Stats',
      tags: ['Health'],
    }),
    validator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )

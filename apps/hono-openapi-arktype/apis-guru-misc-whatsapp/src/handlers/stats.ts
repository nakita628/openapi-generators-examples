import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    describeRoute({
      deprecated: false,
      operationId: 'GetAppStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({})) },
            'text/plain': { schema: resolver(type('string')) },
          },
          description: '',
        },
      },
      summary: 'Get-App-Stats',
      tags: ['Health'],
    }),
    validator('query', type({ 'format?': 'string' })),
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
            'application/json': { schema: resolver(type({})) },
            'text/plain': { schema: resolver(type('string')) },
          },
          description: '',
        },
      },
      summary: 'Get-DB-Stats',
      tags: ['Health'],
    }),
    validator('query', type({ 'format?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

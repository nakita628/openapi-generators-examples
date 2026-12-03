import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    describeRoute({
      deprecated: false,
      operationId: 'GetAppStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.object({})) },
            'text/plain': { schema: resolver(z.string()) },
          },
          description: '',
        },
      },
      summary: 'Get-App-Stats',
      tags: ['Health'],
    }),
    validator('query', z.object({ format: z.string().exactOptional() })),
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
            'application/json': { schema: resolver(z.object({})) },
            'text/plain': { schema: resolver(z.string()) },
          },
          description: '',
        },
      },
      summary: 'Get-DB-Stats',
      tags: ['Health'],
    }),
    validator('query', z.object({ format: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

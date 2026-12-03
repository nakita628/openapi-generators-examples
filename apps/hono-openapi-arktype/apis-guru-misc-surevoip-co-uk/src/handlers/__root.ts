import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ 'status?': "'OK'" })) },
          'text/xml': {
            schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
          },
        },
        description: 'Return Status OK and/or resource list',
      },
    },
    summary: 'List global resources',
    tags: ['global'],
  }),
  validator(
    'query',
    type({
      'hypermedia?': "'yes' | 'no'",
      'content-type?': "'application/json' | 'text/html' | 'text/xml' | 'application/xml'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

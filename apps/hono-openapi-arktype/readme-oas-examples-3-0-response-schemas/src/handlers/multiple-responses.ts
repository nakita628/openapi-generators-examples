import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const multipleResponsesHandler = new Hono().get(
  '/multiple-responses/object',
  describeRoute({
    summary: 'Object',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(type({ 'hello?': 'string', 'there?': 'string' })),
          },
        },
      },
      '400': {
        description: 'A 400 error response',
        content: {
          'application/json': { schema: resolver(type({ 'obi?': 'string', 'wan?': 'string' })) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

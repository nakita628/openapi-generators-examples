import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  describeRoute({
    description: 'Echos the input parameters back in the response',
    operationId: 'echo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ 'echo?': type({ '_content?': 'string' }) })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', type({ api_key: 'string', 'echo?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

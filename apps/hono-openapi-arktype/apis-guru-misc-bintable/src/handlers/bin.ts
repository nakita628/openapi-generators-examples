import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResponseItemSchema } from '../components'

export const binHandler = new Hono().get(
  '/:bin',
  describeRoute({
    description:
      'By passing in the appropriate BIN, you can lookup for\ncard meta data in bintable.com API\n',
    operationId: 'binLookup',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(ResponseItemSchema).array()) } },
        description: 'BIN data response',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Lookup for bin',
    tags: ['Lookup'],
  }),
  validator('param', type({ bin: 'string' })),
  validator('query', type({ api_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

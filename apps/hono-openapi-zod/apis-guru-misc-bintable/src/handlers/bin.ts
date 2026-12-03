import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResponseItemSchema } from '../components'

export const binHandler = new Hono().get(
  '/:bin',
  describeRoute({
    description:
      'By passing in the appropriate BIN, you can lookup for\ncard meta data in bintable.com API\n',
    operationId: 'binLookup',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ResponseItemSchema)) } },
        description: 'BIN data response',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Lookup for bin',
    tags: ['Lookup'],
  }),
  validator('param', z.object({ bin: z.string() })),
  validator('query', z.object({ api_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

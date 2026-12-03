import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResponseItemSchema } from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(type(ResponseItemSchema).array()) } },
        description: 'Balance reponse',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Check Balance',
    tags: ['Balance'],
  }),
  validator('query', type({ api_key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

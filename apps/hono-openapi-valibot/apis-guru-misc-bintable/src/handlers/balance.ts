import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResponseItemSchema } from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(v.array(ResponseItemSchema)) } },
        description: 'Balance reponse',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Check Balance',
    tags: ['Balance'],
  }),
  validator('query', v.object({ api_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

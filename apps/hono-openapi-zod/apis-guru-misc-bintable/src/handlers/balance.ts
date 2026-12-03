import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResponseItemSchema } from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(z.array(ResponseItemSchema)) } },
        description: 'Balance reponse',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Check Balance',
    tags: ['Balance'],
  }),
  validator('query', z.object({ api_key: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResponseItemSchema } from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    description: 'Get Account balance and expiry',
    operationId: 'balanceLookup',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ResponseItemSchema))) },
        },
        description: 'Balance reponse',
      },
      '401': { description: 'Your balance is exhausted,or package expired' },
      '403': { description: 'Invalid API Key' },
      '422': { description: 'API key is missing' },
    },
    summary: 'Check Balance',
    tags: ['Balance'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

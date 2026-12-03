import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetExchangeRateSchema, GetExchangeRateRequestSchema } from '../components'

export const getExchangeRateHandler = new Hono().post(
  '/getExchangeRate',
  describeRoute({
    deprecated: false,
    description: 'Returns the current Ethereum price in Euro or US Dollar.',
    operationId: 'getExchangeRate',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { currency: 'eur', ok: true, rate: 321.2 },
            schema: resolver(GetExchangeRateSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getExchangeRate',
    tags: ['Info Requests'],
  }),
  validator('header', type({ authorization: 'string' })),
  validator('json', GetExchangeRateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

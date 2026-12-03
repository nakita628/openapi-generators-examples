import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetGasPriceSchema } from '../components'

export const getGasPriceHandler = new Hono().post(
  '/getGasPrice',
  describeRoute({
    deprecated: false,
    description: 'Returns the current gas price in GWEI.',
    operationId: 'getGasPrice',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { gasprice: 70, ok: true },
            schema: resolver(GetGasPriceSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getGasPrice',
    tags: ['Info Requests'],
  }),
  validator('header', type({ 'content-type': 'string', authorization: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

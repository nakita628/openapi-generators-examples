import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErgoPayResponseSchema } from '../components'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ErgoPayResponseSchema) } }, description: 'OK' },
      '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
    },
    tags: ['babel-fee-new-offer-controller'],
  }),
  validator('param', v.object({ address: v.string() })),
  validator(
    'query',
    v.object({
      tokenId: v.string(),
      ergAmount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tokenAmount: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

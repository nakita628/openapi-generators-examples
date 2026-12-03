import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErgoPayResponseSchema } from '../components'

export const createbabelHandler = new Hono().get(
  '/createbabel/:address',
  describeRoute({
    operationId: 'ergoPayCreateBabelBox',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ErgoPayResponseSchema) } }, description: 'OK' },
      '400': {
        content: { '*/*': { schema: resolver(type('string')) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(type('string')) } },
        description: 'Unauthorized',
      },
      '404': { content: { '*/*': { schema: resolver(type('string')) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(type('string')) } }, description: 'Conflict' },
    },
    tags: ['babel-fee-new-offer-controller'],
  }),
  validator('param', type({ address: 'string' })),
  validator(
    'query',
    type({
      tokenId: 'string',
      ergAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tokenAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

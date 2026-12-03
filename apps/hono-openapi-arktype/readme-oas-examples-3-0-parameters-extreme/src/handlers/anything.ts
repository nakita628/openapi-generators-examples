import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything/all-param-types/:id/:id2',
  describeRoute({
    summary: 'Utilizes all available parameter types.',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'param',
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      id2: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  validator('query', type({ 'queryParam?': 'string', 'queryParam2?': 'string' })),
  validator('header', type({ 'x-header-value?': 'string', 'x-header-data?': 'string' })),
  validator(
    'cookie',
    type({
      'cookieString?': 'string',
      'cookieInt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)

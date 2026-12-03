import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MappedSSLPSchema } from '../components'

export const sslpsHandler = new Hono().get(
  '/sslps/mapped/:chr/:start/:stop/:mapKey',
  describeRoute({
    operationId: 'getMappedSSLPByPositionUsingGET',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(type(MappedSSLPSchema).array()) } },
        description: 'OK',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
    },
    summary: 'Returns a list SSLP for given position and assembly map',
    tags: ['SSLP'],
  }),
  validator(
    'param',
    type({
      chr: 'string',
      start: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      stop: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      mapKey: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

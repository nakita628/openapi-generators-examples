import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TotalSchema } from '../components'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    describeRoute({
      description: 'increment a statistics field',
      responses: { default: { description: 'OK' } },
      summary: 'Increments a statistics field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', type({ field: 'string' })),
    validator(
      'query',
      type({
        appId: 'string',
        'userId?': 'string',
        'value?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'date?': type('string')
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
  .get(
    '/stats/series/:period/:fields',
    describeRoute({
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(type(type(type({})).array()).array()) } },
          description: 'OK',
        },
      },
      summary: 'Return a timeseries for a particular field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', type({ period: "'day' | 'month'", fields: 'string' })),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    describeRoute({
      responses: {
        default: { content: { '*/*': { schema: resolver(TotalSchema) } }, description: 'OK' },
      },
      summary: 'Returns the total number of events for a particular field.',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'query',
      type({
        fields: 'string',
        'query?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end?': type('string')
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

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  describeRoute({
    deprecated: false,
    operationId: 'ClickStream_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
          'text/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
    tags: ['ClickStream'],
  }),
  validator(
    'query',
    type({
      'group?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'datapoint?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'conversion?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': "'' | 'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

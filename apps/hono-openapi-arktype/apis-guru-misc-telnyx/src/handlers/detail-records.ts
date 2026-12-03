import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DetailRecordsSearchResponseSchema } from '../components'

export const detailRecordsHandler = new Hono().get(
  '/detail_records',
  describeRoute({
    description: 'Search for any detail record across the Telnyx Platform',
    operationId: 'DetailRecordsSearch',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DetailRecordsSearchResponseSchema) } },
        description: 'Successful',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Search detail records',
    tags: ['Detail Records'],
  }),
  validator(
    'query',
    type({
      'filter[record_type]': 'string',
      'filter[date_range]?': 'string',
      'filter?': 'unknown',
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiCoreDtoClickStreamHitListPageSchema } from '../components'

export const hitsHandler = new Hono().get(
  '/hits',
  describeRoute({
    deprecated: false,
    operationId: 'Hits_GetHits',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ApiCoreDtoClickStreamHitListPageSchema) },
          'text/json': { schema: resolver(ApiCoreDtoClickStreamHitListPageSchema) },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the list of events related to this account.',
    tags: ['Hits'],
  }),
  validator(
    'query',
    type({
      timeframe:
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': 'string',
      'fromDay?': 'string',
      'toDay?': 'string',
      'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

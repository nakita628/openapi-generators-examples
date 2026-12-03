import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      timeframe: v.picklist([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      offset: v.optional(v.string()),
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

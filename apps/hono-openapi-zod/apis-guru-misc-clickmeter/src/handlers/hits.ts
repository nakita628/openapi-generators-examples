import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      timeframe: z.enum([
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

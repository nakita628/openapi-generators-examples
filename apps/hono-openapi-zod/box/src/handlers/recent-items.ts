import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, RecentItemsSchema } from '../components'

export const recentItemsHandler = new Hono().get(
  '/recent_items',
  describeRoute({
    operationId: 'get_recent_items',
    summary: 'List recently accessed items',
    description:
      'Returns information about the recent items accessed\nby a user, either in the last 90 days or up to the last\n1000 items accessed.',
    responses: {
      '200': {
        description: 'Returns a list recent items access by a user.',
        content: { 'application/json': { schema: resolver(RecentItemsSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Recent items'],
  }),
  validator(
    'query',
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

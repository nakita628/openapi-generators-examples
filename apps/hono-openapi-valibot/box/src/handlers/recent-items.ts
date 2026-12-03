import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        marker: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

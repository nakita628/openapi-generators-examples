import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { TimeZoneSchema } from '../components'

export const timeZonesHandler = new Hono().get(
  '/time_zones',
  describeRoute({
    description: 'Lists time zones.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(TimeZoneSchema).array()) } },
        description: 'Success',
      },
    },
    summary: 'List time zones',
    tags: ['Time Zones'],
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { TimeZoneSchema } from '../components'

export const timeZonesHandler = new Hono().get(
  '/time_zones',
  describeRoute({
    description: 'Lists time zones.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(TimeZoneSchema)) } },
        description: 'Success',
      },
    },
    summary: 'List time zones',
    tags: ['Time Zones'],
  }),
  (c) => { throw new Error('Not implemented') },
)

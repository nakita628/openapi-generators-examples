import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const schedulesHandler = new Hono().post(
  '/schedules/preview',
  describeRoute({
    summary: 'preview schedule',
    operationId: 'previewSchedule',
    tags: ['schedule'],
    responses: {
      '200': {
        description: 'List of 5 estimated upcoming execution events (in UTC)',
        content: {
          'application/json': { schema: resolver(z.array(z.iso.datetime({ offset: true }))) },
        },
      },
    },
  }),
  validator(
    'json',
    z.object({
      schedule: z.string(),
      timezone: z.string(),
      cron_version: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

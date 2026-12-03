import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SchedulesSchema } from '../components'

export const schedulesHandler = new Hono().get(
  '/schedules',
  describeRoute({
    tags: ['schedules'],
    operationId: 'getSchedules',
    responses: {
      '200': {
        description: 'Returns weekly schedule',
        content: { 'application/json': { schema: resolver(SchedulesSchema) } },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    z.object({
      filter: z
        .enum([
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday',
          'unknown',
          'other',
        ])
        .exactOptional(),
      kids: z.enum(['true', 'false']).exactOptional(),
      sfw: z.enum(['true', 'false']).exactOptional(),
      unapproved: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

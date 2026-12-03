import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ExternalCalendarMeetingEventCreateRequestSchema,
  ExternalMeetingBookingSchema,
} from '../components'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    sValidator('query', z.object({ organizerUserId: z.string().meta({ examples: [null] }) })),
    sValidator('json', ExternalCalendarMeetingEventCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        organizerUserId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .enum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scheduler/2026-09/meetings/meeting-links/book',
    sValidator('json', ExternalMeetingBookingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/:slug',
    sValidator('param', z.object({ slug: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        timezone: z.string().meta({ examples: [null] }),
        monthOffset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    sValidator('param', z.object({ slug: z.string().meta({ examples: [null] }) })),
    sValidator('query', z.object({ timezone: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )

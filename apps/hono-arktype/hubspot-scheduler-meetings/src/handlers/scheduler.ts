import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ExternalCalendarMeetingEventCreateRequestSchema,
  ExternalMeetingBookingSchema,
} from '../components'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    sValidator('query', type({ organizerUserId: 'string' })),
    sValidator('json', ExternalCalendarMeetingEventCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'name?': 'string',
        'organizerUserId?': 'string',
        'type?': "'GROUP_CALENDAR' | 'PERSONAL_LINK' | 'ROUND_ROBIN_CALENDAR'",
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
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'query',
      type({
        timezone: 'string',
        'monthOffset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('query', type({ timezone: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

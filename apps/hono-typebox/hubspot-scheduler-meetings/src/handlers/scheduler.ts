import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ExternalCalendarMeetingEventCreateRequestSchema,
  ExternalMeetingBookingSchema,
} from '../components'

export const schedulerHandler = new Hono()
  .post(
    '/scheduler/2026-09/meetings/calendar',
    tbValidator('query', Type.Object({ organizerUserId: Type.String({ examples: [null] }) })),
    tbValidator('json', ExternalCalendarMeetingEventCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(Type.String({ examples: [null] })),
        organizerUserId: Type.Optional(Type.String({ examples: [null] })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('GROUP_CALENDAR'),
              Type.Literal('PERSONAL_LINK'),
              Type.Literal('ROUND_ROBIN_CALENDAR'),
            ],
            { examples: [null] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scheduler/2026-09/meetings/meeting-links/book',
    tbValidator('json', ExternalMeetingBookingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/availability-page/:slug',
    tbValidator('param', Type.Object({ slug: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        timezone: Type.String({ examples: [null] }),
        monthOffset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scheduler/2026-09/meetings/meeting-links/book/:slug',
    tbValidator('param', Type.Object({ slug: Type.String({ examples: [null] }) })),
    tbValidator('query', Type.Object({ timezone: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )

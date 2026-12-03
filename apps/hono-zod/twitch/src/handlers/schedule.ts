import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateChannelStreamScheduleSegmentBodySchema,
  UpdateChannelStreamScheduleSegmentBodySchema,
} from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        utc_offset: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/icalendar',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/settings',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        is_vacation_enabled: z.stringbool().exactOptional(),
        vacation_start_time: z.iso.datetime({ offset: true }).exactOptional(),
        vacation_end_time: z.iso.datetime({ offset: true }).exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule/segment',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', CreateChannelStreamScheduleSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/segment',
    sValidator('query', z.object({ broadcaster_id: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schedule/segment',
    sValidator('query', z.object({ broadcaster_id: z.string(), id: z.string() })),
    sValidator('json', UpdateChannelStreamScheduleSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )

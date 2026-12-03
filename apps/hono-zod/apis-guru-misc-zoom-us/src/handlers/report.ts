import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportHandler = new Hono()
  .get(
    '/report/activities',
    sValidator(
      'query',
      z.object({
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/cloud_recording',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/daily',
    sValidator(
      'query',
      z.object({
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId',
    sValidator('param', z.object({ meetingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId/participants',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId/polls',
    sValidator('param', z.object({ meetingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/operationlogs',
    sValidator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        category_type: z
          .enum([
            'all',
            'user',
            'user_settings',
            'account',
            'billing',
            'im',
            'recording',
            'phone_contacts',
            'webinar',
            'sub_account',
            'role',
            'zoom_rooms',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/telephone',
    sValidator(
      'query',
      z.object({
        type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(1), z.literal(3)]),
          )
          .exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/users',
    sValidator(
      'query',
      z.object({
        type: z.enum(['active', 'inactive']).exactOptional(),
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/users/:userId/meetings',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        from: z.iso.date(),
        to: z.iso.date(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        type: z.enum(['past', 'pastOne']).default('past').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/participants',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        include_fields: z.literal('registrant_id').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/polls',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/qa',
    sValidator('param', z.object({ webinarId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

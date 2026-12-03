import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metricsHandler = new Hono()
  .get(
    '/metrics/client/feedback',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/client/feedback/:feedbackId',
    sValidator('param', z.object({ feedbackId: z.string() })),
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
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/client/satisfaction',
    sValidator(
      'query',
      z.object({ from: z.iso.date().exactOptional(), to: z.iso.date().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/crc',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/im',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/issues/zoomrooms',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/issues/zoomrooms/:zoomroomId',
    sValidator('param', z.object({ zoomroomId: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings',
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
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
        include_fields: z.literal('tracking_fields').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({ type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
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
    '/metrics/meetings/:meetingId/participants/qos',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(10),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/satisfaction',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        next_page_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/sharing',
    sValidator('param', z.object({ meetingId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/meetings/:meetingId/participants/:participantId/qos',
    sValidator('param', z.object({ meetingId: z.string(), participantId: z.string() })),
    sValidator(
      'query',
      z.object({ type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars',
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({ type: z.enum(['past', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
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
    '/metrics/webinars/:webinarId/participants/qos',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(10),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/satisfaction',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'pastOne', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/sharing',
    sValidator('param', z.object({ webinarId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['past', 'live']).default('live').exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/webinars/:webinarId/participants/:participantId/qos',
    sValidator('param', z.object({ webinarId: z.string(), participantId: z.string() })),
    sValidator(
      'query',
      z.object({ type: z.enum(['past', 'live']).default('live').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/zoomrooms',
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
    '/metrics/zoomrooms/issues',
    sValidator('query', z.object({ from: z.iso.date(), to: z.iso.date() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/zoomrooms/:zoomroomId',
    sValidator('param', z.object({ zoomroomId: z.string() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

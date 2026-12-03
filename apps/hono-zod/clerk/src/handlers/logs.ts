import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        subject: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['user_2abcDEF'] })
          .exactOptional(),
        identifier: z
          .string()
          .meta({ examples: ['ana@example.com'] })
          .exactOptional(),
        trace_id: z
          .string()
          .regex(/^[0-9a-f]{32}$/)
          .meta({ examples: ['1234567890abcdef1234567890abcdef'] })
          .exactOptional(),
        type: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        session_id: z
          .string()
          .meta({ examples: ['sess_2abcDEF'] })
          .exactOptional(),
        impersonator_user_id: z.string().exactOptional(),
        ip_address: z.string().exactOptional(),
        payload_filter: z.record(z.string(), z.string()).exactOptional(),
        payload_fields: z.string().exactOptional(),
        filter_match: z.enum(['all', 'any']).default('all').exactOptional(),
        event_time_after: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1705315800000] })
          .exactOptional(),
        event_time_before: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1705319400000] })
          .exactOptional(),
        end_user_facing_only: z.stringbool().exactOptional(),
        view: z.enum(['flat', 'grouped']).default('grouped').exactOptional(),
        group_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/schemas',
    sValidator('query', z.object({ type: z.string().meta({ examples: ['sign_in.*'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/groups/:group_id/events',
    sValidator('param', z.object({ group_id: z.string() })),
    sValidator(
      'query',
      z.object({
        started_at: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    sValidator(
      'param',
      z.object({
        event_time_and_id: z
          .string()
          .meta({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

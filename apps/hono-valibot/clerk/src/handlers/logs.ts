import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        subject: v.optional(v.string()),
        actor: v.optional(v.string()),
        user_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user_2abcDEF'] }))),
        identifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ana@example.com'] }))),
        trace_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
            v.metadata({ examples: ['1234567890abcdef1234567890abcdef'] }),
          ),
        ),
        type: v.optional(v.string()),
        client_id: v.optional(v.string()),
        session_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sess_2abcDEF'] }))),
        impersonator_user_id: v.optional(v.string()),
        ip_address: v.optional(v.string()),
        payload_filter: v.optional(v.record(v.string(), v.string())),
        payload_fields: v.optional(v.string()),
        filter_match: v.optional(v.picklist(['all', 'any']), 'all'),
        event_time_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705315800000] }),
          ),
        ),
        event_time_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705319400000] }),
          ),
        ),
        end_user_facing_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        view: v.optional(v.picklist(['flat', 'grouped']), 'grouped'),
        group_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/schemas',
    sValidator(
      'query',
      v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/groups/:group_id/events',
    sValidator('param', v.object({ group_id: v.string() })),
    sValidator(
      'query',
      v.object({
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        starting_after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    sValidator(
      'param',
      v.object({
        event_time_and_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

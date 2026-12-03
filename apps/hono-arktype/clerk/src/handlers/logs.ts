import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'starting_after?': 'string',
        'ending_before?': 'string',
        'subject?': 'string',
        'actor?': 'string',
        'user_id?': 'string',
        'identifier?': 'string',
        'trace_id?': type('string').and(/^[0-9a-f]{32}$/),
        'type?': 'string',
        'client_id?': 'string',
        'session_id?': 'string',
        'impersonator_user_id?': 'string',
        'ip_address?': 'string',
        'payload_filter?': type({ '[string]': 'string' }),
        'payload_fields?': 'string',
        'filter_match?': "'all' | 'any'",
        'event_time_after?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'event_time_before?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'end_user_facing_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'view?': "'flat' | 'grouped'",
        'group_type?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/logs/schemas', sValidator('query', type({ type: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/logs/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/logs/groups/:group_id/events',
    sValidator('param', type({ group_id: 'string' })),
    sValidator(
      'query',
      type({
        'started_at?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'starting_after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:event_time_and_id',
    sValidator('param', type({ event_time_and_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

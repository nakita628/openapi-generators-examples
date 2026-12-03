import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SandboxNetworkUpdateConfigSchema,
  NewSandboxSchema,
  ResumedSandboxSchema,
  ConnectSandboxSchema,
  SandboxPausedRetentionRequestSchema,
  SandboxTimeoutRequestSchema,
  SandboxRefreshRequestSchema,
  SandboxSnapshotRequestSchema,
  SandboxPauseRequestSchema,
  SandboxForkRequestSchema,
} from '../components'

export const sandboxesHandler = new Hono()
  .get('/sandboxes', sValidator('query', type({ 'metadata?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/sandboxes', sValidator('json', NewSandboxSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandboxes/metrics',
    sValidator(
      'query',
      type({
        sandbox_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]')
            .and(type('unknown[] <= 100'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sandboxes/:sandboxID/logs',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sandboxes/:sandboxID', sValidator('param', type({ sandboxID: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/sandboxes/:sandboxID', sValidator('param', type({ sandboxID: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sandboxes/:sandboxID/metrics',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/pause',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxPauseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/resume',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', ResumedSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/fork',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxForkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/connect',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', ConnectSandboxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/timeout',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxTimeoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/paused-retention',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxPausedRetentionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sandboxes/:sandboxID/network',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxNetworkUpdateConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/refreshes',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator('json', SandboxRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandboxes/:sandboxID/snapshots',
    sValidator('param', type({ sandboxID: 'string' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .and(/^[a-z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator('json', SandboxSnapshotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DLQMultipleIdsRequestSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/trigger/:workflowUrl',
    sValidator('param', type({ workflowUrl: 'string' })),
    sValidator(
      'header',
      type({
        'upstash-workflow-runid?': 'string',
        'upstash-forward-*?': 'string',
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-not-before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-label?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-failure-callback?': 'string',
        'upstash-failure-callback-forward-*?': 'string',
        'upstash-retry-delay?': 'string',
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch/trigger',
    sValidator(
      'json',
      type(
        type({
          destination: type('string').describe('The URL of the workflow to trigger.'),
          'body?': type('string').describe(
            'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
          ),
          'headers?': type({ '[string]': 'string' }).describe(
            'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs/:workflowRunId',
    sValidator('param', type({ workflowRunId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/runs',
    sValidator(
      'query',
      type({
        'workflowRunIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowUrlExactMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'fromDate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'toDate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'host?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    sValidator('param', type({ messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'state?': "'IN_PROGRESS' | 'FINISHED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/bulkActions/:actionId',
    sValidator('param', type({ actionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/logs',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'workflowUrl?': 'string',
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowRuns?': 'string',
        'state?': 'string',
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'trimBody?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': 'string',
        'callerIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/workflows/dlq',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/bulk',
    sValidator(
      'query',
      type({
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/bulk',
    sValidator(
      'query',
      type({
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/bulk',
    sValidator(
      'query',
      type({
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/multi',
    sValidator(
      'query',
      type({
        'dlqIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] >= 1')),
        ),
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/workflows/dlq/:dlqId', sValidator('param', type({ dlqId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/workflows/dlq/:dlqId', sValidator('param', type({ dlqId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/workflows/dlq/resume/multi',
    sValidator(
      'query',
      type({
        'dlqIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] >= 1')),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume/:dlqId',
    sValidator('param', type({ dlqId: 'string' })),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/resume',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/multi',
    sValidator(
      'query',
      type({
        'dlqIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] >= 1')),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    sValidator('json', DLQMultipleIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart/:dlqId',
    sValidator('param', type({ dlqId: 'string' })),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/restart',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'toDate?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'workflowUrl?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'workflowRunId?': 'string',
        'workflowCreatedAt?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'failureFunctionState?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator(
      'header',
      type({
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-delay?': 'string',
        'upstash-retry-delay?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-label?': 'string',
        'upstash-failure-callback?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/workflows/dlq/callback/:dlqId',
    sValidator('param', type({ dlqId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/workflows/dlq/callback/:dlqId',
    sValidator('param', type({ dlqId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    sValidator('param', type({ flowControlKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    sValidator('param', type({ flowControlKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    sValidator('param', type({ flowControlKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    sValidator('param', type({ flowControlKey: 'string' })),
    sValidator(
      'query',
      type({
        'parallelism?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'period?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    sValidator('param', type({ flowControlKey: 'string' })),
    sValidator(
      'query',
      type({
        'parallelism?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    sValidator('param', type({ flowControlKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys/rotate', sValidator('param', type({ flowControlKey: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/notify/:eventId',
    sValidator('param', type({ eventId: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/notify/:workflowRunId/:eventId',
    sValidator('param', type({ workflowRunId: 'string', eventId: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/waiters/:eventId', sValidator('param', type({ eventId: 'string' })), (c) => { throw new Error('Not implemented') })

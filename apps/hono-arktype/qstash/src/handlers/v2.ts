import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EndpointSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    sValidator('param', type({ destination: 'string' })),
    sValidator(
      'header',
      type({
        'content-type?': 'string',
        'upstash-forward-*?': 'string',
        'upstash-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'upstash-timeout?': 'string',
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-retry-delay?': 'string',
        'upstash-delay?': 'string',
        'upstash-not-before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-label?': 'string',
        'upstash-flow-control-key?': 'string',
        'upstash-flow-control-value?': 'string',
        'upstash-deduplication-id?': 'string',
        'upstash-content-based-deduplication?': "'true' | 'false'",
        'upstash-callback?': 'string',
        'upstash-callback-forward-*?': 'string',
        'upstash-callback-*?': 'string',
        'upstash-failure-callback?': 'string',
        'upstash-failure-callback-forward-*?': 'string',
        'upstash-failure-callback-*?': 'string',
        'upstash-redact-fields?': 'string',
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    sValidator('param', type({ queueName: 'string', destination: 'string' })),
    sValidator(
      'header',
      type({
        'content-type?': 'string',
        'upstash-forward-*?': 'string',
        'upstash-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'upstash-timeout?': 'string',
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-retry-delay?': 'string',
        'upstash-label?': 'string',
        'upstash-deduplication-id?': 'string',
        'upstash-content-based-deduplication?': "'true' | 'false'",
        'upstash-callback?': 'string',
        'upstash-callback-forward-*?': 'string',
        'upstash-callback-*?': 'string',
        'upstash-failure-callback?': 'string',
        'upstash-failure-callback-forward-*?': 'string',
        'upstash-failure-callback-*?': 'string',
        'upstash-redact-fields?': 'string',
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch',
    sValidator(
      'json',
      type(
        type({
          destination: type('string').describe(
            'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
          ),
          'body?': type('string').describe('The raw request message passed to the endpoints as is'),
          'headers?': type({ '[string]': 'string' }).describe(
            'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
          ),
          'queue?': type('string').describe('Queue name to enqueue the message to if desired.'),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/messages/:messageId', sValidator('param', type({ messageId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/messages/:messageId', sValidator('param', type({ messageId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/messages/:messageId/retry',
    sValidator('param', type({ messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages',
    sValidator(
      'query',
      type({
        'messageIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'topicName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queueName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'url?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'host?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fromDate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'toDate?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scheduleId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'callerIP?': type('unknown')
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
  .get(
    '/v2/bulkActions',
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
  .get('/v2/bulkActions/:actionId', sValidator('param', type({ actionId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v2/queues', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/queues',
    sValidator(
      'json',
      type({
        queueName: type('string').describe('The name of the queue'),
        parallelism: type('number.integer >= 1').describe(
          'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues/:queueName', sValidator('param', type({ queueName: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/queues/:queueName', sValidator('param', type({ queueName: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/queues/:queueName/pause',
    sValidator('param', type({ queueName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/resume',
    sValidator('param', type({ queueName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:destination',
    sValidator('param', type({ destination: 'string' })),
    sValidator(
      'header',
      type({
        'upstash-cron': 'string',
        'upstash-schedule-id?': 'string',
        'content-type?': 'string',
        'upstash-method?': "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
        'upstash-timeout?': 'string',
        'upstash-retries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'upstash-retry-delay?': 'string',
        'upstash-delay?': 'string',
        'upstash-forward-*?': 'string',
        'upstash-callback?': 'string',
        'upstash-callback-forward-*?': 'string',
        'upstash-callback-*?': 'string',
        'upstash-failure-callback?': 'string',
        'upstash-failure-callback-forward-*?': 'string',
        'upstash-failure-callback-*?': 'string',
        'upstash-redact-fields?': 'string',
        'upstash-label?': 'string',
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .get('/v2/schedules/:scheduleId', sValidator('param', type({ scheduleId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator('param', type({ scheduleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    sValidator('param', type({ scheduleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    sValidator('param', type({ scheduleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/topics', (c) => { throw new Error('Not implemented') })
  .get('/v2/topics/:urlGroupName', sValidator('param', type({ urlGroupName: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/topics/:urlGroupName',
    sValidator('param', type({ urlGroupName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', type({ urlGroupName: 'string' })),
    sValidator(
      'json',
      type({
        endpoints: type(
          type({
            url: type('string').describe('The URL of the endpoint'),
            'name?': type('string').describe('Optional name for the endpoint'),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', type({ urlGroupName: 'string' })),
    sValidator(
      'json',
      type({
        endpoints: type(EndpointSchema)
          .array()
          .describe(
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'messageId?': 'string',
        'url?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'topicName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scheduleId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queueName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'responseStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq',
    sValidator(
      'query',
      type({
        'dlqIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'messageId?': 'string',
        'url?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'topicName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scheduleId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queueName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'responseStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/dlq/:dlqId', sValidator('param', type({ dlqId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/dlq/:dlqId', sValidator('param', type({ dlqId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/dlq/retry/:dlqId', sValidator('param', type({ dlqId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/dlq/retry',
    sValidator(
      'query',
      type({
        'dlqIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'messageId?': 'string',
        'url?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'topicName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'scheduleId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'queueName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'responseStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'callerIp?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'flowControlKey?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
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
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/logs',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'messageId?': 'string',
        'state?':
          "'CREATED' | 'ACTIVE' | 'RETRY' | 'ERROR' | 'IN_PROGRESS' | 'DELIVERED' | 'CANCEL_REQUESTED' | 'CANCELLED'",
        'url?': 'string',
        'topicName?': 'string',
        'scheduleId?': 'string',
        'queueName?': 'string',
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
          .to('number.integer <= 100'),
        'label?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

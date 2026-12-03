import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EndpointSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    sValidator('param', v.object({ destination: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string()),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-delay': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
        ),
        'upstash-not-before': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-label': v.optional(v.string()),
        'upstash-flow-control-key': v.optional(v.string()),
        'upstash-flow-control-value': v.optional(v.string()),
        'upstash-deduplication-id': v.optional(v.string()),
        'upstash-content-based-deduplication': v.optional(v.picklist(['true', 'false']), 'false'),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    sValidator('param', v.object({ queueName: v.string(), destination: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string()),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-label': v.optional(v.string()),
        'upstash-deduplication-id': v.optional(v.string()),
        'upstash-content-based-deduplication': v.optional(v.picklist(['true', 'false']), 'false'),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch',
    sValidator(
      'json',
      v.array(
        v.object({
          destination: v.pipe(
            v.string(),
            v.description(
              'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            ),
          ),
          body: v.optional(
            v.pipe(
              v.string(),
              v.description('The raw request message passed to the endpoints as is'),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
              ),
            ),
          ),
          queue: v.optional(
            v.pipe(v.string(), v.description('Queue name to enqueue the message to if desired.')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/messages/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages/:messageId',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages',
    sValidator(
      'query',
      v.object({
        messageIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        callerIP: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        async: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        state: v.optional(v.picklist(['IN_PROGRESS', 'FINISHED'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions/:actionId',
    sValidator('param', v.object({ actionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/queues',
    sValidator(
      'json',
      v.object({
        queueName: v.pipe(v.string(), v.description('The name of the queue')),
        parallelism: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description(
            'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues/:queueName', sValidator('param', v.object({ queueName: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/queues/:queueName',
    sValidator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/pause',
    sValidator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/resume',
    sValidator('param', v.object({ queueName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:destination',
    sValidator('param', v.object({ destination: v.string() })),
    sValidator(
      'header',
      v.object({
        'upstash-cron': v.pipe(
          v.string(),
          v.metadata({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
        ),
        'upstash-schedule-id': v.optional(v.string()),
        'content-type': v.optional(v.string()),
        'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
        'upstash-timeout': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h'] })),
        ),
        'upstash-retries': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'upstash-retry-delay': v.optional(v.string()),
        'upstash-delay': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['50s', '1d10m', '10h', '1d'] })),
        ),
        'upstash-forward-*': v.optional(v.string()),
        'upstash-callback': v.optional(v.string()),
        'upstash-callback-forward-*': v.optional(v.string()),
        'upstash-callback-*': v.optional(v.string()),
        'upstash-failure-callback': v.optional(v.string()),
        'upstash-failure-callback-forward-*': v.optional(v.string()),
        'upstash-failure-callback-*': v.optional(v.string()),
        'upstash-redact-fields': v.optional(v.string()),
        'upstash-label': v.optional(v.string()),
      }),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/schedules/:scheduleId',
    sValidator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    sValidator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    sValidator('param', v.object({ scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/topics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/topics/:urlGroupName',
    sValidator('param', v.object({ urlGroupName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName',
    sValidator('param', v.object({ urlGroupName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', v.object({ urlGroupName: v.string() })),
    sValidator(
      'json',
      v.object({
        endpoints: v.array(
          v.object({
            url: v.pipe(v.string(), v.description('The URL of the endpoint')),
            name: v.optional(v.pipe(v.string(), v.description('Optional name for the endpoint'))),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', v.object({ urlGroupName: v.string() })),
    sValidator(
      'json',
      v.object({
        endpoints: v.pipe(
          v.array(EndpointSchema),
          v.description(
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        responseStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq',
    sValidator(
      'query',
      v.object({
        dlqIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        url: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        topicName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        scheduleId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        queueName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        responseStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        callerIp: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        flowControlKey: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/dlq/:dlqId', sValidator('param', v.object({ dlqId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/dlq/:dlqId', sValidator('param', v.object({ dlqId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/dlq/retry/:dlqId', sValidator('param', v.object({ dlqId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/dlq/retry',
    sValidator(
      'query',
      v.partial(
        v.object({
          dlqIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          messageId: v.string(),
          url: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          topicName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          scheduleId: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          queueName: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          fromDate: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          toDate: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          responseStatus: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          callerIp: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          label: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          flowControlKey: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          parallelism: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          rate: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          period: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    sValidator(
      'query',
      v.object({
        parallelism: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    sValidator('param', v.object({ flowControlKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/logs',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        messageId: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ]),
        ),
        url: v.optional(v.string()),
        topicName: v.optional(v.string()),
        scheduleId: v.optional(v.string()),
        queueName: v.optional(v.string()),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        label: v.optional(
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

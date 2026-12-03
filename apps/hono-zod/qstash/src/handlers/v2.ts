import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EndpointSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    sValidator('param', z.object({ destination: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h', '1d1h30m'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-delay': z
          .string()
          .meta({ examples: ['50s', '1d10h30m', '10h', '1d'] })
          .exactOptional(),
        'upstash-not-before': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-flow-control-key': z.string().exactOptional(),
        'upstash-flow-control-value': z.string().exactOptional(),
        'upstash-deduplication-id': z.string().exactOptional(),
        'upstash-content-based-deduplication': z
          .enum(['true', 'false'])
          .default('false')
          .exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    sValidator('param', z.object({ queueName: z.string(), destination: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h', '1d1h30m'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
        'upstash-deduplication-id': z.string().exactOptional(),
        'upstash-content-based-deduplication': z
          .enum(['true', 'false'])
          .default('false')
          .exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch',
    sValidator(
      'json',
      z.array(
        z.object({
          destination: z
            .string()
            .meta({
              description:
                'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
            }),
          body: z
            .string()
            .meta({ description: 'The raw request message passed to the endpoints as is' })
            .exactOptional(),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description:
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
            })
            .exactOptional(),
          queue: z
            .string()
            .meta({ description: 'Queue name to enqueue the message to if desired.' })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/messages/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages/:messageId',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages',
    sValidator(
      'query',
      z.object({
        messageIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        host: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        toDate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        callerIP: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        async: z.stringbool().default(false).exactOptional(),
        count: z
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
    '/v2/bulkActions',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions/:actionId',
    sValidator('param', z.object({ actionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/queues',
    sValidator(
      'json',
      z.object({
        queueName: z.string().meta({ description: 'The name of the queue' }),
        parallelism: z
          .int()
          .min(1)
          .default(1)
          .meta({
            description:
              'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues/:queueName', sValidator('param', z.object({ queueName: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v2/queues/:queueName',
    sValidator('param', z.object({ queueName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/pause',
    sValidator('param', z.object({ queueName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/resume',
    sValidator('param', z.object({ queueName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:destination',
    sValidator('param', z.object({ destination: z.string() })),
    sValidator(
      'header',
      z.object({
        'upstash-cron': z
          .string()
          .meta({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
        'upstash-schedule-id': z.string().exactOptional(),
        'content-type': z.string().exactOptional(),
        'upstash-method': z
          .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
          .default('POST')
          .exactOptional(),
        'upstash-timeout': z
          .string()
          .meta({ examples: ['5s', '2m', '1h'] })
          .exactOptional(),
        'upstash-retries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'upstash-retry-delay': z.string().exactOptional(),
        'upstash-delay': z
          .string()
          .meta({ examples: ['50s', '1d10m', '10h', '1d'] })
          .exactOptional(),
        'upstash-forward-*': z.string().exactOptional(),
        'upstash-callback': z.string().exactOptional(),
        'upstash-callback-forward-*': z.string().exactOptional(),
        'upstash-callback-*': z.string().exactOptional(),
        'upstash-failure-callback': z.string().exactOptional(),
        'upstash-failure-callback-forward-*': z.string().exactOptional(),
        'upstash-failure-callback-*': z.string().exactOptional(),
        'upstash-redact-fields': z.string().exactOptional(),
        'upstash-label': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/schedules/:scheduleId',
    sValidator('param', z.object({ scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    sValidator('param', z.object({ scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    sValidator('param', z.object({ scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    sValidator('param', z.object({ scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/topics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/topics/:urlGroupName',
    sValidator('param', z.object({ urlGroupName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName',
    sValidator('param', z.object({ urlGroupName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', z.object({ urlGroupName: z.string() })),
    sValidator(
      'json',
      z.object({
        endpoints: z.array(
          z.object({
            url: z.string().meta({ description: 'The URL of the endpoint' }),
            name: z
              .string()
              .meta({ description: 'Optional name for the endpoint' })
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    sValidator('param', z.object({ urlGroupName: z.string() })),
    sValidator(
      'json',
      z.object({
        endpoints: z
          .array(EndpointSchema)
          .meta({
            description:
              'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq',
    sValidator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/dlq/:dlqId', sValidator('param', z.object({ dlqId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/dlq/:dlqId', sValidator('param', z.object({ dlqId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/v2/dlq/retry/:dlqId', sValidator('param', z.object({ dlqId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/dlq/retry',
    sValidator(
      'query',
      z.object({
        dlqIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        messageId: z.string().exactOptional(),
        url: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        topicName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        scheduleId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        queueName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        responseStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        callerIp: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        flowControlKey: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    sValidator(
      'query',
      z.object({
        parallelism: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        period: z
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
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    sValidator(
      'query',
      z.object({
        parallelism: z.stringbool().default(false).exactOptional(),
        rate: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    sValidator('param', z.object({ flowControlKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/logs',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        messageId: z.string().exactOptional(),
        state: z
          .enum([
            'CREATED',
            'ACTIVE',
            'RETRY',
            'ERROR',
            'IN_PROGRESS',
            'DELIVERED',
            'CANCEL_REQUESTED',
            'CANCELLED',
          ])
          .exactOptional(),
        url: z.string().exactOptional(),
        topicName: z.string().exactOptional(),
        scheduleId: z.string().exactOptional(),
        queueName: z.string().exactOptional(),
        fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(100)
          .exactOptional(),
        label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

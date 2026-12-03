import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EndpointSchema } from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/publish/:destination',
    tbValidator('param', Type.Object({ destination: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String()),
        'upstash-forward-*': Type.Optional(Type.String()),
        'upstash-method': Type.Optional(
          Type.Union(
            [
              Type.Literal('GET'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
              Type.Literal('DELETE'),
            ],
            { default: 'POST' },
          ),
        ),
        'upstash-timeout': Type.Optional(Type.String({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-delay': Type.Optional(Type.String({ examples: ['50s', '1d10h30m', '10h', '1d'] })),
        'upstash-not-before': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-flow-control-key': Type.Optional(Type.String()),
        'upstash-flow-control-value': Type.Optional(Type.String()),
        'upstash-deduplication-id': Type.Optional(Type.String()),
        'upstash-content-based-deduplication': Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
        'upstash-callback': Type.Optional(Type.String()),
        'upstash-callback-forward-*': Type.Optional(Type.String()),
        'upstash-callback-*': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
        'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
        'upstash-failure-callback-*': Type.Optional(Type.String()),
        'upstash-redact-fields': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/enqueue/:queueName/:destination',
    tbValidator('param', Type.Object({ queueName: Type.String(), destination: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String()),
        'upstash-forward-*': Type.Optional(Type.String()),
        'upstash-method': Type.Optional(
          Type.Union(
            [
              Type.Literal('GET'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
              Type.Literal('DELETE'),
            ],
            { default: 'POST' },
          ),
        ),
        'upstash-timeout': Type.Optional(Type.String({ examples: ['5s', '2m', '1h', '1d1h30m'] })),
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
        'upstash-deduplication-id': Type.Optional(Type.String()),
        'upstash-content-based-deduplication': Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { default: 'false' }),
        ),
        'upstash-callback': Type.Optional(Type.String()),
        'upstash-callback-forward-*': Type.Optional(Type.String()),
        'upstash-callback-*': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
        'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
        'upstash-failure-callback-*': Type.Optional(Type.String()),
        'upstash-redact-fields': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batch',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          destination: Type.String({
            description:
              'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
          }),
          body: Type.Optional(
            Type.String({ description: 'The raw request message passed to the endpoints as is' }),
          ),
          headers: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
            }),
          ),
          queue: Type.Optional(
            Type.String({ description: 'Queue name to enqueue the message to if desired.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/messages/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/messages/:messageId/retry',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/messages',
    tbValidator(
      'query',
      Type.Object({
        messageIds: Type.Optional(Type.Array(Type.String())),
        topicName: Type.Optional(Type.Array(Type.String())),
        queueName: Type.Optional(Type.Array(Type.String())),
        url: Type.Optional(Type.Array(Type.String())),
        host: Type.Optional(Type.Array(Type.String())),
        path: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scheduleId: Type.Optional(Type.Array(Type.String())),
        callerIp: Type.Optional(Type.Array(Type.String())),
        callerIP: Type.Optional(Type.Array(Type.String())),
        async: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        state: Type.Optional(Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/bulkActions/:actionId',
    tbValidator('param', Type.Object({ actionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/queues', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/queues',
    tbValidator(
      'json',
      Type.Object({
        queueName: Type.String({ description: 'The name of the queue' }),
        parallelism: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
            default: 1,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/queues/:queueName',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/queues/:queueName',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/pause',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/queues/:queueName/resume',
    tbValidator('param', Type.Object({ queueName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:destination',
    tbValidator('param', Type.Object({ destination: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'upstash-cron': Type.String({
          examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'],
        }),
        'upstash-schedule-id': Type.Optional(Type.String()),
        'content-type': Type.Optional(Type.String()),
        'upstash-method': Type.Optional(
          Type.Union(
            [
              Type.Literal('GET'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
              Type.Literal('DELETE'),
            ],
            { default: 'POST' },
          ),
        ),
        'upstash-timeout': Type.Optional(Type.String({ examples: ['5s', '2m', '1h'] })),
        'upstash-retries': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'upstash-retry-delay': Type.Optional(Type.String()),
        'upstash-delay': Type.Optional(Type.String({ examples: ['50s', '1d10m', '10h', '1d'] })),
        'upstash-forward-*': Type.Optional(Type.String()),
        'upstash-callback': Type.Optional(Type.String()),
        'upstash-callback-forward-*': Type.Optional(Type.String()),
        'upstash-callback-*': Type.Optional(Type.String()),
        'upstash-failure-callback': Type.Optional(Type.String()),
        'upstash-failure-callback-forward-*': Type.Optional(Type.String()),
        'upstash-failure-callback-*': Type.Optional(Type.String()),
        'upstash-redact-fields': Type.Optional(Type.String()),
        'upstash-label': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/schedules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/schedules/:scheduleId',
    tbValidator('param', Type.Object({ scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/schedules/:scheduleId',
    tbValidator('param', Type.Object({ scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/pause',
    tbValidator('param', Type.Object({ scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/schedules/:scheduleId/resume',
    tbValidator('param', Type.Object({ scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/topics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/topics/:urlGroupName',
    tbValidator('param', Type.Object({ urlGroupName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName',
    tbValidator('param', Type.Object({ urlGroupName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/topics/:urlGroupName/endpoints',
    tbValidator('param', Type.Object({ urlGroupName: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        endpoints: Type.Array(
          Type.Object({
            url: Type.String({ description: 'The URL of the endpoint' }),
            name: Type.Optional(Type.String({ description: 'Optional name for the endpoint' })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/topics/:urlGroupName/endpoints',
    tbValidator('param', Type.Object({ urlGroupName: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        endpoints: Type.Array(EndpointSchema, {
          description:
            'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/dlq',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        messageId: Type.Optional(Type.String()),
        url: Type.Optional(Type.Array(Type.String())),
        topicName: Type.Optional(Type.Array(Type.String())),
        scheduleId: Type.Optional(Type.Array(Type.String())),
        queueName: Type.Optional(Type.Array(Type.String())),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responseStatus: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        callerIp: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/dlq',
    tbValidator(
      'query',
      Type.Object({
        dlqIds: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        messageId: Type.Optional(Type.String()),
        url: Type.Optional(Type.Array(Type.String())),
        topicName: Type.Optional(Type.Array(Type.String())),
        scheduleId: Type.Optional(Type.Array(Type.String())),
        queueName: Type.Optional(Type.Array(Type.String())),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responseStatus: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        callerIp: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/dlq/:dlqId', tbValidator('param', Type.Object({ dlqId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/v2/dlq/:dlqId', tbValidator('param', Type.Object({ dlqId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/dlq/retry/:dlqId',
    tbValidator('param', Type.Object({ dlqId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dlq/retry',
    tbValidator(
      'query',
      Type.Object({
        dlqIds: Type.Optional(Type.Array(Type.String())),
        messageId: Type.Optional(Type.String()),
        url: Type.Optional(Type.Array(Type.String())),
        topicName: Type.Optional(Type.Array(Type.String())),
        scheduleId: Type.Optional(Type.Array(Type.String())),
        queueName: Type.Optional(Type.Array(Type.String())),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        responseStatus: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        callerIp: Type.Optional(Type.Array(Type.String())),
        label: Type.Optional(Type.Array(Type.String())),
        flowControlKey: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/flowControl', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/flowControl/:flowControlKey',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pause',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resume',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/pin',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parallelism: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        period: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/unpin',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        parallelism: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        rate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/flowControl/:flowControlKey/resetRate',
    tbValidator('param', Type.Object({ flowControlKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/globalParallelism', (c) => { throw new Error('Not implemented') })
  .get('/v2/keys', (c) => { throw new Error('Not implemented') })
  .post('/v2/keys/rotate', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/logs',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        messageId: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('CREATED'),
            Type.Literal('ACTIVE'),
            Type.Literal('RETRY'),
            Type.Literal('ERROR'),
            Type.Literal('IN_PROGRESS'),
            Type.Literal('DELIVERED'),
            Type.Literal('CANCEL_REQUESTED'),
            Type.Literal('CANCELLED'),
          ]),
        ),
        url: Type.Optional(Type.String()),
        topicName: Type.Optional(Type.String()),
        scheduleId: Type.Optional(Type.String()),
        queueName: Type.Optional(Type.String()),
        fromDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        toDate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        label: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

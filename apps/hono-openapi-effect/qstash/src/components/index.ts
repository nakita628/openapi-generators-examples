import { Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Error message' }),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const MessageSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the message' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to which the message should be delivered.' }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP method to use for the message.' }),
  ),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP headers sent to your API.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  notBefore: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unix timestamp in milliseconds before which the message should not be delivered.',
      }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
  ),
  callback: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    }),
  ),
  failureCallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url where we send a callback to after the message is failed',
    }),
  ),
  queueName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the queue if the message is enqueued to a queue.',
    }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  callerIP: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the publisher of this message.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels assigned to the message by the user.',
    }),
  ),
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key used for rate limiting.' }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The rate value used for flow control.',
    }),
  ),
  period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The period value used for flow control.',
    }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The parallelism value used for flow control.',
    }),
  ),
}).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const PublishResponseSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    }),
  ),
  deduplicated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    }),
  ),
}).annotate({ identifier: 'PublishResponse' })

export type PublishResponse = Schema.Schema.Type<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    }),
  ),
  deduplicated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination URL of the URL Group endpoint.' }),
  ),
}).annotate({ identifier: 'PublishToUrlGroupResponse' })

export type PublishToUrlGroupResponse = Schema.Schema.Type<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the queue.' })),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The creation timestamp of the queue in Unix milliseconds' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The last update timestamp of the queue in Unix milliseconds' }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of parallel consumers consuming from the queue',
    }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the queue is paused' }),
  ),
  lag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of unprocessed messages that exist in the queue',
    }),
  ),
}).annotate({ identifier: 'Queue' })

export type Queue = Schema.Schema.Type<typeof QueueSchema>

export const ScheduleSchema = Schema.Struct({
  scheduleId: Schema.String.annotate({ description: 'Unique identifier for the schedule' }),
  cron: Schema.String.annotate({ description: 'The cron expression used to schedule the message' }),
  destination: Schema.String.annotate({ description: 'The destination URL or URL Group name' }),
  createdAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The creation timestamp of the schedule in unix milliseconds' }),
  method: Schema.String.annotate({ description: 'The HTTP method used for the scheduled message' }),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Map of header names to arrays of header values',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body of the scheduled message' }),
  ),
  retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of retries for the scheduled message',
    }),
  ),
  delay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The delay in seconds before the scheduled message is sent',
    }),
  ),
  callback: Schema.optionalKey(
    Schema.String.annotate({ description: 'The callback URL for the scheduled message' }),
  ),
  failureCallback: Schema.optionalKey(
    Schema.String.annotate({ description: 'The failure callback URL for the scheduled message' }),
  ),
  callerIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP address of the client that created the schedule',
    }),
  ),
  isPaused: Schema.Boolean.annotate({ description: 'Whether the schedule is paused' }),
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key used for rate limiting' }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The parallelism value used for flow control',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The rate value used for flow control',
    }),
  ),
  period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The period value used for flow control',
    }),
  ),
  retryDelayExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The retry delay expression used for calculating retry delays',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels assigned to the scheduled message.',
    }),
  ),
  lastScheduleTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The last time the schedule was triggered in unix milliseconds' }),
  ),
  nextScheduleTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The next scheduled trigger time in unix milliseconds' }),
  ),
  lastScheduleStates: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The states of the last scheduled messages',
    }),
  ),
}).annotate({ identifier: 'Schedule' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const EndpointSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the endpoint' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the endpoint' })),
}).annotate({ identifier: 'Endpoint' })

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const URLGroupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'URL Group name' })),
  createdAt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Creation timestamp of URL Group in Unix milliseconds',
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Last update timestamp of URL Group in Unix milliseconds',
    }),
  ),
  endpoints: Schema.optionalKey(Schema.Array(EndpointSchema)),
}).annotate({ identifier: 'URLGroup' })

export type URLGroup = Schema.Schema.Type<typeof URLGroupSchema>

export const FlowControlKeySchema = Schema.Struct({
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key name' }),
  ),
  waitListSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of messages waiting due to flow control configuration.',
    }),
  ),
  parallelismMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
    }),
  ),
  parallelismCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current number of messages running in parallel.',
    }),
  ),
  rateMax: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
    }),
  ),
  rateCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of messages dispatched in the current rate period.',
    }),
  ),
  ratePeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The length of the rate period in seconds.',
    }),
  ),
  ratePeriodStart: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp (seconds) when the current rate period started.',
    }),
  ),
  isPinnedParallelism: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the flow-control key has a pinned parallelism configuration.',
    }),
  ),
  isPinnedRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the flow-control key has a pinned rate configuration.',
    }),
  ),
  isPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the delivery of messages associated with the flow-control key is paused.',
    }),
  ),
}).annotate({ identifier: 'FlowControlKey' })

export type FlowControlKey = Schema.Schema.Type<typeof FlowControlKeySchema>

export const DLQMessageSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the message' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to which the message should be delivered.' }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP method to use for the message.' }),
  ),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP headers sent to your API.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  notBefore: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unix timestamp in milliseconds before which the message should not be delivered.',
      }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
  ),
  callback: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    }),
  ),
  failureCallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url where we send a callback to after the message is failed',
    }),
  ),
  queueName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the queue if the message is enqueued to a queue.',
    }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  callerIP: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the publisher of this message.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels assigned to the message by the user.',
    }),
  ),
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key used for rate limiting.' }),
  ),
  rate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The rate value used for flow control.',
    }),
  ),
  period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The period value used for flow control.',
    }),
  ),
  parallelism: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The parallelism value used for flow control.',
    }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code received from the destination API.',
    }),
  ),
  responseHeader: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP response headers received from the destination API.',
    }),
  ),
  responseBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  responseBodyBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
}).annotate({ identifier: 'DLQMessage' })

export type DLQMessage = Schema.Schema.Type<typeof DLQMessageSchema>

export const SigningKeysSchema = Schema.Struct({
  current: Schema.optionalKey(Schema.String.annotate({ description: 'The current signing key.' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'The next signing key.' })),
}).annotate({ identifier: 'SigningKeys' })

export type SigningKeys = Schema.Schema.Type<typeof SigningKeysSchema>

export const LogEntrySchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The timestamp of the log entry in Unix milliseconds' }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message ID associated with the log entry' }),
  ),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers of the message.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64 encoded body of the message.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'CREATED',
      'ACTIVE',
      'RETRY',
      'ERROR',
      'DELIVERED',
      'FAILED',
      'CANCEL_REQUESTED',
      'CANCELLED',
    ]).annotate({ description: 'The state of the message at the time of the log entry.' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message if the log entry corresponds to an error state.',
    }),
  ),
  nextDeliveryTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The next scheduled time of the message. (Unix timestamp in milliseconds)',
      }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to which the message is being delivered.' }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    }),
  ),
  endpointName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    }),
  ),
  queueName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the queue if the message is enqueued to a queue.',
    }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status code of the response. Only set if the state is ERROR',
    }),
  ),
  responseBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The base64 encoded body of the response. Only set if the state is ERROR',
    }),
  ),
  responseHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers of the response. Only set if the state is ERROR',
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTTP method of the message for outgoing request' }),
  ),
  callback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Callback is the URL address where QStash sends the response of a publish',
    }),
  ),
  callbackHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers sent to the callback URL',
    }),
  ),
  failureCallback: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
    }),
  ),
  failureCallbackHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers sent to the failure callback URL',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of retries for the message',
    }),
  ),
  retryDelayExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The retry delay expression used for calculating retry delays',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label assigned to the message. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels assigned to the message.',
    }),
  ),
}).annotate({ identifier: 'LogEntry' })

export type LogEntry = Schema.Schema.Type<typeof LogEntrySchema>

export const BulkActionSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the bulk action.' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literal('cancel').annotate({ description: 'The kind of the bulk action.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'FINISHED']).annotate({
      description:
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of in-progress messages that matched the filter when the bulk action was created.',
      }),
  ),
  processed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of messages processed by the bulk action so far.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
      }),
  ),
  completedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      }),
  ),
  filter: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description:
        'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
      jsonSchemaExamples: [{ queueName: ['my-queue'], label: ['label_1', 'label_2'] }],
    }),
  ),
}).annotate({ identifier: 'BulkAction' })

export type BulkAction = Schema.Schema.Type<typeof BulkActionSchema>

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description: 'QStash authentication token',
}
export const BearerAuthQuerySecurityScheme = {
  type: 'apiKey',
  in: 'query',
  name: 'qstash_token',
  description: 'QStash authentication token passed as a query parameter',
}

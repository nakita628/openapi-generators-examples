import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Error message' }),
})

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
})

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
})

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
})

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
})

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
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const EndpointSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the endpoint' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the endpoint' })),
})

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
})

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
})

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
})

export type DLQMessage = Schema.Schema.Type<typeof DLQMessageSchema>

export const SigningKeysSchema = Schema.Struct({
  current: Schema.optionalKey(Schema.String.annotate({ description: 'The current signing key.' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'The next signing key.' })),
})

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
})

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
})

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

export const postV2PublishDestinationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ destination: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.optionalKey(Schema.String),
      'upstash-forward-*': Schema.optionalKey(Schema.String),
      'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('POST')),
      ),
      'upstash-timeout': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h', '1d1h30m'] }),
      ),
      'upstash-retries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-delay': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['50s', '1d10h30m', '10h', '1d'] }),
      ),
      'upstash-not-before': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-deduplication-id': Schema.optionalKey(Schema.String),
      'upstash-content-based-deduplication': Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      'upstash-callback': Schema.optionalKey(Schema.String),
      'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-callback-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
      'upstash-redact-fields': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      PublishResponseSchema.annotate({ description: 'Published to a URL destination' }),
      Schema.Struct({
        messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
      }).annotate({
        description:
          'Published to URL Group and created multiple messages for each endpoint the URL Group',
      }),
    ]),
  ),
})

export const postV2EnqueueQueueNameDestinationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ queueName: Schema.String, destination: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.optionalKey(Schema.String),
      'upstash-forward-*': Schema.optionalKey(Schema.String),
      'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('POST')),
      ),
      'upstash-timeout': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h', '1d1h30m'] }),
      ),
      'upstash-retries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-deduplication-id': Schema.optionalKey(Schema.String),
      'upstash-content-based-deduplication': Schema.Literals(['true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('false')),
      ),
      'upstash-callback': Schema.optionalKey(Schema.String),
      'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-callback-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
      'upstash-redact-fields': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      PublishResponseSchema.annotate({ description: 'Enqueued a message to a URL destination' }),
      Schema.Struct({
        messages: Schema.optionalKey(Schema.Array(PublishToUrlGroupResponseSchema)),
      }).annotate({
        description:
          'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      }),
    ]),
  ),
})

export const postV2BatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        destination: Schema.String.annotate({
          description:
            'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
        }),
        body: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The raw request message passed to the endpoints as is',
          }),
        ),
        headers: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'HTTP headers of the message. You can pass all the headers supported in the single publish API.',
          }),
        ),
        queue: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Queue name to enqueue the message to if desired.',
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PublishResponseSchema)),
})

export const getV2MessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteV2MessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancelled: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of messages cancelled. Always `1`.',
        }),
      ),
    }),
  ),
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
})

export const deleteV2MessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      messageIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      topicName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queueName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      url: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      host: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      path: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      scheduleId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIP: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      async: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancelled: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
        }),
      ),
      actionId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
        }),
      ),
    }),
  ),
})

export const getV2BulkActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      state: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'FINISHED'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bulkActions: Schema.optionalKey(Schema.Array(BulkActionSchema)),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
        }),
      ),
    }),
  ),
})

export const getV2BulkActionsActionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })),
  response: Schema.toStandardSchemaV1(BulkActionSchema),
})

export const getV2QueuesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(QueueSchema)),
})

export const postV2QueuesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      queueName: Schema.String.annotate({ description: 'The name of the queue' }),
      parallelism: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
        }),
    }),
  ),
})

export const getV2QueuesQueueNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
  response: Schema.toStandardSchemaV1(QueueSchema),
})

export const deleteV2QueuesQueueNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
})

export const postV2QueuesQueueNamePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
})

export const postV2QueuesQueueNameResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queueName: Schema.String })),
})

export const postV2SchedulesDestinationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ destination: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-cron': Schema.String.annotate({
        jsonSchemaExamples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'],
      }),
      'upstash-schedule-id': Schema.optionalKey(Schema.String),
      'content-type': Schema.optionalKey(Schema.String),
      'upstash-method': Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('POST')),
      ),
      'upstash-timeout': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['5s', '2m', '1h'] }),
      ),
      'upstash-retries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-delay': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['50s', '1d10m', '10h', '1d'] }),
      ),
      'upstash-forward-*': Schema.optionalKey(Schema.String),
      'upstash-callback': Schema.optionalKey(Schema.String),
      'upstash-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-callback-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-*': Schema.optionalKey(Schema.String),
      'upstash-redact-fields': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      scheduleId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier for the schedule' }),
      ),
    }),
  ),
})

export const getV2SchedulesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema)),
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })),
  response: Schema.toStandardSchemaV1(ScheduleSchema),
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })),
})

export const postV2SchedulesScheduleIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })),
})

export const postV2SchedulesScheduleIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ scheduleId: Schema.String })),
})

export const getV2TopicsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(URLGroupSchema)),
})

export const getV2TopicsUrlGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })),
  response: Schema.toStandardSchemaV1(URLGroupSchema),
})

export const deleteV2TopicsUrlGroupNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })),
})

export const postV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoints: Schema.Array(
        Schema.Struct({
          url: Schema.String.annotate({ description: 'The URL of the endpoint' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional name for the endpoint' }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ urlGroupName: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoints: Schema.Array(EndpointSchema).annotate({
        description:
          'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
      }),
    }),
  ),
})

export const getV2DlqHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      messageId: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      topicName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      scheduleId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queueName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      responseStatus: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        }),
      ),
      messages: Schema.optionalKey(Schema.Array(DLQMessageSchema)),
    }),
  ),
})

export const deleteV2DlqHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dlqIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      messageId: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      topicName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      scheduleId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queueName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      responseStatus: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        }),
      ),
      deleted: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of messages that were deleted.',
        }),
      ),
    }),
  ),
})

export const getV2DlqDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  response: Schema.toStandardSchemaV1(DLQMessageSchema),
})

export const deleteV2DlqDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
})

export const postV2DlqRetryDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  response: Schema.toStandardSchemaV1(PublishResponseSchema),
})

export const postV2DlqRetryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dlqIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      messageId: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      topicName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      scheduleId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      queueName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      responseStatus: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        }),
      ),
      responses: Schema.optionalKey(Schema.Array(PublishResponseSchema)),
    }),
  ),
})

export const getV2FlowControlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FlowControlKeySchema)),
})

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  response: Schema.toStandardSchemaV1(FlowControlKeySchema),
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelism: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      rate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      period: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelism: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      rate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelismMax: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The configured maximum global parallelism',
        }),
      ),
      parallelismCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The current number of messages running globally in parallel',
        }),
      ),
    }),
  ),
})

export const getV2KeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SigningKeysSchema),
})

export const postV2KeysRotateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SigningKeysSchema),
})

export const getV2LogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      messageId: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(
        Schema.Literals([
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
      url: Schema.optionalKey(Schema.String),
      topicName: Schema.optionalKey(Schema.String),
      scheduleId: Schema.optionalKey(Schema.String),
      queueName: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
        }),
      ),
      logs: Schema.optionalKey(Schema.Array(LogEntrySchema)),
    }),
  ),
})

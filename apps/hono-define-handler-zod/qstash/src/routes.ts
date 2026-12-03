import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string().meta({ description: 'Error message' }) })

export type Error = z.infer<typeof ErrorSchema>

export const MessageSchema = z.object({
  messageId: z.string().meta({ description: 'Unique identifier for the message' }).exactOptional(),
  url: z
    .string()
    .meta({ description: 'The URL to which the message should be delivered.' })
    .exactOptional(),
  topicName: z
    .string()
    .meta({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    })
    .exactOptional(),
  endpointName: z
    .string()
    .meta({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    })
    .exactOptional(),
  method: z
    .string()
    .meta({ description: 'The HTTP method to use for the message.' })
    .exactOptional(),
  header: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The HTTP headers sent to your API.' })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    })
    .exactOptional(),
  bodyBase64: z
    .string()
    .meta({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    })
    .exactOptional(),
  maxRetries: z
    .int()
    .meta({
      description: 'The number of retries that should be attempted in case of delivery failure.',
    })
    .exactOptional(),
  notBefore: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The unix timestamp in milliseconds before which the message should not be delivered.',
    })
    .exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unix timestamp in milliseconds when the message was created.' })
    .exactOptional(),
  callback: z
    .string()
    .meta({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    })
    .exactOptional(),
  failureCallback: z
    .string()
    .meta({ description: 'The url where we send a callback to after the message is failed' })
    .exactOptional(),
  queueName: z
    .string()
    .meta({ description: 'The name of the queue if the message is enqueued to a queue.' })
    .exactOptional(),
  scheduleId: z
    .string()
    .meta({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    })
    .exactOptional(),
  callerIP: z
    .string()
    .meta({ description: 'IP address of the publisher of this message.' })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      deprecated: true,
    })
    .exactOptional(),
  labels: z
    .array(z.string())
    .meta({ description: 'The list of labels assigned to the message by the user.' })
    .exactOptional(),
  flowControlKey: z
    .string()
    .meta({ description: 'The flow control key used for rate limiting.' })
    .exactOptional(),
  rate: z.int().meta({ description: 'The rate value used for flow control.' }).exactOptional(),
  period: z.int().meta({ description: 'The period value used for flow control.' }).exactOptional(),
  parallelism: z
    .int()
    .meta({ description: 'The parallelism value used for flow control.' })
    .exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const PublishResponseSchema = z.object({
  messageId: z
    .string()
    .meta({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    })
    .exactOptional(),
  deduplicated: z
    .boolean()
    .meta({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    })
    .exactOptional(),
})

export type PublishResponse = z.infer<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = z.object({
  messageId: z
    .string()
    .meta({
      description:
        'Unique identifier for the published message or the old message ID if deduplicated',
    })
    .exactOptional(),
  deduplicated: z
    .boolean()
    .meta({
      description: 'Whether this message is a duplicate and was not sent to the destination.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'Destination URL of the URL Group endpoint.' })
    .exactOptional(),
})

export type PublishToUrlGroupResponse = z.infer<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = z.object({
  name: z.string().meta({ description: 'The name of the queue.' }).exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The creation timestamp of the queue in Unix milliseconds' })
    .exactOptional(),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The last update timestamp of the queue in Unix milliseconds' })
    .exactOptional(),
  parallelism: z
    .int()
    .meta({ description: 'The number of parallel consumers consuming from the queue' })
    .exactOptional(),
  paused: z.boolean().meta({ description: 'Whether the queue is paused' }).exactOptional(),
  lag: z
    .int()
    .meta({ description: 'The number of unprocessed messages that exist in the queue' })
    .exactOptional(),
})

export type Queue = z.infer<typeof QueueSchema>

export const ScheduleSchema = z.object({
  scheduleId: z.string().meta({ description: 'Unique identifier for the schedule' }),
  cron: z.string().meta({ description: 'The cron expression used to schedule the message' }),
  destination: z.string().meta({ description: 'The destination URL or URL Group name' }),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The creation timestamp of the schedule in unix milliseconds' }),
  method: z.string().meta({ description: 'The HTTP method used for the scheduled message' }),
  header: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'Map of header names to arrays of header values' })
    .exactOptional(),
  body: z.string().meta({ description: 'The body of the scheduled message' }).exactOptional(),
  retries: z
    .int()
    .meta({ description: 'The number of retries for the scheduled message' })
    .exactOptional(),
  delay: z
    .int()
    .meta({ description: 'The delay in seconds before the scheduled message is sent' })
    .exactOptional(),
  callback: z
    .string()
    .meta({ description: 'The callback URL for the scheduled message' })
    .exactOptional(),
  failureCallback: z
    .string()
    .meta({ description: 'The failure callback URL for the scheduled message' })
    .exactOptional(),
  callerIp: z
    .string()
    .meta({ description: 'The IP address of the client that created the schedule' })
    .exactOptional(),
  isPaused: z.boolean().meta({ description: 'Whether the schedule is paused' }),
  flowControlKey: z
    .string()
    .meta({ description: 'The flow control key used for rate limiting' })
    .exactOptional(),
  parallelism: z
    .int()
    .meta({ description: 'The parallelism value used for flow control' })
    .exactOptional(),
  rate: z.int().meta({ description: 'The rate value used for flow control' }).exactOptional(),
  period: z.int().meta({ description: 'The period value used for flow control' }).exactOptional(),
  retryDelayExpression: z
    .string()
    .meta({ description: 'The retry delay expression used for calculating retry delays' })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description: 'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
      deprecated: true,
    })
    .exactOptional(),
  labels: z
    .array(z.string())
    .meta({ description: 'The list of labels assigned to the scheduled message.' })
    .exactOptional(),
  lastScheduleTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The last time the schedule was triggered in unix milliseconds' })
    .exactOptional(),
  nextScheduleTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The next scheduled trigger time in unix milliseconds' })
    .exactOptional(),
  lastScheduleStates: z
    .record(z.string(), z.string())
    .meta({ description: 'The states of the last scheduled messages' })
    .exactOptional(),
})

export type Schedule = z.infer<typeof ScheduleSchema>

export const EndpointSchema = z.object({
  name: z.string().meta({ description: 'The name of the endpoint' }).exactOptional(),
  url: z.string().meta({ description: 'The URL of the endpoint' }).exactOptional(),
})

export type Endpoint = z.infer<typeof EndpointSchema>

export const URLGroupSchema = z.object({
  name: z.string().meta({ description: 'URL Group name' }).exactOptional(),
  createdAt: z
    .int()
    .meta({ description: 'Creation timestamp of URL Group in Unix milliseconds' })
    .exactOptional(),
  updatedAt: z
    .int()
    .meta({ description: 'Last update timestamp of URL Group in Unix milliseconds' })
    .exactOptional(),
  endpoints: z.array(EndpointSchema).exactOptional(),
})

export type URLGroup = z.infer<typeof URLGroupSchema>

export const FlowControlKeySchema = z.object({
  flowControlKey: z.string().meta({ description: 'The flow control key name' }).exactOptional(),
  waitListSize: z
    .int()
    .meta({ description: 'The number of messages waiting due to flow control configuration.' })
    .exactOptional(),
  parallelismMax: z
    .int()
    .meta({
      description:
        'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
    })
    .exactOptional(),
  parallelismCount: z
    .int()
    .meta({ description: 'The current number of messages running in parallel.' })
    .exactOptional(),
  rateMax: z
    .int()
    .meta({
      description:
        'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
    })
    .exactOptional(),
  rateCount: z
    .int()
    .meta({ description: 'The number of messages dispatched in the current rate period.' })
    .exactOptional(),
  ratePeriod: z
    .int()
    .meta({ description: 'The length of the rate period in seconds.' })
    .exactOptional(),
  ratePeriodStart: z
    .int()
    .meta({ description: 'Unix timestamp (seconds) when the current rate period started.' })
    .exactOptional(),
  isPinnedParallelism: z
    .boolean()
    .meta({ description: 'True if the flow-control key has a pinned parallelism configuration.' })
    .exactOptional(),
  isPinnedRate: z
    .boolean()
    .meta({ description: 'True if the flow-control key has a pinned rate configuration.' })
    .exactOptional(),
  isPaused: z
    .boolean()
    .meta({
      description:
        'True if the delivery of messages associated with the flow-control key is paused.',
    })
    .exactOptional(),
})

export type FlowControlKey = z.infer<typeof FlowControlKeySchema>

export const DLQMessageSchema = z.object({
  messageId: z.string().meta({ description: 'Unique identifier for the message' }).exactOptional(),
  url: z
    .string()
    .meta({ description: 'The URL to which the message should be delivered.' })
    .exactOptional(),
  topicName: z
    .string()
    .meta({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    })
    .exactOptional(),
  endpointName: z
    .string()
    .meta({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    })
    .exactOptional(),
  method: z
    .string()
    .meta({ description: 'The HTTP method to use for the message.' })
    .exactOptional(),
  header: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The HTTP headers sent to your API.' })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    })
    .exactOptional(),
  bodyBase64: z
    .string()
    .meta({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    })
    .exactOptional(),
  maxRetries: z
    .int()
    .meta({
      description: 'The number of retries that should be attempted in case of delivery failure.',
    })
    .exactOptional(),
  notBefore: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The unix timestamp in milliseconds before which the message should not be delivered.',
    })
    .exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unix timestamp in milliseconds when the message was created.' })
    .exactOptional(),
  callback: z
    .string()
    .meta({
      description:
        'The url where we send a callback each time the message is attempted to be delivered.',
    })
    .exactOptional(),
  failureCallback: z
    .string()
    .meta({ description: 'The url where we send a callback to after the message is failed' })
    .exactOptional(),
  queueName: z
    .string()
    .meta({ description: 'The name of the queue if the message is enqueued to a queue.' })
    .exactOptional(),
  scheduleId: z
    .string()
    .meta({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    })
    .exactOptional(),
  callerIP: z
    .string()
    .meta({ description: 'IP address of the publisher of this message.' })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      deprecated: true,
    })
    .exactOptional(),
  labels: z
    .array(z.string())
    .meta({ description: 'The list of labels assigned to the message by the user.' })
    .exactOptional(),
  flowControlKey: z
    .string()
    .meta({ description: 'The flow control key used for rate limiting.' })
    .exactOptional(),
  rate: z.int().meta({ description: 'The rate value used for flow control.' }).exactOptional(),
  period: z.int().meta({ description: 'The period value used for flow control.' }).exactOptional(),
  parallelism: z
    .int()
    .meta({ description: 'The parallelism value used for flow control.' })
    .exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'The HTTP status code received from the destination API.' })
    .exactOptional(),
  responseHeader: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The HTTP response headers received from the destination API.' })
    .exactOptional(),
  responseBody: z
    .string()
    .meta({
      description:
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
    })
    .exactOptional(),
  responseBodyBase64: z
    .string()
    .meta({
      description:
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
    })
    .exactOptional(),
})

export type DLQMessage = z.infer<typeof DLQMessageSchema>

export const SigningKeysSchema = z.object({
  current: z.string().meta({ description: 'The current signing key.' }).exactOptional(),
  next: z.string().meta({ description: 'The next signing key.' }).exactOptional(),
})

export type SigningKeys = z.infer<typeof SigningKeysSchema>

export const LogEntrySchema = z.object({
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The timestamp of the log entry in Unix milliseconds' })
    .exactOptional(),
  messageId: z
    .string()
    .meta({ description: 'The message ID associated with the log entry' })
    .exactOptional(),
  header: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The headers of the message.' })
    .exactOptional(),
  body: z.string().meta({ description: 'Base64 encoded body of the message.' }).exactOptional(),
  state: z
    .enum([
      'CREATED',
      'ACTIVE',
      'RETRY',
      'ERROR',
      'DELIVERED',
      'FAILED',
      'CANCEL_REQUESTED',
      'CANCELLED',
    ])
    .meta({ description: 'The state of the message at the time of the log entry.' })
    .exactOptional(),
  error: z
    .string()
    .meta({ description: 'The error message if the log entry corresponds to an error state.' })
    .exactOptional(),
  nextDeliveryTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The next scheduled time of the message. (Unix timestamp in milliseconds)',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'The URL to which the message is being delivered.' })
    .exactOptional(),
  topicName: z
    .string()
    .meta({
      description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
    })
    .exactOptional(),
  endpointName: z
    .string()
    .meta({
      description:
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
    })
    .exactOptional(),
  scheduleId: z
    .string()
    .meta({
      description: 'The scheduleId of the message if the message is triggered by a schedule',
    })
    .exactOptional(),
  queueName: z
    .string()
    .meta({ description: 'The name of the queue if the message is enqueued to a queue.' })
    .exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'The status code of the response. Only set if the state is ERROR' })
    .exactOptional(),
  responseBody: z
    .string()
    .meta({
      description: 'The base64 encoded body of the response. Only set if the state is ERROR',
    })
    .exactOptional(),
  responseHeaders: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The headers of the response. Only set if the state is ERROR' })
    .exactOptional(),
  timeout: z
    .int()
    .meta({
      description:
        'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
    })
    .exactOptional(),
  method: z
    .string()
    .meta({ description: 'HTTP method of the message for outgoing request' })
    .exactOptional(),
  callback: z
    .string()
    .meta({
      description: 'Callback is the URL address where QStash sends the response of a publish',
    })
    .exactOptional(),
  callbackHeaders: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The headers sent to the callback URL' })
    .exactOptional(),
  failureCallback: z
    .string()
    .meta({
      description:
        'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
    })
    .exactOptional(),
  failureCallbackHeaders: z
    .record(z.string(), z.array(z.string()))
    .meta({ description: 'The headers sent to the failure callback URL' })
    .exactOptional(),
  maxRetries: z
    .int()
    .meta({ description: 'The maximum number of retries for the message' })
    .exactOptional(),
  retryDelayExpression: z
    .string()
    .meta({ description: 'The retry delay expression used for calculating retry delays' })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description: 'The label assigned to the message. Deprecated in favor of `labels`.',
      deprecated: true,
    })
    .exactOptional(),
  labels: z
    .array(z.string())
    .meta({ description: 'The list of labels assigned to the message.' })
    .exactOptional(),
})

export type LogEntry = z.infer<typeof LogEntrySchema>

export const BulkActionSchema = z.object({
  actionId: z.string().meta({ description: 'The ID of the bulk action.' }).exactOptional(),
  kind: z.literal('cancel').meta({ description: 'The kind of the bulk action.' }).exactOptional(),
  state: z
    .enum(['IN_PROGRESS', 'FINISHED'])
    .meta({
      description:
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
    })
    .exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of in-progress messages that matched the filter when the bulk action was created.',
    })
    .exactOptional(),
  processed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of messages processed by the bulk action so far.' })
    .exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
    })
    .exactOptional(),
  completedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
    })
    .exactOptional(),
  filter: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description:
        'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
      examples: [{ queueName: ['my-queue'], label: ['label_1', 'label_2'] }],
    })
    .exactOptional(),
})

export type BulkAction = z.infer<typeof BulkActionSchema>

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
  param: z.object({ destination: z.string() }),
  header: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: z.object({}),
  response: z.xor([
    PublishResponseSchema.meta({ description: 'Published to a URL destination' }),
    z
      .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
      .meta({
        description:
          'Published to URL Group and created multiple messages for each endpoint the URL Group',
      }),
  ]),
})

export const postV2EnqueueQueueNameDestinationHandler = defineHandler({
  param: z.object({ queueName: z.string(), destination: z.string() }),
  header: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: z.object({}),
  response: z.xor([
    PublishResponseSchema.meta({ description: 'Enqueued a message to a URL destination' }),
    z
      .object({ messages: z.array(PublishToUrlGroupResponseSchema).exactOptional() })
      .meta({
        description:
          'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      }),
  ]),
})

export const postV2BatchHandler = defineHandler({
  json: z.array(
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
  response: z.array(PublishResponseSchema),
})

export const getV2MessagesMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  response: MessageSchema,
})

export const deleteV2MessagesMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  response: z.object({
    cancelled: z
      .int()
      .meta({ description: 'Number of messages cancelled. Always `1`.' })
      .exactOptional(),
  }),
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
})

export const deleteV2MessagesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    toDate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    cancelled: z
      .int()
      .meta({
        description:
          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
      })
      .exactOptional(),
    actionId: z
      .string()
      .meta({
        description:
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      })
      .exactOptional(),
  }),
})

export const getV2BulkActionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
  }),
  response: z.object({
    bulkActions: z.array(BulkActionSchema).exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      })
      .exactOptional(),
  }),
})

export const getV2BulkActionsActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  response: BulkActionSchema,
})

export const getV2QueuesHandler = defineHandler({ response: z.array(QueueSchema) })

export const postV2QueuesHandler = defineHandler({
  json: z.object({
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
})

export const getV2QueuesQueueNameHandler = defineHandler({
  param: z.object({ queueName: z.string() }),
  response: QueueSchema,
})

export const deleteV2QueuesQueueNameHandler = defineHandler({
  param: z.object({ queueName: z.string() }),
})

export const postV2QueuesQueueNamePauseHandler = defineHandler({
  param: z.object({ queueName: z.string() }),
})

export const postV2QueuesQueueNameResumeHandler = defineHandler({
  param: z.object({ queueName: z.string() }),
})

export const postV2SchedulesDestinationHandler = defineHandler({
  param: z.object({ destination: z.string() }),
  header: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  json: z.object({}),
  response: z.object({
    scheduleId: z
      .string()
      .meta({ description: 'Unique identifier for the schedule' })
      .exactOptional(),
  }),
})

export const getV2SchedulesHandler = defineHandler({ response: z.array(ScheduleSchema) })

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({ scheduleId: z.string() }),
  response: ScheduleSchema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: z.object({ scheduleId: z.string() }),
})

export const postV2SchedulesScheduleIdPauseHandler = defineHandler({
  param: z.object({ scheduleId: z.string() }),
})

export const postV2SchedulesScheduleIdResumeHandler = defineHandler({
  param: z.object({ scheduleId: z.string() }),
})

export const getV2TopicsHandler = defineHandler({ response: z.array(URLGroupSchema) })

export const getV2TopicsUrlGroupNameHandler = defineHandler({
  param: z.object({ urlGroupName: z.string() }),
  response: URLGroupSchema,
})

export const deleteV2TopicsUrlGroupNameHandler = defineHandler({
  param: z.object({ urlGroupName: z.string() }),
})

export const postV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: z.object({ urlGroupName: z.string() }),
  json: z.object({
    endpoints: z.array(
      z.object({
        url: z.string().meta({ description: 'The URL of the endpoint' }),
        name: z.string().meta({ description: 'Optional name for the endpoint' }).exactOptional(),
      }),
    ),
  }),
})

export const deleteV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: z.object({ urlGroupName: z.string() }),
  json: z.object({
    endpoints: z
      .array(EndpointSchema)
      .meta({
        description:
          'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
      }),
  }),
})

export const getV2DlqHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      })
      .exactOptional(),
    messages: z.array(DLQMessageSchema).exactOptional(),
  }),
})

export const deleteV2DlqHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(100)
      .exactOptional(),
  }),
  response: z.object({
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      })
      .exactOptional(),
    deleted: z
      .int()
      .meta({ description: 'The number of messages that were deleted.' })
      .exactOptional(),
  }),
})

export const getV2DlqDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  response: DLQMessageSchema,
})

export const deleteV2DlqDlqIdHandler = defineHandler({ param: z.object({ dlqId: z.string() }) })

export const postV2DlqRetryDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  response: PublishResponseSchema,
})

export const postV2DlqRetryHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      })
      .exactOptional(),
    responses: z.array(PublishResponseSchema).exactOptional(),
  }),
})

export const getV2FlowControlHandler = defineHandler({ response: z.array(FlowControlKeySchema) })

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  response: FlowControlKeySchema,
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  query: z.object({
    parallelism: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    rate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    period: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  query: z.object({
    parallelism: z.stringbool().default(false).exactOptional(),
    rate: z.stringbool().default(false).exactOptional(),
  }),
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: z.object({
    parallelismMax: z
      .int()
      .meta({ description: 'The configured maximum global parallelism' })
      .exactOptional(),
    parallelismCount: z
      .int()
      .meta({ description: 'The current number of messages running globally in parallel' })
      .exactOptional(),
  }),
})

export const getV2KeysHandler = defineHandler({ response: SigningKeysSchema })

export const postV2KeysRotateHandler = defineHandler({ response: SigningKeysSchema })

export const getV2LogsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
      })
      .exactOptional(),
    logs: z.array(LogEntrySchema).exactOptional(),
  }),
})

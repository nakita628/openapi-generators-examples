import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.object({ error: v.pipe(v.string(), v.description('Error message')) })

export type Error = v.InferOutput<typeof ErrorSchema>

export const MessageSchema = v.partial(
  v.object({
    messageId: v.pipe(v.string(), v.description('Unique identifier for the message')),
    url: v.pipe(v.string(), v.description('The URL to which the message should be delivered.')),
    topicName: v.pipe(
      v.string(),
      v.description('The URL Group (a.k.a. topic) name if this message was sent to a URL Group.'),
    ),
    endpointName: v.pipe(
      v.string(),
      v.description(
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
      ),
    ),
    method: v.pipe(v.string(), v.description('The HTTP method to use for the message.')),
    header: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The HTTP headers sent to your API.'),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      ),
    ),
    bodyBase64: v.pipe(
      v.string(),
      v.description(
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      ),
    ),
    maxRetries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of retries that should be attempted in case of delivery failure.'),
    ),
    notBefore: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unix timestamp in milliseconds before which the message should not be delivered.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unix timestamp in milliseconds when the message was created.'),
    ),
    callback: v.pipe(
      v.string(),
      v.description(
        'The url where we send a callback each time the message is attempted to be delivered.',
      ),
    ),
    failureCallback: v.pipe(
      v.string(),
      v.description('The url where we send a callback to after the message is failed'),
    ),
    queueName: v.pipe(
      v.string(),
      v.description('The name of the queue if the message is enqueued to a queue.'),
    ),
    scheduleId: v.pipe(
      v.string(),
      v.description('The scheduleId of the message if the message is triggered by a schedule'),
    ),
    callerIP: v.pipe(v.string(), v.description('IP address of the publisher of this message.')),
    label: v.pipe(
      v.string(),
      v.description(
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      ),
      v.metadata({ deprecated: true }),
    ),
    labels: v.pipe(
      v.array(v.string()),
      v.description('The list of labels assigned to the message by the user.'),
    ),
    flowControlKey: v.pipe(
      v.string(),
      v.description('The flow control key used for rate limiting.'),
    ),
    rate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The rate value used for flow control.'),
    ),
    period: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The period value used for flow control.'),
    ),
    parallelism: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The parallelism value used for flow control.'),
    ),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PublishResponseSchema = v.partial(
  v.object({
    messageId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the published message or the old message ID if deduplicated',
      ),
    ),
    deduplicated: v.pipe(
      v.boolean(),
      v.description('Whether this message is a duplicate and was not sent to the destination.'),
    ),
  }),
)

export type PublishResponse = v.InferOutput<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = v.partial(
  v.object({
    messageId: v.pipe(
      v.string(),
      v.description(
        'Unique identifier for the published message or the old message ID if deduplicated',
      ),
    ),
    deduplicated: v.pipe(
      v.boolean(),
      v.description('Whether this message is a duplicate and was not sent to the destination.'),
    ),
    url: v.pipe(v.string(), v.description('Destination URL of the URL Group endpoint.')),
  }),
)

export type PublishToUrlGroupResponse = v.InferOutput<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the queue.')),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The creation timestamp of the queue in Unix milliseconds'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The last update timestamp of the queue in Unix milliseconds'),
    ),
    parallelism: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of parallel consumers consuming from the queue'),
    ),
    paused: v.pipe(v.boolean(), v.description('Whether the queue is paused')),
    lag: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of unprocessed messages that exist in the queue'),
    ),
  }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const ScheduleSchema = v.object({
  scheduleId: v.pipe(v.string(), v.description('Unique identifier for the schedule')),
  cron: v.pipe(v.string(), v.description('The cron expression used to schedule the message')),
  destination: v.pipe(v.string(), v.description('The destination URL or URL Group name')),
  createdAt: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The creation timestamp of the schedule in unix milliseconds'),
  ),
  method: v.pipe(v.string(), v.description('The HTTP method used for the scheduled message')),
  header: v.optional(
    v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('Map of header names to arrays of header values'),
    ),
  ),
  body: v.optional(v.pipe(v.string(), v.description('The body of the scheduled message'))),
  retries: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of retries for the scheduled message'),
    ),
  ),
  delay: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The delay in seconds before the scheduled message is sent'),
    ),
  ),
  callback: v.optional(
    v.pipe(v.string(), v.description('The callback URL for the scheduled message')),
  ),
  failureCallback: v.optional(
    v.pipe(v.string(), v.description('The failure callback URL for the scheduled message')),
  ),
  callerIp: v.optional(
    v.pipe(v.string(), v.description('The IP address of the client that created the schedule')),
  ),
  isPaused: v.pipe(v.boolean(), v.description('Whether the schedule is paused')),
  flowControlKey: v.optional(
    v.pipe(v.string(), v.description('The flow control key used for rate limiting')),
  ),
  parallelism: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The parallelism value used for flow control'),
    ),
  ),
  rate: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('The rate value used for flow control')),
  ),
  period: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The period value used for flow control'),
    ),
  ),
  retryDelayExpression: v.optional(
    v.pipe(
      v.string(),
      v.description('The retry delay expression used for calculating retry delays'),
    ),
  ),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  labels: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The list of labels assigned to the scheduled message.'),
    ),
  ),
  lastScheduleTime: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The last time the schedule was triggered in unix milliseconds'),
    ),
  ),
  nextScheduleTime: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The next scheduled trigger time in unix milliseconds'),
    ),
  ),
  lastScheduleStates: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('The states of the last scheduled messages'),
    ),
  ),
})

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const EndpointSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the endpoint')),
    url: v.pipe(v.string(), v.description('The URL of the endpoint')),
  }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const URLGroupSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('URL Group name')),
    createdAt: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Creation timestamp of URL Group in Unix milliseconds'),
    ),
    updatedAt: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Last update timestamp of URL Group in Unix milliseconds'),
    ),
    endpoints: v.array(EndpointSchema),
  }),
)

export type URLGroup = v.InferOutput<typeof URLGroupSchema>

export const FlowControlKeySchema = v.partial(
  v.object({
    flowControlKey: v.pipe(v.string(), v.description('The flow control key name')),
    waitListSize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of messages waiting due to flow control configuration.'),
    ),
    parallelismMax: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
      ),
    ),
    parallelismCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current number of messages running in parallel.'),
    ),
    rateMax: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
      ),
    ),
    rateCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of messages dispatched in the current rate period.'),
    ),
    ratePeriod: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The length of the rate period in seconds.'),
    ),
    ratePeriodStart: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp (seconds) when the current rate period started.'),
    ),
    isPinnedParallelism: v.pipe(
      v.boolean(),
      v.description('True if the flow-control key has a pinned parallelism configuration.'),
    ),
    isPinnedRate: v.pipe(
      v.boolean(),
      v.description('True if the flow-control key has a pinned rate configuration.'),
    ),
    isPaused: v.pipe(
      v.boolean(),
      v.description(
        'True if the delivery of messages associated with the flow-control key is paused.',
      ),
    ),
  }),
)

export type FlowControlKey = v.InferOutput<typeof FlowControlKeySchema>

export const DLQMessageSchema = v.partial(
  v.object({
    messageId: v.pipe(v.string(), v.description('Unique identifier for the message')),
    url: v.pipe(v.string(), v.description('The URL to which the message should be delivered.')),
    topicName: v.pipe(
      v.string(),
      v.description('The URL Group (a.k.a. topic) name if this message was sent to a URL Group.'),
    ),
    endpointName: v.pipe(
      v.string(),
      v.description(
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
      ),
    ),
    method: v.pipe(v.string(), v.description('The HTTP method to use for the message.')),
    header: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The HTTP headers sent to your API.'),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      ),
    ),
    bodyBase64: v.pipe(
      v.string(),
      v.description(
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      ),
    ),
    maxRetries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of retries that should be attempted in case of delivery failure.'),
    ),
    notBefore: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unix timestamp in milliseconds before which the message should not be delivered.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unix timestamp in milliseconds when the message was created.'),
    ),
    callback: v.pipe(
      v.string(),
      v.description(
        'The url where we send a callback each time the message is attempted to be delivered.',
      ),
    ),
    failureCallback: v.pipe(
      v.string(),
      v.description('The url where we send a callback to after the message is failed'),
    ),
    queueName: v.pipe(
      v.string(),
      v.description('The name of the queue if the message is enqueued to a queue.'),
    ),
    scheduleId: v.pipe(
      v.string(),
      v.description('The scheduleId of the message if the message is triggered by a schedule'),
    ),
    callerIP: v.pipe(v.string(), v.description('IP address of the publisher of this message.')),
    label: v.pipe(
      v.string(),
      v.description(
        'The label of the message assigned by the user. Deprecated in favor of `labels`.',
      ),
      v.metadata({ deprecated: true }),
    ),
    labels: v.pipe(
      v.array(v.string()),
      v.description('The list of labels assigned to the message by the user.'),
    ),
    flowControlKey: v.pipe(
      v.string(),
      v.description('The flow control key used for rate limiting.'),
    ),
    rate: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The rate value used for flow control.'),
    ),
    period: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The period value used for flow control.'),
    ),
    parallelism: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The parallelism value used for flow control.'),
    ),
    responseStatus: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status code received from the destination API.'),
    ),
    responseHeader: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The HTTP response headers received from the destination API.'),
    ),
    responseBody: v.pipe(
      v.string(),
      v.description(
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
      ),
    ),
    responseBodyBase64: v.pipe(
      v.string(),
      v.description(
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
      ),
    ),
  }),
)

export type DLQMessage = v.InferOutput<typeof DLQMessageSchema>

export const SigningKeysSchema = v.partial(
  v.object({
    current: v.pipe(v.string(), v.description('The current signing key.')),
    next: v.pipe(v.string(), v.description('The next signing key.')),
  }),
)

export type SigningKeys = v.InferOutput<typeof SigningKeysSchema>

export const LogEntrySchema = v.partial(
  v.object({
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The timestamp of the log entry in Unix milliseconds'),
    ),
    messageId: v.pipe(v.string(), v.description('The message ID associated with the log entry')),
    header: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The headers of the message.'),
    ),
    body: v.pipe(v.string(), v.description('Base64 encoded body of the message.')),
    state: v.pipe(
      v.picklist([
        'CREATED',
        'ACTIVE',
        'RETRY',
        'ERROR',
        'DELIVERED',
        'FAILED',
        'CANCEL_REQUESTED',
        'CANCELLED',
      ]),
      v.description('The state of the message at the time of the log entry.'),
    ),
    error: v.pipe(
      v.string(),
      v.description('The error message if the log entry corresponds to an error state.'),
    ),
    nextDeliveryTime: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The next scheduled time of the message. (Unix timestamp in milliseconds)'),
    ),
    url: v.pipe(v.string(), v.description('The URL to which the message is being delivered.')),
    topicName: v.pipe(
      v.string(),
      v.description('The URL Group (a.k.a. topic) name if this message was sent to a URL Group.'),
    ),
    endpointName: v.pipe(
      v.string(),
      v.description(
        'The endpoint name of the message if the endpoint is given a name within the URL group.',
      ),
    ),
    scheduleId: v.pipe(
      v.string(),
      v.description('The scheduleId of the message if the message is triggered by a schedule'),
    ),
    queueName: v.pipe(
      v.string(),
      v.description('The name of the queue if the message is enqueued to a queue.'),
    ),
    responseStatus: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status code of the response. Only set if the state is ERROR'),
    ),
    responseBody: v.pipe(
      v.string(),
      v.description('The base64 encoded body of the response. Only set if the state is ERROR'),
    ),
    responseHeaders: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The headers of the response. Only set if the state is ERROR'),
    ),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
      ),
    ),
    method: v.pipe(v.string(), v.description('HTTP method of the message for outgoing request')),
    callback: v.pipe(
      v.string(),
      v.description('Callback is the URL address where QStash sends the response of a publish'),
    ),
    callbackHeaders: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The headers sent to the callback URL'),
    ),
    failureCallback: v.pipe(
      v.string(),
      v.description(
        'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
      ),
    ),
    failureCallbackHeaders: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description('The headers sent to the failure callback URL'),
    ),
    maxRetries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of retries for the message'),
    ),
    retryDelayExpression: v.pipe(
      v.string(),
      v.description('The retry delay expression used for calculating retry delays'),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label assigned to the message. Deprecated in favor of `labels`.'),
      v.metadata({ deprecated: true }),
    ),
    labels: v.pipe(
      v.array(v.string()),
      v.description('The list of labels assigned to the message.'),
    ),
  }),
)

export type LogEntry = v.InferOutput<typeof LogEntrySchema>

export const BulkActionSchema = v.partial(
  v.object({
    actionId: v.pipe(v.string(), v.description('The ID of the bulk action.')),
    kind: v.pipe(v.literal('cancel'), v.description('The kind of the bulk action.')),
    state: v.pipe(
      v.picklist(['IN_PROGRESS', 'FINISHED']),
      v.description(
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      ),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The number of in-progress messages that matched the filter when the bulk action was created.',
      ),
    ),
    processed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of messages processed by the bulk action so far.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The creation time of the bulk action, in milliseconds (Unix timestamp).'),
    ),
    completedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      ),
    ),
    filter: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
      ),
      v.metadata({ examples: [{ queueName: ['my-queue'], label: ['label_1', 'label_2'] }] }),
    ),
  }),
)

export type BulkAction = v.InferOutput<typeof BulkActionSchema>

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
  param: v.object({ destination: v.string() }),
  header: v.object({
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
  json: v.object({}),
  response: v.union([
    v.pipe(PublishResponseSchema, v.description('Published to a URL destination')),
    v.pipe(
      v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
      v.description(
        'Published to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    ),
  ]),
})

export const postV2EnqueueQueueNameDestinationHandler = defineHandler({
  param: v.object({ queueName: v.string(), destination: v.string() }),
  header: v.object({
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
  json: v.object({}),
  response: v.union([
    v.pipe(PublishResponseSchema, v.description('Enqueued a message to a URL destination')),
    v.pipe(
      v.partial(v.object({ messages: v.array(PublishToUrlGroupResponseSchema) })),
      v.description(
        'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    ),
  ]),
})

export const postV2BatchHandler = defineHandler({
  json: v.array(
    v.object({
      destination: v.pipe(
        v.string(),
        v.description(
          'Destination can either be a valid URL where the message gets sent to, or a URL Group name. \n- If the destination is a URL, make sure the URL is prefixed with a valid protocol (http:// or https://)\n- If the destination is a URL Group, a new message will be created for each endpoint in the group.\n\nNote that destination must be publicly accessible over the internet. If you are working with local endpoints, consider using QStash local development server or a public tunnel service.\n',
        ),
      ),
      body: v.optional(
        v.pipe(v.string(), v.description('The raw request message passed to the endpoints as is')),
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
  response: v.array(PublishResponseSchema),
})

export const getV2MessagesMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  response: MessageSchema,
})

export const deleteV2MessagesMessageIdHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  response: v.partial(
    v.object({
      cancelled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of messages cancelled. Always `1`.'),
      ),
    }),
  ),
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
})

export const deleteV2MessagesHandler = defineHandler({
  query: v.object({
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
  response: v.partial(
    v.object({
      cancelled: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
        ),
      ),
      actionId: v.pipe(
        v.string(),
        v.description(
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
        ),
      ),
    }),
  ),
})

export const getV2BulkActionsHandler = defineHandler({
  query: v.object({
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
  response: v.partial(
    v.object({
      bulkActions: v.array(BulkActionSchema),
      cursor: v.pipe(
        v.string(),
        v.description(
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
        ),
      ),
    }),
  ),
})

export const getV2BulkActionsActionIdHandler = defineHandler({
  param: v.object({ actionId: v.string() }),
  response: BulkActionSchema,
})

export const getV2QueuesHandler = defineHandler({ response: v.array(QueueSchema) })

export const postV2QueuesHandler = defineHandler({
  json: v.object({
    queueName: v.pipe(v.string(), v.description('The name of the queue')),
    parallelism: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description(
        'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
      ),
    ),
  }),
})

export const getV2QueuesQueueNameHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
  response: QueueSchema,
})

export const deleteV2QueuesQueueNameHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
})

export const postV2QueuesQueueNamePauseHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
})

export const postV2QueuesQueueNameResumeHandler = defineHandler({
  param: v.object({ queueName: v.string() }),
})

export const postV2SchedulesDestinationHandler = defineHandler({
  param: v.object({ destination: v.string() }),
  header: v.object({
    'upstash-cron': v.pipe(
      v.string(),
      v.metadata({ examples: ['*/5 * * * *', 'CRON_TZ=America/New_York */5 * * * *'] }),
    ),
    'upstash-schedule-id': v.optional(v.string()),
    'content-type': v.optional(v.string()),
    'upstash-method': v.optional(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']), 'POST'),
    'upstash-timeout': v.optional(v.pipe(v.string(), v.metadata({ examples: ['5s', '2m', '1h'] }))),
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
  json: v.object({}),
  response: v.partial(
    v.object({
      scheduleId: v.pipe(v.string(), v.description('Unique identifier for the schedule')),
    }),
  ),
})

export const getV2SchedulesHandler = defineHandler({ response: v.array(ScheduleSchema) })

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({ scheduleId: v.string() }),
  response: ScheduleSchema,
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: v.object({ scheduleId: v.string() }),
})

export const postV2SchedulesScheduleIdPauseHandler = defineHandler({
  param: v.object({ scheduleId: v.string() }),
})

export const postV2SchedulesScheduleIdResumeHandler = defineHandler({
  param: v.object({ scheduleId: v.string() }),
})

export const getV2TopicsHandler = defineHandler({ response: v.array(URLGroupSchema) })

export const getV2TopicsUrlGroupNameHandler = defineHandler({
  param: v.object({ urlGroupName: v.string() }),
  response: URLGroupSchema,
})

export const deleteV2TopicsUrlGroupNameHandler = defineHandler({
  param: v.object({ urlGroupName: v.string() }),
})

export const postV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: v.object({ urlGroupName: v.string() }),
  json: v.object({
    endpoints: v.array(
      v.object({
        url: v.pipe(v.string(), v.description('The URL of the endpoint')),
        name: v.optional(v.pipe(v.string(), v.description('Optional name for the endpoint'))),
      }),
    ),
  }),
})

export const deleteV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: v.object({ urlGroupName: v.string() }),
  json: v.object({
    endpoints: v.pipe(
      v.array(EndpointSchema),
      v.description(
        'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
      ),
    ),
  }),
})

export const getV2DlqHandler = defineHandler({
  query: v.object({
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
  response: v.partial(
    v.object({
      cursor: v.pipe(
        v.string(),
        v.description(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
      ),
      messages: v.array(DLQMessageSchema),
    }),
  ),
})

export const deleteV2DlqHandler = defineHandler({
  query: v.object({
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
  response: v.partial(
    v.object({
      cursor: v.pipe(
        v.string(),
        v.description(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
      ),
      deleted: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of messages that were deleted.'),
      ),
    }),
  ),
})

export const getV2DlqDlqIdHandler = defineHandler({
  param: v.object({ dlqId: v.string() }),
  response: DLQMessageSchema,
})

export const deleteV2DlqDlqIdHandler = defineHandler({ param: v.object({ dlqId: v.string() }) })

export const postV2DlqRetryDlqIdHandler = defineHandler({
  param: v.object({ dlqId: v.string() }),
  response: PublishResponseSchema,
})

export const postV2DlqRetryHandler = defineHandler({
  query: v.partial(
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
  response: v.partial(
    v.object({
      cursor: v.pipe(
        v.string(),
        v.description(
          'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
        ),
      ),
      responses: v.array(PublishResponseSchema),
    }),
  ),
})

export const getV2FlowControlHandler = defineHandler({ response: v.array(FlowControlKeySchema) })

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
  response: FlowControlKeySchema,
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
  query: v.partial(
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
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
  query: v.object({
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
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: v.object({ flowControlKey: v.string() }),
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: v.partial(
    v.object({
      parallelismMax: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The configured maximum global parallelism'),
      ),
      parallelismCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current number of messages running globally in parallel'),
      ),
    }),
  ),
})

export const getV2KeysHandler = defineHandler({ response: SigningKeysSchema })

export const postV2KeysRotateHandler = defineHandler({ response: SigningKeysSchema })

export const getV2LogsHandler = defineHandler({
  query: v.object({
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
  response: v.partial(
    v.object({
      cursor: v.pipe(
        v.string(),
        v.description(
          'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
        ),
      ),
      logs: v.array(LogEntrySchema),
    }),
  ),
})

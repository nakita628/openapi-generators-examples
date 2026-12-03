import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.object({ error: v.pipe(v.string(), v.description('Error message')) }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const MessageSchema = v.pipe(
  v.partial(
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
        v.description(
          'The number of retries that should be attempted in case of delivery failure.',
        ),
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
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PublishResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PublishResponse' }),
)

export type PublishResponse = v.InferOutput<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PublishToUrlGroupResponse' }),
)

export type PublishToUrlGroupResponse = v.InferOutput<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Queue' }),
)

export type Queue = v.InferOutput<typeof QueueSchema>

export const ScheduleSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The rate value used for flow control'),
      ),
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
  }),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the endpoint')),
      url: v.pipe(v.string(), v.description('The URL of the endpoint')),
    }),
  ),
  v.metadata({ ref: 'Endpoint' }),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const URLGroupSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'URLGroup' }),
)

export type URLGroup = v.InferOutput<typeof URLGroupSchema>

export const FlowControlKeySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'FlowControlKey' }),
)

export type FlowControlKey = v.InferOutput<typeof FlowControlKeySchema>

export const DLQMessageSchema = v.pipe(
  v.partial(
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
        v.description(
          'The number of retries that should be attempted in case of delivery failure.',
        ),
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
  ),
  v.metadata({ ref: 'DLQMessage' }),
)

export type DLQMessage = v.InferOutput<typeof DLQMessageSchema>

export const SigningKeysSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(v.string(), v.description('The current signing key.')),
      next: v.pipe(v.string(), v.description('The next signing key.')),
    }),
  ),
  v.metadata({ ref: 'SigningKeys' }),
)

export type SigningKeys = v.InferOutput<typeof SigningKeysSchema>

export const LogEntrySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LogEntry' }),
)

export type LogEntry = v.InferOutput<typeof LogEntrySchema>

export const BulkActionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BulkAction' }),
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

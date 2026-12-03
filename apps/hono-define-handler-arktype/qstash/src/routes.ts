import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ error: type('string').describe('Error message') })

export type Error = typeof ErrorSchema.infer

export const MessageSchema = type({
  'messageId?': type('string').describe('Unique identifier for the message'),
  'url?': type('string').describe('The URL to which the message should be delivered.'),
  'topicName?': type('string').describe(
    'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
  ),
  'endpointName?': type('string').describe(
    'The endpoint name of the message if the endpoint is given a name within the URL group.',
  ),
  'method?': type('string').describe('The HTTP method to use for the message.'),
  'header?': type({ '[string]': 'string[]' }).describe('The HTTP headers sent to your API.'),
  'body?': type('string').describe(
    'The body of the message if it is composed of utf8 chars only, empty otherwise.',
  ),
  'bodyBase64?': type('string').describe(
    'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
  ),
  'maxRetries?': type('number.integer').describe(
    'The number of retries that should be attempted in case of delivery failure.',
  ),
  'notBefore?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unix timestamp in milliseconds before which the message should not be delivered.',
    ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unix timestamp in milliseconds when the message was created.'),
  'callback?': type('string').describe(
    'The url where we send a callback each time the message is attempted to be delivered.',
  ),
  'failureCallback?': type('string').describe(
    'The url where we send a callback to after the message is failed',
  ),
  'queueName?': type('string').describe(
    'The name of the queue if the message is enqueued to a queue.',
  ),
  'scheduleId?': type('string').describe(
    'The scheduleId of the message if the message is triggered by a schedule',
  ),
  'callerIP?': type('string').describe('IP address of the publisher of this message.'),
  'label?': type('string').describe(
    'The label of the message assigned by the user. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('The list of labels assigned to the message by the user.'),
  'flowControlKey?': type('string').describe('The flow control key used for rate limiting.'),
  'rate?': type('number.integer').describe('The rate value used for flow control.'),
  'period?': type('number.integer').describe('The period value used for flow control.'),
  'parallelism?': type('number.integer').describe('The parallelism value used for flow control.'),
})

export type Message = typeof MessageSchema.infer

export const PublishResponseSchema = type({
  'messageId?': type('string').describe(
    'Unique identifier for the published message or the old message ID if deduplicated',
  ),
  'deduplicated?': type('boolean').describe(
    'Whether this message is a duplicate and was not sent to the destination.',
  ),
})

export type PublishResponse = typeof PublishResponseSchema.infer

export const PublishToUrlGroupResponseSchema = type({
  'messageId?': type('string').describe(
    'Unique identifier for the published message or the old message ID if deduplicated',
  ),
  'deduplicated?': type('boolean').describe(
    'Whether this message is a duplicate and was not sent to the destination.',
  ),
  'url?': type('string').describe('Destination URL of the URL Group endpoint.'),
})

export type PublishToUrlGroupResponse = typeof PublishToUrlGroupResponseSchema.infer

export const QueueSchema = type({
  'name?': type('string').describe('The name of the queue.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the queue in Unix milliseconds'),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The last update timestamp of the queue in Unix milliseconds'),
  'parallelism?': type('number.integer').describe(
    'The number of parallel consumers consuming from the queue',
  ),
  'paused?': type('boolean').describe('Whether the queue is paused'),
  'lag?': type('number.integer').describe(
    'The number of unprocessed messages that exist in the queue',
  ),
})

export type Queue = typeof QueueSchema.infer

export const ScheduleSchema = type({
  scheduleId: type('string').describe('Unique identifier for the schedule'),
  cron: type('string').describe('The cron expression used to schedule the message'),
  destination: type('string').describe('The destination URL or URL Group name'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the schedule in unix milliseconds'),
  method: type('string').describe('The HTTP method used for the scheduled message'),
  'header?': type({ '[string]': 'string[]' }).describe(
    'Map of header names to arrays of header values',
  ),
  'body?': type('string').describe('The body of the scheduled message'),
  'retries?': type('number.integer').describe('The number of retries for the scheduled message'),
  'delay?': type('number.integer').describe(
    'The delay in seconds before the scheduled message is sent',
  ),
  'callback?': type('string').describe('The callback URL for the scheduled message'),
  'failureCallback?': type('string').describe('The failure callback URL for the scheduled message'),
  'callerIp?': type('string').describe('The IP address of the client that created the schedule'),
  isPaused: type('boolean').describe('Whether the schedule is paused'),
  'flowControlKey?': type('string').describe('The flow control key used for rate limiting'),
  'parallelism?': type('number.integer').describe('The parallelism value used for flow control'),
  'rate?': type('number.integer').describe('The rate value used for flow control'),
  'period?': type('number.integer').describe('The period value used for flow control'),
  'retryDelayExpression?': type('string').describe(
    'The retry delay expression used for calculating retry delays',
  ),
  'label?': type('string').describe(
    'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('The list of labels assigned to the scheduled message.'),
  'lastScheduleTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The last time the schedule was triggered in unix milliseconds'),
  'nextScheduleTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The next scheduled trigger time in unix milliseconds'),
  'lastScheduleStates?': type({ '[string]': 'string' }).describe(
    'The states of the last scheduled messages',
  ),
})

export type Schedule = typeof ScheduleSchema.infer

export const EndpointSchema = type({
  'name?': type('string').describe('The name of the endpoint'),
  'url?': type('string').describe('The URL of the endpoint'),
})

export type Endpoint = typeof EndpointSchema.infer

export const URLGroupSchema = type({
  'name?': type('string').describe('URL Group name'),
  'createdAt?': type('number.integer').describe(
    'Creation timestamp of URL Group in Unix milliseconds',
  ),
  'updatedAt?': type('number.integer').describe(
    'Last update timestamp of URL Group in Unix milliseconds',
  ),
  'endpoints?': type(EndpointSchema).array(),
})

export type URLGroup = typeof URLGroupSchema.infer

export const FlowControlKeySchema = type({
  'flowControlKey?': type('string').describe('The flow control key name'),
  'waitListSize?': type('number.integer').describe(
    'The number of messages waiting due to flow control configuration.',
  ),
  'parallelismMax?': type('number.integer').describe(
    'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
  ),
  'parallelismCount?': type('number.integer').describe(
    'The current number of messages running in parallel.',
  ),
  'rateMax?': type('number.integer').describe(
    'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
  ),
  'rateCount?': type('number.integer').describe(
    'The number of messages dispatched in the current rate period.',
  ),
  'ratePeriod?': type('number.integer').describe('The length of the rate period in seconds.'),
  'ratePeriodStart?': type('number.integer').describe(
    'Unix timestamp (seconds) when the current rate period started.',
  ),
  'isPinnedParallelism?': type('boolean').describe(
    'True if the flow-control key has a pinned parallelism configuration.',
  ),
  'isPinnedRate?': type('boolean').describe(
    'True if the flow-control key has a pinned rate configuration.',
  ),
  'isPaused?': type('boolean').describe(
    'True if the delivery of messages associated with the flow-control key is paused.',
  ),
})

export type FlowControlKey = typeof FlowControlKeySchema.infer

export const DLQMessageSchema = type({
  'messageId?': type('string').describe('Unique identifier for the message'),
  'url?': type('string').describe('The URL to which the message should be delivered.'),
  'topicName?': type('string').describe(
    'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
  ),
  'endpointName?': type('string').describe(
    'The endpoint name of the message if the endpoint is given a name within the URL group.',
  ),
  'method?': type('string').describe('The HTTP method to use for the message.'),
  'header?': type({ '[string]': 'string[]' }).describe('The HTTP headers sent to your API.'),
  'body?': type('string').describe(
    'The body of the message if it is composed of utf8 chars only, empty otherwise.',
  ),
  'bodyBase64?': type('string').describe(
    'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
  ),
  'maxRetries?': type('number.integer').describe(
    'The number of retries that should be attempted in case of delivery failure.',
  ),
  'notBefore?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unix timestamp in milliseconds before which the message should not be delivered.',
    ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unix timestamp in milliseconds when the message was created.'),
  'callback?': type('string').describe(
    'The url where we send a callback each time the message is attempted to be delivered.',
  ),
  'failureCallback?': type('string').describe(
    'The url where we send a callback to after the message is failed',
  ),
  'queueName?': type('string').describe(
    'The name of the queue if the message is enqueued to a queue.',
  ),
  'scheduleId?': type('string').describe(
    'The scheduleId of the message if the message is triggered by a schedule',
  ),
  'callerIP?': type('string').describe('IP address of the publisher of this message.'),
  'label?': type('string').describe(
    'The label of the message assigned by the user. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('The list of labels assigned to the message by the user.'),
  'flowControlKey?': type('string').describe('The flow control key used for rate limiting.'),
  'rate?': type('number.integer').describe('The rate value used for flow control.'),
  'period?': type('number.integer').describe('The period value used for flow control.'),
  'parallelism?': type('number.integer').describe('The parallelism value used for flow control.'),
  'responseStatus?': type('number.integer').describe(
    'The HTTP status code received from the destination API.',
  ),
  'responseHeader?': type({ '[string]': 'string[]' }).describe(
    'The HTTP response headers received from the destination API.',
  ),
  'responseBody?': type('string').describe(
    'The body of the response if it is composed of utf8 chars only, empty otherwise.',
  ),
  'responseBodyBase64?': type('string').describe(
    'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
  ),
})

export type DLQMessage = typeof DLQMessageSchema.infer

export const SigningKeysSchema = type({
  'current?': type('string').describe('The current signing key.'),
  'next?': type('string').describe('The next signing key.'),
})

export type SigningKeys = typeof SigningKeysSchema.infer

export const LogEntrySchema = type({
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp of the log entry in Unix milliseconds'),
  'messageId?': type('string').describe('The message ID associated with the log entry'),
  'header?': type({ '[string]': 'string[]' }).describe('The headers of the message.'),
  'body?': type('string').describe('Base64 encoded body of the message.'),
  'state?': type(
    "'CREATED' | 'ACTIVE' | 'RETRY' | 'ERROR' | 'DELIVERED' | 'FAILED' | 'CANCEL_REQUESTED' | 'CANCELLED'",
  ).describe('The state of the message at the time of the log entry.'),
  'error?': type('string').describe(
    'The error message if the log entry corresponds to an error state.',
  ),
  'nextDeliveryTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The next scheduled time of the message. (Unix timestamp in milliseconds)'),
  'url?': type('string').describe('The URL to which the message is being delivered.'),
  'topicName?': type('string').describe(
    'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
  ),
  'endpointName?': type('string').describe(
    'The endpoint name of the message if the endpoint is given a name within the URL group.',
  ),
  'scheduleId?': type('string').describe(
    'The scheduleId of the message if the message is triggered by a schedule',
  ),
  'queueName?': type('string').describe(
    'The name of the queue if the message is enqueued to a queue.',
  ),
  'responseStatus?': type('number.integer').describe(
    'The status code of the response. Only set if the state is ERROR',
  ),
  'responseBody?': type('string').describe(
    'The base64 encoded body of the response. Only set if the state is ERROR',
  ),
  'responseHeaders?': type({ '[string]': 'string[]' }).describe(
    'The headers of the response. Only set if the state is ERROR',
  ),
  'timeout?': type('number.integer').describe(
    'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
  ),
  'method?': type('string').describe('HTTP method of the message for outgoing request'),
  'callback?': type('string').describe(
    'Callback is the URL address where QStash sends the response of a publish',
  ),
  'callbackHeaders?': type({ '[string]': 'string[]' }).describe(
    'The headers sent to the callback URL',
  ),
  'failureCallback?': type('string').describe(
    'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
  ),
  'failureCallbackHeaders?': type({ '[string]': 'string[]' }).describe(
    'The headers sent to the failure callback URL',
  ),
  'maxRetries?': type('number.integer').describe('The maximum number of retries for the message'),
  'retryDelayExpression?': type('string').describe(
    'The retry delay expression used for calculating retry delays',
  ),
  'label?': type('string').describe(
    'The label assigned to the message. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('The list of labels assigned to the message.'),
})

export type LogEntry = typeof LogEntrySchema.infer

export const BulkActionSchema = type({
  'actionId?': type('string').describe('The ID of the bulk action.'),
  'kind?': type("'cancel'").describe('The kind of the bulk action.'),
  'state?': type("'IN_PROGRESS' | 'FINISHED'").describe(
    'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
  ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of in-progress messages that matched the filter when the bulk action was created.',
    ),
  'processed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of messages processed by the bulk action so far.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation time of the bulk action, in milliseconds (Unix timestamp).'),
  'completedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
    ),
  'filter?': type({ '[string]': 'string[]' }).describe(
    'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
  ),
})

export type BulkAction = typeof BulkActionSchema.infer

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
  param: { '~standard': type({ destination: 'string' })['~standard'] },
  header: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type(PublishResponseSchema.describe('Published to a URL destination')).or(
      type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
        'Published to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    )['~standard'],
  },
})

export const postV2EnqueueQueueNameDestinationHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string', destination: 'string' })['~standard'] },
  header: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type(PublishResponseSchema.describe('Enqueued a message to a URL destination')).or(
      type({ 'messages?': type(PublishToUrlGroupResponseSchema).array() }).describe(
        'Enqueued to URL Group and created multiple messages for each endpoint the URL Group',
      ),
    )['~standard'],
  },
})

export const postV2BatchHandler = defineHandler({
  json: {
    '~standard': type(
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
    ).array()['~standard'],
  },
  response: { '~standard': type(PublishResponseSchema).array()['~standard'] },
})

export const getV2MessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV2MessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'cancelled?': type('number.integer').describe('Number of messages cancelled. Always `1`.'),
    })['~standard'],
  },
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
})

export const deleteV2MessagesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cancelled?': type('number.integer').describe(
        'When cancelling by `messageIds`, the number of messages cancelled.\n\nFor filter-based cancels, the number of in-progress messages that matched the filters when the request was accepted.\n',
      ),
      'actionId?': type('string').describe(
        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      ),
    })['~standard'],
  },
})

export const getV2BulkActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'state?': "'IN_PROGRESS' | 'FINISHED'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'bulkActions?': type(BulkActionSchema).array(),
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      ),
    })['~standard'],
  },
})

export const getV2BulkActionsActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  response: { '~standard': BulkActionSchema['~standard'] },
})

export const getV2QueuesHandler = defineHandler({
  response: { '~standard': type(QueueSchema).array()['~standard'] },
})

export const postV2QueuesHandler = defineHandler({
  json: {
    '~standard': type({
      queueName: type('string').describe('The name of the queue'),
      parallelism: type('number.integer >= 1').describe(
        'The number of parallel consumers consuming from the queue. Must be greater than 0.\n',
      ),
    })['~standard'],
  },
})

export const getV2QueuesQueueNameHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
  response: { '~standard': QueueSchema['~standard'] },
})

export const deleteV2QueuesQueueNameHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
})

export const postV2QueuesQueueNamePauseHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
})

export const postV2QueuesQueueNameResumeHandler = defineHandler({
  param: { '~standard': type({ queueName: 'string' })['~standard'] },
})

export const postV2SchedulesDestinationHandler = defineHandler({
  param: { '~standard': type({ destination: 'string' })['~standard'] },
  header: {
    '~standard': type({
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
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'scheduleId?': type('string').describe('Unique identifier for the schedule'),
    })['~standard'],
  },
})

export const getV2SchedulesHandler = defineHandler({
  response: { '~standard': type(ScheduleSchema).array()['~standard'] },
})

export const getV2SchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ scheduleId: 'string' })['~standard'] },
  response: { '~standard': ScheduleSchema['~standard'] },
})

export const deleteV2SchedulesScheduleIdHandler = defineHandler({
  param: { '~standard': type({ scheduleId: 'string' })['~standard'] },
})

export const postV2SchedulesScheduleIdPauseHandler = defineHandler({
  param: { '~standard': type({ scheduleId: 'string' })['~standard'] },
})

export const postV2SchedulesScheduleIdResumeHandler = defineHandler({
  param: { '~standard': type({ scheduleId: 'string' })['~standard'] },
})

export const getV2TopicsHandler = defineHandler({
  response: { '~standard': type(URLGroupSchema).array()['~standard'] },
})

export const getV2TopicsUrlGroupNameHandler = defineHandler({
  param: { '~standard': type({ urlGroupName: 'string' })['~standard'] },
  response: { '~standard': URLGroupSchema['~standard'] },
})

export const deleteV2TopicsUrlGroupNameHandler = defineHandler({
  param: { '~standard': type({ urlGroupName: 'string' })['~standard'] },
})

export const postV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: { '~standard': type({ urlGroupName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      endpoints: type(
        type({
          url: type('string').describe('The URL of the endpoint'),
          'name?': type('string').describe('Optional name for the endpoint'),
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteV2TopicsUrlGroupNameEndpointsHandler = defineHandler({
  param: { '~standard': type({ urlGroupName: 'string' })['~standard'] },
  json: {
    '~standard': type({
      endpoints: type(EndpointSchema)
        .array()
        .describe(
          'Then list of endpoints to remove from URL Group. Either name or url must be provided.',
        ),
    })['~standard'],
  },
})

export const getV2DlqHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'messages?': type(DLQMessageSchema).array(),
    })['~standard'],
  },
})

export const deleteV2DlqHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'deleted?': type('number.integer').describe('The number of messages that were deleted.'),
    })['~standard'],
  },
})

export const getV2DlqDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  response: { '~standard': DLQMessageSchema['~standard'] },
})

export const deleteV2DlqDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
})

export const postV2DlqRetryDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  response: { '~standard': PublishResponseSchema['~standard'] },
})

export const postV2DlqRetryHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all messages. \nIf no cursor is returned, you have reached the end of the messages.\n',
      ),
      'responses?': type(PublishResponseSchema).array(),
    })['~standard'],
  },
})

export const getV2FlowControlHandler = defineHandler({
  response: { '~standard': type(FlowControlKeySchema).array()['~standard'] },
})

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  response: { '~standard': FlowControlKeySchema['~standard'] },
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'parallelism?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: {
    '~standard': type({
      'parallelismMax?': type('number.integer').describe(
        'The configured maximum global parallelism',
      ),
      'parallelismCount?': type('number.integer').describe(
        'The current number of messages running globally in parallel',
      ),
    })['~standard'],
  },
})

export const getV2KeysHandler = defineHandler({
  response: { '~standard': SigningKeysSchema['~standard'] },
})

export const postV2KeysRotateHandler = defineHandler({
  response: { '~standard': SigningKeysSchema['~standard'] },
})

export const getV2LogsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all logs. \nIf no cursor is returned, you have reached the end of the logs.\n',
      ),
      'logs?': type(LogEntrySchema).array(),
    })['~standard'],
  },
})

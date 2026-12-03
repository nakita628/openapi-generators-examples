import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({ error: type('string').describe('Error message') }).configure({
  ref: 'Error',
})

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
}).configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const PublishResponseSchema = type({
  'messageId?': type('string').describe(
    'Unique identifier for the published message or the old message ID if deduplicated',
  ),
  'deduplicated?': type('boolean').describe(
    'Whether this message is a duplicate and was not sent to the destination.',
  ),
}).configure({ ref: 'PublishResponse' })

export type PublishResponse = typeof PublishResponseSchema.infer

export const PublishToUrlGroupResponseSchema = type({
  'messageId?': type('string').describe(
    'Unique identifier for the published message or the old message ID if deduplicated',
  ),
  'deduplicated?': type('boolean').describe(
    'Whether this message is a duplicate and was not sent to the destination.',
  ),
  'url?': type('string').describe('Destination URL of the URL Group endpoint.'),
}).configure({ ref: 'PublishToUrlGroupResponse' })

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
}).configure({ ref: 'Queue' })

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
}).configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const EndpointSchema = type({
  'name?': type('string').describe('The name of the endpoint'),
  'url?': type('string').describe('The URL of the endpoint'),
}).configure({ ref: 'Endpoint' })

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
}).configure({ ref: 'URLGroup' })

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
}).configure({ ref: 'FlowControlKey' })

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
}).configure({ ref: 'DLQMessage' })

export type DLQMessage = typeof DLQMessageSchema.infer

export const SigningKeysSchema = type({
  'current?': type('string').describe('The current signing key.'),
  'next?': type('string').describe('The next signing key.'),
}).configure({ ref: 'SigningKeys' })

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
}).configure({ ref: 'LogEntry' })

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
}).configure({ ref: 'BulkAction' })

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

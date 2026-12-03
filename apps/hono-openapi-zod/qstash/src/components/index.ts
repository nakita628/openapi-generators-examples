import * as z from 'zod'

export const ErrorSchema = z
  .object({ error: z.string().meta({ description: 'Error message' }) })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const MessageSchema = z
  .object({
    messageId: z
      .string()
      .meta({ description: 'Unique identifier for the message' })
      .exactOptional(),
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
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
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
    period: z
      .int()
      .meta({ description: 'The period value used for flow control.' })
      .exactOptional(),
    parallelism: z
      .int()
      .meta({ description: 'The parallelism value used for flow control.' })
      .exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const PublishResponseSchema = z
  .object({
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
  .meta({ ref: 'PublishResponse' })

export type PublishResponse = z.infer<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = z
  .object({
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
  .meta({ ref: 'PublishToUrlGroupResponse' })

export type PublishToUrlGroupResponse = z.infer<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = z
  .object({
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
  .meta({ ref: 'Queue' })

export type Queue = z.infer<typeof QueueSchema>

export const ScheduleSchema = z
  .object({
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
        description:
          'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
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
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const EndpointSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the endpoint' }).exactOptional(),
    url: z.string().meta({ description: 'The URL of the endpoint' }).exactOptional(),
  })
  .meta({ ref: 'Endpoint' })

export type Endpoint = z.infer<typeof EndpointSchema>

export const URLGroupSchema = z
  .object({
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
  .meta({ ref: 'URLGroup' })

export type URLGroup = z.infer<typeof URLGroupSchema>

export const FlowControlKeySchema = z
  .object({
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
  .meta({ ref: 'FlowControlKey' })

export type FlowControlKey = z.infer<typeof FlowControlKeySchema>

export const DLQMessageSchema = z
  .object({
    messageId: z
      .string()
      .meta({ description: 'Unique identifier for the message' })
      .exactOptional(),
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
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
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
    period: z
      .int()
      .meta({ description: 'The period value used for flow control.' })
      .exactOptional(),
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
  .meta({ ref: 'DLQMessage' })

export type DLQMessage = z.infer<typeof DLQMessageSchema>

export const SigningKeysSchema = z
  .object({
    current: z.string().meta({ description: 'The current signing key.' }).exactOptional(),
    next: z.string().meta({ description: 'The next signing key.' }).exactOptional(),
  })
  .meta({ ref: 'SigningKeys' })

export type SigningKeys = z.infer<typeof SigningKeysSchema>

export const LogEntrySchema = z
  .object({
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
  .meta({ ref: 'LogEntry' })

export type LogEntry = z.infer<typeof LogEntrySchema>

export const BulkActionSchema = z
  .object({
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
  .meta({ ref: 'BulkAction' })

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

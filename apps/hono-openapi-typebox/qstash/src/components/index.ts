import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object(
  { error: Type.String({ description: 'Error message' }) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const MessageSchema = Type.Object(
  {
    messageId: Type.Optional(Type.String({ description: 'Unique identifier for the message' })),
    url: Type.Optional(
      Type.String({ description: 'The URL to which the message should be delivered.' }),
    ),
    topicName: Type.Optional(
      Type.String({
        description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
      }),
    ),
    endpointName: Type.Optional(
      Type.String({
        description:
          'The endpoint name of the message if the endpoint is given a name within the URL group.',
      }),
    ),
    method: Type.Optional(Type.String({ description: 'The HTTP method to use for the message.' })),
    header: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP headers sent to your API.',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      }),
    ),
    bodyBase64: Type.Optional(
      Type.String({
        description:
          'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description: 'The number of retries that should be attempted in case of delivery failure.',
      }),
    ),
    notBefore: Type.Optional(
      Type.Integer({
        description:
          'The unix timestamp in milliseconds before which the message should not be delivered.',
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
    ),
    callback: Type.Optional(
      Type.String({
        description:
          'The url where we send a callback each time the message is attempted to be delivered.',
      }),
    ),
    failureCallback: Type.Optional(
      Type.String({
        description: 'The url where we send a callback to after the message is failed',
      }),
    ),
    queueName: Type.Optional(
      Type.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
    ),
    scheduleId: Type.Optional(
      Type.String({
        description: 'The scheduleId of the message if the message is triggered by a schedule',
      }),
    ),
    callerIP: Type.Optional(
      Type.String({ description: 'IP address of the publisher of this message.' }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label of the message assigned by the user. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of labels assigned to the message by the user.',
      }),
    ),
    flowControlKey: Type.Optional(
      Type.String({ description: 'The flow control key used for rate limiting.' }),
    ),
    rate: Type.Optional(Type.Integer({ description: 'The rate value used for flow control.' })),
    period: Type.Optional(Type.Integer({ description: 'The period value used for flow control.' })),
    parallelism: Type.Optional(
      Type.Integer({ description: 'The parallelism value used for flow control.' }),
    ),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const PublishResponseSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the published message or the old message ID if deduplicated',
      }),
    ),
    deduplicated: Type.Optional(
      Type.Boolean({
        description: 'Whether this message is a duplicate and was not sent to the destination.',
      }),
    ),
  },
  { ref: 'PublishResponse' },
)

export type PublishResponse = Static<typeof PublishResponseSchema>

export const PublishToUrlGroupResponseSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.String({
        description:
          'Unique identifier for the published message or the old message ID if deduplicated',
      }),
    ),
    deduplicated: Type.Optional(
      Type.Boolean({
        description: 'Whether this message is a duplicate and was not sent to the destination.',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'Destination URL of the URL Group endpoint.' })),
  },
  { ref: 'PublishToUrlGroupResponse' },
)

export type PublishToUrlGroupResponse = Static<typeof PublishToUrlGroupResponseSchema>

export const QueueSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the queue.' })),
    createdAt: Type.Optional(
      Type.Integer({ description: 'The creation timestamp of the queue in Unix milliseconds' }),
    ),
    updatedAt: Type.Optional(
      Type.Integer({ description: 'The last update timestamp of the queue in Unix milliseconds' }),
    ),
    parallelism: Type.Optional(
      Type.Integer({ description: 'The number of parallel consumers consuming from the queue' }),
    ),
    paused: Type.Optional(Type.Boolean({ description: 'Whether the queue is paused' })),
    lag: Type.Optional(
      Type.Integer({ description: 'The number of unprocessed messages that exist in the queue' }),
    ),
  },
  { ref: 'Queue' },
)

export type Queue = Static<typeof QueueSchema>

export const ScheduleSchema = Type.Object(
  {
    scheduleId: Type.String({ description: 'Unique identifier for the schedule' }),
    cron: Type.String({ description: 'The cron expression used to schedule the message' }),
    destination: Type.String({ description: 'The destination URL or URL Group name' }),
    createdAt: Type.Integer({
      description: 'The creation timestamp of the schedule in unix milliseconds',
    }),
    method: Type.String({ description: 'The HTTP method used for the scheduled message' }),
    header: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'Map of header names to arrays of header values',
      }),
    ),
    body: Type.Optional(Type.String({ description: 'The body of the scheduled message' })),
    retries: Type.Optional(
      Type.Integer({ description: 'The number of retries for the scheduled message' }),
    ),
    delay: Type.Optional(
      Type.Integer({ description: 'The delay in seconds before the scheduled message is sent' }),
    ),
    callback: Type.Optional(
      Type.String({ description: 'The callback URL for the scheduled message' }),
    ),
    failureCallback: Type.Optional(
      Type.String({ description: 'The failure callback URL for the scheduled message' }),
    ),
    callerIp: Type.Optional(
      Type.String({ description: 'The IP address of the client that created the schedule' }),
    ),
    isPaused: Type.Boolean({ description: 'Whether the schedule is paused' }),
    flowControlKey: Type.Optional(
      Type.String({ description: 'The flow control key used for rate limiting' }),
    ),
    parallelism: Type.Optional(
      Type.Integer({ description: 'The parallelism value used for flow control' }),
    ),
    rate: Type.Optional(Type.Integer({ description: 'The rate value used for flow control' })),
    period: Type.Optional(Type.Integer({ description: 'The period value used for flow control' })),
    retryDelayExpression: Type.Optional(
      Type.String({ description: 'The retry delay expression used for calculating retry delays' }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label assigned to the scheduled message. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of labels assigned to the scheduled message.',
      }),
    ),
    lastScheduleTime: Type.Optional(
      Type.Integer({
        description: 'The last time the schedule was triggered in unix milliseconds',
      }),
    ),
    nextScheduleTime: Type.Optional(
      Type.Integer({ description: 'The next scheduled trigger time in unix milliseconds' }),
    ),
    lastScheduleStates: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The states of the last scheduled messages',
      }),
    ),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const EndpointSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the endpoint' })),
    url: Type.Optional(Type.String({ description: 'The URL of the endpoint' })),
  },
  { ref: 'Endpoint' },
)

export type Endpoint = Static<typeof EndpointSchema>

export const URLGroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'URL Group name' })),
    createdAt: Type.Optional(
      Type.Integer({ description: 'Creation timestamp of URL Group in Unix milliseconds' }),
    ),
    updatedAt: Type.Optional(
      Type.Integer({ description: 'Last update timestamp of URL Group in Unix milliseconds' }),
    ),
    endpoints: Type.Optional(Type.Array(EndpointSchema)),
  },
  { ref: 'URLGroup' },
)

export type URLGroup = Static<typeof URLGroupSchema>

export const FlowControlKeySchema = Type.Object(
  {
    flowControlKey: Type.Optional(Type.String({ description: 'The flow control key name' })),
    waitListSize: Type.Optional(
      Type.Integer({
        description: 'The number of messages waiting due to flow control configuration.',
      }),
    ),
    parallelismMax: Type.Optional(
      Type.Integer({
        description:
          'The configured maximum number of messages allowed to run concurrently, if parallelism is set.',
      }),
    ),
    parallelismCount: Type.Optional(
      Type.Integer({ description: 'The current number of messages running in parallel.' }),
    ),
    rateMax: Type.Optional(
      Type.Integer({
        description:
          'The configured maximum number of messages allowed per rate period, if rate limiting is set.',
      }),
    ),
    rateCount: Type.Optional(
      Type.Integer({
        description: 'The number of messages dispatched in the current rate period.',
      }),
    ),
    ratePeriod: Type.Optional(
      Type.Integer({ description: 'The length of the rate period in seconds.' }),
    ),
    ratePeriodStart: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp (seconds) when the current rate period started.',
      }),
    ),
    isPinnedParallelism: Type.Optional(
      Type.Boolean({
        description: 'True if the flow-control key has a pinned parallelism configuration.',
      }),
    ),
    isPinnedRate: Type.Optional(
      Type.Boolean({
        description: 'True if the flow-control key has a pinned rate configuration.',
      }),
    ),
    isPaused: Type.Optional(
      Type.Boolean({
        description:
          'True if the delivery of messages associated with the flow-control key is paused.',
      }),
    ),
  },
  { ref: 'FlowControlKey' },
)

export type FlowControlKey = Static<typeof FlowControlKeySchema>

export const DLQMessageSchema = Type.Object(
  {
    messageId: Type.Optional(Type.String({ description: 'Unique identifier for the message' })),
    url: Type.Optional(
      Type.String({ description: 'The URL to which the message should be delivered.' }),
    ),
    topicName: Type.Optional(
      Type.String({
        description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
      }),
    ),
    endpointName: Type.Optional(
      Type.String({
        description:
          'The endpoint name of the message if the endpoint is given a name within the URL group.',
      }),
    ),
    method: Type.Optional(Type.String({ description: 'The HTTP method to use for the message.' })),
    header: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP headers sent to your API.',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      }),
    ),
    bodyBase64: Type.Optional(
      Type.String({
        description:
          'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description: 'The number of retries that should be attempted in case of delivery failure.',
      }),
    ),
    notBefore: Type.Optional(
      Type.Integer({
        description:
          'The unix timestamp in milliseconds before which the message should not be delivered.',
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
    ),
    callback: Type.Optional(
      Type.String({
        description:
          'The url where we send a callback each time the message is attempted to be delivered.',
      }),
    ),
    failureCallback: Type.Optional(
      Type.String({
        description: 'The url where we send a callback to after the message is failed',
      }),
    ),
    queueName: Type.Optional(
      Type.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
    ),
    scheduleId: Type.Optional(
      Type.String({
        description: 'The scheduleId of the message if the message is triggered by a schedule',
      }),
    ),
    callerIP: Type.Optional(
      Type.String({ description: 'IP address of the publisher of this message.' }),
    ),
    label: Type.Optional(
      Type.String({
        description:
          'The label of the message assigned by the user. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of labels assigned to the message by the user.',
      }),
    ),
    flowControlKey: Type.Optional(
      Type.String({ description: 'The flow control key used for rate limiting.' }),
    ),
    rate: Type.Optional(Type.Integer({ description: 'The rate value used for flow control.' })),
    period: Type.Optional(Type.Integer({ description: 'The period value used for flow control.' })),
    parallelism: Type.Optional(
      Type.Integer({ description: 'The parallelism value used for flow control.' }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'The HTTP status code received from the destination API.' }),
    ),
    responseHeader: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP response headers received from the destination API.',
      }),
    ),
    responseBody: Type.Optional(
      Type.String({
        description:
          'The body of the response if it is composed of utf8 chars only, empty otherwise.',
      }),
    ),
    responseBodyBase64: Type.Optional(
      Type.String({
        description:
          'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
      }),
    ),
  },
  { ref: 'DLQMessage' },
)

export type DLQMessage = Static<typeof DLQMessageSchema>

export const SigningKeysSchema = Type.Object(
  {
    current: Type.Optional(Type.String({ description: 'The current signing key.' })),
    next: Type.Optional(Type.String({ description: 'The next signing key.' })),
  },
  { ref: 'SigningKeys' },
)

export type SigningKeys = Static<typeof SigningKeysSchema>

export const LogEntrySchema = Type.Object(
  {
    time: Type.Optional(
      Type.Integer({ description: 'The timestamp of the log entry in Unix milliseconds' }),
    ),
    messageId: Type.Optional(
      Type.String({ description: 'The message ID associated with the log entry' }),
    ),
    header: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers of the message.',
      }),
    ),
    body: Type.Optional(Type.String({ description: 'Base64 encoded body of the message.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATED'),
          Type.Literal('ACTIVE'),
          Type.Literal('RETRY'),
          Type.Literal('ERROR'),
          Type.Literal('DELIVERED'),
          Type.Literal('FAILED'),
          Type.Literal('CANCEL_REQUESTED'),
          Type.Literal('CANCELLED'),
        ],
        { description: 'The state of the message at the time of the log entry.' },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description: 'The error message if the log entry corresponds to an error state.',
      }),
    ),
    nextDeliveryTime: Type.Optional(
      Type.Integer({
        description: 'The next scheduled time of the message. (Unix timestamp in milliseconds)',
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The URL to which the message is being delivered.' }),
    ),
    topicName: Type.Optional(
      Type.String({
        description: 'The URL Group (a.k.a. topic) name if this message was sent to a URL Group.',
      }),
    ),
    endpointName: Type.Optional(
      Type.String({
        description:
          'The endpoint name of the message if the endpoint is given a name within the URL group.',
      }),
    ),
    scheduleId: Type.Optional(
      Type.String({
        description: 'The scheduleId of the message if the message is triggered by a schedule',
      }),
    ),
    queueName: Type.Optional(
      Type.String({ description: 'The name of the queue if the message is enqueued to a queue.' }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({
        description: 'The status code of the response. Only set if the state is ERROR',
      }),
    ),
    responseBody: Type.Optional(
      Type.String({
        description: 'The base64 encoded body of the response. Only set if the state is ERROR',
      }),
    ),
    responseHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers of the response. Only set if the state is ERROR',
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        description:
          'The timeout(in milliseconds) of the outgoing http requests, after which Qstash cancels the request',
      }),
    ),
    method: Type.Optional(
      Type.String({ description: 'HTTP method of the message for outgoing request' }),
    ),
    callback: Type.Optional(
      Type.String({
        description: 'Callback is the URL address where QStash sends the response of a publish',
      }),
    ),
    callbackHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers sent to the callback URL',
      }),
    ),
    failureCallback: Type.Optional(
      Type.String({
        description:
          'Failur eCallback is the URL address where QStash sends the response of a failed message after all retries are exhausted',
      }),
    ),
    failureCallbackHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers sent to the failure callback URL',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({ description: 'The maximum number of retries for the message' }),
    ),
    retryDelayExpression: Type.Optional(
      Type.String({ description: 'The retry delay expression used for calculating retry delays' }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'The label assigned to the message. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of labels assigned to the message.' }),
    ),
  },
  { ref: 'LogEntry' },
)

export type LogEntry = Static<typeof LogEntrySchema>

export const BulkActionSchema = Type.Object(
  {
    actionId: Type.Optional(Type.String({ description: 'The ID of the bulk action.' })),
    kind: Type.Optional(Type.Literal('cancel', { description: 'The kind of the bulk action.' })),
    state: Type.Optional(
      Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')], {
        description:
          'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'The number of in-progress messages that matched the filter when the bulk action was created.',
      }),
    ),
    processed: Type.Optional(
      Type.Integer({ description: 'The number of messages processed by the bulk action so far.' }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
      }),
    ),
    completedAt: Type.Optional(
      Type.Integer({
        description:
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      }),
    ),
    filter: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'The filter the bulk action was created with. Keys are the filter parameter names of the bulk cancel request, such as `queueName`, `label` or `fromDate`, and values are the given values.\n',
        examples: [{ queueName: ['my-queue'], label: ['label_1', 'label_2'] }],
      }),
    ),
  },
  { ref: 'BulkAction' },
)

export type BulkAction = Static<typeof BulkActionSchema>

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

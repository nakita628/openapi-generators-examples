import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OrderByDirectionSchema = type("'asc' | 'desc' | 'ASC' | 'DESC'")

export type OrderByDirection = typeof OrderByDirectionSchema.infer

export const SeekPaginationSchema = type({
  'order_by?': 'string | string[]',
  'dir?': type(OrderByDirectionSchema).or(type(OrderByDirectionSchema).array()),
  'limit?': 'number.integer',
  'prev?': 'string',
  'next?': 'string',
  '+': 'reject',
})

export type SeekPagination = typeof SeekPaginationSchema.infer

export const IssueTypeSchema = type("'delivery' | 'transformation' | 'backpressure'").describe(
  'Issue type',
)

export type IssueType = typeof IssueTypeSchema.infer

export const IssueTriggerStrategySchema = type("'first_attempt' | 'final_attempt'").describe(
  'The strategy uses to open the issue',
)

export type IssueTriggerStrategy = typeof IssueTriggerStrategySchema.infer

export const IssueTriggerDeliveryConfigsSchema = type({
  strategy: IssueTriggerStrategySchema,
  connections: type('string | string[]').describe(
    'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
}).describe("Configurations for a 'delivery' issue trigger")

export type IssueTriggerDeliveryConfigs = typeof IssueTriggerDeliveryConfigsSchema.infer

export const TransformationExecutionLogLevelSchema = type(
  "'debug' | 'info' | 'warn' | 'error' | 'fatal'",
).describe('The minimum log level to open the issue on')

export type TransformationExecutionLogLevel = typeof TransformationExecutionLogLevelSchema.infer

export const IssueTriggerTransformationConfigsSchema = type({
  log_level: TransformationExecutionLogLevelSchema,
  transformations: type('string | string[]').describe(
    'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
}).describe("Configurations for a 'Transformation' issue trigger")

export type IssueTriggerTransformationConfigs = typeof IssueTriggerTransformationConfigsSchema.infer

export const IssueTriggerBackpressureDelaySchema = type(
  'number.integer >= 60000 & number.integer <= 86400000',
).describe(
  'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
)

export type IssueTriggerBackpressureDelay = typeof IssueTriggerBackpressureDelaySchema.infer

export const IssueTriggerBackpressureConfigsSchema = type({
  delay: IssueTriggerBackpressureDelaySchema,
  destinations: type('string | string[]').describe(
    'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
}).describe("Configurations for a 'Backpressure' issue trigger")

export type IssueTriggerBackpressureConfigs = typeof IssueTriggerBackpressureConfigsSchema.infer

export const IssueTriggerReferenceSchema = type(
  type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
)
  .or(IssueTriggerBackpressureConfigsSchema)
  .describe('Configuration object for the specific issue type selected')

export type IssueTriggerReference = typeof IssueTriggerReferenceSchema.infer

export const IssueTriggerSlackChannelSchema = type({
  channel_name: type('string').describe('Channel name'),
  '+': 'reject',
}).describe('Slack channel for an issue trigger')

export type IssueTriggerSlackChannel = typeof IssueTriggerSlackChannelSchema.infer

export const IssueTriggerIntegrationChannelSchema = type({ '+': 'reject' }).describe(
  'Integration channel for an issue trigger',
)

export type IssueTriggerIntegrationChannel = typeof IssueTriggerIntegrationChannelSchema.infer

export const IssueTriggerEmailChannelSchema = type({ '+': 'reject' }).describe(
  'Email channel for an issue trigger',
)

export type IssueTriggerEmailChannel = typeof IssueTriggerEmailChannelSchema.infer

export const IssueTriggerChannelsSchema = type(
  type({
    'slack?': IssueTriggerSlackChannelSchema,
    'opsgenie?': IssueTriggerIntegrationChannelSchema,
    'email?': IssueTriggerEmailChannelSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Notification channels object for the specific channel type')

export type IssueTriggerChannels = typeof IssueTriggerChannelsSchema.infer

export const IssueTriggerSchema = type({
  id: type('string').describe('ID of the issue trigger'),
  'team_id?': type('string | null').describe('ID of the project'),
  'name?': type('string | null').describe(
    'Optional unique name to use as reference when using the API',
  ),
  type: IssueTypeSchema,
  configs: IssueTriggerReferenceSchema,
  'channels?': IssueTriggerChannelsSchema,
  'disabled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue trigger was disabled'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue trigger was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue trigger was created'),
  'deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue trigger was deleted'),
  '+': 'reject',
})

export type IssueTrigger = typeof IssueTriggerSchema.infer

export const IssueTriggerPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IssueTriggerSchema).array(),
  '+': 'reject',
})

export type IssueTriggerPaginatedResult = typeof IssueTriggerPaginatedResultSchema.infer

export const APIErrorResponseSchema = type({
  code: type('string').describe('Error code'),
  status: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Status code'),
  message: type('string').describe('Error description'),
  'data?': type(type({})).or('null'),
  '+': 'reject',
}).describe('Error response model')

export type APIErrorResponse = typeof APIErrorResponseSchema.infer

export const OperatorsSchema = type({
  'gt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'gte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'le?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lte?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'any?': 'boolean',
  '+': 'reject',
})

export type Operators = typeof OperatorsSchema.infer

export const DeletedIssueTriggerResponseSchema = type({ id: 'string', '+': 'reject' })

export type DeletedIssueTriggerResponse = typeof DeletedIssueTriggerResponseSchema.infer

export const AttemptTriggerSchema = type(
  "'INITIAL' | 'MANUAL' | 'BULK_RETRY' | 'UNPAUSE' | 'AUTOMATIC' | null",
).describe('How the attempt was triggered')

export type AttemptTrigger = typeof AttemptTriggerSchema.infer

export const AttemptErrorCodesSchema = type
  .enumerated(
    'CANCELLED',
    'TIMEOUT',
    'NOT_FOUND',
    'CONNECTION_REFUSED',
    'CONNECTION_RESET',
    'MISSING_URL',
    'CLI',
    'CLI_UNAVAILABLE',
    'SELF_SIGNED_CERT',
    'ERR_TLS_CERT_ALTNAME_INVALID',
    'ERR_SSL_WRONG_VERSION_NUMBER',
    'SSL_ERROR_CA_UNKNOWN',
    'TTL_EXPIRED',
    'DATA_ARCHIVED',
    'SSL_CERT_EXPIRED',
    'BULK_RETRY_CANCELLED',
    'DNS_LOOKUP_FAILED',
    'HOST_UNREACHABLE',
    'PROTOCOL_ERROR',
    'SOCKET_CLOSED',
    'OAUTH2_HANDSHAKE_FAILED',
    'UNKNOWN',
  )
  .describe('Error code of the delivery attempt')

export type AttemptErrorCodes = typeof AttemptErrorCodesSchema.infer

export const AttemptStatusSchema = type("'FAILED' | 'SUCCESSFUL'").describe('Attempt status')

export type AttemptStatus = typeof AttemptStatusSchema.infer

export const EventAttemptSchema = type(
  type({
    id: type('string').describe('Attempt ID'),
    team_id: type('string').describe('ID of the project'),
    event_id: type('string').describe('Event ID'),
    destination_id: type('string').describe('Destination ID'),
    'response_status?': type('number.integer | null').describe("Attempt's HTTP response code"),
    'attempt_number?': type('number.integer | null').describe(
      'Sequential number of attempts (up to and including this one) made for the associated event',
    ),
    'trigger?': AttemptTriggerSchema,
    'error_code?': AttemptErrorCodesSchema,
    'body?': type(type(type({})).or('null').describe('Response body from the destination')).or(
      type('string | null').describe('Response body from the destination'),
    ),
    'requested_url?': type('string | null').describe(
      'URL of the destination where delivery was attempted',
    ),
    'http_method?': type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | null").describe(
      'HTTP method used to deliver the attempt',
    ),
    'bulk_retry_id?': type('string | null').describe('ID of associated bulk retry'),
    status: AttemptStatusSchema,
    'successful_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Date the attempt was successful'),
    'delivered_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Date the attempt was delivered'),
    'responded_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Date the destination responded to this attempt'),
    'delivery_latency?': type('number.integer | null').describe(
      'Time elapsed between attempt initiation and final delivery (in ms)',
    ),
    'response_latency?': type('number.integer | null').describe(
      'Time elapsed between attempt initiation and a response from the destination (in ms)',
    ),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date the attempt was last updated'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date the attempt was created'),
    '+': 'reject',
  }),
).or('null')

export type EventAttempt = typeof EventAttemptSchema.infer

export const EventAttemptPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(EventAttemptSchema).array(),
  '+': 'reject',
})

export type EventAttemptPaginatedResult = typeof EventAttemptPaginatedResultSchema.infer

export const ShortEventDataSchema = type(
  type({
    path: type('string').describe('Request path'),
    query: type('string | null').describe('Raw query param string'),
    parsed_query: type(type('string | null').or(type({})))
      .or('null')
      .describe('JSON representation of query params'),
    headers: type(
      type('string').or(
        type({}).narrow((data) =>
          Object.values(data).every((value) => type('string | null').allows(value)),
        ),
      ),
    )
      .or('null')
      .describe('JSON representation of the headers'),
    body: type(type(type('string').or(type({}))).or('unknown[]'))
      .or('null')
      .describe('JSON or string representation of the body'),
    'is_large_payload?': type('boolean | null').describe(
      'Whether the payload is considered large payload and not searchable',
    ),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Request data')

export type ShortEventData = typeof ShortEventDataSchema.infer

export const BookmarkSchema = type({
  id: type('string').describe('ID of the bookmark'),
  team_id: type('string').describe('ID of the project'),
  webhook_id: type('string').describe('ID of the associated connection'),
  event_data_id: type('string').describe('ID of the bookmarked event data'),
  label: type('string').describe('Descriptive name of the bookmark'),
  'alias?': type('string | null').describe('Alternate alias for the bookmark'),
  'data?': ShortEventDataSchema,
  'last_used_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the bookmark was last manually triggered'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the bookmark was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the bookmark was created'),
  '+': 'reject',
})

export type Bookmark = typeof BookmarkSchema.infer

export const BookmarkPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(BookmarkSchema).array(),
  '+': 'reject',
})

export type BookmarkPaginatedResult = typeof BookmarkPaginatedResultSchema.infer

export const RawBodySchema = type({ body: 'string', '+': 'reject' })

export type RawBody = typeof RawBodySchema.infer

export const EventStatusSchema = type("'SCHEDULED' | 'QUEUED' | 'HOLD' | 'SUCCESSFUL' | 'FAILED'")

export type EventStatus = typeof EventStatusSchema.infer

export const EventSchema = type({
  id: type('string').describe('ID of the event'),
  team_id: type('string').describe('ID of the project'),
  webhook_id: type('string').describe('ID of the associated connection'),
  source_id: type('string').describe('ID of the associated source'),
  destination_id: type('string').describe('ID of the associated destination'),
  event_data_id: type('string').describe('ID of the event data'),
  request_id: type('string').describe('ID of the request that created the event'),
  attempts: type('number.integer').describe('Number of delivery attempts made'),
  last_attempt_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the most recently attempted retry'),
  next_attempt_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the next scheduled retry'),
  'response_status?': type('number.integer | null').describe('Event status'),
  'error_code?': AttemptErrorCodesSchema,
  status: EventStatusSchema,
  successful_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the latest successful attempt'),
  cli_id: type('string | null').describe('ID of the CLI the event is sent to'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the event was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the event was created'),
  'data?': ShortEventDataSchema,
  '+': 'reject',
})

export type Event = typeof EventSchema.infer

export const EventArraySchema = type(EventSchema).array()

export type EventArray = typeof EventArraySchema.infer

export const DeletedBookmarkResponseSchema = type({
  id: type('string').describe('Bookmark ID'),
  '+': 'reject',
})

export type DeletedBookmarkResponse = typeof DeletedBookmarkResponseSchema.infer

export const DestinationRateLimitPeriodSchema = type(
  "'second' | 'minute' | 'hour' | 'concurrent' | null",
).describe(
  'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
)

export type DestinationRateLimitPeriod = typeof DestinationRateLimitPeriodSchema.infer

export const DestinationHTTPMethodSchema = type(
  "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | null",
).describe(
  'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
)

export type DestinationHTTPMethod = typeof DestinationHTTPMethodSchema.infer

export const DestinationAuthMethodSignatureConfigSchema = type({ '+': 'reject' }).describe(
  "Empty config for the destination's auth method",
)

export type DestinationAuthMethodSignatureConfig =
  typeof DestinationAuthMethodSignatureConfigSchema.infer

export const AuthHookdeckSignatureSchema = type({
  type: type("'HOOKDECK_SIGNATURE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodSignatureConfigSchema,
  '+': 'reject',
}).describe('Hookdeck Signature')

export type AuthHookdeckSignature = typeof AuthHookdeckSignatureSchema.infer

export const DestinationAuthMethodBasicAuthConfigSchema = type({
  username: type('string').describe('Username for basic auth'),
  password: type('string').describe('Password for basic auth'),
  '+': 'reject',
}).describe("Basic auth config for the destination's auth method")

export type DestinationAuthMethodBasicAuthConfig =
  typeof DestinationAuthMethodBasicAuthConfigSchema.infer

export const AuthBasicAuthSchema = type({
  type: type("'BASIC_AUTH'").describe('Type of auth method'),
  'config?': DestinationAuthMethodBasicAuthConfigSchema,
  '+': 'reject',
}).describe('Basic Auth')

export type AuthBasicAuth = typeof AuthBasicAuthSchema.infer

export const DestinationAuthMethodApiKeyConfigSchema = type({
  key: type('string').describe('Key for the API key auth'),
  api_key: type('string').describe('API key for the API key auth'),
  'to?': type("'header' | 'query'").describe(
    'Whether the API key should be sent as a header or a query parameter',
  ),
  '+': 'reject',
}).describe("API key config for the destination's auth method")

export type DestinationAuthMethodApiKeyConfig = typeof DestinationAuthMethodApiKeyConfigSchema.infer

export const AuthAPIKeySchema = type({
  type: type("'API_KEY'").describe('Type of auth method'),
  'config?': DestinationAuthMethodApiKeyConfigSchema,
  '+': 'reject',
}).describe('API Key')

export type AuthAPIKey = typeof AuthAPIKeySchema.infer

export const DestinationAuthMethodBearerTokenConfigSchema = type({
  token: type('string').describe('Token for the bearer token auth'),
  '+': 'reject',
}).describe("Bearer token config for the destination's auth method")

export type DestinationAuthMethodBearerTokenConfig =
  typeof DestinationAuthMethodBearerTokenConfigSchema.infer

export const AuthBearerTokenSchema = type({
  type: type("'BEARER_TOKEN'").describe('Type of auth method'),
  'config?': DestinationAuthMethodBearerTokenConfigSchema,
  '+': 'reject',
}).describe('Bearer Token')

export type AuthBearerToken = typeof AuthBearerTokenSchema.infer

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = type({
  client_id: type('string').describe('Client id in the auth server'),
  client_secret: type('string').describe('Client secret in the auth server'),
  'scope?': type('string | null').describe('Scope to access'),
  auth_server: type('string.url').describe('URL of the auth server'),
  'authentication_type?': type("'basic' | 'bearer' | 'x-www-form-urlencoded'").describe(
    'Basic (default), Bearer Authentication or x-www-form-urlencoded',
  ),
  '+': 'reject',
}).describe("OAuth2 Client Credentials config for the destination's auth method")

export type DestinationAuthMethodOAuth2ClientCredentialsConfig =
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema.infer

export const AuthOAuth2ClientCredentialsSchema = type({
  type: type("'OAUTH2_CLIENT_CREDENTIALS'").describe('Type of auth method'),
  'config?': DestinationAuthMethodOAuth2ClientCredentialsConfigSchema,
  '+': 'reject',
}).describe('OAuth2 Client Credentials')

export type AuthOAuth2ClientCredentials = typeof AuthOAuth2ClientCredentialsSchema.infer

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = type({
  client_id: type('string').describe('Client id in the auth server'),
  client_secret: type('string').describe('Client secret in the auth server'),
  refresh_token: type('string').describe('Refresh token already returned by the auth server'),
  'scope?': type('string | null').describe('Scope to access'),
  auth_server: type('string.url').describe('URL of the auth server'),
  '+': 'reject',
}).describe("OAuth2 Authorization Code config for the destination's auth method")

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig =
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema.infer

export const AuthOAuth2AuthorizationCodeSchema = type({
  type: type("'OAUTH2_AUTHORIZATION_CODE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema,
  '+': 'reject',
}).describe('OAuth2 Authorization Code')

export type AuthOAuth2AuthorizationCode = typeof AuthOAuth2AuthorizationCodeSchema.infer

export const DestinationAuthMethodCustomSignatureConfigSchema = type({
  key: type('string').describe('Key for the custom signature auth'),
  'signing_secret?': type('string').describe(
    'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
  ),
  '+': 'reject',
}).describe("Custom signature config for the destination's auth method")

export type DestinationAuthMethodCustomSignatureConfig =
  typeof DestinationAuthMethodCustomSignatureConfigSchema.infer

export const AuthCustomSignatureSchema = type({
  type: type("'CUSTOM_SIGNATURE'").describe('Type of auth method'),
  config: DestinationAuthMethodCustomSignatureConfigSchema,
  '+': 'reject',
}).describe('Custom Signature')

export type AuthCustomSignature = typeof AuthCustomSignatureSchema.infer

export const DestinationAuthMethodAwsSignatureConfigSchema = type({
  access_key_id: type('string').describe('AWS access key id'),
  secret_access_key: type('string').describe('AWS secret access key'),
  'region?': type('string | null').describe('AWS region'),
  'service?': type('string | null').describe('AWS service'),
  '+': 'reject',
}).describe("AWS Signature config for the destination's auth method")

export type DestinationAuthMethodAwsSignatureConfig =
  typeof DestinationAuthMethodAwsSignatureConfigSchema.infer

export const AuthAwsSignatureSchema = type({
  type: type("'AWS_SIGNATURE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodAwsSignatureConfigSchema,
  '+': 'reject',
}).describe('AWS Signature')

export type AuthAwsSignature = typeof AuthAwsSignatureSchema.infer

export const DestinationAuthMethodConfigSchema = type(
  type(
    type(
      type(
        type(
          type(type(AuthHookdeckSignatureSchema).or(AuthBasicAuthSchema)).or(AuthAPIKeySchema),
        ).or(AuthBearerTokenSchema),
      ).or(AuthOAuth2ClientCredentialsSchema),
    ).or(AuthOAuth2AuthorizationCodeSchema),
  ).or(AuthCustomSignatureSchema),
)
  .or(AuthAwsSignatureSchema)
  .describe("Config for the destination's auth method")

export type DestinationAuthMethodConfig = typeof DestinationAuthMethodConfigSchema.infer

export const DestinationSchema = type({
  id: type('string').describe('ID of the destination'),
  name: type('string').describe('A unique, human-friendly name for the destination'),
  'description?': type('string | null').describe('Description of the destination'),
  team_id: type('string').describe('ID of the project'),
  'path_forwarding_disabled?': 'boolean | null',
  'url?': type('string.url | null').describe('HTTP endpoint of the destination'),
  'cli_path?': type('string | null').describe('Path for the CLI destination'),
  'rate_limit?': type('number.integer | null').describe(
    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
  ),
  'rate_limit_period?': DestinationRateLimitPeriodSchema,
  'http_method?': DestinationHTTPMethodSchema,
  'auth_method?': DestinationAuthMethodConfigSchema,
  disabled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the destination was disabled'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the destination was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the destination was created'),
  '+': 'reject',
}).describe('Associated [Destination](#destination-object) object')

export type Destination = typeof DestinationSchema.infer

export const DestinationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(DestinationSchema).array(),
  '+': 'reject',
})

export type DestinationPaginatedResult = typeof DestinationPaginatedResultSchema.infer

export const BatchOperationSchema = type({
  id: type('string').describe('ID of the bulk retry'),
  team_id: type('string').describe('ID of the project'),
  'query?': type(
    type(
      type({}).narrow((data) =>
        Object.values(data).every((value) => type('unknown | null').allows(value)),
      ),
    ).or('string | null'),
  )
    .or('null')
    .describe('Query object to filter records'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the bulk retry was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the bulk retry was updated'),
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the bulk retry was cancelled'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the bulk retry was completed'),
  'estimated_batch?': type('number.integer | null').describe(
    'Number of batches required to complete the bulk retry',
  ),
  'estimated_count?': type('number.integer | null').describe(
    'Number of estimated events to be retried',
  ),
  'processed_batch?': type('number.integer | null').describe(
    'Number of batches currently processed',
  ),
  'completed_count?': type('number.integer | null').describe(
    'Number of events that were successfully delivered',
  ),
  in_progress: type('boolean').describe('Indicates if the bulk retry is currently in progress'),
  'progress?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('Progression of the batch operations, values 0 - 1'),
  'failed_count?': type('number.integer | null').describe(
    'Number of events that failed to be delivered',
  ),
  'number?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
    'null',
  ),
  '+': 'reject',
})

export type BatchOperation = typeof BatchOperationSchema.infer

export const BatchOperationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(BatchOperationSchema).array(),
  '+': 'reject',
})

export type BatchOperationPaginatedResult = typeof BatchOperationPaginatedResultSchema.infer

export const EventPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(EventSchema).array(),
  '+': 'reject',
})

export type EventPaginatedResult = typeof EventPaginatedResultSchema.infer

export const RetriedEventSchema = type({
  id: type('string').describe('ID of the event'),
  team_id: type('string').describe('ID of the project'),
  webhook_id: type('string').describe('ID of the associated connection'),
  source_id: type('string').describe('ID of the associated source'),
  destination_id: type('string').describe('ID of the associated destination'),
  event_data_id: type('string').describe('ID of the event data'),
  request_id: type('string').describe('ID of the request that created the event'),
  attempts: type('number.integer').describe('Number of delivery attempts made'),
  last_attempt_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the most recently attempted retry'),
  next_attempt_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the next scheduled retry'),
  'response_status?': type('number.integer | null').describe('Event status'),
  'error_code?': AttemptErrorCodesSchema,
  status: EventStatusSchema,
  successful_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date of the latest successful attempt'),
  cli_id: type('string | null').describe('ID of the CLI the event is sent to'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the event was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the event was created'),
  'data?': ShortEventDataSchema,
  '+': 'reject',
})

export type RetriedEvent = typeof RetriedEventSchema.infer

export const IntegrationProviderSchema = type.enumerated(
  'HMAC',
  'BASIC_AUTH',
  'API_KEY',
  'BRIDGE',
  'CLOUDSIGNAL',
  'COURIER',
  'FRONTAPP',
  'TWITTER',
  'STRIPE',
  'RECHARGE',
  'TWILIO',
  'GITHUB',
  'SHOPIFY',
  'POSTMARK',
  'TYPEFORM',
  'XERO',
  'SVIX',
  'ZOOM',
  'AKENEO',
  'ADYEN',
  'GITLAB',
  'PROPERTY-FINDER',
  'WOOCOMMERCE',
  'OURA',
  'COMMERCELAYER',
  'HUBSPOT',
  'MAILGUN',
  'PERSONA',
  'PIPEDRIVE',
  'SENDGRID',
  'WORKOS',
  'SYNCTERA',
  'AWS_SNS',
  'THREE_D_EYE',
  'TWITCH',
  'ENODE',
  'FAVRO',
  'LINEAR',
  'SHOPLINE',
  'WIX',
  'NMI',
  'ORB',
  'PYLON',
  'REPAY',
  'SQUARE',
  'SOLIDGATE',
  'TRELLO',
  'SANITY',
  'EBAY',
  'TELNYX',
  'DISCORD',
  'TOKENIO',
  'FISERV',
  'BONDSMITH',
  'VERCEL_LOG_DRAINS',
  'VERCEL',
  'TEBEX',
  'SLACK',
  'RAZORPAY',
  'MAILCHIMP',
  'PADDLE',
  'PAYPAL',
  'TREEZOR',
  'PRAXIS',
)

export type IntegrationProvider = typeof IntegrationProviderSchema.infer

export const IntegrationFeatureSchema = type("'VERIFICATION' | 'HANDSHAKE'")

export type IntegrationFeature = typeof IntegrationFeatureSchema.infer

export const HMACAlgorithmsSchema = type("'md5' | 'sha1' | 'sha256' | 'sha512'")

export type HMACAlgorithms = typeof HMACAlgorithmsSchema.infer

export const HMACIntegrationConfigsSchema = type({
  webhook_secret_key: 'string',
  algorithm: HMACAlgorithmsSchema,
  header_key: 'string',
  encoding: "'base64' | 'hex'",
  '+': 'reject',
})

export type HMACIntegrationConfigs = typeof HMACIntegrationConfigsSchema.infer

export const APIKeyIntegrationConfigsSchema = type({
  header_key: 'string',
  api_key: 'string',
  '+': 'reject',
})

export type APIKeyIntegrationConfigs = typeof APIKeyIntegrationConfigsSchema.infer

export const HandledAPIKeyIntegrationConfigsSchema = type({ api_key: 'string', '+': 'reject' })

export type HandledAPIKeyIntegrationConfigs = typeof HandledAPIKeyIntegrationConfigsSchema.infer

export const HandledHMACConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })

export type HandledHMACConfigs = typeof HandledHMACConfigsSchema.infer

export const BasicAuthIntegrationConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
})

export type BasicAuthIntegrationConfigs = typeof BasicAuthIntegrationConfigsSchema.infer

export const ShopifyIntegrationConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })

export type ShopifyIntegrationConfigs = typeof ShopifyIntegrationConfigsSchema.infer

export const VercelLogDrainsIntegrationConfigsSchema = type({
  'webhook_secret_key?': 'string | null',
  vercel_log_drains_secret: 'string',
  '+': 'reject',
})

export type VercelLogDrainsIntegrationConfigs = typeof VercelLogDrainsIntegrationConfigsSchema.infer

export const IntegrationSchema = type({
  id: type('string').describe('ID of the integration'),
  team_id: type('string').describe('ID of the project'),
  label: type('string').describe('Label of the integration'),
  provider: IntegrationProviderSchema,
  features: type(IntegrationFeatureSchema)
    .array()
    .describe('List of features to enable (see features list below)'),
  configs: type(
    type(
      type(
        type(
          type(
            type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
              HandledAPIKeyIntegrationConfigsSchema,
            ),
          ).or(HandledHMACConfigsSchema),
        ).or(BasicAuthIntegrationConfigsSchema),
      ).or(ShopifyIntegrationConfigsSchema),
    ).or(VercelLogDrainsIntegrationConfigsSchema),
  )
    .or(type({ '+': 'reject' }))
    .describe('Decrypted Key/Value object of the associated configuration for that provider'),
  sources: type(type('string').describe('ID of the source'))
    .array()
    .describe('List of source IDs the integration is attached to'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the integration was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the integration was created'),
  '+': 'reject',
})

export type Integration = typeof IntegrationSchema.infer

export const IntegrationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IntegrationSchema).array(),
  '+': 'reject',
})

export type IntegrationPaginatedResult = typeof IntegrationPaginatedResultSchema.infer

export const AttachedIntegrationToSourceSchema = type({ success: 'boolean', '+': 'reject' })

export type AttachedIntegrationToSource = typeof AttachedIntegrationToSourceSchema.infer

export const DetachedIntegrationFromSourceSchema = type({ '+': 'reject' })

export type DetachedIntegrationFromSource = typeof DetachedIntegrationFromSourceSchema.infer

export const DeletedIntegrationSchema = type({ id: 'string', '+': 'reject' })

export type DeletedIntegration = typeof DeletedIntegrationSchema.infer

export const IssueStatusSchema = type(
  "'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'",
).describe('Issue status')

export type IssueStatus = typeof IssueStatusSchema.infer

export const DeliveryIssueAggregationKeysSchema = type({
  webhook_id: 'string[]',
  response_status: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
  error_code: type(AttemptErrorCodesSchema).array(),
  '+': 'reject',
}).describe("Keys used as the aggregation keys a 'delivery' type issue")

export type DeliveryIssueAggregationKeys = typeof DeliveryIssueAggregationKeysSchema.infer

export const DeliveryIssueReferenceSchema = type({
  event_id: 'string',
  attempt_id: 'string',
  '+': 'reject',
}).describe('Reference to the event and attempt an issue is being created for.')

export type DeliveryIssueReference = typeof DeliveryIssueReferenceSchema.infer

export const DeliveryIssueDataSchema = type(
  type({ 'trigger_event?': EventSchema, 'trigger_attempt?': EventAttemptSchema, '+': 'reject' }),
)
  .or('null')
  .describe('Delivery issue data')

export type DeliveryIssueData = typeof DeliveryIssueDataSchema.infer

export const DeliveryIssueWithDataSchema = type({
  id: type('string').describe('Issue ID'),
  team_id: type('string').describe('ID of the project'),
  status: IssueStatusSchema,
  opened_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was last opened'),
  first_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was first opened'),
  last_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue last occured'),
  'last_updated_by?': type('string | null').describe('Deprecated, will always be set to null'),
  'dismissed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue was dismissed'),
  'auto_resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'merged_with?': 'string | null',
  updated_at: type('string').describe('ISO timestamp for when the issue was last updated'),
  created_at: type('string').describe('ISO timestamp for when the issue was created'),
  type: "'delivery'",
  aggregation_keys: DeliveryIssueAggregationKeysSchema,
  reference: DeliveryIssueReferenceSchema,
  'data?': DeliveryIssueDataSchema,
  '+': 'reject',
}).describe('Delivery issue')

export type DeliveryIssueWithData = typeof DeliveryIssueWithDataSchema.infer

export const TransformationIssueAggregationKeysSchema = type({
  transformation_id: 'string[]',
  log_level: TransformationExecutionLogLevelSchema,
  '+': 'reject',
}).describe("Keys used as the aggregation keys a 'transformation' type issue")

export type TransformationIssueAggregationKeys =
  typeof TransformationIssueAggregationKeysSchema.infer

export const TransformationIssueReferenceSchema = type({
  transformation_execution_id: 'string',
  'trigger_event_request_transformation_id?': type('string | null').describe(
    'Deprecated but still found on historical issues',
  ),
  '+': 'reject',
}).describe('Reference to the event request transformation an issue is being created for.')

export type TransformationIssueReference = typeof TransformationIssueReferenceSchema.infer

export const ConsoleLineSchema = type({
  type: "'error' | 'log' | 'warn' | 'info' | 'debug'",
  message: 'string',
  '+': 'reject',
})

export type ConsoleLine = typeof ConsoleLineSchema.infer

export const TransformationExecutionSchema = type({
  id: 'string',
  transformed_event_data_id: 'string',
  original_event_data_id: 'string',
  transformation_id: 'string',
  team_id: type('string').describe('ID of the project'),
  webhook_id: 'string',
  log_level: TransformationExecutionLogLevelSchema,
  logs: type(ConsoleLineSchema).array(),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'original_event_data?': ShortEventDataSchema,
  'transformed_event_data?': ShortEventDataSchema,
  'issue_id?': 'string | null',
  '+': 'reject',
})

export type TransformationExecution = typeof TransformationExecutionSchema.infer

export const TransformationIssueDataSchema = type(
  type({
    transformation_execution: TransformationExecutionSchema,
    'trigger_attempt?': EventAttemptSchema,
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Transformation issue data')

export type TransformationIssueData = typeof TransformationIssueDataSchema.infer

export const TransformationIssueWithDataSchema = type({
  id: type('string').describe('Issue ID'),
  team_id: type('string').describe('ID of the project'),
  status: IssueStatusSchema,
  opened_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was last opened'),
  first_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was first opened'),
  last_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue last occured'),
  'last_updated_by?': type('string | null').describe('Deprecated, will always be set to null'),
  'dismissed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue was dismissed'),
  'auto_resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'merged_with?': 'string | null',
  updated_at: type('string').describe('ISO timestamp for when the issue was last updated'),
  created_at: type('string').describe('ISO timestamp for when the issue was created'),
  type: "'transformation'",
  aggregation_keys: TransformationIssueAggregationKeysSchema,
  reference: TransformationIssueReferenceSchema,
  'data?': TransformationIssueDataSchema,
  '+': 'reject',
}).describe('Transformation issue')

export type TransformationIssueWithData = typeof TransformationIssueWithDataSchema.infer

export const IssueWithDataSchema = type(DeliveryIssueWithDataSchema).or(
  TransformationIssueWithDataSchema,
)

export type IssueWithData = typeof IssueWithDataSchema.infer

export const IssueWithDataPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IssueWithDataSchema).array(),
  '+': 'reject',
})

export type IssueWithDataPaginatedResult = typeof IssueWithDataPaginatedResultSchema.infer

export const IssueCountSchema = type({
  count: type('number.integer').describe('Number of issues'),
  '+': 'reject',
})

export type IssueCount = typeof IssueCountSchema.infer

export const DeliveryIssueSchema = type({
  id: type('string').describe('Issue ID'),
  team_id: type('string').describe('ID of the project'),
  status: IssueStatusSchema,
  opened_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was last opened'),
  first_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was first opened'),
  last_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue last occured'),
  'last_updated_by?': type('string | null').describe('Deprecated, will always be set to null'),
  'dismissed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue was dismissed'),
  'auto_resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'merged_with?': 'string | null',
  updated_at: type('string').describe('ISO timestamp for when the issue was last updated'),
  created_at: type('string').describe('ISO timestamp for when the issue was created'),
  type: "'delivery'",
  aggregation_keys: DeliveryIssueAggregationKeysSchema,
  reference: DeliveryIssueReferenceSchema,
  '+': 'reject',
}).describe('Delivery issue')

export type DeliveryIssue = typeof DeliveryIssueSchema.infer

export const TransformationIssueSchema = type({
  id: type('string').describe('Issue ID'),
  team_id: type('string').describe('ID of the project'),
  status: IssueStatusSchema,
  opened_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was last opened'),
  first_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue was first opened'),
  last_seen_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO timestamp for when the issue last occured'),
  'last_updated_by?': type('string | null').describe('Deprecated, will always be set to null'),
  'dismissed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('ISO timestamp for when the issue was dismissed'),
  'auto_resolved_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'merged_with?': 'string | null',
  updated_at: type('string').describe('ISO timestamp for when the issue was last updated'),
  created_at: type('string').describe('ISO timestamp for when the issue was created'),
  type: "'transformation'",
  aggregation_keys: TransformationIssueAggregationKeysSchema,
  reference: TransformationIssueReferenceSchema,
  '+': 'reject',
}).describe('Transformation issue')

export type TransformationIssue = typeof TransformationIssueSchema.infer

export const IssueSchema = type(DeliveryIssueSchema).or(TransformationIssueSchema).describe('Issue')

export type Issue = typeof IssueSchema.infer

export const RequestRejectionCauseSchema = type(
  "'SOURCE_DISABLED' | 'NO_CONNECTION' | 'VERIFICATION_FAILED' | 'UNSUPPORTED_HTTP_METHOD' | 'UNSUPPORTED_CONTENT_TYPE' | 'UNPARSABLE_JSON' | 'PAYLOAD_TOO_LARGE' | 'INGESTION_FATAL' | 'UNKNOWN'",
)

export type RequestRejectionCause = typeof RequestRejectionCauseSchema.infer

export const RequestSchema = type({
  id: type('string').describe('ID of the request'),
  team_id: type('string').describe('ID of the project'),
  verified: type('boolean | null').describe(
    'Whether or not the request was verified when received',
  ),
  original_event_data_id: type('string | null').describe('ID of the request data'),
  rejection_cause: RequestRejectionCauseSchema,
  ingest_priority: type("'NORMAL' | 'LOW' | null").describe(
    'The priority attributed to the request when received',
  ),
  ingested_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time the request was originally received'),
  source_id: type('string').describe('ID of the associated source'),
  events_count: type('number.integer | null').describe(
    'The count of events created from this request (CLI events not included)',
  ),
  cli_events_count: type('number.integer | null').describe(
    'The count of CLI events created from this request',
  ),
  ignored_count: 'number.integer | null',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the event was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('\tDate the event was created'),
  'data?': ShortEventDataSchema,
  '+': 'reject',
})

export type Request = typeof RequestSchema.infer

export const RequestPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(RequestSchema).array(),
  '+': 'reject',
})

export type RequestPaginatedResult = typeof RequestPaginatedResultSchema.infer

export const RetryRequestSchema = type({
  request: RequestSchema,
  'events?': type(type(EventSchema).array()).or('null'),
  '+': 'reject',
})

export type RetryRequest = typeof RetryRequestSchema.infer

export const IgnoredEventCauseSchema = type(
  "'DISABLED' | 'FILTERED' | 'TRANSFORMATION_FAILED' | 'CLI_DISCONNECTED'",
)

export type IgnoredEventCause = typeof IgnoredEventCauseSchema.infer

export const FilteredMetaSchema = type("'body' | 'headers' | 'path' | 'query'").array()

export type FilteredMeta = typeof FilteredMetaSchema.infer

export const TransformationFailedMetaSchema = type({ transformation_id: 'string', '+': 'reject' })

export type TransformationFailedMeta = typeof TransformationFailedMetaSchema.infer

export const IgnoredEventSchema = type({
  id: 'string',
  team_id: type('string').describe('ID of the project'),
  webhook_id: 'string',
  cause: IgnoredEventCauseSchema,
  request_id: 'string',
  'meta?': type(type(FilteredMetaSchema).or(TransformationFailedMetaSchema)).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type IgnoredEvent = typeof IgnoredEventSchema.infer

export const IgnoredEventPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IgnoredEventSchema).array(),
  '+': 'reject',
})

export type IgnoredEventPaginatedResult = typeof IgnoredEventPaginatedResultSchema.infer

export const VerificationHMACConfigsSchema = type({
  webhook_secret_key: 'string',
  algorithm: HMACAlgorithmsSchema,
  header_key: 'string',
  encoding: "'base64' | 'base64url' | 'hex'",
  '+': 'reject',
}).describe(
  'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
)

export type VerificationHMACConfigs = typeof VerificationHMACConfigsSchema.infer

export const VerificationHMACSchema = type({
  type: "'hmac' | 'HMAC'",
  'configs?': VerificationHMACConfigsSchema,
  '+': 'reject',
})

export type VerificationHMAC = typeof VerificationHMACSchema.infer

export const VerificationBasicAuthConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
)

export type VerificationBasicAuthConfigs = typeof VerificationBasicAuthConfigsSchema.infer

export const VerificationBasicAuthSchema = type({
  type: "'basic_auth' | 'BASIC_AUTH'",
  'configs?': VerificationBasicAuthConfigsSchema,
  '+': 'reject',
})

export type VerificationBasicAuth = typeof VerificationBasicAuthSchema.infer

export const VerificationAPIKeyConfigsSchema = type({
  header_key: 'string',
  api_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
)

export type VerificationAPIKeyConfigs = typeof VerificationAPIKeyConfigsSchema.infer

export const VerificationAPIKeySchema = type({
  type: "'api_key' | 'API_KEY'",
  'configs?': VerificationAPIKeyConfigsSchema,
  '+': 'reject',
})

export type VerificationAPIKey = typeof VerificationAPIKeySchema.infer

export const VerificationBridgeConfigsSchema = type({
  public_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
)

export type VerificationBridgeConfigs = typeof VerificationBridgeConfigsSchema.infer

export const VerificationBridgeSchema = type({
  type: "'bridge' | 'BRIDGE'",
  'configs?': VerificationBridgeConfigsSchema,
  '+': 'reject',
})

export type VerificationBridge = typeof VerificationBridgeSchema.infer

export const VerificationCloudSignalConfigsSchema = type({
  api_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
)

export type VerificationCloudSignalConfigs = typeof VerificationCloudSignalConfigsSchema.infer

export const VerificationCloudSignalSchema = type({
  type: "'cloudsignal' | 'CLOUDSIGNAL'",
  'configs?': VerificationCloudSignalConfigsSchema,
  '+': 'reject',
})

export type VerificationCloudSignal = typeof VerificationCloudSignalSchema.infer

export const VerificationCourierConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
)

export type VerificationCourierConfigs = typeof VerificationCourierConfigsSchema.infer

export const VerificationCourierSchema = type({
  type: "'courier' | 'COURIER'",
  'configs?': VerificationCourierConfigsSchema,
  '+': 'reject',
})

export type VerificationCourier = typeof VerificationCourierSchema.infer

export const VerificationFrontAppConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
)

export type VerificationFrontAppConfigs = typeof VerificationFrontAppConfigsSchema.infer

export const VerificationFrontAppSchema = type({
  type: "'frontapp' | 'FRONTAPP'",
  'configs?': VerificationFrontAppConfigsSchema,
  '+': 'reject',
})

export type VerificationFrontApp = typeof VerificationFrontAppSchema.infer

export const VerificationTwitterConfigsSchema = type({ api_key: 'string', '+': 'reject' }).describe(
  'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTwitterConfigs = typeof VerificationTwitterConfigsSchema.infer

export const VerificationTwitterSchema = type({
  type: "'twitter' | 'TWITTER'",
  'configs?': VerificationTwitterConfigsSchema,
  '+': 'reject',
})

export type VerificationTwitter = typeof VerificationTwitterSchema.infer

export const VerificationStripeConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
)

export type VerificationStripeConfigs = typeof VerificationStripeConfigsSchema.infer

export const VerificationStripeSchema = type({
  type: "'stripe' | 'STRIPE'",
  'configs?': VerificationStripeConfigsSchema,
  '+': 'reject',
})

export type VerificationStripe = typeof VerificationStripeSchema.infer

export const VerificationRechargeConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
)

export type VerificationRechargeConfigs = typeof VerificationRechargeConfigsSchema.infer

export const VerificationRechargeSchema = type({
  type: "'recharge' | 'RECHARGE'",
  'configs?': VerificationRechargeConfigsSchema,
  '+': 'reject',
})

export type VerificationRecharge = typeof VerificationRechargeSchema.infer

export const VerificationTwilioConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTwilioConfigs = typeof VerificationTwilioConfigsSchema.infer

export const VerificationTwilioSchema = type({
  type: "'twilio' | 'TWILIO'",
  'configs?': VerificationTwilioConfigsSchema,
  '+': 'reject',
})

export type VerificationTwilio = typeof VerificationTwilioSchema.infer

export const VerificationGitHubConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
)

export type VerificationGitHubConfigs = typeof VerificationGitHubConfigsSchema.infer

export const VerificationGitHubSchema = type({
  type: "'github' | 'GITHUB'",
  'configs?': VerificationGitHubConfigsSchema,
  '+': 'reject',
})

export type VerificationGitHub = typeof VerificationGitHubSchema.infer

export const VerificationShopifyConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
)

export type VerificationShopifyConfigs = typeof VerificationShopifyConfigsSchema.infer

export const VerificationShopifySchema = type({
  type: "'shopify' | 'SHOPIFY'",
  'configs?': VerificationShopifyConfigsSchema,
  '+': 'reject',
})

export type VerificationShopify = typeof VerificationShopifySchema.infer

export const VerificationPostmarkConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPostmarkConfigs = typeof VerificationPostmarkConfigsSchema.infer

export const VerificationPostmarkSchema = type({
  type: "'postmark' | 'POSTMARK'",
  'configs?': VerificationPostmarkConfigsSchema,
  '+': 'reject',
})

export type VerificationPostmark = typeof VerificationPostmarkSchema.infer

export const VerificationTypeformConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTypeformConfigs = typeof VerificationTypeformConfigsSchema.infer

export const VerificationTypeformSchema = type({
  type: "'typeform' | 'TYPEFORM'",
  'configs?': VerificationTypeformConfigsSchema,
  '+': 'reject',
})

export type VerificationTypeform = typeof VerificationTypeformSchema.infer

export const VerificationXeroConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
)

export type VerificationXeroConfigs = typeof VerificationXeroConfigsSchema.infer

export const VerificationXeroSchema = type({
  type: "'xero' | 'XERO'",
  'configs?': VerificationXeroConfigsSchema,
  '+': 'reject',
})

export type VerificationXero = typeof VerificationXeroSchema.infer

export const VerificationSvixConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSvixConfigs = typeof VerificationSvixConfigsSchema.infer

export const VerificationSvixSchema = type({
  type: "'svix' | 'SVIX'",
  'configs?': VerificationSvixConfigsSchema,
  '+': 'reject',
})

export type VerificationSvix = typeof VerificationSvixSchema.infer

export const VerificationZoomConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
)

export type VerificationZoomConfigs = typeof VerificationZoomConfigsSchema.infer

export const VerificationZoomSchema = type({
  type: "'zoom' | 'ZOOM'",
  'configs?': VerificationZoomConfigsSchema,
  '+': 'reject',
})

export type VerificationZoom = typeof VerificationZoomSchema.infer

export const VerificationAkeneoConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
)

export type VerificationAkeneoConfigs = typeof VerificationAkeneoConfigsSchema.infer

export const VerificationAkeneoSchema = type({
  type: "'akeneo' | 'AKENEO'",
  'configs?': VerificationAkeneoConfigsSchema,
  '+': 'reject',
})

export type VerificationAkeneo = typeof VerificationAkeneoSchema.infer

export const VerificationAdyenConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
)

export type VerificationAdyenConfigs = typeof VerificationAdyenConfigsSchema.infer

export const VerificationAdyenSchema = type({
  type: "'adyen' | 'ADYEN'",
  'configs?': VerificationAdyenConfigsSchema,
  '+': 'reject',
})

export type VerificationAdyen = typeof VerificationAdyenSchema.infer

export const VerificationGitLabConfigsSchema = type({ api_key: 'string', '+': 'reject' }).describe(
  'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
)

export type VerificationGitLabConfigs = typeof VerificationGitLabConfigsSchema.infer

export const VerificationGitLabSchema = type({
  type: "'gitlab' | 'GITLAB'",
  'configs?': VerificationGitLabConfigsSchema,
  '+': 'reject',
})

export type VerificationGitLab = typeof VerificationGitLabSchema.infer

export const VerificationPropertyFinderConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPropertyFinderConfigs = typeof VerificationPropertyFinderConfigsSchema.infer

export const VerificationPropertyFinderSchema = type({
  type: "'property-finder' | 'PROPERTY-FINDER'",
  'configs?': VerificationPropertyFinderConfigsSchema,
  '+': 'reject',
})

export type VerificationPropertyFinder = typeof VerificationPropertyFinderSchema.infer

export const VerificationWooCommerceConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
)

export type VerificationWooCommerceConfigs = typeof VerificationWooCommerceConfigsSchema.infer

export const VerificationWooCommerceSchema = type({
  type: "'woocommerce' | 'WOOCOMMERCE'",
  'configs?': VerificationWooCommerceConfigsSchema,
  '+': 'reject',
})

export type VerificationWooCommerce = typeof VerificationWooCommerceSchema.infer

export const VerificationOuraConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
)

export type VerificationOuraConfigs = typeof VerificationOuraConfigsSchema.infer

export const VerificationOuraSchema = type({
  type: "'oura' | 'OURA'",
  'configs?': VerificationOuraConfigsSchema,
  '+': 'reject',
})

export type VerificationOura = typeof VerificationOuraSchema.infer

export const VerificationCommercelayerConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
)

export type VerificationCommercelayerConfigs = typeof VerificationCommercelayerConfigsSchema.infer

export const VerificationCommercelayerSchema = type({
  type: "'commercelayer' | 'COMMERCELAYER'",
  'configs?': VerificationCommercelayerConfigsSchema,
  '+': 'reject',
})

export type VerificationCommercelayer = typeof VerificationCommercelayerSchema.infer

export const VerificationHubspotConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
)

export type VerificationHubspotConfigs = typeof VerificationHubspotConfigsSchema.infer

export const VerificationHubspotSchema = type({
  type: "'hubspot' | 'HUBSPOT'",
  'configs?': VerificationHubspotConfigsSchema,
  '+': 'reject',
})

export type VerificationHubspot = typeof VerificationHubspotSchema.infer

export const VerificationMailgunConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
)

export type VerificationMailgunConfigs = typeof VerificationMailgunConfigsSchema.infer

export const VerificationMailgunSchema = type({
  type: "'mailgun' | 'MAILGUN'",
  'configs?': VerificationMailgunConfigsSchema,
  '+': 'reject',
})

export type VerificationMailgun = typeof VerificationMailgunSchema.infer

export const VerificationPersonaConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPersonaConfigs = typeof VerificationPersonaConfigsSchema.infer

export const VerificationPersonaSchema = type({
  type: "'persona' | 'PERSONA'",
  'configs?': VerificationPersonaConfigsSchema,
  '+': 'reject',
})

export type VerificationPersona = typeof VerificationPersonaSchema.infer

export const VerificationPipedriveConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPipedriveConfigs = typeof VerificationPipedriveConfigsSchema.infer

export const VerificationPipedriveSchema = type({
  type: "'pipedrive' | 'PIPEDRIVE'",
  'configs?': VerificationPipedriveConfigsSchema,
  '+': 'reject',
})

export type VerificationPipedrive = typeof VerificationPipedriveSchema.infer

export const VerificationSendGridConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSendGridConfigs = typeof VerificationSendGridConfigsSchema.infer

export const VerificationSendGridSchema = type({
  type: "'sendgrid' | 'SENDGRID'",
  'configs?': VerificationSendGridConfigsSchema,
  '+': 'reject',
})

export type VerificationSendGrid = typeof VerificationSendGridSchema.infer

export const VerificationWorkOSConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
)

export type VerificationWorkOSConfigs = typeof VerificationWorkOSConfigsSchema.infer

export const VerificationWorkOSSchema = type({
  type: "'workos' | 'WORKOS'",
  'configs?': VerificationWorkOSConfigsSchema,
  '+': 'reject',
})

export type VerificationWorkOS = typeof VerificationWorkOSSchema.infer

export const VerificationSyncteraConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSyncteraConfigs = typeof VerificationSyncteraConfigsSchema.infer

export const VerificationSyncteraSchema = type({
  type: "'synctera' | 'SYNCTERA'",
  'configs?': VerificationSyncteraConfigsSchema,
  '+': 'reject',
})

export type VerificationSynctera = typeof VerificationSyncteraSchema.infer

export const VerificationAWSSNSConfigsSchema = type({ '+': 'reject' }).describe(
  'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
)

export type VerificationAWSSNSConfigs = typeof VerificationAWSSNSConfigsSchema.infer

export const VerificationAWSSNSSchema = type({
  type: "'aws_sns' | 'AWS_SNS'",
  'configs?': VerificationAWSSNSConfigsSchema,
  '+': 'reject',
})

export type VerificationAWSSNS = typeof VerificationAWSSNSSchema.infer

export const Verification3dEyeConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
)

export type Verification3dEyeConfigs = typeof Verification3dEyeConfigsSchema.infer

export const Verification3dEyeSchema = type({
  type: "'three_d_eye' | 'THREE_D_EYE'",
  'configs?': Verification3dEyeConfigsSchema,
  '+': 'reject',
})

export type Verification3dEye = typeof Verification3dEyeSchema.infer

export const VerificationTwitchConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTwitchConfigs = typeof VerificationTwitchConfigsSchema.infer

export const VerificationTwitchSchema = type({
  type: "'twitch' | 'TWITCH'",
  'configs?': VerificationTwitchConfigsSchema,
  '+': 'reject',
})

export type VerificationTwitch = typeof VerificationTwitchSchema.infer

export const VerificationEnodeConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
)

export type VerificationEnodeConfigs = typeof VerificationEnodeConfigsSchema.infer

export const VerificationEnodeSchema = type({
  type: "'enode' | 'ENODE'",
  'configs?': VerificationEnodeConfigsSchema,
  '+': 'reject',
})

export type VerificationEnode = typeof VerificationEnodeSchema.infer

export const VerificationFavroConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
)

export type VerificationFavroConfigs = typeof VerificationFavroConfigsSchema.infer

export const VerificationFavroSchema = type({
  type: "'favro' | 'FAVRO'",
  'configs?': VerificationFavroConfigsSchema,
  '+': 'reject',
})

export type VerificationFavro = typeof VerificationFavroSchema.infer

export const VerificationLinearConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
)

export type VerificationLinearConfigs = typeof VerificationLinearConfigsSchema.infer

export const VerificationLinearSchema = type({
  type: "'linear' | 'LINEAR'",
  'configs?': VerificationLinearConfigsSchema,
  '+': 'reject',
})

export type VerificationLinear = typeof VerificationLinearSchema.infer

export const VerificationShoplineConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
)

export type VerificationShoplineConfigs = typeof VerificationShoplineConfigsSchema.infer

export const VerificationShoplineSchema = type({
  type: "'shopline' | 'SHOPLINE'",
  'configs?': VerificationShoplineConfigsSchema,
  '+': 'reject',
})

export type VerificationShopline = typeof VerificationShoplineSchema.infer

export const VerificationWixConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
)

export type VerificationWixConfigs = typeof VerificationWixConfigsSchema.infer

export const VerificationWixSchema = type({
  type: "'wix' | 'WIX'",
  'configs?': VerificationWixConfigsSchema,
  '+': 'reject',
})

export type VerificationWix = typeof VerificationWixSchema.infer

export const VerificationNMIPaymentGatewayConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
)

export type VerificationNMIPaymentGatewayConfigs =
  typeof VerificationNMIPaymentGatewayConfigsSchema.infer

export const VerificationNMIPaymentGatewaySchema = type({
  type: "'nmi' | 'NMI'",
  'configs?': VerificationNMIPaymentGatewayConfigsSchema,
  '+': 'reject',
})

export type VerificationNMIPaymentGateway = typeof VerificationNMIPaymentGatewaySchema.infer

export const VerificationOrbConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
)

export type VerificationOrbConfigs = typeof VerificationOrbConfigsSchema.infer

export const VerificationOrbSchema = type({
  type: "'orb' | 'ORB'",
  'configs?': VerificationOrbConfigsSchema,
  '+': 'reject',
})

export type VerificationOrb = typeof VerificationOrbSchema.infer

export const VerificationPylonConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPylonConfigs = typeof VerificationPylonConfigsSchema.infer

export const VerificationPylonSchema = type({
  type: "'pylon' | 'PYLON'",
  'configs?': VerificationPylonConfigsSchema,
  '+': 'reject',
})

export type VerificationPylon = typeof VerificationPylonSchema.infer

export const VerificationRepayConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
)

export type VerificationRepayConfigs = typeof VerificationRepayConfigsSchema.infer

export const VerificationRepaySchema = type({
  type: "'repay' | 'REPAY'",
  'configs?': VerificationRepayConfigsSchema,
  '+': 'reject',
})

export type VerificationRepay = typeof VerificationRepaySchema.infer

export const VerificationSquareConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSquareConfigs = typeof VerificationSquareConfigsSchema.infer

export const VerificationSquareSchema = type({
  type: "'square' | 'SQUARE'",
  'configs?': VerificationSquareConfigsSchema,
  '+': 'reject',
})

export type VerificationSquare = typeof VerificationSquareSchema.infer

export const VerificationSolidGateConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSolidGateConfigs = typeof VerificationSolidGateConfigsSchema.infer

export const VerificationSolidGateSchema = type({
  type: "'solidgate' | 'SOLIDGATE'",
  'configs?': VerificationSolidGateConfigsSchema,
  '+': 'reject',
})

export type VerificationSolidGate = typeof VerificationSolidGateSchema.infer

export const VerificationTrelloConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTrelloConfigs = typeof VerificationTrelloConfigsSchema.infer

export const VerificationTrelloSchema = type({
  type: "'trello' | 'TRELLO'",
  'configs?': VerificationTrelloConfigsSchema,
  '+': 'reject',
})

export type VerificationTrello = typeof VerificationTrelloSchema.infer

export const VerificationSanityConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSanityConfigs = typeof VerificationSanityConfigsSchema.infer

export const VerificationSanitySchema = type({
  type: "'sanity' | 'SANITY'",
  'configs?': VerificationSanityConfigsSchema,
  '+': 'reject',
})

export type VerificationSanity = typeof VerificationSanitySchema.infer

export const VerificationEbayConfigsSchema = type({
  environment: 'string',
  client_id: 'string',
  client_secret: 'string',
  dev_id: 'string',
  verification_token: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
)

export type VerificationEbayConfigs = typeof VerificationEbayConfigsSchema.infer

export const VerificationEbaySchema = type({
  type: "'ebay' | 'EBAY'",
  'configs?': VerificationEbayConfigsSchema,
  '+': 'reject',
})

export type VerificationEbay = typeof VerificationEbaySchema.infer

export const VerificationTelnyxConfigsSchema = type({
  public_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTelnyxConfigs = typeof VerificationTelnyxConfigsSchema.infer

export const VerificationTelnyxSchema = type({
  type: "'telnyx' | 'TELNYX'",
  'configs?': VerificationTelnyxConfigsSchema,
  '+': 'reject',
})

export type VerificationTelnyx = typeof VerificationTelnyxSchema.infer

export const VerificationDiscordConfigsSchema = type({
  public_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
)

export type VerificationDiscordConfigs = typeof VerificationDiscordConfigsSchema.infer

export const VerificationDiscordSchema = type({
  type: "'discord' | 'DISCORD'",
  'configs?': VerificationDiscordConfigsSchema,
  '+': 'reject',
})

export type VerificationDiscord = typeof VerificationDiscordSchema.infer

export const VerificationTokenIOConfigsSchema = type({
  public_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTokenIOConfigs = typeof VerificationTokenIOConfigsSchema.infer

export const VerificationTokenIOSchema = type({
  type: "'tokenio' | 'TOKENIO'",
  'configs?': VerificationTokenIOConfigsSchema,
  '+': 'reject',
})

export type VerificationTokenIO = typeof VerificationTokenIOSchema.infer

export const VerificationFiservConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
)

export type VerificationFiservConfigs = typeof VerificationFiservConfigsSchema.infer

export const VerificationFiservSchema = type({
  type: "'fiserv' | 'FISERV'",
  'configs?': VerificationFiservConfigsSchema,
  '+': 'reject',
})

export type VerificationFiserv = typeof VerificationFiservSchema.infer

export const VerificationBondsmithConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
)

export type VerificationBondsmithConfigs = typeof VerificationBondsmithConfigsSchema.infer

export const VerificationBondsmithSchema = type({
  type: "'bondsmith' | 'BONDSMITH'",
  'configs?': VerificationBondsmithConfigsSchema,
  '+': 'reject',
})

export type VerificationBondsmith = typeof VerificationBondsmithSchema.infer

export const VerificationVercelLogDrainsConfigsSchema = type({
  'webhook_secret_key?': 'string | null',
  vercel_log_drains_secret: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
)

export type VerificationVercelLogDrainsConfigs =
  typeof VerificationVercelLogDrainsConfigsSchema.infer

export const VerificationVercelLogDrainsSchema = type({
  type: "'vercel_log_drains' | 'VERCEL_LOG_DRAINS'",
  'configs?': VerificationVercelLogDrainsConfigsSchema,
  '+': 'reject',
})

export type VerificationVercelLogDrains = typeof VerificationVercelLogDrainsSchema.infer

export const VerificationVercelConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
)

export type VerificationVercelConfigs = typeof VerificationVercelConfigsSchema.infer

export const VerificationVercelSchema = type({
  type: "'vercel' | 'VERCEL'",
  'configs?': VerificationVercelConfigsSchema,
  '+': 'reject',
})

export type VerificationVercel = typeof VerificationVercelSchema.infer

export const VerificationTebexConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTebexConfigs = typeof VerificationTebexConfigsSchema.infer

export const VerificationTebexSchema = type({
  type: "'tebex' | 'TEBEX'",
  'configs?': VerificationTebexConfigsSchema,
  '+': 'reject',
})

export type VerificationTebex = typeof VerificationTebexSchema.infer

export const VerificationSlackConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
)

export type VerificationSlackConfigs = typeof VerificationSlackConfigsSchema.infer

export const VerificationSlackSchema = type({
  type: "'slack' | 'SLACK'",
  'configs?': VerificationSlackConfigsSchema,
  '+': 'reject',
})

export type VerificationSlack = typeof VerificationSlackSchema.infer

export const VerificationRazorpayConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
)

export type VerificationRazorpayConfigs = typeof VerificationRazorpayConfigsSchema.infer

export const VerificationRazorpaySchema = type({
  type: "'razorpay' | 'RAZORPAY'",
  'configs?': VerificationRazorpayConfigsSchema,
  '+': 'reject',
})

export type VerificationRazorpay = typeof VerificationRazorpaySchema.infer

export const VerificationMailchimpConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
)

export type VerificationMailchimpConfigs = typeof VerificationMailchimpConfigsSchema.infer

export const VerificationMailchimpSchema = type({
  type: "'mailchimp' | 'MAILCHIMP'",
  'configs?': VerificationMailchimpConfigsSchema,
  '+': 'reject',
})

export type VerificationMailchimp = typeof VerificationMailchimpSchema.infer

export const VerificationPaddleConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPaddleConfigs = typeof VerificationPaddleConfigsSchema.infer

export const VerificationPaddleSchema = type({
  type: "'paddle' | 'PADDLE'",
  'configs?': VerificationPaddleConfigsSchema,
  '+': 'reject',
})

export type VerificationPaddle = typeof VerificationPaddleSchema.infer

export const VerificationPaypalConfigsSchema = type({
  webhook_id: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPaypalConfigs = typeof VerificationPaypalConfigsSchema.infer

export const VerificationPaypalSchema = type({
  type: "'paypal' | 'PAYPAL'",
  'configs?': VerificationPaypalConfigsSchema,
  '+': 'reject',
})

export type VerificationPaypal = typeof VerificationPaypalSchema.infer

export const VerificationTreezorConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
)

export type VerificationTreezorConfigs = typeof VerificationTreezorConfigsSchema.infer

export const VerificationTreezorSchema = type({
  type: "'treezor' | 'TREEZOR'",
  'configs?': VerificationTreezorConfigsSchema,
  '+': 'reject',
})

export type VerificationTreezor = typeof VerificationTreezorSchema.infer

export const VerificationPraxisConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).describe(
  'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
)

export type VerificationPraxisConfigs = typeof VerificationPraxisConfigsSchema.infer

export const VerificationPraxisSchema = type({
  type: "'praxis' | 'PRAXIS'",
  'configs?': VerificationPraxisConfigsSchema,
  '+': 'reject',
})

export type VerificationPraxis = typeof VerificationPraxisSchema.infer

export const VerificationConfigSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            type(
                                                                                                                              type(
                                                                                                                                VerificationHMACSchema,
                                                                                                                              ).or(
                                                                                                                                VerificationBasicAuthSchema,
                                                                                                                              ),
                                                                                                                            ).or(
                                                                                                                              VerificationAPIKeySchema,
                                                                                                                            ),
                                                                                                                          ).or(
                                                                                                                            VerificationBridgeSchema,
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          VerificationCloudSignalSchema,
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        VerificationCourierSchema,
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      VerificationFrontAppSchema,
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    VerificationTwitterSchema,
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  VerificationStripeSchema,
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                VerificationRechargeSchema,
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              VerificationTwilioSchema,
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            VerificationGitHubSchema,
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          VerificationShopifySchema,
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        VerificationPostmarkSchema,
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      VerificationTypeformSchema,
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    VerificationXeroSchema,
                                                                                                  ),
                                                                                                ).or(
                                                                                                  VerificationSvixSchema,
                                                                                                ),
                                                                                              ).or(
                                                                                                VerificationZoomSchema,
                                                                                              ),
                                                                                            ).or(
                                                                                              VerificationAkeneoSchema,
                                                                                            ),
                                                                                          ).or(
                                                                                            VerificationAdyenSchema,
                                                                                          ),
                                                                                        ).or(
                                                                                          VerificationGitLabSchema,
                                                                                        ),
                                                                                      ).or(
                                                                                        VerificationPropertyFinderSchema,
                                                                                      ),
                                                                                    ).or(
                                                                                      VerificationWooCommerceSchema,
                                                                                    ),
                                                                                  ).or(
                                                                                    VerificationOuraSchema,
                                                                                  ),
                                                                                ).or(
                                                                                  VerificationCommercelayerSchema,
                                                                                ),
                                                                              ).or(
                                                                                VerificationHubspotSchema,
                                                                              ),
                                                                            ).or(
                                                                              VerificationMailgunSchema,
                                                                            ),
                                                                          ).or(
                                                                            VerificationPersonaSchema,
                                                                          ),
                                                                        ).or(
                                                                          VerificationPipedriveSchema,
                                                                        ),
                                                                      ).or(
                                                                        VerificationSendGridSchema,
                                                                      ),
                                                                    ).or(VerificationWorkOSSchema),
                                                                  ).or(VerificationSyncteraSchema),
                                                                ).or(VerificationAWSSNSSchema),
                                                              ).or(Verification3dEyeSchema),
                                                            ).or(VerificationTwitchSchema),
                                                          ).or(VerificationEnodeSchema),
                                                        ).or(VerificationFavroSchema),
                                                      ).or(VerificationLinearSchema),
                                                    ).or(VerificationShoplineSchema),
                                                  ).or(VerificationWixSchema),
                                                ).or(VerificationNMIPaymentGatewaySchema),
                                              ).or(VerificationOrbSchema),
                                            ).or(VerificationPylonSchema),
                                          ).or(VerificationRepaySchema),
                                        ).or(VerificationSquareSchema),
                                      ).or(VerificationSolidGateSchema),
                                    ).or(VerificationTrelloSchema),
                                  ).or(VerificationSanitySchema),
                                ).or(VerificationEbaySchema),
                              ).or(VerificationTelnyxSchema),
                            ).or(VerificationDiscordSchema),
                          ).or(VerificationTokenIOSchema),
                        ).or(VerificationFiservSchema),
                      ).or(VerificationBondsmithSchema),
                    ).or(VerificationVercelLogDrainsSchema),
                  ).or(VerificationVercelSchema),
                ).or(VerificationTebexSchema),
              ).or(VerificationSlackSchema),
            ).or(VerificationRazorpaySchema),
          ).or(VerificationMailchimpSchema),
        ).or(VerificationPaddleSchema),
      ).or(VerificationPaypalSchema),
    ).or(VerificationTreezorSchema),
  ).or(VerificationPraxisSchema),
)
  .or('null')
  .describe('The verification configs for the specified verification type')

export type VerificationConfig = typeof VerificationConfigSchema.infer

export const SourceAllowedHTTPMethodSchema = type(
  type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'").array(),
)
  .or('null')
  .describe('List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.')

export type SourceAllowedHTTPMethod = typeof SourceAllowedHTTPMethodSchema.infer

export const SourceCustomResponseContentTypeSchema = type("'json' | 'text' | 'xml'").describe(
  'Content type of the custom response',
)

export type SourceCustomResponseContentType = typeof SourceCustomResponseContentTypeSchema.infer

export const SourceCustomResponseSchema = type(
  type({
    content_type: SourceCustomResponseContentTypeSchema,
    body: type('string')
      .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
      .describe('Body of the custom response'),
    '+': 'reject',
  }),
)
  .or('null')
  .describe('Custom response object')

export type SourceCustomResponse = typeof SourceCustomResponseSchema.infer

export const SourceSchema = type({
  id: type('string').describe('ID of the source'),
  name: type('string').describe('Name for the source'),
  'description?': type('string | null').describe('Description of the source'),
  team_id: type('string').describe('ID of the project'),
  url: type('string.url').describe("A unique URL that must be supplied to your webhook's provider"),
  'verification?': VerificationConfigSchema,
  'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
  'custom_response?': SourceCustomResponseSchema,
  disabled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the source was disabled'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the source was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the source was created'),
  '+': 'reject',
}).describe('Associated [Source](#source-object) object')

export type Source = typeof SourceSchema.infer

export const SourcePaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(SourceSchema).array(),
  '+': 'reject',
})

export type SourcePaginatedResult = typeof SourcePaginatedResultSchema.infer

export const TopicsValueSchema = type(
  "'issue.opened' | 'issue.updated' | 'deprecated.attempt-failed' | 'event.successful'",
).describe('Supported topics')

export type TopicsValue = typeof TopicsValueSchema.infer

export const ToggleWebhookNotificationsSchema = type({
  enabled: 'boolean',
  'topics?': type(type(TopicsValueSchema).array()).or('null'),
  source_id: 'string',
  '+': 'reject',
})

export type ToggleWebhookNotifications = typeof ToggleWebhookNotificationsSchema.infer

export const AddCustomHostnameSchema = type({
  hostname: type('string').describe('The custom hostname to attach to the project'),
  '+': 'reject',
})

export type AddCustomHostname = typeof AddCustomHostnameSchema.infer

export const DeleteCustomDomainSchemaSchema = type({
  id: type('string').describe('The custom hostname ID'),
  '+': 'reject',
})

export type DeleteCustomDomainSchema = typeof DeleteCustomDomainSchemaSchema.infer

export const ListCustomDomainSchemaSchema = type(
  type({
    'id?': 'string',
    'hostname?': 'string',
    'status?': 'string',
    'ssl?': type({
      'id?': 'string',
      'type?': 'string',
      'method?': 'string',
      'status?': 'string',
      'txt_name?': 'string',
      'txt_value?': 'string',
      'validation_records?': type(
        type({ 'status?': 'string', 'txt_name?': 'string', 'txt_value?': 'string', '+': 'reject' }),
      ).array(),
      'dcv_delegation_records?': type(
        type({ 'cname?': 'string', 'cname_target?': 'string', '+': 'reject' }),
      ).array(),
      'settings?': type({ 'min_tls_version?': 'string', '+': 'reject' }),
      'bundle_method?': 'string',
      'wildcard?': 'boolean',
      'certificate_authority?': 'string',
      '+': 'reject',
    }),
    'verification_errors?': 'string[]',
    'ownership_verification?': type({
      'type?': 'string',
      'name?': 'string',
      'value?': 'string',
      '+': 'reject',
    }),
    'created_at?': 'string',
    '+': 'reject',
  }),
).array()

export type ListCustomDomainSchema = typeof ListCustomDomainSchemaSchema.infer

export const TransformationSchema = type({
  id: type('string').describe('ID of the transformation'),
  team_id: type('string').describe('ID of the project'),
  name: type('string').describe('A unique, human-friendly name for the transformation'),
  code: type('string').describe('JavaScript code to be executed'),
  'encrypted_env?': 'string | null',
  'iv?': 'string | null',
  'env?': type(
    type({}).narrow((data) => Object.values(data).every((value) => type('string').allows(value))),
  )
    .or('null')
    .describe('Key-value environment variables to be passed to the transformation'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the transformation was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the transformation was created'),
  '+': 'reject',
})

export type Transformation = typeof TransformationSchema.infer

export const TransformationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(TransformationSchema).array(),
  '+': 'reject',
})

export type TransformationPaginatedResult = typeof TransformationPaginatedResultSchema.infer

export const TransformationExecutorOutputSchema = type({
  'request_id?': 'string | null',
  'transformation_id?': 'string | null',
  'execution_id?': 'string | null',
  log_level: TransformationExecutionLogLevelSchema,
  'request?': type(
    type({
      'headers?': type(
        type('string').or(
          type({}).narrow((data) =>
            Object.values(data).every((value) => type('unknown | null').allows(value)),
          ),
        ),
      ).or('null'),
      path: 'string',
      'query?': type(type(type(type({ '+': 'reject' })).or('null')).or('string')).or('null'),
      'parsed_query?': type(type('string | null').or(type({ '+': 'reject' }))).or('null'),
      'body?': type(type('string | null').or(type({ '+': 'reject' }))).or('null'),
      '+': 'reject',
    }),
  ).or('null'),
  'console?': type(type(ConsoleLineSchema).array()).or('null'),
  '+': 'reject',
})

export type TransformationExecutorOutput = typeof TransformationExecutorOutputSchema.infer

export const TransformationExecutionPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(TransformationExecutionSchema).array(),
  '+': 'reject',
})

export type TransformationExecutionPaginatedResult =
  typeof TransformationExecutionPaginatedResultSchema.infer

export const RetryStrategySchema = type("'linear' | 'exponential'").describe(
  'Algorithm to use when calculating delay between retries',
)

export type RetryStrategy = typeof RetryStrategySchema.infer

export const RetryRuleSchema = type({
  type: type("'retry'").describe('A retry rule must be of type `retry`'),
  strategy: RetryStrategySchema,
  'interval?': type('number.integer | null').describe('Time in MS between each retry'),
  'count?': type('number.integer | null').describe('Maximum number of retries to attempt'),
  'response_status_codes?': type(
    type(
      type(
        type('string').and(
          /^(?:([2-5]\d{2})-([2-5]\d{2})|([><=]{1,2})([2-5]\d{2})|!?([2-5]\d{2}))$/,
        ),
      ).array(),
    ).and(type('1 <= unknown[] <= 10')),
  )
    .or('null')
    .describe(
      'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
    ),
  '+': 'reject',
})

export type RetryRule = typeof RetryRuleSchema.infer

export const FilterRulePropertySchema = type(
  type(
    type(
      type('string | null').or(
        type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or(
          'null',
        ),
      ),
    ).or('boolean | null'),
  ).or(type(type({ '+': 'delete' })).or('null')),
)
  .or('null')
  .describe('JSON using our filter syntax to filter on request headers')

export type FilterRuleProperty = typeof FilterRulePropertySchema.infer

export const FilterRuleSchema = type({
  type: type("'filter'").describe('A filter rule must be of type `filter`'),
  'headers?': FilterRulePropertySchema,
  'body?': FilterRulePropertySchema,
  'query?': FilterRulePropertySchema,
  'path?': FilterRulePropertySchema,
  '+': 'reject',
})

export type FilterRule = typeof FilterRuleSchema.infer

export const TransformRuleSchema = type({
  type: type("'transform'").describe('A transformation rule must be of type `transformation`'),
  'transformation_id?': type('string | null').describe(
    'ID of the attached transformation object. Optional input, always set once the rule is defined',
  ),
  'transformation?': type({
    name: type('string').describe('The unique name of the transformation'),
    code: type('string').describe('A string representation of your JavaScript (ES6) code to run'),
    'env?': type(
      type({}).narrow((data) => Object.values(data).every((value) => type('string').allows(value))),
    )
      .or('null')
      .describe(
        'A key-value object of environment variables to encrypt and expose to your transformation code',
      ),
    '+': 'reject',
  }).describe('You can optionally define a new transformation while creating a transform rule'),
  '+': 'reject',
})

export type TransformRule = typeof TransformRuleSchema.infer

export const DelayRuleSchema = type({
  type: type("'delay'").describe('A delay rule must be of type `delay`'),
  delay: type('number.integer').describe('Delay to introduce in MS'),
  '+': 'reject',
})

export type DelayRule = typeof DelayRuleSchema.infer

export const RuleSchema = type(
  type(type(RetryRuleSchema).or(FilterRuleSchema)).or(TransformRuleSchema),
).or(DelayRuleSchema)

export type Rule = typeof RuleSchema.infer

export const ConnectionSchema = type({
  id: type('string').describe('ID of the connection'),
  name: type('string | null').describe('Unique name of the connection for this source'),
  full_name: type('string | null').describe(
    'Full name of the connection concatenated from source, connection and desitnation name',
  ),
  description: type('string | null').describe('Description of the connection'),
  team_id: type('string').describe('ID of the project'),
  destination: DestinationSchema,
  source: SourceSchema,
  rules: type(type(RuleSchema).array())
    .or('null')
    .describe('Array of rules configured on the connection'),
  disabled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the connection was disabled'),
  paused_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the connection was paused'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the connection was last updated'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the connection was created'),
  '+': 'reject',
})

export type Connection = typeof ConnectionSchema.infer

export const ConnectionPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(ConnectionSchema).array(),
  '+': 'reject',
})

export type ConnectionPaginatedResult = typeof ConnectionPaginatedResultSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getIssueTriggersHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Filter by issue trigger name'),
      'type?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          IssueTypeSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(IssueTypeSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'disabled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date when the issue trigger was disabled'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at' | 'type'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'created_at' | 'type'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': IssueTriggerPaginatedResultSchema['~standard'] },
})

export const putIssueTriggersHandler = defineHandler({
  json: {
    '~standard': type({
      type: IssueTypeSchema,
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      channels: IssueTriggerChannelsSchema,
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Required unique name to use as reference when using the API'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const postIssueTriggersHandler = defineHandler({
  json: {
    '~standard': type({
      type: IssueTypeSchema,
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      channels: IssueTriggerChannelsSchema,
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Optional unique name to use as reference when using the API'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const getIssueTriggersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue trigger ID') })['~standard'] },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const putIssueTriggersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue trigger ID') })['~standard'] },
  json: {
    '~standard': type({
      'configs?': type(
        type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
      )
        .or(IssueTriggerBackpressureConfigsSchema)
        .describe('Configuration object for the specific issue type selected'),
      'channels?': IssueTriggerChannelsSchema,
      'disabled_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('Date when the issue trigger was disabled'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Optional unique name to use as reference when using the API'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const deleteIssueTriggersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue trigger ID') })['~standard'] },
  response: { '~standard': DeletedIssueTriggerResponseSchema['~standard'] },
})

export const putIssueTriggersIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue trigger ID') })['~standard'] },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const putIssueTriggersIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue trigger ID') })['~standard'] },
  response: { '~standard': IssueTriggerSchema['~standard'] },
})

export const getAttemptsHandler = defineHandler({
  query: {
    '~standard': type({
      'event_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Event the attempt is associated with'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': EventAttemptPaginatedResultSchema['~standard'] },
})

export const getAttemptsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Attempt ID') })['~standard'] },
  response: { '~standard': EventAttemptSchema['~standard'] },
})

export const getBookmarksHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bookmark ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bookmark ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bookmark IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              )
              .describe('Bookmark name'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  )
                  .describe('Bookmark name'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bookmark name'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Connection ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Connection ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated connection ID'),
      'event_data_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event Data ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event Data ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated event data ID'),
      'label?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bookmark label'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bookmark label'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by label'),
      'last_used_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('Last used date'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by last used date'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': BookmarkPaginatedResultSchema['~standard'] },
})

export const postBookmarksHandler = defineHandler({
  json: {
    '~standard': type({
      event_data_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the event data to bookmark'),
      webhook_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the associated connection'),
      label: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Descriptive name of the bookmark'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the bookmark'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const getBookmarksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bookmark ID') })['~standard'] },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const putBookmarksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bookmark ID') })['~standard'] },
  json: {
    '~standard': type({
      'event_data_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the event data to bookmark'),
      'webhook_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the associated connection'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Descriptive name of the bookmark'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the bookmark'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': BookmarkSchema['~standard'] },
})

export const deleteBookmarksIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bookmark ID') })['~standard'] },
  response: { '~standard': DeletedBookmarkResponseSchema['~standard'] },
})

export const getBookmarksIdRawBodyHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bookmark ID') })['~standard'] },
  response: { '~standard': RawBodySchema['~standard'] },
})

export const postBookmarksIdTriggerHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bookmark ID') })['~standard'] },
  json: {
    '~standard': type({
      'target?': type("'http' | 'cli'").describe('Bookmark target'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': EventArraySchema['~standard'] },
})

export const getDestinationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by destination IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The destination name'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the destination was disabled'),
      'url?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.url'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('HTTP endpoint of the destination'),
      'cli_path?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type({
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Path for the CLI destination'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': DestinationPaginatedResultSchema['~standard'] },
})

export const putDestinationsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const postDestinationsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const getDestinationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const putDestinationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': 'boolean',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const deleteDestinationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ id: type('string').describe('ID of the destination'), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const putDestinationsIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const putDestinationsIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const putDestinationsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const putDestinationsIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Destination ID') })['~standard'] },
  response: { '~standard': DestinationSchema['~standard'] },
})

export const getBulkEventsRetryHandler = defineHandler({
  query: {
    '~standard': type({
      'cancelled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was cancelled'),
      'completed_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry completed'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was created'),
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bulk retry ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bulk retry ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bulk retry IDs'),
      'query?': type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Event ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by event IDs'),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              EventStatusSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EventStatusSchema).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Lifecyle status of the event'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Webhook ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Webhook ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by webhook connection IDs'),
        'destination_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Destination ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Destination ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by destination IDs'),
        'source_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Source ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by source IDs'),
        'attempts?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by number of attempts'),
        'response_status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 200 & number.integer <= 600'),
                type({
                  'gt?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'gte?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'le?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'lte?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  '+': 'reject',
                }),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 200 & number.integer <= 600'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          )
            .or('null')
            .describe('Filter by HTTP response status code'),
        ),
        'successful_at?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by `successful_at` date using a date operator'),
        'created_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by `created_at` date using a date operator'),
        'error_code?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              AttemptErrorCodesSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AttemptErrorCodesSchema).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by error code code'),
        'cli_id?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type({
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
        'last_attempt_at?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by `last_attempt_at` date using a date operator'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'cli_user_id?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
        'issue_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'event_data_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '+': 'reject',
      }).describe(
        'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
      ),
      'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow partial filter match on query property'),
      'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the bulk retry is currently in progress'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': BatchOperationPaginatedResultSchema['~standard'] },
})

export const postBulkEventsRetryHandler = defineHandler({
  json: {
    '~standard': type({
      'query?': type({
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Event ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
            ).array(),
          )
          .describe('Filter by event IDs'),
        'status?': type(EventStatusSchema)
          .or(type(EventStatusSchema).array())
          .describe('Lifecyle status of the event'),
        'webhook_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Webhook ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Webhook ID'),
            ).array(),
          )
          .describe('Filter by webhook connection IDs'),
        'destination_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Destination ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Destination ID'),
            ).array(),
          )
          .describe('Filter by destination IDs'),
        'source_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Source ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
            ).array(),
          )
          .describe('Filter by source IDs'),
        'attempts?': type('number.integer >= 0')
          .or(OperatorsSchema)
          .describe('Filter by number of attempts'),
        'response_status?': type(
          type(type('number.integer >= 200 & number.integer <= 600').or(OperatorsSchema)).or(
            type('number.integer >= 200 & number.integer <= 600').array(),
          ),
        )
          .or('null')
          .describe('Filter by HTTP response status code'),
        'successful_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or(OperatorsSchema),
        )
          .or('null')
          .describe('Filter by `successful_at` date using a date operator'),
        'created_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe('Filter by `created_at` date using a date operator'),
        'error_code?': type(AttemptErrorCodesSchema)
          .or(type(AttemptErrorCodesSchema).array())
          .describe('Filter by error code code'),
        'cli_id?': type(
          type(type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' }))).or(
            'string[]',
          ),
        )
          .or('null')
          .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
        'last_attempt_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or(OperatorsSchema),
        )
          .or('null')
          .describe('Filter by `last_attempt_at` date using a date operator'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'cli_user_id?': 'string | string[] | null',
        'issue_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        'event_data_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        'bulk_retry_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        '+': 'reject',
      }).describe('Filter properties for the events to be included in the bulk retry'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getBulkEventsRetryPlanHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Event ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by event IDs'),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              EventStatusSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(EventStatusSchema).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Lifecyle status of the event'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Webhook ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Webhook ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by webhook connection IDs'),
        'destination_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Destination ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Destination ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by destination IDs'),
        'source_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Source ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by source IDs'),
        'attempts?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by number of attempts'),
        'response_status?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 200 & number.integer <= 600'),
                type({
                  'gt?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'gte?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'le?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'lte?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).or('null'),
                  'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  '+': 'reject',
                }),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 200 & number.integer <= 600'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          )
            .or('null')
            .describe('Filter by HTTP response status code'),
        ),
        'successful_at?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by `successful_at` date using a date operator'),
        'created_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by `created_at` date using a date operator'),
        'error_code?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              AttemptErrorCodesSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(AttemptErrorCodesSchema).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by error code code'),
        'cli_id?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type({
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
        'last_attempt_at?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by `last_attempt_at` date using a date operator'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'cli_user_id?': type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
        'issue_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'event_data_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '+': 'reject',
      }).describe('Filter properties for the events to be included in the bulk retry'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'estimated_batch?': type('number.integer | null').describe(
        'Number of batches required to complete the bulk retry',
      ),
      'estimated_count?': type('number.integer | null').describe(
        'Number of estimated events to be retried',
      ),
      'progress?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Progression of the batch operations, values 0 - 1'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getBulkEventsRetryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const postBulkEventsRetryIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getBulkIgnoredEventsRetryHandler = defineHandler({
  query: {
    '~standard': type({
      'cancelled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was cancelled'),
      'completed_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry completed'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was created'),
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bulk retry ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bulk retry ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bulk retry IDs'),
      'query?': type({
        'cause?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The cause of the ignored event'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Connection ID of the ignored event'),
        'transformation_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
          ),
        '+': 'reject',
      }).describe('Filter by the bulk retry ignored event query object'),
      'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow partial filter match on query property'),
      'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the bulk retry is currently in progress'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': BatchOperationPaginatedResultSchema['~standard'] },
})

export const postBulkIgnoredEventsRetryHandler = defineHandler({
  json: {
    '~standard': type({
      'query?': type({
        'cause?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('The cause of the ignored event'),
        'webhook_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Connection ID of the ignored event'),
        'transformation_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
          ),
        '+': 'reject',
      }).describe('Filter by the bulk retry ignored event query object'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getBulkIgnoredEventsRetryPlanHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type({
        'cause?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The cause of the ignored event'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Connection ID of the ignored event'),
        'transformation_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
          ),
        '+': 'reject',
      }).describe('Filter by the bulk retry ignored event query object'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'estimated_batch?': type('number.integer | null').describe(
        'Number of batches required to complete the bulk retry',
      ),
      'estimated_count?': type('number.integer | null').describe(
        'Number of estimated events to be retried',
      ),
      'progress?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Progression of the batch operations, values 0 - 1'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getBulkIgnoredEventsRetryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const postBulkIgnoredEventsRetryIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getBulkRequestsRetryHandler = defineHandler({
  query: {
    '~standard': type({
      'cancelled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was cancelled'),
      'completed_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry completed'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by date the bulk retry was created'),
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bulk retry ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bulk retry ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bulk retry IDs'),
      'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Indicates if the bulk retry is currently in progress'),
      'query?': type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Request ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Request ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by requests IDs'),
        'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
        'rejection_cause?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                RequestRejectionCauseSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(RequestRejectionCauseSchema).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          )
            .or('null')
            .describe('Filter by rejection cause'),
        ),
        'source_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Source ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by source IDs'),
        'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by verification status'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'ignored_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of ignored events'),
        'events_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of events'),
        'ingested_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by event ingested date'),
        'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include?': "'data'",
        'order_by?': type("'ingested_at' | 'created_at'").describe('Sort key'),
        'dir?': type("'asc' | 'desc'").describe('Sort direction'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 255')
          .describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
        '+': 'reject',
      }).describe(
        'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
      ),
      'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow partial filter match on query property'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': BatchOperationPaginatedResultSchema['~standard'] },
})

export const postBulkRequestsRetryHandler = defineHandler({
  json: {
    '~standard': type({
      'query?': type({
        'id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Request ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Request ID'),
            ).array(),
          )
          .describe('Filter by requests IDs'),
        'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
        'rejection_cause?': type(
          type(RequestRejectionCauseSchema).or(type(RequestRejectionCauseSchema).array()),
        )
          .or('null')
          .describe('Filter by rejection cause'),
        'source_id?': type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Source ID'),
        )
          .or(
            type(
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
            ).array(),
          )
          .describe('Filter by source IDs'),
        'verified?': type('boolean').describe('Filter by verification status'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'ignored_count?': type(type('number.integer >= 0').or(OperatorsSchema))
          .or('number.integer >= 0[]')
          .describe('Filter by count of ignored events'),
        'events_count?': type(type('number.integer >= 0').or(OperatorsSchema))
          .or('number.integer >= 0[]')
          .describe('Filter by count of events'),
        'ingested_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe('Filter by event ingested date'),
        'bulk_retry_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        ),
        '+': 'reject',
      }).describe(
        'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getBulkRequestsRetryPlanHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Request ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Request ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by requests IDs'),
        'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
        'rejection_cause?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                RequestRejectionCauseSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(RequestRejectionCauseSchema).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          )
            .or('null')
            .describe('Filter by rejection cause'),
        ),
        'source_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Source ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Source ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by source IDs'),
        'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by verification status'),
        'search_term?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .describe(
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
          ),
        'headers?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data headers'),
        'body?': type('string')
          .or(type({ '+': 'reject' }))
          .describe('URL Encoded string of the JSON to match to the data body'),
        'parsed_query?': type('string')
          .or(type({ '+': 'reject' }))
          .describe(
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
          ),
        'path?': type('string').describe(
          'URL Encoded string of the value to match partially to the path',
        ),
        'ignored_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of ignored events'),
        'events_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of events'),
        'ingested_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by event ingested date'),
        'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '+': 'reject',
      }).describe(
        'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'estimated_batch?': type('number.integer | null').describe(
        'Number of batches required to complete the bulk retry',
      ),
      'estimated_count?': type('number.integer | null').describe(
        'Number of estimated events to be retried',
      ),
      'progress?': type(
        type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      )
        .or('null')
        .describe('Progression of the batch operations, values 0 - 1'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getBulkRequestsRetryIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const postBulkRequestsRetryIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Bulk retry ID') })['~standard'] },
  response: { '~standard': BatchOperationSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by event IDs'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            EventStatusSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(EventStatusSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Lifecyle status of the event'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Webhook ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Webhook ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by webhook connection IDs'),
      'destination_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Destination ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Destination ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by destination IDs'),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'attempts?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by number of attempts'),
      'response_status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 200 & number.integer <= 600'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 200 & number.integer <= 600'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by HTTP response status code'),
      ),
      'successful_at?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by `successful_at` date using a date operator'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by `created_at` date using a date operator'),
      'error_code?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            AttemptErrorCodesSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AttemptErrorCodesSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by error code code'),
      'cli_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type({
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
      'last_attempt_at?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by `last_attempt_at` date using a date operator'),
      'search_term?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe(
          'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        ),
      'headers?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data headers'),
      'body?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data body'),
      'parsed_query?': type('string')
        .or(type({ '+': 'reject' }))
        .describe(
          'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        ),
      'path?': type('string').describe(
        'URL Encoded string of the value to match partially to the path',
      ),
      'cli_user_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'issue_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'event_data_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include?': type("'data'").describe('Include the data object in the event model'),
      'order_by?': type("'last_attempt_at' | 'created_at'").describe('Sort key'),
      'dir?': type("'asc' | 'desc'").describe('Sort direction'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': EventPaginatedResultSchema['~standard'] },
})

export const getEventsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Event ID') })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getEventsIdRawBodyHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Event ID') })['~standard'] },
  response: { '~standard': RawBodySchema['~standard'] },
})

export const postEventsIdRetryHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Event ID') })['~standard'] },
  response: { '~standard': RetriedEventSchema['~standard'] },
})

export const putEventsIdMuteHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Event ID') })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getIntegrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'label?': type('string').describe('The integration label'),
      'provider?': IntegrationProviderSchema,
    })['~standard'],
  },
  response: { '~standard': IntegrationPaginatedResultSchema['~standard'] },
})

export const postIntegrationsHandler = defineHandler({
  json: {
    '~standard': type({
      'label?': type('string').describe('Label of the integration'),
      'configs?': type(
        type(
          type(
            type(
              type(
                type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                  HandledAPIKeyIntegrationConfigsSchema,
                ),
              ).or(HandledHMACConfigsSchema),
            ).or(BasicAuthIntegrationConfigsSchema),
          ).or(ShopifyIntegrationConfigsSchema),
        ).or(VercelLogDrainsIntegrationConfigsSchema),
      )
        .or(type({ '+': 'reject' }))
        .describe('Decrypted Key/Value object of the associated configuration for that provider'),
      'provider?': IntegrationProviderSchema,
      'features?': type(IntegrationFeatureSchema)
        .array()
        .describe('List of features to enable (see features list above)'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const getIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Integration ID') })['~standard'] },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const putIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Integration ID') })['~standard'] },
  json: {
    '~standard': type({
      'label?': type('string').describe('Label of the integration'),
      'configs?': type(
        type(
          type(
            type(
              type(
                type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                  HandledAPIKeyIntegrationConfigsSchema,
                ),
              ).or(HandledHMACConfigsSchema),
            ).or(BasicAuthIntegrationConfigsSchema),
          ).or(ShopifyIntegrationConfigsSchema),
        ).or(VercelLogDrainsIntegrationConfigsSchema),
      )
        .or(type({ '+': 'reject' }))
        .describe('Decrypted Key/Value object of the associated configuration for that provider'),
      'provider?': IntegrationProviderSchema,
      'features?': type(IntegrationFeatureSchema)
        .array()
        .describe('List of features to enable (see features list above)'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IntegrationSchema['~standard'] },
})

export const deleteIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Integration ID') })['~standard'] },
  response: { '~standard': DeletedIntegrationSchema['~standard'] },
})

export const putIntegrationsIdAttachSourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('Integration ID'),
      source_id: type('string').describe('Source ID'),
    })['~standard'],
  },
  response: { '~standard': AttachedIntegrationToSourceSchema['~standard'] },
})

export const putIntegrationsIdDetachSourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('Integration ID'),
      source_id: type('string').describe('Source ID'),
    })['~standard'],
  },
  response: { '~standard': DetachedIntegrationFromSourceSchema['~standard'] },
})

export const getIssuesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue IDs'),
      'issue_trigger_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Issue trigger ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Issue trigger ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue trigger IDs'),
      'type?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue types'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue statuses'),
      'merged_with?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Issue ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Issue ID')).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Merged Issue IDs'),
      'aggregation_keys?': type({
        'webhook_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'response_status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'error_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            AttemptErrorCodesSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AttemptErrorCodesSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '+': 'reject',
      }).describe('Filter by aggregation keys'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by created dates'),
      'first_seen_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by first seen dates'),
      'last_seen_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by last seen dates'),
      'dismissed_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by dismissed dates'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': IssueWithDataPaginatedResultSchema['~standard'] },
})

export const getIssuesCountHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue IDs'),
      'issue_trigger_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Issue trigger ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Issue trigger ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue trigger IDs'),
      'type?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue types'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Issue statuses'),
      'merged_with?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Issue ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Issue ID')).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by Merged Issue IDs'),
      'aggregation_keys?': type({
        'webhook_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'response_status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'error_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            AttemptErrorCodesSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AttemptErrorCodesSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '+': 'reject',
      }).describe('Filter by aggregation keys'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by created dates'),
      'first_seen_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by first seen dates'),
      'last_seen_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by last seen dates'),
      'dismissed_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by dismissed dates'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': IssueCountSchema['~standard'] },
})

export const getIssuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue ID') })['~standard'] },
  response: { '~standard': IssueWithDataSchema['~standard'] },
})

export const putIssuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue ID') })['~standard'] },
  json: {
    '~standard': type({
      status: type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('New status'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': IssueSchema['~standard'] },
})

export const deleteIssuesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Issue ID') })['~standard'] },
  response: { '~standard': IssueSchema['~standard'] },
})

export const getRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Request ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Request ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by requests IDs'),
      'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
      'rejection_cause?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              RequestRejectionCauseSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(RequestRejectionCauseSchema).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by rejection cause'),
      ),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Filter by verification status'),
      'search_term?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe(
          'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        ),
      'headers?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data headers'),
      'body?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data body'),
      'parsed_query?': type('string')
        .or(type({ '+': 'reject' }))
        .describe(
          'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        ),
      'path?': type('string').describe(
        'URL Encoded string of the value to match partially to the path',
      ),
      'ignored_count?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by count of ignored events'),
      'events_count?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by count of events'),
      'ingested_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by event ingested date'),
      'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include?': "'data'",
      'order_by?': type("'ingested_at' | 'created_at'").describe('Sort key'),
      'dir?': type("'asc' | 'desc'").describe('Sort direction'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': RequestPaginatedResultSchema['~standard'] },
})

export const getRequestsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Request ID') })['~standard'] },
  response: { '~standard': RequestSchema['~standard'] },
})

export const getRequestsIdRawBodyHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Request ID') })['~standard'] },
  response: { '~standard': RawBodySchema['~standard'] },
})

export const postRequestsIdRetryHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Request ID') })['~standard'] },
  json: {
    '~standard': type({
      webhook_ids: type(
        type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Webhook ID'),
      )
        .array()
        .describe(
          'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': RetryRequestSchema['~standard'] },
})

export const getRequestsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Request ID') })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by event IDs'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            EventStatusSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(EventStatusSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Lifecyle status of the event'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Webhook ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Webhook ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by webhook connection IDs'),
      'destination_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Destination ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Destination ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by destination IDs'),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'attempts?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by number of attempts'),
      'response_status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 200 & number.integer <= 600'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 200 & number.integer <= 600'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by HTTP response status code'),
      ),
      'successful_at?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by `successful_at` date using a date operator'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by `created_at` date using a date operator'),
      'error_code?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            AttemptErrorCodesSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AttemptErrorCodesSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by error code code'),
      'cli_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type({
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
      'last_attempt_at?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by `last_attempt_at` date using a date operator'),
      'search_term?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe(
          'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        ),
      'headers?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data headers'),
      'body?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data body'),
      'parsed_query?': type('string')
        .or(type({ '+': 'reject' }))
        .describe(
          'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        ),
      'path?': type('string').describe(
        'URL Encoded string of the value to match partially to the path',
      ),
      'cli_user_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'issue_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'event_data_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include?': type("'data'").describe('Include the data object in the event model'),
      'order_by?': type("'last_attempt_at' | 'created_at'").describe('Sort key'),
      'dir?': type("'asc' | 'desc'").describe('Sort direction'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': EventPaginatedResultSchema['~standard'] },
})

export const getRequestsIdIgnoredEventsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Request ID') })['~standard'] },
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by ignored events IDs'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': IgnoredEventPaginatedResultSchema['~standard'] },
})

export const getSourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The source name'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the source was disabled'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': SourcePaginatedResultSchema['~standard'] },
})

export const putSourcesHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': SourceSchema['~standard'] },
})

export const postSourcesHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': SourceSchema['~standard'] },
})

export const getSourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  query: { '~standard': type({ 'include?': "'verification.configs'" })['~standard'] },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putSourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique name for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the source'),
      'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
      'custom_response?': SourceCustomResponseSchema,
      'verification?': VerificationConfigSchema,
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': SourceSchema['~standard'] },
})

export const deleteSourcesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ id: type('string').describe('ID of the source'), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const putSourcesIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putSourcesIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putSourcesIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putSourcesIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Source ID') })['~standard'] },
  response: { '~standard': SourceSchema['~standard'] },
})

export const putNotificationsWebhooksHandler = defineHandler({
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe(
        'Enable or disable webhook notifications on the project',
      ),
      'topics?': type(TopicsValueSchema)
        .array()
        .describe('List of topics to send notifications for'),
      'source_id?': type('string').describe('The Hookdeck Source to send the webhook to'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': ToggleWebhookNotificationsSchema['~standard'] },
})

export const getTeamsCurrentCustomDomainsHandler = defineHandler({
  response: { '~standard': ListCustomDomainSchemaSchema['~standard'] },
})

export const postTeamsCurrentCustomDomainsHandler = defineHandler({
  json: { '~standard': AddCustomHostnameSchema['~standard'] },
  response: { '~standard': AddCustomHostnameSchema['~standard'] },
})

export const deleteTeamsCurrentCustomDomainsDomainIdHandler = defineHandler({
  param: { '~standard': type({ domain_id: 'string' })['~standard'] },
  response: { '~standard': DeleteCustomDomainSchemaSchema['~standard'] },
})

export const getTransformationsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by transformation IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by transformation name'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': TransformationPaginatedResultSchema['~standard'] },
})

export const putTransformationsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      code: type('string').describe('JavaScript code to be executed as string'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': TransformationSchema['~standard'] },
})

export const postTransformationsHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      code: type('string').describe('JavaScript code to be executed as string'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': TransformationSchema['~standard'] },
})

export const getTransformationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Transformation ID') })['~standard'] },
  response: { '~standard': TransformationSchema['~standard'] },
})

export const putTransformationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Transformation ID') })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the transformation'),
      'code?': type('string').describe('JavaScript code to be executed'),
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': TransformationSchema['~standard'] },
})

export const deleteTransformationsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Transformation ID') })['~standard'] },
  response: {
    '~standard': type({ id: type('string').describe('ID of the Transformation'), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const putTransformationsRunHandler = defineHandler({
  json: {
    '~standard': type({
      'env?': type({})
        .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
        .describe('Key-value environment variables to be passed to the transformation'),
      'webhook_id?': type('string').describe(
        'ID of the connection to use for the execution `context`',
      ),
      'code?': type('string').describe('JavaScript code to be executed'),
      'transformation_id?': type('string').describe('Transformation ID'),
      'request?': type({
        headers: type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Headers of the request'),
        'body?': type(type({ '+': 'reject' }))
          .or('string')
          .describe('Body of the request'),
        'path?': type('string | null').describe('Path of the request'),
        'query?': type('string | null').describe(
          'String representation of the query params of the request',
        ),
        'parsed_query?': type({ '+': 'reject' }).describe(
          'JSON representation of the query params',
        ),
        '+': 'reject',
      }).describe('Request input to use for the transformation execution'),
      'event_id?': 'string',
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': TransformationExecutorOutputSchema['~standard'] },
})

export const getTransformationsIdExecutionsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Transformation ID') })['~standard'] },
  query: {
    '~standard': type({
      'log_level?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Log level of the execution'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('ID of the connection the execution was run for'),
      'issue_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('ID of the associated issue'),
      'created_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("ISO date of the transformation's execution"),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': TransformationExecutionPaginatedResultSchema['~standard'] },
})

export const getTransformationsIdExecutionsExecutionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('Transformation ID'),
      execution_id: type('string').describe('Execution ID'),
    })['~standard'],
  },
  response: { '~standard': TransformationExecutionSchema['~standard'] },
})

export const getConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by connection IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string')
                    .and(/^[A-z0-9-_]+$/)
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                    ),
                ).or('null'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by connection name'),
      'destination_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated destination IDs'),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated source IDs'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the connection was disabled'),
      'full_name?': type('string')
        .and(/^[a-z0-9-_>\s]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe(
          'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
        ),
      'paused_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the connection was paused'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
                ).array(),
              ).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
    })['~standard'],
  },
  response: { '~standard': ConnectionPaginatedResultSchema['~standard'] },
})

export const putConnectionsHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      )
        .or('null')
        .describe('A unique name of the connection for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'destination_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a destination to bind to the connection'),
      'source_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a source to bind to the connection'),
      'destination?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('Name for the destination'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the destination'),
        'url?': type('string.url | null').describe('Endpoint of the destination'),
        'cli_path?': type('string | null').describe('Path for the CLI destination'),
        'rate_limit?': type('number.integer | null').describe(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
        'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        ),
        'http_method?': DestinationHTTPMethodSchema,
        'auth_method?': DestinationAuthMethodConfigSchema,
        'path_forwarding_disabled?': 'boolean',
        '+': 'reject',
      }).describe('Destination input object'),
      'source?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }).describe('Source input object'),
      'rules?': type(RuleSchema).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const postConnectionsHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      )
        .or('null')
        .describe('A unique name of the connection for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'destination_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a destination to bind to the connection'),
      'source_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a source to bind to the connection'),
      'destination?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('Name for the destination'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the destination'),
        'url?': type('string.url | null').describe('Endpoint of the destination'),
        'cli_path?': type('string | null').describe('Path for the CLI destination'),
        'rate_limit?': type('number.integer | null').describe(
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        ),
        'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        ),
        'http_method?': DestinationHTTPMethodSchema,
        'auth_method?': DestinationAuthMethodConfigSchema,
        'path_forwarding_disabled?': 'boolean',
        '+': 'reject',
      }).describe('Destination input object'),
      'source?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }).describe('Source input object'),
      'rules?': type(RuleSchema).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const getConnectionsCountHandler = defineHandler({
  query: {
    '~standard': type({
      'destination_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated destination IDs'),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated source IDs'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the connection was disabled'),
      'paused_at?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            type({
              'gt?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'gte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'le?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'lte?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Date the connection was paused'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Count of connections'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  json: {
    '~standard': type({
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'rules?': type(RuleSchema).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const deleteConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({ id: type('string').describe('ID of the connection'), '+': 'reject' })[
      '~standard'
    ],
  },
})

export const putConnectionsIdDisableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdArchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdEnableHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdUnarchiveHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdPauseHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

export const putConnectionsIdUnpauseHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('Connection ID') })['~standard'] },
  response: { '~standard': ConnectionSchema['~standard'] },
})

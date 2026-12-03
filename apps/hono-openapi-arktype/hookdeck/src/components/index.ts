import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OrderByDirectionSchema = type("'asc' | 'desc' | 'ASC' | 'DESC'").configure({
  ref: 'OrderByDirection',
})

export type OrderByDirection = typeof OrderByDirectionSchema.infer

export const SeekPaginationSchema = type({
  'order_by?': 'string | string[]',
  'dir?': type(OrderByDirectionSchema).or(type(OrderByDirectionSchema).array()),
  'limit?': 'number.integer',
  'prev?': 'string',
  'next?': 'string',
  '+': 'reject',
}).configure({ ref: 'SeekPagination' })

export type SeekPagination = typeof SeekPaginationSchema.infer

export const IssueTypeSchema = type("'delivery' | 'transformation' | 'backpressure'")
  .describe('Issue type')
  .configure({ ref: 'IssueType' })

export type IssueType = typeof IssueTypeSchema.infer

export const IssueTriggerStrategySchema = type("'first_attempt' | 'final_attempt'")
  .describe('The strategy uses to open the issue')
  .configure({ ref: 'IssueTriggerStrategy' })

export type IssueTriggerStrategy = typeof IssueTriggerStrategySchema.infer

export const IssueTriggerDeliveryConfigsSchema = type({
  strategy: IssueTriggerStrategySchema,
  connections: type('string | string[]').describe(
    'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
})
  .describe("Configurations for a 'delivery' issue trigger")
  .configure({ ref: 'IssueTriggerDeliveryConfigs' })

export type IssueTriggerDeliveryConfigs = typeof IssueTriggerDeliveryConfigsSchema.infer

export const TransformationExecutionLogLevelSchema = type(
  "'debug' | 'info' | 'warn' | 'error' | 'fatal'",
)
  .describe('The minimum log level to open the issue on')
  .configure({ ref: 'TransformationExecutionLogLevel' })

export type TransformationExecutionLogLevel = typeof TransformationExecutionLogLevelSchema.infer

export const IssueTriggerTransformationConfigsSchema = type({
  log_level: TransformationExecutionLogLevelSchema,
  transformations: type('string | string[]').describe(
    'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
})
  .describe("Configurations for a 'Transformation' issue trigger")
  .configure({ ref: 'IssueTriggerTransformationConfigs' })

export type IssueTriggerTransformationConfigs = typeof IssueTriggerTransformationConfigsSchema.infer

export const IssueTriggerBackpressureDelaySchema = type(
  'number.integer >= 60000 & number.integer <= 86400000',
)
  .describe(
    'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
  )
  .configure({ ref: 'IssueTriggerBackpressureDelay' })

export type IssueTriggerBackpressureDelay = typeof IssueTriggerBackpressureDelaySchema.infer

export const IssueTriggerBackpressureConfigsSchema = type({
  delay: IssueTriggerBackpressureDelaySchema,
  destinations: type('string | string[]').describe(
    'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
  ),
  '+': 'reject',
})
  .describe("Configurations for a 'Backpressure' issue trigger")
  .configure({ ref: 'IssueTriggerBackpressureConfigs' })

export type IssueTriggerBackpressureConfigs = typeof IssueTriggerBackpressureConfigsSchema.infer

export const IssueTriggerReferenceSchema = type(
  type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
)
  .or(IssueTriggerBackpressureConfigsSchema)
  .describe('Configuration object for the specific issue type selected')
  .configure({ ref: 'IssueTriggerReference' })

export type IssueTriggerReference = typeof IssueTriggerReferenceSchema.infer

export const IssueTriggerSlackChannelSchema = type({
  channel_name: type('string').describe('Channel name'),
  '+': 'reject',
})
  .describe('Slack channel for an issue trigger')
  .configure({ ref: 'IssueTriggerSlackChannel' })

export type IssueTriggerSlackChannel = typeof IssueTriggerSlackChannelSchema.infer

export const IssueTriggerIntegrationChannelSchema = type({ '+': 'reject' })
  .describe('Integration channel for an issue trigger')
  .configure({ ref: 'IssueTriggerIntegrationChannel' })

export type IssueTriggerIntegrationChannel = typeof IssueTriggerIntegrationChannelSchema.infer

export const IssueTriggerEmailChannelSchema = type({ '+': 'reject' })
  .describe('Email channel for an issue trigger')
  .configure({ ref: 'IssueTriggerEmailChannel' })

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
  .configure({ ref: 'IssueTriggerChannels' })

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
}).configure({ ref: 'IssueTrigger' })

export type IssueTrigger = typeof IssueTriggerSchema.infer

export const IssueTriggerPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IssueTriggerSchema).array(),
  '+': 'reject',
}).configure({ ref: 'IssueTriggerPaginatedResult' })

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
})
  .describe('Error response model')
  .configure({ ref: 'APIErrorResponse' })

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
}).configure({ ref: 'Operators' })

export type Operators = typeof OperatorsSchema.infer

export const DeletedIssueTriggerResponseSchema = type({ id: 'string', '+': 'reject' }).configure({
  ref: 'DeletedIssueTriggerResponse',
})

export type DeletedIssueTriggerResponse = typeof DeletedIssueTriggerResponseSchema.infer

export const AttemptTriggerSchema = type(
  "'INITIAL' | 'MANUAL' | 'BULK_RETRY' | 'UNPAUSE' | 'AUTOMATIC' | null",
)
  .describe('How the attempt was triggered')
  .configure({ ref: 'AttemptTrigger' })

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
  .configure({ ref: 'AttemptErrorCodes' })

export type AttemptErrorCodes = typeof AttemptErrorCodesSchema.infer

export const AttemptStatusSchema = type("'FAILED' | 'SUCCESSFUL'")
  .describe('Attempt status')
  .configure({ ref: 'AttemptStatus' })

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
)
  .or('null')
  .configure({ ref: 'EventAttempt' })

export type EventAttempt = typeof EventAttemptSchema.infer

export const EventAttemptPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(EventAttemptSchema).array(),
  '+': 'reject',
}).configure({ ref: 'EventAttemptPaginatedResult' })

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
  .configure({ ref: 'ShortEventData' })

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
}).configure({ ref: 'Bookmark' })

export type Bookmark = typeof BookmarkSchema.infer

export const BookmarkPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(BookmarkSchema).array(),
  '+': 'reject',
}).configure({ ref: 'BookmarkPaginatedResult' })

export type BookmarkPaginatedResult = typeof BookmarkPaginatedResultSchema.infer

export const RawBodySchema = type({ body: 'string', '+': 'reject' }).configure({ ref: 'RawBody' })

export type RawBody = typeof RawBodySchema.infer

export const EventStatusSchema = type(
  "'SCHEDULED' | 'QUEUED' | 'HOLD' | 'SUCCESSFUL' | 'FAILED'",
).configure({ ref: 'EventStatus' })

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
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const EventArraySchema = type(EventSchema).array().configure({ ref: 'EventArray' })

export type EventArray = typeof EventArraySchema.infer

export const DeletedBookmarkResponseSchema = type({
  id: type('string').describe('Bookmark ID'),
  '+': 'reject',
}).configure({ ref: 'DeletedBookmarkResponse' })

export type DeletedBookmarkResponse = typeof DeletedBookmarkResponseSchema.infer

export const DestinationRateLimitPeriodSchema = type(
  "'second' | 'minute' | 'hour' | 'concurrent' | null",
)
  .describe(
    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
  )
  .configure({ ref: 'DestinationRateLimitPeriod' })

export type DestinationRateLimitPeriod = typeof DestinationRateLimitPeriodSchema.infer

export const DestinationHTTPMethodSchema = type(
  "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | null",
)
  .describe(
    'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
  )
  .configure({ ref: 'DestinationHTTPMethod' })

export type DestinationHTTPMethod = typeof DestinationHTTPMethodSchema.infer

export const DestinationAuthMethodSignatureConfigSchema = type({ '+': 'reject' })
  .describe("Empty config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodSignatureConfig' })

export type DestinationAuthMethodSignatureConfig =
  typeof DestinationAuthMethodSignatureConfigSchema.infer

export const AuthHookdeckSignatureSchema = type({
  type: type("'HOOKDECK_SIGNATURE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodSignatureConfigSchema,
  '+': 'reject',
})
  .describe('Hookdeck Signature')
  .configure({ ref: 'AuthHookdeckSignature' })

export type AuthHookdeckSignature = typeof AuthHookdeckSignatureSchema.infer

export const DestinationAuthMethodBasicAuthConfigSchema = type({
  username: type('string').describe('Username for basic auth'),
  password: type('string').describe('Password for basic auth'),
  '+': 'reject',
})
  .describe("Basic auth config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodBasicAuthConfig' })

export type DestinationAuthMethodBasicAuthConfig =
  typeof DestinationAuthMethodBasicAuthConfigSchema.infer

export const AuthBasicAuthSchema = type({
  type: type("'BASIC_AUTH'").describe('Type of auth method'),
  'config?': DestinationAuthMethodBasicAuthConfigSchema,
  '+': 'reject',
})
  .describe('Basic Auth')
  .configure({ ref: 'AuthBasicAuth' })

export type AuthBasicAuth = typeof AuthBasicAuthSchema.infer

export const DestinationAuthMethodApiKeyConfigSchema = type({
  key: type('string').describe('Key for the API key auth'),
  api_key: type('string').describe('API key for the API key auth'),
  'to?': type("'header' | 'query'").describe(
    'Whether the API key should be sent as a header or a query parameter',
  ),
  '+': 'reject',
})
  .describe("API key config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodApiKeyConfig' })

export type DestinationAuthMethodApiKeyConfig = typeof DestinationAuthMethodApiKeyConfigSchema.infer

export const AuthAPIKeySchema = type({
  type: type("'API_KEY'").describe('Type of auth method'),
  'config?': DestinationAuthMethodApiKeyConfigSchema,
  '+': 'reject',
})
  .describe('API Key')
  .configure({ ref: 'AuthAPIKey' })

export type AuthAPIKey = typeof AuthAPIKeySchema.infer

export const DestinationAuthMethodBearerTokenConfigSchema = type({
  token: type('string').describe('Token for the bearer token auth'),
  '+': 'reject',
})
  .describe("Bearer token config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodBearerTokenConfig' })

export type DestinationAuthMethodBearerTokenConfig =
  typeof DestinationAuthMethodBearerTokenConfigSchema.infer

export const AuthBearerTokenSchema = type({
  type: type("'BEARER_TOKEN'").describe('Type of auth method'),
  'config?': DestinationAuthMethodBearerTokenConfigSchema,
  '+': 'reject',
})
  .describe('Bearer Token')
  .configure({ ref: 'AuthBearerToken' })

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
})
  .describe("OAuth2 Client Credentials config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodOAuth2ClientCredentialsConfig' })

export type DestinationAuthMethodOAuth2ClientCredentialsConfig =
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema.infer

export const AuthOAuth2ClientCredentialsSchema = type({
  type: type("'OAUTH2_CLIENT_CREDENTIALS'").describe('Type of auth method'),
  'config?': DestinationAuthMethodOAuth2ClientCredentialsConfigSchema,
  '+': 'reject',
})
  .describe('OAuth2 Client Credentials')
  .configure({ ref: 'AuthOAuth2ClientCredentials' })

export type AuthOAuth2ClientCredentials = typeof AuthOAuth2ClientCredentialsSchema.infer

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = type({
  client_id: type('string').describe('Client id in the auth server'),
  client_secret: type('string').describe('Client secret in the auth server'),
  refresh_token: type('string').describe('Refresh token already returned by the auth server'),
  'scope?': type('string | null').describe('Scope to access'),
  auth_server: type('string.url').describe('URL of the auth server'),
  '+': 'reject',
})
  .describe("OAuth2 Authorization Code config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodOAuth2AuthorizationCodeConfig' })

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig =
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema.infer

export const AuthOAuth2AuthorizationCodeSchema = type({
  type: type("'OAUTH2_AUTHORIZATION_CODE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema,
  '+': 'reject',
})
  .describe('OAuth2 Authorization Code')
  .configure({ ref: 'AuthOAuth2AuthorizationCode' })

export type AuthOAuth2AuthorizationCode = typeof AuthOAuth2AuthorizationCodeSchema.infer

export const DestinationAuthMethodCustomSignatureConfigSchema = type({
  key: type('string').describe('Key for the custom signature auth'),
  'signing_secret?': type('string').describe(
    'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
  ),
  '+': 'reject',
})
  .describe("Custom signature config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodCustomSignatureConfig' })

export type DestinationAuthMethodCustomSignatureConfig =
  typeof DestinationAuthMethodCustomSignatureConfigSchema.infer

export const AuthCustomSignatureSchema = type({
  type: type("'CUSTOM_SIGNATURE'").describe('Type of auth method'),
  config: DestinationAuthMethodCustomSignatureConfigSchema,
  '+': 'reject',
})
  .describe('Custom Signature')
  .configure({ ref: 'AuthCustomSignature' })

export type AuthCustomSignature = typeof AuthCustomSignatureSchema.infer

export const DestinationAuthMethodAwsSignatureConfigSchema = type({
  access_key_id: type('string').describe('AWS access key id'),
  secret_access_key: type('string').describe('AWS secret access key'),
  'region?': type('string | null').describe('AWS region'),
  'service?': type('string | null').describe('AWS service'),
  '+': 'reject',
})
  .describe("AWS Signature config for the destination's auth method")
  .configure({ ref: 'DestinationAuthMethodAwsSignatureConfig' })

export type DestinationAuthMethodAwsSignatureConfig =
  typeof DestinationAuthMethodAwsSignatureConfigSchema.infer

export const AuthAwsSignatureSchema = type({
  type: type("'AWS_SIGNATURE'").describe('Type of auth method'),
  'config?': DestinationAuthMethodAwsSignatureConfigSchema,
  '+': 'reject',
})
  .describe('AWS Signature')
  .configure({ ref: 'AuthAwsSignature' })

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
  .configure({ ref: 'DestinationAuthMethodConfig' })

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
})
  .describe('Associated [Destination](#destination-object) object')
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const DestinationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(DestinationSchema).array(),
  '+': 'reject',
}).configure({ ref: 'DestinationPaginatedResult' })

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
}).configure({ ref: 'BatchOperation' })

export type BatchOperation = typeof BatchOperationSchema.infer

export const BatchOperationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(BatchOperationSchema).array(),
  '+': 'reject',
}).configure({ ref: 'BatchOperationPaginatedResult' })

export type BatchOperationPaginatedResult = typeof BatchOperationPaginatedResultSchema.infer

export const EventPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(EventSchema).array(),
  '+': 'reject',
}).configure({ ref: 'EventPaginatedResult' })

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
}).configure({ ref: 'RetriedEvent' })

export type RetriedEvent = typeof RetriedEventSchema.infer

export const IntegrationProviderSchema = type
  .enumerated(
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
  .configure({ ref: 'IntegrationProvider' })

export type IntegrationProvider = typeof IntegrationProviderSchema.infer

export const IntegrationFeatureSchema = type("'VERIFICATION' | 'HANDSHAKE'").configure({
  ref: 'IntegrationFeature',
})

export type IntegrationFeature = typeof IntegrationFeatureSchema.infer

export const HMACAlgorithmsSchema = type("'md5' | 'sha1' | 'sha256' | 'sha512'").configure({
  ref: 'HMACAlgorithms',
})

export type HMACAlgorithms = typeof HMACAlgorithmsSchema.infer

export const HMACIntegrationConfigsSchema = type({
  webhook_secret_key: 'string',
  algorithm: HMACAlgorithmsSchema,
  header_key: 'string',
  encoding: "'base64' | 'hex'",
  '+': 'reject',
}).configure({ ref: 'HMACIntegrationConfigs' })

export type HMACIntegrationConfigs = typeof HMACIntegrationConfigsSchema.infer

export const APIKeyIntegrationConfigsSchema = type({
  header_key: 'string',
  api_key: 'string',
  '+': 'reject',
}).configure({ ref: 'APIKeyIntegrationConfigs' })

export type APIKeyIntegrationConfigs = typeof APIKeyIntegrationConfigsSchema.infer

export const HandledAPIKeyIntegrationConfigsSchema = type({
  api_key: 'string',
  '+': 'reject',
}).configure({ ref: 'HandledAPIKeyIntegrationConfigs' })

export type HandledAPIKeyIntegrationConfigs = typeof HandledAPIKeyIntegrationConfigsSchema.infer

export const HandledHMACConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).configure({ ref: 'HandledHMACConfigs' })

export type HandledHMACConfigs = typeof HandledHMACConfigsSchema.infer

export const BasicAuthIntegrationConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
}).configure({ ref: 'BasicAuthIntegrationConfigs' })

export type BasicAuthIntegrationConfigs = typeof BasicAuthIntegrationConfigsSchema.infer

export const ShopifyIntegrationConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
}).configure({ ref: 'ShopifyIntegrationConfigs' })

export type ShopifyIntegrationConfigs = typeof ShopifyIntegrationConfigsSchema.infer

export const VercelLogDrainsIntegrationConfigsSchema = type({
  'webhook_secret_key?': 'string | null',
  vercel_log_drains_secret: 'string',
  '+': 'reject',
}).configure({ ref: 'VercelLogDrainsIntegrationConfigs' })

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
}).configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const IntegrationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IntegrationSchema).array(),
  '+': 'reject',
}).configure({ ref: 'IntegrationPaginatedResult' })

export type IntegrationPaginatedResult = typeof IntegrationPaginatedResultSchema.infer

export const AttachedIntegrationToSourceSchema = type({
  success: 'boolean',
  '+': 'reject',
}).configure({ ref: 'AttachedIntegrationToSource' })

export type AttachedIntegrationToSource = typeof AttachedIntegrationToSourceSchema.infer

export const DetachedIntegrationFromSourceSchema = type({ '+': 'reject' }).configure({
  ref: 'DetachedIntegrationFromSource',
})

export type DetachedIntegrationFromSource = typeof DetachedIntegrationFromSourceSchema.infer

export const DeletedIntegrationSchema = type({ id: 'string', '+': 'reject' }).configure({
  ref: 'DeletedIntegration',
})

export type DeletedIntegration = typeof DeletedIntegrationSchema.infer

export const IssueStatusSchema = type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'")
  .describe('Issue status')
  .configure({ ref: 'IssueStatus' })

export type IssueStatus = typeof IssueStatusSchema.infer

export const DeliveryIssueAggregationKeysSchema = type({
  webhook_id: 'string[]',
  response_status: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
  error_code: type(AttemptErrorCodesSchema).array(),
  '+': 'reject',
})
  .describe("Keys used as the aggregation keys a 'delivery' type issue")
  .configure({ ref: 'DeliveryIssueAggregationKeys' })

export type DeliveryIssueAggregationKeys = typeof DeliveryIssueAggregationKeysSchema.infer

export const DeliveryIssueReferenceSchema = type({
  event_id: 'string',
  attempt_id: 'string',
  '+': 'reject',
})
  .describe('Reference to the event and attempt an issue is being created for.')
  .configure({ ref: 'DeliveryIssueReference' })

export type DeliveryIssueReference = typeof DeliveryIssueReferenceSchema.infer

export const DeliveryIssueDataSchema = type(
  type({ 'trigger_event?': EventSchema, 'trigger_attempt?': EventAttemptSchema, '+': 'reject' }),
)
  .or('null')
  .describe('Delivery issue data')
  .configure({ ref: 'DeliveryIssueData' })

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
})
  .describe('Delivery issue')
  .configure({ ref: 'DeliveryIssueWithData' })

export type DeliveryIssueWithData = typeof DeliveryIssueWithDataSchema.infer

export const TransformationIssueAggregationKeysSchema = type({
  transformation_id: 'string[]',
  log_level: TransformationExecutionLogLevelSchema,
  '+': 'reject',
})
  .describe("Keys used as the aggregation keys a 'transformation' type issue")
  .configure({ ref: 'TransformationIssueAggregationKeys' })

export type TransformationIssueAggregationKeys =
  typeof TransformationIssueAggregationKeysSchema.infer

export const TransformationIssueReferenceSchema = type({
  transformation_execution_id: 'string',
  'trigger_event_request_transformation_id?': type('string | null').describe(
    'Deprecated but still found on historical issues',
  ),
  '+': 'reject',
})
  .describe('Reference to the event request transformation an issue is being created for.')
  .configure({ ref: 'TransformationIssueReference' })

export type TransformationIssueReference = typeof TransformationIssueReferenceSchema.infer

export const ConsoleLineSchema = type({
  type: "'error' | 'log' | 'warn' | 'info' | 'debug'",
  message: 'string',
  '+': 'reject',
}).configure({ ref: 'ConsoleLine' })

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
}).configure({ ref: 'TransformationExecution' })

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
  .configure({ ref: 'TransformationIssueData' })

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
})
  .describe('Transformation issue')
  .configure({ ref: 'TransformationIssueWithData' })

export type TransformationIssueWithData = typeof TransformationIssueWithDataSchema.infer

export const IssueWithDataSchema = type(DeliveryIssueWithDataSchema)
  .or(TransformationIssueWithDataSchema)
  .configure({ ref: 'IssueWithData' })

export type IssueWithData = typeof IssueWithDataSchema.infer

export const IssueWithDataPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IssueWithDataSchema).array(),
  '+': 'reject',
}).configure({ ref: 'IssueWithDataPaginatedResult' })

export type IssueWithDataPaginatedResult = typeof IssueWithDataPaginatedResultSchema.infer

export const IssueCountSchema = type({
  count: type('number.integer').describe('Number of issues'),
  '+': 'reject',
}).configure({ ref: 'IssueCount' })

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
})
  .describe('Delivery issue')
  .configure({ ref: 'DeliveryIssue' })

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
})
  .describe('Transformation issue')
  .configure({ ref: 'TransformationIssue' })

export type TransformationIssue = typeof TransformationIssueSchema.infer

export const IssueSchema = type(DeliveryIssueSchema)
  .or(TransformationIssueSchema)
  .describe('Issue')
  .configure({ ref: 'Issue' })

export type Issue = typeof IssueSchema.infer

export const RequestRejectionCauseSchema = type(
  "'SOURCE_DISABLED' | 'NO_CONNECTION' | 'VERIFICATION_FAILED' | 'UNSUPPORTED_HTTP_METHOD' | 'UNSUPPORTED_CONTENT_TYPE' | 'UNPARSABLE_JSON' | 'PAYLOAD_TOO_LARGE' | 'INGESTION_FATAL' | 'UNKNOWN'",
).configure({ ref: 'RequestRejectionCause' })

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
}).configure({ ref: 'Request' })

export type Request = typeof RequestSchema.infer

export const RequestPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(RequestSchema).array(),
  '+': 'reject',
}).configure({ ref: 'RequestPaginatedResult' })

export type RequestPaginatedResult = typeof RequestPaginatedResultSchema.infer

export const RetryRequestSchema = type({
  request: RequestSchema,
  'events?': type(type(EventSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'RetryRequest' })

export type RetryRequest = typeof RetryRequestSchema.infer

export const IgnoredEventCauseSchema = type(
  "'DISABLED' | 'FILTERED' | 'TRANSFORMATION_FAILED' | 'CLI_DISCONNECTED'",
).configure({ ref: 'IgnoredEventCause' })

export type IgnoredEventCause = typeof IgnoredEventCauseSchema.infer

export const FilteredMetaSchema = type("'body' | 'headers' | 'path' | 'query'")
  .array()
  .configure({ ref: 'FilteredMeta' })

export type FilteredMeta = typeof FilteredMetaSchema.infer

export const TransformationFailedMetaSchema = type({
  transformation_id: 'string',
  '+': 'reject',
}).configure({ ref: 'TransformationFailedMeta' })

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
}).configure({ ref: 'IgnoredEvent' })

export type IgnoredEvent = typeof IgnoredEventSchema.infer

export const IgnoredEventPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(IgnoredEventSchema).array(),
  '+': 'reject',
}).configure({ ref: 'IgnoredEventPaginatedResult' })

export type IgnoredEventPaginatedResult = typeof IgnoredEventPaginatedResultSchema.infer

export const VerificationHMACConfigsSchema = type({
  webhook_secret_key: 'string',
  algorithm: HMACAlgorithmsSchema,
  header_key: 'string',
  encoding: "'base64' | 'base64url' | 'hex'",
  '+': 'reject',
})
  .describe(
    'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationHMACConfigs' })

export type VerificationHMACConfigs = typeof VerificationHMACConfigsSchema.infer

export const VerificationHMACSchema = type({
  type: "'hmac' | 'HMAC'",
  'configs?': VerificationHMACConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationHMAC' })

export type VerificationHMAC = typeof VerificationHMACSchema.infer

export const VerificationBasicAuthConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationBasicAuthConfigs' })

export type VerificationBasicAuthConfigs = typeof VerificationBasicAuthConfigsSchema.infer

export const VerificationBasicAuthSchema = type({
  type: "'basic_auth' | 'BASIC_AUTH'",
  'configs?': VerificationBasicAuthConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationBasicAuth' })

export type VerificationBasicAuth = typeof VerificationBasicAuthSchema.infer

export const VerificationAPIKeyConfigsSchema = type({
  header_key: 'string',
  api_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationAPIKeyConfigs' })

export type VerificationAPIKeyConfigs = typeof VerificationAPIKeyConfigsSchema.infer

export const VerificationAPIKeySchema = type({
  type: "'api_key' | 'API_KEY'",
  'configs?': VerificationAPIKeyConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationAPIKey' })

export type VerificationAPIKey = typeof VerificationAPIKeySchema.infer

export const VerificationBridgeConfigsSchema = type({ public_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationBridgeConfigs' })

export type VerificationBridgeConfigs = typeof VerificationBridgeConfigsSchema.infer

export const VerificationBridgeSchema = type({
  type: "'bridge' | 'BRIDGE'",
  'configs?': VerificationBridgeConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationBridge' })

export type VerificationBridge = typeof VerificationBridgeSchema.infer

export const VerificationCloudSignalConfigsSchema = type({ api_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationCloudSignalConfigs' })

export type VerificationCloudSignalConfigs = typeof VerificationCloudSignalConfigsSchema.infer

export const VerificationCloudSignalSchema = type({
  type: "'cloudsignal' | 'CLOUDSIGNAL'",
  'configs?': VerificationCloudSignalConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationCloudSignal' })

export type VerificationCloudSignal = typeof VerificationCloudSignalSchema.infer

export const VerificationCourierConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationCourierConfigs' })

export type VerificationCourierConfigs = typeof VerificationCourierConfigsSchema.infer

export const VerificationCourierSchema = type({
  type: "'courier' | 'COURIER'",
  'configs?': VerificationCourierConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationCourier' })

export type VerificationCourier = typeof VerificationCourierSchema.infer

export const VerificationFrontAppConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationFrontAppConfigs' })

export type VerificationFrontAppConfigs = typeof VerificationFrontAppConfigsSchema.infer

export const VerificationFrontAppSchema = type({
  type: "'frontapp' | 'FRONTAPP'",
  'configs?': VerificationFrontAppConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationFrontApp' })

export type VerificationFrontApp = typeof VerificationFrontAppSchema.infer

export const VerificationTwitterConfigsSchema = type({ api_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTwitterConfigs' })

export type VerificationTwitterConfigs = typeof VerificationTwitterConfigsSchema.infer

export const VerificationTwitterSchema = type({
  type: "'twitter' | 'TWITTER'",
  'configs?': VerificationTwitterConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTwitter' })

export type VerificationTwitter = typeof VerificationTwitterSchema.infer

export const VerificationStripeConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationStripeConfigs' })

export type VerificationStripeConfigs = typeof VerificationStripeConfigsSchema.infer

export const VerificationStripeSchema = type({
  type: "'stripe' | 'STRIPE'",
  'configs?': VerificationStripeConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationStripe' })

export type VerificationStripe = typeof VerificationStripeSchema.infer

export const VerificationRechargeConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationRechargeConfigs' })

export type VerificationRechargeConfigs = typeof VerificationRechargeConfigsSchema.infer

export const VerificationRechargeSchema = type({
  type: "'recharge' | 'RECHARGE'",
  'configs?': VerificationRechargeConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationRecharge' })

export type VerificationRecharge = typeof VerificationRechargeSchema.infer

export const VerificationTwilioConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTwilioConfigs' })

export type VerificationTwilioConfigs = typeof VerificationTwilioConfigsSchema.infer

export const VerificationTwilioSchema = type({
  type: "'twilio' | 'TWILIO'",
  'configs?': VerificationTwilioConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTwilio' })

export type VerificationTwilio = typeof VerificationTwilioSchema.infer

export const VerificationGitHubConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationGitHubConfigs' })

export type VerificationGitHubConfigs = typeof VerificationGitHubConfigsSchema.infer

export const VerificationGitHubSchema = type({
  type: "'github' | 'GITHUB'",
  'configs?': VerificationGitHubConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationGitHub' })

export type VerificationGitHub = typeof VerificationGitHubSchema.infer

export const VerificationShopifyConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationShopifyConfigs' })

export type VerificationShopifyConfigs = typeof VerificationShopifyConfigsSchema.infer

export const VerificationShopifySchema = type({
  type: "'shopify' | 'SHOPIFY'",
  'configs?': VerificationShopifyConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationShopify' })

export type VerificationShopify = typeof VerificationShopifySchema.infer

export const VerificationPostmarkConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPostmarkConfigs' })

export type VerificationPostmarkConfigs = typeof VerificationPostmarkConfigsSchema.infer

export const VerificationPostmarkSchema = type({
  type: "'postmark' | 'POSTMARK'",
  'configs?': VerificationPostmarkConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPostmark' })

export type VerificationPostmark = typeof VerificationPostmarkSchema.infer

export const VerificationTypeformConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTypeformConfigs' })

export type VerificationTypeformConfigs = typeof VerificationTypeformConfigsSchema.infer

export const VerificationTypeformSchema = type({
  type: "'typeform' | 'TYPEFORM'",
  'configs?': VerificationTypeformConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTypeform' })

export type VerificationTypeform = typeof VerificationTypeformSchema.infer

export const VerificationXeroConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationXeroConfigs' })

export type VerificationXeroConfigs = typeof VerificationXeroConfigsSchema.infer

export const VerificationXeroSchema = type({
  type: "'xero' | 'XERO'",
  'configs?': VerificationXeroConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationXero' })

export type VerificationXero = typeof VerificationXeroSchema.infer

export const VerificationSvixConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSvixConfigs' })

export type VerificationSvixConfigs = typeof VerificationSvixConfigsSchema.infer

export const VerificationSvixSchema = type({
  type: "'svix' | 'SVIX'",
  'configs?': VerificationSvixConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSvix' })

export type VerificationSvix = typeof VerificationSvixSchema.infer

export const VerificationZoomConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationZoomConfigs' })

export type VerificationZoomConfigs = typeof VerificationZoomConfigsSchema.infer

export const VerificationZoomSchema = type({
  type: "'zoom' | 'ZOOM'",
  'configs?': VerificationZoomConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationZoom' })

export type VerificationZoom = typeof VerificationZoomSchema.infer

export const VerificationAkeneoConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationAkeneoConfigs' })

export type VerificationAkeneoConfigs = typeof VerificationAkeneoConfigsSchema.infer

export const VerificationAkeneoSchema = type({
  type: "'akeneo' | 'AKENEO'",
  'configs?': VerificationAkeneoConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationAkeneo' })

export type VerificationAkeneo = typeof VerificationAkeneoSchema.infer

export const VerificationAdyenConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationAdyenConfigs' })

export type VerificationAdyenConfigs = typeof VerificationAdyenConfigsSchema.infer

export const VerificationAdyenSchema = type({
  type: "'adyen' | 'ADYEN'",
  'configs?': VerificationAdyenConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationAdyen' })

export type VerificationAdyen = typeof VerificationAdyenSchema.infer

export const VerificationGitLabConfigsSchema = type({ api_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationGitLabConfigs' })

export type VerificationGitLabConfigs = typeof VerificationGitLabConfigsSchema.infer

export const VerificationGitLabSchema = type({
  type: "'gitlab' | 'GITLAB'",
  'configs?': VerificationGitLabConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationGitLab' })

export type VerificationGitLab = typeof VerificationGitLabSchema.infer

export const VerificationPropertyFinderConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPropertyFinderConfigs' })

export type VerificationPropertyFinderConfigs = typeof VerificationPropertyFinderConfigsSchema.infer

export const VerificationPropertyFinderSchema = type({
  type: "'property-finder' | 'PROPERTY-FINDER'",
  'configs?': VerificationPropertyFinderConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPropertyFinder' })

export type VerificationPropertyFinder = typeof VerificationPropertyFinderSchema.infer

export const VerificationWooCommerceConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationWooCommerceConfigs' })

export type VerificationWooCommerceConfigs = typeof VerificationWooCommerceConfigsSchema.infer

export const VerificationWooCommerceSchema = type({
  type: "'woocommerce' | 'WOOCOMMERCE'",
  'configs?': VerificationWooCommerceConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationWooCommerce' })

export type VerificationWooCommerce = typeof VerificationWooCommerceSchema.infer

export const VerificationOuraConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationOuraConfigs' })

export type VerificationOuraConfigs = typeof VerificationOuraConfigsSchema.infer

export const VerificationOuraSchema = type({
  type: "'oura' | 'OURA'",
  'configs?': VerificationOuraConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationOura' })

export type VerificationOura = typeof VerificationOuraSchema.infer

export const VerificationCommercelayerConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationCommercelayerConfigs' })

export type VerificationCommercelayerConfigs = typeof VerificationCommercelayerConfigsSchema.infer

export const VerificationCommercelayerSchema = type({
  type: "'commercelayer' | 'COMMERCELAYER'",
  'configs?': VerificationCommercelayerConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationCommercelayer' })

export type VerificationCommercelayer = typeof VerificationCommercelayerSchema.infer

export const VerificationHubspotConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationHubspotConfigs' })

export type VerificationHubspotConfigs = typeof VerificationHubspotConfigsSchema.infer

export const VerificationHubspotSchema = type({
  type: "'hubspot' | 'HUBSPOT'",
  'configs?': VerificationHubspotConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationHubspot' })

export type VerificationHubspot = typeof VerificationHubspotSchema.infer

export const VerificationMailgunConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationMailgunConfigs' })

export type VerificationMailgunConfigs = typeof VerificationMailgunConfigsSchema.infer

export const VerificationMailgunSchema = type({
  type: "'mailgun' | 'MAILGUN'",
  'configs?': VerificationMailgunConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationMailgun' })

export type VerificationMailgun = typeof VerificationMailgunSchema.infer

export const VerificationPersonaConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPersonaConfigs' })

export type VerificationPersonaConfigs = typeof VerificationPersonaConfigsSchema.infer

export const VerificationPersonaSchema = type({
  type: "'persona' | 'PERSONA'",
  'configs?': VerificationPersonaConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPersona' })

export type VerificationPersona = typeof VerificationPersonaSchema.infer

export const VerificationPipedriveConfigsSchema = type({
  username: 'string',
  password: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPipedriveConfigs' })

export type VerificationPipedriveConfigs = typeof VerificationPipedriveConfigsSchema.infer

export const VerificationPipedriveSchema = type({
  type: "'pipedrive' | 'PIPEDRIVE'",
  'configs?': VerificationPipedriveConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPipedrive' })

export type VerificationPipedrive = typeof VerificationPipedriveSchema.infer

export const VerificationSendGridConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSendGridConfigs' })

export type VerificationSendGridConfigs = typeof VerificationSendGridConfigsSchema.infer

export const VerificationSendGridSchema = type({
  type: "'sendgrid' | 'SENDGRID'",
  'configs?': VerificationSendGridConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSendGrid' })

export type VerificationSendGrid = typeof VerificationSendGridSchema.infer

export const VerificationWorkOSConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationWorkOSConfigs' })

export type VerificationWorkOSConfigs = typeof VerificationWorkOSConfigsSchema.infer

export const VerificationWorkOSSchema = type({
  type: "'workos' | 'WORKOS'",
  'configs?': VerificationWorkOSConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationWorkOS' })

export type VerificationWorkOS = typeof VerificationWorkOSSchema.infer

export const VerificationSyncteraConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSyncteraConfigs' })

export type VerificationSyncteraConfigs = typeof VerificationSyncteraConfigsSchema.infer

export const VerificationSyncteraSchema = type({
  type: "'synctera' | 'SYNCTERA'",
  'configs?': VerificationSyncteraConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSynctera' })

export type VerificationSynctera = typeof VerificationSyncteraSchema.infer

export const VerificationAWSSNSConfigsSchema = type({ '+': 'reject' })
  .describe(
    'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationAWSSNSConfigs' })

export type VerificationAWSSNSConfigs = typeof VerificationAWSSNSConfigsSchema.infer

export const VerificationAWSSNSSchema = type({
  type: "'aws_sns' | 'AWS_SNS'",
  'configs?': VerificationAWSSNSConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationAWSSNS' })

export type VerificationAWSSNS = typeof VerificationAWSSNSSchema.infer

export const Verification3dEyeConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'Verification3dEyeConfigs' })

export type Verification3dEyeConfigs = typeof Verification3dEyeConfigsSchema.infer

export const Verification3dEyeSchema = type({
  type: "'three_d_eye' | 'THREE_D_EYE'",
  'configs?': Verification3dEyeConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'Verification3dEye' })

export type Verification3dEye = typeof Verification3dEyeSchema.infer

export const VerificationTwitchConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTwitchConfigs' })

export type VerificationTwitchConfigs = typeof VerificationTwitchConfigsSchema.infer

export const VerificationTwitchSchema = type({
  type: "'twitch' | 'TWITCH'",
  'configs?': VerificationTwitchConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTwitch' })

export type VerificationTwitch = typeof VerificationTwitchSchema.infer

export const VerificationEnodeConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationEnodeConfigs' })

export type VerificationEnodeConfigs = typeof VerificationEnodeConfigsSchema.infer

export const VerificationEnodeSchema = type({
  type: "'enode' | 'ENODE'",
  'configs?': VerificationEnodeConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationEnode' })

export type VerificationEnode = typeof VerificationEnodeSchema.infer

export const VerificationFavroConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationFavroConfigs' })

export type VerificationFavroConfigs = typeof VerificationFavroConfigsSchema.infer

export const VerificationFavroSchema = type({
  type: "'favro' | 'FAVRO'",
  'configs?': VerificationFavroConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationFavro' })

export type VerificationFavro = typeof VerificationFavroSchema.infer

export const VerificationLinearConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationLinearConfigs' })

export type VerificationLinearConfigs = typeof VerificationLinearConfigsSchema.infer

export const VerificationLinearSchema = type({
  type: "'linear' | 'LINEAR'",
  'configs?': VerificationLinearConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationLinear' })

export type VerificationLinear = typeof VerificationLinearSchema.infer

export const VerificationShoplineConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationShoplineConfigs' })

export type VerificationShoplineConfigs = typeof VerificationShoplineConfigsSchema.infer

export const VerificationShoplineSchema = type({
  type: "'shopline' | 'SHOPLINE'",
  'configs?': VerificationShoplineConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationShopline' })

export type VerificationShopline = typeof VerificationShoplineSchema.infer

export const VerificationWixConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationWixConfigs' })

export type VerificationWixConfigs = typeof VerificationWixConfigsSchema.infer

export const VerificationWixSchema = type({
  type: "'wix' | 'WIX'",
  'configs?': VerificationWixConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationWix' })

export type VerificationWix = typeof VerificationWixSchema.infer

export const VerificationNMIPaymentGatewayConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationNMIPaymentGatewayConfigs' })

export type VerificationNMIPaymentGatewayConfigs =
  typeof VerificationNMIPaymentGatewayConfigsSchema.infer

export const VerificationNMIPaymentGatewaySchema = type({
  type: "'nmi' | 'NMI'",
  'configs?': VerificationNMIPaymentGatewayConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationNMIPaymentGateway' })

export type VerificationNMIPaymentGateway = typeof VerificationNMIPaymentGatewaySchema.infer

export const VerificationOrbConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationOrbConfigs' })

export type VerificationOrbConfigs = typeof VerificationOrbConfigsSchema.infer

export const VerificationOrbSchema = type({
  type: "'orb' | 'ORB'",
  'configs?': VerificationOrbConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationOrb' })

export type VerificationOrb = typeof VerificationOrbSchema.infer

export const VerificationPylonConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPylonConfigs' })

export type VerificationPylonConfigs = typeof VerificationPylonConfigsSchema.infer

export const VerificationPylonSchema = type({
  type: "'pylon' | 'PYLON'",
  'configs?': VerificationPylonConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPylon' })

export type VerificationPylon = typeof VerificationPylonSchema.infer

export const VerificationRepayConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationRepayConfigs' })

export type VerificationRepayConfigs = typeof VerificationRepayConfigsSchema.infer

export const VerificationRepaySchema = type({
  type: "'repay' | 'REPAY'",
  'configs?': VerificationRepayConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationRepay' })

export type VerificationRepay = typeof VerificationRepaySchema.infer

export const VerificationSquareConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSquareConfigs' })

export type VerificationSquareConfigs = typeof VerificationSquareConfigsSchema.infer

export const VerificationSquareSchema = type({
  type: "'square' | 'SQUARE'",
  'configs?': VerificationSquareConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSquare' })

export type VerificationSquare = typeof VerificationSquareSchema.infer

export const VerificationSolidGateConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSolidGateConfigs' })

export type VerificationSolidGateConfigs = typeof VerificationSolidGateConfigsSchema.infer

export const VerificationSolidGateSchema = type({
  type: "'solidgate' | 'SOLIDGATE'",
  'configs?': VerificationSolidGateConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSolidGate' })

export type VerificationSolidGate = typeof VerificationSolidGateSchema.infer

export const VerificationTrelloConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTrelloConfigs' })

export type VerificationTrelloConfigs = typeof VerificationTrelloConfigsSchema.infer

export const VerificationTrelloSchema = type({
  type: "'trello' | 'TRELLO'",
  'configs?': VerificationTrelloConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTrello' })

export type VerificationTrello = typeof VerificationTrelloSchema.infer

export const VerificationSanityConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSanityConfigs' })

export type VerificationSanityConfigs = typeof VerificationSanityConfigsSchema.infer

export const VerificationSanitySchema = type({
  type: "'sanity' | 'SANITY'",
  'configs?': VerificationSanityConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSanity' })

export type VerificationSanity = typeof VerificationSanitySchema.infer

export const VerificationEbayConfigsSchema = type({
  environment: 'string',
  client_id: 'string',
  client_secret: 'string',
  dev_id: 'string',
  verification_token: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationEbayConfigs' })

export type VerificationEbayConfigs = typeof VerificationEbayConfigsSchema.infer

export const VerificationEbaySchema = type({
  type: "'ebay' | 'EBAY'",
  'configs?': VerificationEbayConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationEbay' })

export type VerificationEbay = typeof VerificationEbaySchema.infer

export const VerificationTelnyxConfigsSchema = type({ public_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTelnyxConfigs' })

export type VerificationTelnyxConfigs = typeof VerificationTelnyxConfigsSchema.infer

export const VerificationTelnyxSchema = type({
  type: "'telnyx' | 'TELNYX'",
  'configs?': VerificationTelnyxConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTelnyx' })

export type VerificationTelnyx = typeof VerificationTelnyxSchema.infer

export const VerificationDiscordConfigsSchema = type({ public_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationDiscordConfigs' })

export type VerificationDiscordConfigs = typeof VerificationDiscordConfigsSchema.infer

export const VerificationDiscordSchema = type({
  type: "'discord' | 'DISCORD'",
  'configs?': VerificationDiscordConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationDiscord' })

export type VerificationDiscord = typeof VerificationDiscordSchema.infer

export const VerificationTokenIOConfigsSchema = type({ public_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTokenIOConfigs' })

export type VerificationTokenIOConfigs = typeof VerificationTokenIOConfigsSchema.infer

export const VerificationTokenIOSchema = type({
  type: "'tokenio' | 'TOKENIO'",
  'configs?': VerificationTokenIOConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTokenIO' })

export type VerificationTokenIO = typeof VerificationTokenIOSchema.infer

export const VerificationFiservConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationFiservConfigs' })

export type VerificationFiservConfigs = typeof VerificationFiservConfigsSchema.infer

export const VerificationFiservSchema = type({
  type: "'fiserv' | 'FISERV'",
  'configs?': VerificationFiservConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationFiserv' })

export type VerificationFiserv = typeof VerificationFiservSchema.infer

export const VerificationBondsmithConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationBondsmithConfigs' })

export type VerificationBondsmithConfigs = typeof VerificationBondsmithConfigsSchema.infer

export const VerificationBondsmithSchema = type({
  type: "'bondsmith' | 'BONDSMITH'",
  'configs?': VerificationBondsmithConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationBondsmith' })

export type VerificationBondsmith = typeof VerificationBondsmithSchema.infer

export const VerificationVercelLogDrainsConfigsSchema = type({
  'webhook_secret_key?': 'string | null',
  vercel_log_drains_secret: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationVercelLogDrainsConfigs' })

export type VerificationVercelLogDrainsConfigs =
  typeof VerificationVercelLogDrainsConfigsSchema.infer

export const VerificationVercelLogDrainsSchema = type({
  type: "'vercel_log_drains' | 'VERCEL_LOG_DRAINS'",
  'configs?': VerificationVercelLogDrainsConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationVercelLogDrains' })

export type VerificationVercelLogDrains = typeof VerificationVercelLogDrainsSchema.infer

export const VerificationVercelConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationVercelConfigs' })

export type VerificationVercelConfigs = typeof VerificationVercelConfigsSchema.infer

export const VerificationVercelSchema = type({
  type: "'vercel' | 'VERCEL'",
  'configs?': VerificationVercelConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationVercel' })

export type VerificationVercel = typeof VerificationVercelSchema.infer

export const VerificationTebexConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTebexConfigs' })

export type VerificationTebexConfigs = typeof VerificationTebexConfigsSchema.infer

export const VerificationTebexSchema = type({
  type: "'tebex' | 'TEBEX'",
  'configs?': VerificationTebexConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTebex' })

export type VerificationTebex = typeof VerificationTebexSchema.infer

export const VerificationSlackConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationSlackConfigs' })

export type VerificationSlackConfigs = typeof VerificationSlackConfigsSchema.infer

export const VerificationSlackSchema = type({
  type: "'slack' | 'SLACK'",
  'configs?': VerificationSlackConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationSlack' })

export type VerificationSlack = typeof VerificationSlackSchema.infer

export const VerificationRazorpayConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationRazorpayConfigs' })

export type VerificationRazorpayConfigs = typeof VerificationRazorpayConfigsSchema.infer

export const VerificationRazorpaySchema = type({
  type: "'razorpay' | 'RAZORPAY'",
  'configs?': VerificationRazorpayConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationRazorpay' })

export type VerificationRazorpay = typeof VerificationRazorpaySchema.infer

export const VerificationMailchimpConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationMailchimpConfigs' })

export type VerificationMailchimpConfigs = typeof VerificationMailchimpConfigsSchema.infer

export const VerificationMailchimpSchema = type({
  type: "'mailchimp' | 'MAILCHIMP'",
  'configs?': VerificationMailchimpConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationMailchimp' })

export type VerificationMailchimp = typeof VerificationMailchimpSchema.infer

export const VerificationPaddleConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPaddleConfigs' })

export type VerificationPaddleConfigs = typeof VerificationPaddleConfigsSchema.infer

export const VerificationPaddleSchema = type({
  type: "'paddle' | 'PADDLE'",
  'configs?': VerificationPaddleConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPaddle' })

export type VerificationPaddle = typeof VerificationPaddleSchema.infer

export const VerificationPaypalConfigsSchema = type({ webhook_id: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPaypalConfigs' })

export type VerificationPaypalConfigs = typeof VerificationPaypalConfigsSchema.infer

export const VerificationPaypalSchema = type({
  type: "'paypal' | 'PAYPAL'",
  'configs?': VerificationPaypalConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPaypal' })

export type VerificationPaypal = typeof VerificationPaypalSchema.infer

export const VerificationTreezorConfigsSchema = type({
  webhook_secret_key: 'string',
  '+': 'reject',
})
  .describe(
    'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationTreezorConfigs' })

export type VerificationTreezorConfigs = typeof VerificationTreezorConfigsSchema.infer

export const VerificationTreezorSchema = type({
  type: "'treezor' | 'TREEZOR'",
  'configs?': VerificationTreezorConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationTreezor' })

export type VerificationTreezor = typeof VerificationTreezorSchema.infer

export const VerificationPraxisConfigsSchema = type({ webhook_secret_key: 'string', '+': 'reject' })
  .describe(
    'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  )
  .configure({ ref: 'VerificationPraxisConfigs' })

export type VerificationPraxisConfigs = typeof VerificationPraxisConfigsSchema.infer

export const VerificationPraxisSchema = type({
  type: "'praxis' | 'PRAXIS'",
  'configs?': VerificationPraxisConfigsSchema,
  '+': 'reject',
}).configure({ ref: 'VerificationPraxis' })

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
  .configure({ ref: 'VerificationConfig' })

export type VerificationConfig = typeof VerificationConfigSchema.infer

export const SourceAllowedHTTPMethodSchema = type(
  type("'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'").array(),
)
  .or('null')
  .describe('List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.')
  .configure({ ref: 'SourceAllowedHTTPMethod' })

export type SourceAllowedHTTPMethod = typeof SourceAllowedHTTPMethodSchema.infer

export const SourceCustomResponseContentTypeSchema = type("'json' | 'text' | 'xml'")
  .describe('Content type of the custom response')
  .configure({ ref: 'SourceCustomResponseContentType' })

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
  .configure({ ref: 'SourceCustomResponse' })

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
})
  .describe('Associated [Source](#source-object) object')
  .configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const SourcePaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(SourceSchema).array(),
  '+': 'reject',
}).configure({ ref: 'SourcePaginatedResult' })

export type SourcePaginatedResult = typeof SourcePaginatedResultSchema.infer

export const TopicsValueSchema = type(
  "'issue.opened' | 'issue.updated' | 'deprecated.attempt-failed' | 'event.successful'",
)
  .describe('Supported topics')
  .configure({ ref: 'TopicsValue' })

export type TopicsValue = typeof TopicsValueSchema.infer

export const ToggleWebhookNotificationsSchema = type({
  enabled: 'boolean',
  'topics?': type(type(TopicsValueSchema).array()).or('null'),
  source_id: 'string',
  '+': 'reject',
}).configure({ ref: 'ToggleWebhookNotifications' })

export type ToggleWebhookNotifications = typeof ToggleWebhookNotificationsSchema.infer

export const AddCustomHostnameSchema = type({
  hostname: type('string').describe('The custom hostname to attach to the project'),
  '+': 'reject',
}).configure({ ref: 'AddCustomHostname' })

export type AddCustomHostname = typeof AddCustomHostnameSchema.infer

export const DeleteCustomDomainSchemaSchema = type({
  id: type('string').describe('The custom hostname ID'),
  '+': 'reject',
}).configure({ ref: 'DeleteCustomDomainSchema' })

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
)
  .array()
  .configure({ ref: 'ListCustomDomainSchema' })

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
}).configure({ ref: 'Transformation' })

export type Transformation = typeof TransformationSchema.infer

export const TransformationPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(TransformationSchema).array(),
  '+': 'reject',
}).configure({ ref: 'TransformationPaginatedResult' })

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
}).configure({ ref: 'TransformationExecutorOutput' })

export type TransformationExecutorOutput = typeof TransformationExecutorOutputSchema.infer

export const TransformationExecutionPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(TransformationExecutionSchema).array(),
  '+': 'reject',
}).configure({ ref: 'TransformationExecutionPaginatedResult' })

export type TransformationExecutionPaginatedResult =
  typeof TransformationExecutionPaginatedResultSchema.infer

export const RetryStrategySchema = type("'linear' | 'exponential'")
  .describe('Algorithm to use when calculating delay between retries')
  .configure({ ref: 'RetryStrategy' })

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
}).configure({ ref: 'RetryRule' })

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
  .configure({ ref: 'FilterRuleProperty' })

export type FilterRuleProperty = typeof FilterRulePropertySchema.infer

export const FilterRuleSchema = type({
  type: type("'filter'").describe('A filter rule must be of type `filter`'),
  'headers?': FilterRulePropertySchema,
  'body?': FilterRulePropertySchema,
  'query?': FilterRulePropertySchema,
  'path?': FilterRulePropertySchema,
  '+': 'reject',
}).configure({ ref: 'FilterRule' })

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
}).configure({ ref: 'TransformRule' })

export type TransformRule = typeof TransformRuleSchema.infer

export const DelayRuleSchema = type({
  type: type("'delay'").describe('A delay rule must be of type `delay`'),
  delay: type('number.integer').describe('Delay to introduce in MS'),
  '+': 'reject',
}).configure({ ref: 'DelayRule' })

export type DelayRule = typeof DelayRuleSchema.infer

export const RuleSchema = type(
  type(type(RetryRuleSchema).or(FilterRuleSchema)).or(TransformRuleSchema),
)
  .or(DelayRuleSchema)
  .configure({ ref: 'Rule' })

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
}).configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const ConnectionPaginatedResultSchema = type({
  'pagination?': SeekPaginationSchema,
  'count?': 'number.integer',
  'models?': type(ConnectionSchema).array(),
  '+': 'reject',
}).configure({ ref: 'ConnectionPaginatedResult' })

export type ConnectionPaginatedResult = typeof ConnectionPaginatedResultSchema.infer

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

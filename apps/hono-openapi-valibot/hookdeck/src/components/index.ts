import * as v from 'valibot'

export const OrderByDirectionSchema = v.pipe(
  v.union([v.literal('asc'), v.literal('desc'), v.literal('ASC'), v.literal('DESC')]),
  v.metadata({ ref: 'OrderByDirection' }),
)

export type OrderByDirection = v.InferOutput<typeof OrderByDirectionSchema>

export const SeekPaginationSchema = v.pipe(
  v.partial(
    v.strictObject({
      order_by: v.union([v.string(), v.array(v.string())]),
      dir: v.union([OrderByDirectionSchema, v.array(OrderByDirectionSchema)]),
      limit: v.pipe(v.number(), v.integer()),
      prev: v.string(),
      next: v.string(),
    }),
  ),
  v.metadata({ ref: 'SeekPagination' }),
)

export type SeekPagination = v.InferOutput<typeof SeekPaginationSchema>

export const IssueTypeSchema = v.pipe(
  v.pipe(v.picklist(['delivery', 'transformation', 'backpressure']), v.description('Issue type')),
  v.metadata({ ref: 'IssueType' }),
)

export type IssueType = v.InferOutput<typeof IssueTypeSchema>

export const IssueTriggerStrategySchema = v.pipe(
  v.pipe(
    v.picklist(['first_attempt', 'final_attempt']),
    v.description('The strategy uses to open the issue'),
  ),
  v.metadata({ ref: 'IssueTriggerStrategy' }),
)

export type IssueTriggerStrategy = v.InferOutput<typeof IssueTriggerStrategySchema>

export const IssueTriggerDeliveryConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      strategy: IssueTriggerStrategySchema,
      connections: v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
        ),
      ),
    }),
    v.description("Configurations for a 'delivery' issue trigger"),
  ),
  v.metadata({ ref: 'IssueTriggerDeliveryConfigs' }),
)

export type IssueTriggerDeliveryConfigs = v.InferOutput<typeof IssueTriggerDeliveryConfigsSchema>

export const TransformationExecutionLogLevelSchema = v.pipe(
  v.pipe(
    v.picklist(['debug', 'info', 'warn', 'error', 'fatal']),
    v.description('The minimum log level to open the issue on'),
  ),
  v.metadata({ ref: 'TransformationExecutionLogLevel' }),
)

export type TransformationExecutionLogLevel = v.InferOutput<
  typeof TransformationExecutionLogLevelSchema
>

export const IssueTriggerTransformationConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      log_level: TransformationExecutionLogLevelSchema,
      transformations: v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
        ),
      ),
    }),
    v.description("Configurations for a 'Transformation' issue trigger"),
  ),
  v.metadata({ ref: 'IssueTriggerTransformationConfigs' }),
)

export type IssueTriggerTransformationConfigs = v.InferOutput<
  typeof IssueTriggerTransformationConfigsSchema
>

export const IssueTriggerBackpressureDelaySchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(60000), v.maxValue(86400000)),
    v.description(
      'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
    ),
  ),
  v.metadata({ ref: 'IssueTriggerBackpressureDelay' }),
)

export type IssueTriggerBackpressureDelay = v.InferOutput<
  typeof IssueTriggerBackpressureDelaySchema
>

export const IssueTriggerBackpressureConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      delay: IssueTriggerBackpressureDelaySchema,
      destinations: v.pipe(
        v.union([v.string(), v.array(v.string())]),
        v.description(
          'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
        ),
      ),
    }),
    v.description("Configurations for a 'Backpressure' issue trigger"),
  ),
  v.metadata({ ref: 'IssueTriggerBackpressureConfigs' }),
)

export type IssueTriggerBackpressureConfigs = v.InferOutput<
  typeof IssueTriggerBackpressureConfigsSchema
>

export const IssueTriggerReferenceSchema = v.pipe(
  v.pipe(
    v.union([
      IssueTriggerDeliveryConfigsSchema,
      IssueTriggerTransformationConfigsSchema,
      IssueTriggerBackpressureConfigsSchema,
    ]),
    v.description('Configuration object for the specific issue type selected'),
  ),
  v.metadata({ ref: 'IssueTriggerReference' }),
)

export type IssueTriggerReference = v.InferOutput<typeof IssueTriggerReferenceSchema>

export const IssueTriggerSlackChannelSchema = v.pipe(
  v.pipe(
    v.strictObject({ channel_name: v.pipe(v.string(), v.description('Channel name')) }),
    v.description('Slack channel for an issue trigger'),
  ),
  v.metadata({ ref: 'IssueTriggerSlackChannel' }),
)

export type IssueTriggerSlackChannel = v.InferOutput<typeof IssueTriggerSlackChannelSchema>

export const IssueTriggerIntegrationChannelSchema = v.pipe(
  v.pipe(v.partial(v.strictObject({})), v.description('Integration channel for an issue trigger')),
  v.metadata({ ref: 'IssueTriggerIntegrationChannel' }),
)

export type IssueTriggerIntegrationChannel = v.InferOutput<
  typeof IssueTriggerIntegrationChannelSchema
>

export const IssueTriggerEmailChannelSchema = v.pipe(
  v.pipe(v.partial(v.strictObject({})), v.description('Email channel for an issue trigger')),
  v.metadata({ ref: 'IssueTriggerEmailChannel' }),
)

export type IssueTriggerEmailChannel = v.InferOutput<typeof IssueTriggerEmailChannelSchema>

export const IssueTriggerChannelsSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.strictObject({
          slack: IssueTriggerSlackChannelSchema,
          opsgenie: IssueTriggerIntegrationChannelSchema,
          email: IssueTriggerEmailChannelSchema,
        }),
      ),
    ),
    v.description('Notification channels object for the specific channel type'),
  ),
  v.metadata({ ref: 'IssueTriggerChannels' }),
)

export type IssueTriggerChannels = v.InferOutput<typeof IssueTriggerChannelsSchema>

export const IssueTriggerSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the issue trigger')),
    team_id: v.optional(v.pipe(v.nullable(v.string()), v.description('ID of the project'))),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Optional unique name to use as reference when using the API'),
      ),
    ),
    type: IssueTypeSchema,
    configs: IssueTriggerReferenceSchema,
    channels: v.optional(IssueTriggerChannelsSchema),
    disabled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue trigger was disabled'),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue trigger was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO timestamp for when the issue trigger was created'),
    ),
    deleted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('ISO timestamp for when the issue trigger was deleted'),
      ),
    ),
  }),
  v.metadata({ ref: 'IssueTrigger' }),
)

export type IssueTrigger = v.InferOutput<typeof IssueTriggerSchema>

export const IssueTriggerPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(IssueTriggerSchema),
    }),
  ),
  v.metadata({ ref: 'IssueTriggerPaginatedResult' }),
)

export type IssueTriggerPaginatedResult = v.InferOutput<typeof IssueTriggerPaginatedResultSchema>

export const APIErrorResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      code: v.pipe(v.string(), v.description('Error code')),
      status: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Status code'),
      ),
      message: v.pipe(v.string(), v.description('Error description')),
      data: v.optional(v.nullable(v.partial(v.object({})))),
    }),
    v.description('Error response model'),
  ),
  v.metadata({ ref: 'APIErrorResponse' }),
)

export type APIErrorResponse = v.InferOutput<typeof APIErrorResponseSchema>

export const OperatorsSchema = v.pipe(
  v.partial(
    v.strictObject({
      gt: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      gte: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      le: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      lte: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      any: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Operators' }),
)

export type Operators = v.InferOutput<typeof OperatorsSchema>

export const DeletedIssueTriggerResponseSchema = v.pipe(
  v.strictObject({ id: v.string() }),
  v.metadata({ ref: 'DeletedIssueTriggerResponse' }),
)

export type DeletedIssueTriggerResponse = v.InferOutput<typeof DeletedIssueTriggerResponseSchema>

export const AttemptTriggerSchema = v.pipe(
  v.pipe(
    v.nullable(v.picklist(['INITIAL', 'MANUAL', 'BULK_RETRY', 'UNPAUSE', 'AUTOMATIC'])),
    v.description('How the attempt was triggered'),
  ),
  v.metadata({ ref: 'AttemptTrigger' }),
)

export type AttemptTrigger = v.InferOutput<typeof AttemptTriggerSchema>

export const AttemptErrorCodesSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Error code of the delivery attempt'),
  ),
  v.metadata({ ref: 'AttemptErrorCodes' }),
)

export type AttemptErrorCodes = v.InferOutput<typeof AttemptErrorCodesSchema>

export const AttemptStatusSchema = v.pipe(
  v.pipe(v.picklist(['FAILED', 'SUCCESSFUL']), v.description('Attempt status')),
  v.metadata({ ref: 'AttemptStatus' }),
)

export type AttemptStatus = v.InferOutput<typeof AttemptStatusSchema>

export const EventAttemptSchema = v.pipe(
  v.nullable(
    v.strictObject({
      id: v.pipe(v.string(), v.description('Attempt ID')),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      event_id: v.pipe(v.string(), v.description('Event ID')),
      destination_id: v.pipe(v.string(), v.description('Destination ID')),
      response_status: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description("Attempt's HTTP response code"),
        ),
      ),
      attempt_number: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Sequential number of attempts (up to and including this one) made for the associated event',
          ),
        ),
      ),
      trigger: v.optional(AttemptTriggerSchema),
      error_code: v.optional(AttemptErrorCodesSchema),
      body: v.optional(
        v.union([
          v.pipe(
            v.nullable(v.partial(v.object({}))),
            v.description('Response body from the destination'),
          ),
          v.pipe(v.nullable(v.string()), v.description('Response body from the destination')),
        ]),
      ),
      requested_url: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('URL of the destination where delivery was attempted'),
        ),
      ),
      http_method: v.optional(
        v.pipe(
          v.nullable(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
          v.description('HTTP method used to deliver the attempt'),
        ),
      ),
      bulk_retry_id: v.optional(
        v.pipe(v.nullable(v.string()), v.description('ID of associated bulk retry')),
      ),
      status: AttemptStatusSchema,
      successful_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Date the attempt was successful'),
        ),
      ),
      delivered_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Date the attempt was delivered'),
        ),
      ),
      responded_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('Date the destination responded to this attempt'),
        ),
      ),
      delivery_latency: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Time elapsed between attempt initiation and final delivery (in ms)'),
        ),
      ),
      response_latency: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Time elapsed between attempt initiation and a response from the destination (in ms)',
          ),
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the attempt was last updated'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the attempt was created'),
      ),
    }),
  ),
  v.metadata({ ref: 'EventAttempt' }),
)

export type EventAttempt = v.InferOutput<typeof EventAttemptSchema>

export const EventAttemptPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(EventAttemptSchema),
    }),
  ),
  v.metadata({ ref: 'EventAttemptPaginatedResult' }),
)

export type EventAttemptPaginatedResult = v.InferOutput<typeof EventAttemptPaginatedResultSchema>

export const ShortEventDataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.strictObject({
        path: v.pipe(v.string(), v.description('Request path')),
        query: v.pipe(v.nullable(v.string()), v.description('Raw query param string')),
        parsed_query: v.pipe(
          v.nullable(v.union([v.nullable(v.string()), v.partial(v.object({}))])),
          v.description('JSON representation of query params'),
        ),
        headers: v.pipe(
          v.nullable(
            v.union([
              v.string(),
              v.pipe(
                v.partial(v.looseObject({})),
                v.check((input) =>
                  Object.values(input).every(
                    (value) => v.safeParse(v.nullable(v.string()), value).success,
                  ),
                ),
              ),
            ]),
          ),
          v.description('JSON representation of the headers'),
        ),
        body: v.pipe(
          v.nullable(v.union([v.string(), v.partial(v.object({})), v.array(v.any())])),
          v.description('JSON or string representation of the body'),
        ),
        is_large_payload: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the payload is considered large payload and not searchable'),
          ),
        ),
      }),
    ),
    v.description('Request data'),
  ),
  v.metadata({ ref: 'ShortEventData' }),
)

export type ShortEventData = v.InferOutput<typeof ShortEventDataSchema>

export const BookmarkSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the bookmark')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
    event_data_id: v.pipe(v.string(), v.description('ID of the bookmarked event data')),
    label: v.pipe(v.string(), v.description('Descriptive name of the bookmark')),
    alias: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Alternate alias for the bookmark')),
    ),
    data: v.optional(ShortEventDataSchema),
    last_used_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the bookmark was last manually triggered'),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the bookmark was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the bookmark was created'),
    ),
  }),
  v.metadata({ ref: 'Bookmark' }),
)

export type Bookmark = v.InferOutput<typeof BookmarkSchema>

export const BookmarkPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(BookmarkSchema),
    }),
  ),
  v.metadata({ ref: 'BookmarkPaginatedResult' }),
)

export type BookmarkPaginatedResult = v.InferOutput<typeof BookmarkPaginatedResultSchema>

export const RawBodySchema = v.pipe(
  v.strictObject({ body: v.string() }),
  v.metadata({ ref: 'RawBody' }),
)

export type RawBody = v.InferOutput<typeof RawBodySchema>

export const EventStatusSchema = v.pipe(
  v.picklist(['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED']),
  v.metadata({ ref: 'EventStatus' }),
)

export type EventStatus = v.InferOutput<typeof EventStatusSchema>

export const EventSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the event')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
    source_id: v.pipe(v.string(), v.description('ID of the associated source')),
    destination_id: v.pipe(v.string(), v.description('ID of the associated destination')),
    event_data_id: v.pipe(v.string(), v.description('ID of the event data')),
    request_id: v.pipe(v.string(), v.description('ID of the request that created the event')),
    attempts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of delivery attempts made'),
    ),
    last_attempt_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the most recently attempted retry'),
    ),
    next_attempt_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the next scheduled retry'),
    ),
    response_status: v.optional(
      v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Event status')),
    ),
    error_code: v.optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the latest successful attempt'),
    ),
    cli_id: v.pipe(v.nullable(v.string()), v.description('ID of the CLI the event is sent to')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the event was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the event was created'),
    ),
    data: v.optional(ShortEventDataSchema),
  }),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventArraySchema = v.pipe(v.array(EventSchema), v.metadata({ ref: 'EventArray' }))

export type EventArray = v.InferOutput<typeof EventArraySchema>

export const DeletedBookmarkResponseSchema = v.pipe(
  v.strictObject({ id: v.pipe(v.string(), v.description('Bookmark ID')) }),
  v.metadata({ ref: 'DeletedBookmarkResponse' }),
)

export type DeletedBookmarkResponse = v.InferOutput<typeof DeletedBookmarkResponseSchema>

export const DestinationRateLimitPeriodSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])), 'second'),
    v.description(
      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
    ),
  ),
  v.metadata({ ref: 'DestinationRateLimitPeriod' }),
)

export type DestinationRateLimitPeriod = v.InferOutput<typeof DestinationRateLimitPeriodSchema>

export const DestinationHTTPMethodSchema = v.pipe(
  v.pipe(
    v.nullable(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
    v.description(
      'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
    ),
  ),
  v.metadata({ ref: 'DestinationHTTPMethod' }),
)

export type DestinationHTTPMethod = v.InferOutput<typeof DestinationHTTPMethodSchema>

export const DestinationAuthMethodSignatureConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description("Empty config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodSignatureConfig' }),
)

export type DestinationAuthMethodSignatureConfig = v.InferOutput<
  typeof DestinationAuthMethodSignatureConfigSchema
>

export const AuthHookdeckSignatureSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('HOOKDECK_SIGNATURE'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodSignatureConfigSchema),
    }),
    v.description('Hookdeck Signature'),
  ),
  v.metadata({ ref: 'AuthHookdeckSignature' }),
)

export type AuthHookdeckSignature = v.InferOutput<typeof AuthHookdeckSignatureSchema>

export const DestinationAuthMethodBasicAuthConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      username: v.pipe(v.string(), v.description('Username for basic auth')),
      password: v.pipe(v.string(), v.description('Password for basic auth')),
    }),
    v.description("Basic auth config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodBasicAuthConfig' }),
)

export type DestinationAuthMethodBasicAuthConfig = v.InferOutput<
  typeof DestinationAuthMethodBasicAuthConfigSchema
>

export const AuthBasicAuthSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('BASIC_AUTH'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodBasicAuthConfigSchema),
    }),
    v.description('Basic Auth'),
  ),
  v.metadata({ ref: 'AuthBasicAuth' }),
)

export type AuthBasicAuth = v.InferOutput<typeof AuthBasicAuthSchema>

export const DestinationAuthMethodApiKeyConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      key: v.pipe(v.string(), v.description('Key for the API key auth')),
      api_key: v.pipe(v.string(), v.description('API key for the API key auth')),
      to: v.pipe(
        v.optional(v.picklist(['header', 'query']), 'header'),
        v.description('Whether the API key should be sent as a header or a query parameter'),
      ),
    }),
    v.description("API key config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodApiKeyConfig' }),
)

export type DestinationAuthMethodApiKeyConfig = v.InferOutput<
  typeof DestinationAuthMethodApiKeyConfigSchema
>

export const AuthAPIKeySchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('API_KEY'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodApiKeyConfigSchema),
    }),
    v.description('API Key'),
  ),
  v.metadata({ ref: 'AuthAPIKey' }),
)

export type AuthAPIKey = v.InferOutput<typeof AuthAPIKeySchema>

export const DestinationAuthMethodBearerTokenConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({ token: v.pipe(v.string(), v.description('Token for the bearer token auth')) }),
    v.description("Bearer token config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodBearerTokenConfig' }),
)

export type DestinationAuthMethodBearerTokenConfig = v.InferOutput<
  typeof DestinationAuthMethodBearerTokenConfigSchema
>

export const AuthBearerTokenSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('BEARER_TOKEN'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodBearerTokenConfigSchema),
    }),
    v.description('Bearer Token'),
  ),
  v.metadata({ ref: 'AuthBearerToken' }),
)

export type AuthBearerToken = v.InferOutput<typeof AuthBearerTokenSchema>

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      client_id: v.pipe(v.string(), v.description('Client id in the auth server')),
      client_secret: v.pipe(v.string(), v.description('Client secret in the auth server')),
      scope: v.optional(v.pipe(v.nullable(v.string()), v.description('Scope to access'))),
      auth_server: v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the auth server')),
      authentication_type: v.pipe(
        v.optional(v.picklist(['basic', 'bearer', 'x-www-form-urlencoded']), 'basic'),
        v.description('Basic (default), Bearer Authentication or x-www-form-urlencoded'),
      ),
    }),
    v.description("OAuth2 Client Credentials config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodOAuth2ClientCredentialsConfig' }),
)

export type DestinationAuthMethodOAuth2ClientCredentialsConfig = v.InferOutput<
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema
>

export const AuthOAuth2ClientCredentialsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('OAUTH2_CLIENT_CREDENTIALS'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodOAuth2ClientCredentialsConfigSchema),
    }),
    v.description('OAuth2 Client Credentials'),
  ),
  v.metadata({ ref: 'AuthOAuth2ClientCredentials' }),
)

export type AuthOAuth2ClientCredentials = v.InferOutput<typeof AuthOAuth2ClientCredentialsSchema>

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      client_id: v.pipe(v.string(), v.description('Client id in the auth server')),
      client_secret: v.pipe(v.string(), v.description('Client secret in the auth server')),
      refresh_token: v.pipe(
        v.string(),
        v.description('Refresh token already returned by the auth server'),
      ),
      scope: v.optional(v.pipe(v.nullable(v.string()), v.description('Scope to access'))),
      auth_server: v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the auth server')),
    }),
    v.description("OAuth2 Authorization Code config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodOAuth2AuthorizationCodeConfig' }),
)

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig = v.InferOutput<
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema
>

export const AuthOAuth2AuthorizationCodeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('OAUTH2_AUTHORIZATION_CODE'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema),
    }),
    v.description('OAuth2 Authorization Code'),
  ),
  v.metadata({ ref: 'AuthOAuth2AuthorizationCode' }),
)

export type AuthOAuth2AuthorizationCode = v.InferOutput<typeof AuthOAuth2AuthorizationCodeSchema>

export const DestinationAuthMethodCustomSignatureConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      key: v.pipe(v.string(), v.description('Key for the custom signature auth')),
      signing_secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
          ),
        ),
      ),
    }),
    v.description("Custom signature config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodCustomSignatureConfig' }),
)

export type DestinationAuthMethodCustomSignatureConfig = v.InferOutput<
  typeof DestinationAuthMethodCustomSignatureConfigSchema
>

export const AuthCustomSignatureSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('CUSTOM_SIGNATURE'), v.description('Type of auth method')),
      config: DestinationAuthMethodCustomSignatureConfigSchema,
    }),
    v.description('Custom Signature'),
  ),
  v.metadata({ ref: 'AuthCustomSignature' }),
)

export type AuthCustomSignature = v.InferOutput<typeof AuthCustomSignatureSchema>

export const DestinationAuthMethodAwsSignatureConfigSchema = v.pipe(
  v.pipe(
    v.strictObject({
      access_key_id: v.pipe(v.string(), v.description('AWS access key id')),
      secret_access_key: v.pipe(v.string(), v.description('AWS secret access key')),
      region: v.optional(v.pipe(v.nullable(v.string()), v.description('AWS region'))),
      service: v.optional(v.pipe(v.nullable(v.string()), v.description('AWS service'))),
    }),
    v.description("AWS Signature config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodAwsSignatureConfig' }),
)

export type DestinationAuthMethodAwsSignatureConfig = v.InferOutput<
  typeof DestinationAuthMethodAwsSignatureConfigSchema
>

export const AuthAwsSignatureSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(v.literal('AWS_SIGNATURE'), v.description('Type of auth method')),
      config: v.optional(DestinationAuthMethodAwsSignatureConfigSchema),
    }),
    v.description('AWS Signature'),
  ),
  v.metadata({ ref: 'AuthAwsSignature' }),
)

export type AuthAwsSignature = v.InferOutput<typeof AuthAwsSignatureSchema>

export const DestinationAuthMethodConfigSchema = v.pipe(
  v.pipe(
    v.union([
      AuthHookdeckSignatureSchema,
      AuthBasicAuthSchema,
      AuthAPIKeySchema,
      AuthBearerTokenSchema,
      AuthOAuth2ClientCredentialsSchema,
      AuthOAuth2AuthorizationCodeSchema,
      AuthCustomSignatureSchema,
      AuthAwsSignatureSchema,
    ]),
    v.description("Config for the destination's auth method"),
  ),
  v.metadata({ ref: 'DestinationAuthMethodConfig' }),
)

export type DestinationAuthMethodConfig = v.InferOutput<typeof DestinationAuthMethodConfigSchema>

export const DestinationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the destination')),
      name: v.pipe(v.string(), v.description('A unique, human-friendly name for the destination')),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description of the destination')),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      path_forwarding_disabled: v.optional(v.nullable(v.boolean())),
      url: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description('HTTP endpoint of the destination'),
        ),
      ),
      cli_path: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
      ),
      rate_limit: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
          ),
        ),
      ),
      rate_limit_period: v.optional(DestinationRateLimitPeriodSchema),
      http_method: v.optional(DestinationHTTPMethodSchema),
      auth_method: v.optional(DestinationAuthMethodConfigSchema),
      disabled_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the destination was disabled'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the destination was last updated'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the destination was created'),
      ),
    }),
    v.description('Associated [Destination](#destination-object) object'),
  ),
  v.metadata({ ref: 'Destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const DestinationPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(DestinationSchema),
    }),
  ),
  v.metadata({ ref: 'DestinationPaginatedResult' }),
)

export type DestinationPaginatedResult = v.InferOutput<typeof DestinationPaginatedResultSchema>

export const BatchOperationSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the bulk retry')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    query: v.optional(
      v.pipe(
        v.nullable(
          v.union([
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every(
                  (value) => v.safeParse(v.nullable(v.any()), value).success,
                ),
              ),
            ),
            v.nullable(v.string()),
          ]),
        ),
        v.description('Query object to filter records'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the bulk retry was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last time the bulk retry was updated'),
    ),
    cancelled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the bulk retry was cancelled'),
      ),
    ),
    completed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the bulk retry was completed'),
      ),
    ),
    estimated_batch: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of batches required to complete the bulk retry'),
      ),
    ),
    estimated_count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of estimated events to be retried'),
      ),
    ),
    processed_batch: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of batches currently processed'),
      ),
    ),
    completed_count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of events that were successfully delivered'),
      ),
    ),
    in_progress: v.pipe(
      v.boolean(),
      v.description('Indicates if the bulk retry is currently in progress'),
    ),
    progress: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Progression of the batch operations, values 0 - 1'),
      ),
    ),
    failed_count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of events that failed to be delivered'),
      ),
    ),
    number: v.optional(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
    ),
  }),
  v.metadata({ ref: 'BatchOperation' }),
)

export type BatchOperation = v.InferOutput<typeof BatchOperationSchema>

export const BatchOperationPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(BatchOperationSchema),
    }),
  ),
  v.metadata({ ref: 'BatchOperationPaginatedResult' }),
)

export type BatchOperationPaginatedResult = v.InferOutput<
  typeof BatchOperationPaginatedResultSchema
>

export const EventPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(EventSchema),
    }),
  ),
  v.metadata({ ref: 'EventPaginatedResult' }),
)

export type EventPaginatedResult = v.InferOutput<typeof EventPaginatedResultSchema>

export const RetriedEventSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the event')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    webhook_id: v.pipe(v.string(), v.description('ID of the associated connection')),
    source_id: v.pipe(v.string(), v.description('ID of the associated source')),
    destination_id: v.pipe(v.string(), v.description('ID of the associated destination')),
    event_data_id: v.pipe(v.string(), v.description('ID of the event data')),
    request_id: v.pipe(v.string(), v.description('ID of the request that created the event')),
    attempts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of delivery attempts made'),
    ),
    last_attempt_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the most recently attempted retry'),
    ),
    next_attempt_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the next scheduled retry'),
    ),
    response_status: v.optional(
      v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Event status')),
    ),
    error_code: v.optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date of the latest successful attempt'),
    ),
    cli_id: v.pipe(v.nullable(v.string()), v.description('ID of the CLI the event is sent to')),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the event was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the event was created'),
    ),
    data: v.optional(ShortEventDataSchema),
  }),
  v.metadata({ ref: 'RetriedEvent' }),
)

export type RetriedEvent = v.InferOutput<typeof RetriedEventSchema>

export const IntegrationProviderSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'IntegrationProvider' }),
)

export type IntegrationProvider = v.InferOutput<typeof IntegrationProviderSchema>

export const IntegrationFeatureSchema = v.pipe(
  v.picklist(['VERIFICATION', 'HANDSHAKE']),
  v.metadata({ ref: 'IntegrationFeature' }),
)

export type IntegrationFeature = v.InferOutput<typeof IntegrationFeatureSchema>

export const HMACAlgorithmsSchema = v.pipe(
  v.picklist(['md5', 'sha1', 'sha256', 'sha512']),
  v.metadata({ ref: 'HMACAlgorithms' }),
)

export type HMACAlgorithms = v.InferOutput<typeof HMACAlgorithmsSchema>

export const HMACIntegrationConfigsSchema = v.pipe(
  v.strictObject({
    webhook_secret_key: v.string(),
    algorithm: HMACAlgorithmsSchema,
    header_key: v.string(),
    encoding: v.picklist(['base64', 'hex']),
  }),
  v.metadata({ ref: 'HMACIntegrationConfigs' }),
)

export type HMACIntegrationConfigs = v.InferOutput<typeof HMACIntegrationConfigsSchema>

export const APIKeyIntegrationConfigsSchema = v.pipe(
  v.strictObject({ header_key: v.string(), api_key: v.string() }),
  v.metadata({ ref: 'APIKeyIntegrationConfigs' }),
)

export type APIKeyIntegrationConfigs = v.InferOutput<typeof APIKeyIntegrationConfigsSchema>

export const HandledAPIKeyIntegrationConfigsSchema = v.pipe(
  v.strictObject({ api_key: v.string() }),
  v.metadata({ ref: 'HandledAPIKeyIntegrationConfigs' }),
)

export type HandledAPIKeyIntegrationConfigs = v.InferOutput<
  typeof HandledAPIKeyIntegrationConfigsSchema
>

export const HandledHMACConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.metadata({ ref: 'HandledHMACConfigs' }),
)

export type HandledHMACConfigs = v.InferOutput<typeof HandledHMACConfigsSchema>

export const BasicAuthIntegrationConfigsSchema = v.pipe(
  v.strictObject({ username: v.string(), password: v.string() }),
  v.metadata({ ref: 'BasicAuthIntegrationConfigs' }),
)

export type BasicAuthIntegrationConfigs = v.InferOutput<typeof BasicAuthIntegrationConfigsSchema>

export const ShopifyIntegrationConfigsSchema = v.pipe(
  v.strictObject({ webhook_secret_key: v.string() }),
  v.metadata({ ref: 'ShopifyIntegrationConfigs' }),
)

export type ShopifyIntegrationConfigs = v.InferOutput<typeof ShopifyIntegrationConfigsSchema>

export const VercelLogDrainsIntegrationConfigsSchema = v.pipe(
  v.strictObject({
    webhook_secret_key: v.optional(v.nullable(v.string())),
    vercel_log_drains_secret: v.string(),
  }),
  v.metadata({ ref: 'VercelLogDrainsIntegrationConfigs' }),
)

export type VercelLogDrainsIntegrationConfigs = v.InferOutput<
  typeof VercelLogDrainsIntegrationConfigsSchema
>

export const IntegrationSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the integration')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    label: v.pipe(v.string(), v.description('Label of the integration')),
    provider: IntegrationProviderSchema,
    features: v.pipe(
      v.array(IntegrationFeatureSchema),
      v.description('List of features to enable (see features list below)'),
    ),
    configs: v.pipe(
      v.union([
        HMACIntegrationConfigsSchema,
        APIKeyIntegrationConfigsSchema,
        HandledAPIKeyIntegrationConfigsSchema,
        HandledHMACConfigsSchema,
        BasicAuthIntegrationConfigsSchema,
        ShopifyIntegrationConfigsSchema,
        VercelLogDrainsIntegrationConfigsSchema,
        v.partial(v.strictObject({})),
      ]),
      v.description('Decrypted Key/Value object of the associated configuration for that provider'),
    ),
    sources: v.pipe(
      v.array(v.pipe(v.string(), v.description('ID of the source'))),
      v.description('List of source IDs the integration is attached to'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the integration was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the integration was created'),
    ),
  }),
  v.metadata({ ref: 'Integration' }),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const IntegrationPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(IntegrationSchema),
    }),
  ),
  v.metadata({ ref: 'IntegrationPaginatedResult' }),
)

export type IntegrationPaginatedResult = v.InferOutput<typeof IntegrationPaginatedResultSchema>

export const AttachedIntegrationToSourceSchema = v.pipe(
  v.strictObject({ success: v.boolean() }),
  v.metadata({ ref: 'AttachedIntegrationToSource' }),
)

export type AttachedIntegrationToSource = v.InferOutput<typeof AttachedIntegrationToSourceSchema>

export const DetachedIntegrationFromSourceSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'DetachedIntegrationFromSource' }),
)

export type DetachedIntegrationFromSource = v.InferOutput<
  typeof DetachedIntegrationFromSourceSchema
>

export const DeletedIntegrationSchema = v.pipe(
  v.strictObject({ id: v.string() }),
  v.metadata({ ref: 'DeletedIntegration' }),
)

export type DeletedIntegration = v.InferOutput<typeof DeletedIntegrationSchema>

export const IssueStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
    v.description('Issue status'),
  ),
  v.metadata({ ref: 'IssueStatus' }),
)

export type IssueStatus = v.InferOutput<typeof IssueStatusSchema>

export const DeliveryIssueAggregationKeysSchema = v.pipe(
  v.pipe(
    v.strictObject({
      webhook_id: v.array(v.string()),
      response_status: v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      error_code: v.array(AttemptErrorCodesSchema),
    }),
    v.description("Keys used as the aggregation keys a 'delivery' type issue"),
  ),
  v.metadata({ ref: 'DeliveryIssueAggregationKeys' }),
)

export type DeliveryIssueAggregationKeys = v.InferOutput<typeof DeliveryIssueAggregationKeysSchema>

export const DeliveryIssueReferenceSchema = v.pipe(
  v.pipe(
    v.strictObject({ event_id: v.string(), attempt_id: v.string() }),
    v.description('Reference to the event and attempt an issue is being created for.'),
  ),
  v.metadata({ ref: 'DeliveryIssueReference' }),
)

export type DeliveryIssueReference = v.InferOutput<typeof DeliveryIssueReferenceSchema>

export const DeliveryIssueDataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.strictObject({ trigger_event: EventSchema, trigger_attempt: EventAttemptSchema }),
      ),
    ),
    v.description('Delivery issue data'),
  ),
  v.metadata({ ref: 'DeliveryIssueData' }),
)

export type DeliveryIssueData = v.InferOutput<typeof DeliveryIssueDataSchema>

export const DeliveryIssueWithDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('Issue ID'),
        v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      status: IssueStatusSchema,
      opened_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was last opened'),
      ),
      first_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was first opened'),
      ),
      last_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue last occured'),
      ),
      last_updated_by: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
      ),
      dismissed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('ISO timestamp for when the issue was dismissed'),
        ),
      ),
      auto_resolved_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      merged_with: v.optional(v.nullable(v.string())),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO timestamp for when the issue was last updated'),
      ),
      created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
      type: v.literal('delivery'),
      aggregation_keys: DeliveryIssueAggregationKeysSchema,
      reference: DeliveryIssueReferenceSchema,
      data: v.optional(DeliveryIssueDataSchema),
    }),
    v.description('Delivery issue'),
  ),
  v.metadata({ ref: 'DeliveryIssueWithData' }),
)

export type DeliveryIssueWithData = v.InferOutput<typeof DeliveryIssueWithDataSchema>

export const TransformationIssueAggregationKeysSchema = v.pipe(
  v.pipe(
    v.strictObject({
      transformation_id: v.array(v.string()),
      log_level: TransformationExecutionLogLevelSchema,
    }),
    v.description("Keys used as the aggregation keys a 'transformation' type issue"),
  ),
  v.metadata({ ref: 'TransformationIssueAggregationKeys' }),
)

export type TransformationIssueAggregationKeys = v.InferOutput<
  typeof TransformationIssueAggregationKeysSchema
>

export const TransformationIssueReferenceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      transformation_execution_id: v.string(),
      trigger_event_request_transformation_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Deprecated but still found on historical issues'),
        ),
      ),
    }),
    v.description('Reference to the event request transformation an issue is being created for.'),
  ),
  v.metadata({ ref: 'TransformationIssueReference' }),
)

export type TransformationIssueReference = v.InferOutput<typeof TransformationIssueReferenceSchema>

export const ConsoleLineSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['error', 'log', 'warn', 'info', 'debug']),
    message: v.string(),
  }),
  v.metadata({ ref: 'ConsoleLine' }),
)

export type ConsoleLine = v.InferOutput<typeof ConsoleLineSchema>

export const TransformationExecutionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    transformed_event_data_id: v.string(),
    original_event_data_id: v.string(),
    transformation_id: v.string(),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    webhook_id: v.string(),
    log_level: TransformationExecutionLogLevelSchema,
    logs: v.array(ConsoleLineSchema),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    original_event_data: v.optional(ShortEventDataSchema),
    transformed_event_data: v.optional(ShortEventDataSchema),
    issue_id: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'TransformationExecution' }),
)

export type TransformationExecution = v.InferOutput<typeof TransformationExecutionSchema>

export const TransformationIssueDataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.strictObject({
        transformation_execution: TransformationExecutionSchema,
        trigger_attempt: v.optional(EventAttemptSchema),
      }),
    ),
    v.description('Transformation issue data'),
  ),
  v.metadata({ ref: 'TransformationIssueData' }),
)

export type TransformationIssueData = v.InferOutput<typeof TransformationIssueDataSchema>

export const TransformationIssueWithDataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('Issue ID'),
        v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      status: IssueStatusSchema,
      opened_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was last opened'),
      ),
      first_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was first opened'),
      ),
      last_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue last occured'),
      ),
      last_updated_by: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
      ),
      dismissed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('ISO timestamp for when the issue was dismissed'),
        ),
      ),
      auto_resolved_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      merged_with: v.optional(v.nullable(v.string())),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO timestamp for when the issue was last updated'),
      ),
      created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
      type: v.literal('transformation'),
      aggregation_keys: TransformationIssueAggregationKeysSchema,
      reference: TransformationIssueReferenceSchema,
      data: v.optional(TransformationIssueDataSchema),
    }),
    v.description('Transformation issue'),
  ),
  v.metadata({ ref: 'TransformationIssueWithData' }),
)

export type TransformationIssueWithData = v.InferOutput<typeof TransformationIssueWithDataSchema>

export const IssueWithDataSchema = v.pipe(
  v.union([DeliveryIssueWithDataSchema, TransformationIssueWithDataSchema]),
  v.metadata({ ref: 'IssueWithData' }),
)

export type IssueWithData = v.InferOutput<typeof IssueWithDataSchema>

export const IssueWithDataPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(IssueWithDataSchema),
    }),
  ),
  v.metadata({ ref: 'IssueWithDataPaginatedResult' }),
)

export type IssueWithDataPaginatedResult = v.InferOutput<typeof IssueWithDataPaginatedResultSchema>

export const IssueCountSchema = v.pipe(
  v.strictObject({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of issues'),
      v.metadata({ examples: [5] }),
    ),
  }),
  v.metadata({ ref: 'IssueCount' }),
)

export type IssueCount = v.InferOutput<typeof IssueCountSchema>

export const DeliveryIssueSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('Issue ID'),
        v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      status: IssueStatusSchema,
      opened_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was last opened'),
      ),
      first_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was first opened'),
      ),
      last_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue last occured'),
      ),
      last_updated_by: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
      ),
      dismissed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('ISO timestamp for when the issue was dismissed'),
        ),
      ),
      auto_resolved_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      merged_with: v.optional(v.nullable(v.string())),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO timestamp for when the issue was last updated'),
      ),
      created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
      type: v.literal('delivery'),
      aggregation_keys: DeliveryIssueAggregationKeysSchema,
      reference: DeliveryIssueReferenceSchema,
    }),
    v.description('Delivery issue'),
  ),
  v.metadata({ ref: 'DeliveryIssue' }),
)

export type DeliveryIssue = v.InferOutput<typeof DeliveryIssueSchema>

export const TransformationIssueSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('Issue ID'),
        v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      status: IssueStatusSchema,
      opened_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was last opened'),
      ),
      first_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue was first opened'),
      ),
      last_seen_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO timestamp for when the issue last occured'),
      ),
      last_updated_by: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Deprecated, will always be set to null')),
      ),
      dismissed_at: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('ISO timestamp for when the issue was dismissed'),
        ),
      ),
      auto_resolved_at: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      merged_with: v.optional(v.nullable(v.string())),
      updated_at: v.pipe(
        v.string(),
        v.description('ISO timestamp for when the issue was last updated'),
      ),
      created_at: v.pipe(v.string(), v.description('ISO timestamp for when the issue was created')),
      type: v.literal('transformation'),
      aggregation_keys: TransformationIssueAggregationKeysSchema,
      reference: TransformationIssueReferenceSchema,
    }),
    v.description('Transformation issue'),
  ),
  v.metadata({ ref: 'TransformationIssue' }),
)

export type TransformationIssue = v.InferOutput<typeof TransformationIssueSchema>

export const IssueSchema = v.pipe(
  v.pipe(v.union([DeliveryIssueSchema, TransformationIssueSchema]), v.description('Issue')),
  v.metadata({ ref: 'Issue' }),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const RequestRejectionCauseSchema = v.pipe(
  v.picklist([
    'SOURCE_DISABLED',
    'NO_CONNECTION',
    'VERIFICATION_FAILED',
    'UNSUPPORTED_HTTP_METHOD',
    'UNSUPPORTED_CONTENT_TYPE',
    'UNPARSABLE_JSON',
    'PAYLOAD_TOO_LARGE',
    'INGESTION_FATAL',
    'UNKNOWN',
  ]),
  v.metadata({ ref: 'RequestRejectionCause' }),
)

export type RequestRejectionCause = v.InferOutput<typeof RequestRejectionCauseSchema>

export const RequestSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the request')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    verified: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether or not the request was verified when received'),
    ),
    original_event_data_id: v.pipe(v.nullable(v.string()), v.description('ID of the request data')),
    rejection_cause: RequestRejectionCauseSchema,
    ingest_priority: v.pipe(
      v.nullable(v.picklist(['NORMAL', 'LOW'])),
      v.description('The priority attributed to the request when received'),
    ),
    ingested_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The time the request was originally received'),
    ),
    source_id: v.pipe(v.string(), v.description('ID of the associated source')),
    events_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The count of events created from this request (CLI events not included)'),
    ),
    cli_events_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The count of CLI events created from this request'),
    ),
    ignored_count: v.nullable(v.pipe(v.number(), v.integer())),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the event was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('\tDate the event was created'),
    ),
    data: v.optional(ShortEventDataSchema),
  }),
  v.metadata({ ref: 'Request' }),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const RequestPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(RequestSchema),
    }),
  ),
  v.metadata({ ref: 'RequestPaginatedResult' }),
)

export type RequestPaginatedResult = v.InferOutput<typeof RequestPaginatedResultSchema>

export const RetryRequestSchema = v.pipe(
  v.strictObject({ request: RequestSchema, events: v.optional(v.nullable(v.array(EventSchema))) }),
  v.metadata({ ref: 'RetryRequest' }),
)

export type RetryRequest = v.InferOutput<typeof RetryRequestSchema>

export const IgnoredEventCauseSchema = v.pipe(
  v.picklist(['DISABLED', 'FILTERED', 'TRANSFORMATION_FAILED', 'CLI_DISCONNECTED']),
  v.metadata({ ref: 'IgnoredEventCause' }),
)

export type IgnoredEventCause = v.InferOutput<typeof IgnoredEventCauseSchema>

export const FilteredMetaSchema = v.pipe(
  v.array(v.picklist(['body', 'headers', 'path', 'query'])),
  v.metadata({ ref: 'FilteredMeta' }),
)

export type FilteredMeta = v.InferOutput<typeof FilteredMetaSchema>

export const TransformationFailedMetaSchema = v.pipe(
  v.strictObject({ transformation_id: v.string() }),
  v.metadata({ ref: 'TransformationFailedMeta' }),
)

export type TransformationFailedMeta = v.InferOutput<typeof TransformationFailedMetaSchema>

export const IgnoredEventSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    webhook_id: v.string(),
    cause: IgnoredEventCauseSchema,
    request_id: v.string(),
    meta: v.optional(v.nullable(v.union([FilteredMetaSchema, TransformationFailedMetaSchema]))),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({ ref: 'IgnoredEvent' }),
)

export type IgnoredEvent = v.InferOutput<typeof IgnoredEventSchema>

export const IgnoredEventPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(IgnoredEventSchema),
    }),
  ),
  v.metadata({ ref: 'IgnoredEventPaginatedResult' }),
)

export type IgnoredEventPaginatedResult = v.InferOutput<typeof IgnoredEventPaginatedResultSchema>

export const VerificationHMACConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      webhook_secret_key: v.string(),
      algorithm: HMACAlgorithmsSchema,
      header_key: v.string(),
      encoding: v.picklist(['base64', 'base64url', 'hex']),
    }),
    v.description(
      'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationHMACConfigs' }),
)

export type VerificationHMACConfigs = v.InferOutput<typeof VerificationHMACConfigsSchema>

export const VerificationHMACSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['hmac', 'HMAC']),
    configs: v.optional(VerificationHMACConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationHMAC' }),
)

export type VerificationHMAC = v.InferOutput<typeof VerificationHMACSchema>

export const VerificationBasicAuthConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ username: v.string(), password: v.string() }),
    v.description(
      'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationBasicAuthConfigs' }),
)

export type VerificationBasicAuthConfigs = v.InferOutput<typeof VerificationBasicAuthConfigsSchema>

export const VerificationBasicAuthSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['basic_auth', 'BASIC_AUTH']),
    configs: v.optional(VerificationBasicAuthConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationBasicAuth' }),
)

export type VerificationBasicAuth = v.InferOutput<typeof VerificationBasicAuthSchema>

export const VerificationAPIKeyConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ header_key: v.string(), api_key: v.string() }),
    v.description(
      'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationAPIKeyConfigs' }),
)

export type VerificationAPIKeyConfigs = v.InferOutput<typeof VerificationAPIKeyConfigsSchema>

export const VerificationAPIKeySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['api_key', 'API_KEY']),
    configs: v.optional(VerificationAPIKeyConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationAPIKey' }),
)

export type VerificationAPIKey = v.InferOutput<typeof VerificationAPIKeySchema>

export const VerificationBridgeConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ public_key: v.string() }),
    v.description(
      'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationBridgeConfigs' }),
)

export type VerificationBridgeConfigs = v.InferOutput<typeof VerificationBridgeConfigsSchema>

export const VerificationBridgeSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['bridge', 'BRIDGE']),
    configs: v.optional(VerificationBridgeConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationBridge' }),
)

export type VerificationBridge = v.InferOutput<typeof VerificationBridgeSchema>

export const VerificationCloudSignalConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ api_key: v.string() }),
    v.description(
      'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationCloudSignalConfigs' }),
)

export type VerificationCloudSignalConfigs = v.InferOutput<
  typeof VerificationCloudSignalConfigsSchema
>

export const VerificationCloudSignalSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['cloudsignal', 'CLOUDSIGNAL']),
    configs: v.optional(VerificationCloudSignalConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationCloudSignal' }),
)

export type VerificationCloudSignal = v.InferOutput<typeof VerificationCloudSignalSchema>

export const VerificationCourierConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationCourierConfigs' }),
)

export type VerificationCourierConfigs = v.InferOutput<typeof VerificationCourierConfigsSchema>

export const VerificationCourierSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['courier', 'COURIER']),
    configs: v.optional(VerificationCourierConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationCourier' }),
)

export type VerificationCourier = v.InferOutput<typeof VerificationCourierSchema>

export const VerificationFrontAppConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationFrontAppConfigs' }),
)

export type VerificationFrontAppConfigs = v.InferOutput<typeof VerificationFrontAppConfigsSchema>

export const VerificationFrontAppSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['frontapp', 'FRONTAPP']),
    configs: v.optional(VerificationFrontAppConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationFrontApp' }),
)

export type VerificationFrontApp = v.InferOutput<typeof VerificationFrontAppSchema>

export const VerificationTwitterConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ api_key: v.string() }),
    v.description(
      'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTwitterConfigs' }),
)

export type VerificationTwitterConfigs = v.InferOutput<typeof VerificationTwitterConfigsSchema>

export const VerificationTwitterSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['twitter', 'TWITTER']),
    configs: v.optional(VerificationTwitterConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTwitter' }),
)

export type VerificationTwitter = v.InferOutput<typeof VerificationTwitterSchema>

export const VerificationStripeConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationStripeConfigs' }),
)

export type VerificationStripeConfigs = v.InferOutput<typeof VerificationStripeConfigsSchema>

export const VerificationStripeSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['stripe', 'STRIPE']),
    configs: v.optional(VerificationStripeConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationStripe' }),
)

export type VerificationStripe = v.InferOutput<typeof VerificationStripeSchema>

export const VerificationRechargeConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationRechargeConfigs' }),
)

export type VerificationRechargeConfigs = v.InferOutput<typeof VerificationRechargeConfigsSchema>

export const VerificationRechargeSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['recharge', 'RECHARGE']),
    configs: v.optional(VerificationRechargeConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationRecharge' }),
)

export type VerificationRecharge = v.InferOutput<typeof VerificationRechargeSchema>

export const VerificationTwilioConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTwilioConfigs' }),
)

export type VerificationTwilioConfigs = v.InferOutput<typeof VerificationTwilioConfigsSchema>

export const VerificationTwilioSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['twilio', 'TWILIO']),
    configs: v.optional(VerificationTwilioConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTwilio' }),
)

export type VerificationTwilio = v.InferOutput<typeof VerificationTwilioSchema>

export const VerificationGitHubConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationGitHubConfigs' }),
)

export type VerificationGitHubConfigs = v.InferOutput<typeof VerificationGitHubConfigsSchema>

export const VerificationGitHubSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['github', 'GITHUB']),
    configs: v.optional(VerificationGitHubConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationGitHub' }),
)

export type VerificationGitHub = v.InferOutput<typeof VerificationGitHubSchema>

export const VerificationShopifyConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationShopifyConfigs' }),
)

export type VerificationShopifyConfigs = v.InferOutput<typeof VerificationShopifyConfigsSchema>

export const VerificationShopifySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['shopify', 'SHOPIFY']),
    configs: v.optional(VerificationShopifyConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationShopify' }),
)

export type VerificationShopify = v.InferOutput<typeof VerificationShopifySchema>

export const VerificationPostmarkConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ username: v.string(), password: v.string() }),
    v.description(
      'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPostmarkConfigs' }),
)

export type VerificationPostmarkConfigs = v.InferOutput<typeof VerificationPostmarkConfigsSchema>

export const VerificationPostmarkSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['postmark', 'POSTMARK']),
    configs: v.optional(VerificationPostmarkConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPostmark' }),
)

export type VerificationPostmark = v.InferOutput<typeof VerificationPostmarkSchema>

export const VerificationTypeformConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTypeformConfigs' }),
)

export type VerificationTypeformConfigs = v.InferOutput<typeof VerificationTypeformConfigsSchema>

export const VerificationTypeformSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['typeform', 'TYPEFORM']),
    configs: v.optional(VerificationTypeformConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTypeform' }),
)

export type VerificationTypeform = v.InferOutput<typeof VerificationTypeformSchema>

export const VerificationXeroConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationXeroConfigs' }),
)

export type VerificationXeroConfigs = v.InferOutput<typeof VerificationXeroConfigsSchema>

export const VerificationXeroSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['xero', 'XERO']),
    configs: v.optional(VerificationXeroConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationXero' }),
)

export type VerificationXero = v.InferOutput<typeof VerificationXeroSchema>

export const VerificationSvixConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSvixConfigs' }),
)

export type VerificationSvixConfigs = v.InferOutput<typeof VerificationSvixConfigsSchema>

export const VerificationSvixSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['svix', 'SVIX']),
    configs: v.optional(VerificationSvixConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSvix' }),
)

export type VerificationSvix = v.InferOutput<typeof VerificationSvixSchema>

export const VerificationZoomConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationZoomConfigs' }),
)

export type VerificationZoomConfigs = v.InferOutput<typeof VerificationZoomConfigsSchema>

export const VerificationZoomSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['zoom', 'ZOOM']),
    configs: v.optional(VerificationZoomConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationZoom' }),
)

export type VerificationZoom = v.InferOutput<typeof VerificationZoomSchema>

export const VerificationAkeneoConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationAkeneoConfigs' }),
)

export type VerificationAkeneoConfigs = v.InferOutput<typeof VerificationAkeneoConfigsSchema>

export const VerificationAkeneoSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['akeneo', 'AKENEO']),
    configs: v.optional(VerificationAkeneoConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationAkeneo' }),
)

export type VerificationAkeneo = v.InferOutput<typeof VerificationAkeneoSchema>

export const VerificationAdyenConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationAdyenConfigs' }),
)

export type VerificationAdyenConfigs = v.InferOutput<typeof VerificationAdyenConfigsSchema>

export const VerificationAdyenSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['adyen', 'ADYEN']),
    configs: v.optional(VerificationAdyenConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationAdyen' }),
)

export type VerificationAdyen = v.InferOutput<typeof VerificationAdyenSchema>

export const VerificationGitLabConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ api_key: v.string() }),
    v.description(
      'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationGitLabConfigs' }),
)

export type VerificationGitLabConfigs = v.InferOutput<typeof VerificationGitLabConfigsSchema>

export const VerificationGitLabSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['gitlab', 'GITLAB']),
    configs: v.optional(VerificationGitLabConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationGitLab' }),
)

export type VerificationGitLab = v.InferOutput<typeof VerificationGitLabSchema>

export const VerificationPropertyFinderConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPropertyFinderConfigs' }),
)

export type VerificationPropertyFinderConfigs = v.InferOutput<
  typeof VerificationPropertyFinderConfigsSchema
>

export const VerificationPropertyFinderSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['property-finder', 'PROPERTY-FINDER']),
    configs: v.optional(VerificationPropertyFinderConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPropertyFinder' }),
)

export type VerificationPropertyFinder = v.InferOutput<typeof VerificationPropertyFinderSchema>

export const VerificationWooCommerceConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationWooCommerceConfigs' }),
)

export type VerificationWooCommerceConfigs = v.InferOutput<
  typeof VerificationWooCommerceConfigsSchema
>

export const VerificationWooCommerceSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['woocommerce', 'WOOCOMMERCE']),
    configs: v.optional(VerificationWooCommerceConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationWooCommerce' }),
)

export type VerificationWooCommerce = v.InferOutput<typeof VerificationWooCommerceSchema>

export const VerificationOuraConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationOuraConfigs' }),
)

export type VerificationOuraConfigs = v.InferOutput<typeof VerificationOuraConfigsSchema>

export const VerificationOuraSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['oura', 'OURA']),
    configs: v.optional(VerificationOuraConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationOura' }),
)

export type VerificationOura = v.InferOutput<typeof VerificationOuraSchema>

export const VerificationCommercelayerConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationCommercelayerConfigs' }),
)

export type VerificationCommercelayerConfigs = v.InferOutput<
  typeof VerificationCommercelayerConfigsSchema
>

export const VerificationCommercelayerSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['commercelayer', 'COMMERCELAYER']),
    configs: v.optional(VerificationCommercelayerConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationCommercelayer' }),
)

export type VerificationCommercelayer = v.InferOutput<typeof VerificationCommercelayerSchema>

export const VerificationHubspotConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationHubspotConfigs' }),
)

export type VerificationHubspotConfigs = v.InferOutput<typeof VerificationHubspotConfigsSchema>

export const VerificationHubspotSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['hubspot', 'HUBSPOT']),
    configs: v.optional(VerificationHubspotConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationHubspot' }),
)

export type VerificationHubspot = v.InferOutput<typeof VerificationHubspotSchema>

export const VerificationMailgunConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationMailgunConfigs' }),
)

export type VerificationMailgunConfigs = v.InferOutput<typeof VerificationMailgunConfigsSchema>

export const VerificationMailgunSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['mailgun', 'MAILGUN']),
    configs: v.optional(VerificationMailgunConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationMailgun' }),
)

export type VerificationMailgun = v.InferOutput<typeof VerificationMailgunSchema>

export const VerificationPersonaConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPersonaConfigs' }),
)

export type VerificationPersonaConfigs = v.InferOutput<typeof VerificationPersonaConfigsSchema>

export const VerificationPersonaSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['persona', 'PERSONA']),
    configs: v.optional(VerificationPersonaConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPersona' }),
)

export type VerificationPersona = v.InferOutput<typeof VerificationPersonaSchema>

export const VerificationPipedriveConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ username: v.string(), password: v.string() }),
    v.description(
      'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPipedriveConfigs' }),
)

export type VerificationPipedriveConfigs = v.InferOutput<typeof VerificationPipedriveConfigsSchema>

export const VerificationPipedriveSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['pipedrive', 'PIPEDRIVE']),
    configs: v.optional(VerificationPipedriveConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPipedrive' }),
)

export type VerificationPipedrive = v.InferOutput<typeof VerificationPipedriveSchema>

export const VerificationSendGridConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSendGridConfigs' }),
)

export type VerificationSendGridConfigs = v.InferOutput<typeof VerificationSendGridConfigsSchema>

export const VerificationSendGridSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['sendgrid', 'SENDGRID']),
    configs: v.optional(VerificationSendGridConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSendGrid' }),
)

export type VerificationSendGrid = v.InferOutput<typeof VerificationSendGridSchema>

export const VerificationWorkOSConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationWorkOSConfigs' }),
)

export type VerificationWorkOSConfigs = v.InferOutput<typeof VerificationWorkOSConfigsSchema>

export const VerificationWorkOSSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['workos', 'WORKOS']),
    configs: v.optional(VerificationWorkOSConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationWorkOS' }),
)

export type VerificationWorkOS = v.InferOutput<typeof VerificationWorkOSSchema>

export const VerificationSyncteraConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSyncteraConfigs' }),
)

export type VerificationSyncteraConfigs = v.InferOutput<typeof VerificationSyncteraConfigsSchema>

export const VerificationSyncteraSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['synctera', 'SYNCTERA']),
    configs: v.optional(VerificationSyncteraConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSynctera' }),
)

export type VerificationSynctera = v.InferOutput<typeof VerificationSyncteraSchema>

export const VerificationAWSSNSConfigsSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description(
      'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationAWSSNSConfigs' }),
)

export type VerificationAWSSNSConfigs = v.InferOutput<typeof VerificationAWSSNSConfigsSchema>

export const VerificationAWSSNSSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['aws_sns', 'AWS_SNS']),
    configs: v.optional(VerificationAWSSNSConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationAWSSNS' }),
)

export type VerificationAWSSNS = v.InferOutput<typeof VerificationAWSSNSSchema>

export const Verification3dEyeConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'Verification3dEyeConfigs' }),
)

export type Verification3dEyeConfigs = v.InferOutput<typeof Verification3dEyeConfigsSchema>

export const Verification3dEyeSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['three_d_eye', 'THREE_D_EYE']),
    configs: v.optional(Verification3dEyeConfigsSchema),
  }),
  v.metadata({ ref: 'Verification3dEye' }),
)

export type Verification3dEye = v.InferOutput<typeof Verification3dEyeSchema>

export const VerificationTwitchConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTwitchConfigs' }),
)

export type VerificationTwitchConfigs = v.InferOutput<typeof VerificationTwitchConfigsSchema>

export const VerificationTwitchSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['twitch', 'TWITCH']),
    configs: v.optional(VerificationTwitchConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTwitch' }),
)

export type VerificationTwitch = v.InferOutput<typeof VerificationTwitchSchema>

export const VerificationEnodeConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationEnodeConfigs' }),
)

export type VerificationEnodeConfigs = v.InferOutput<typeof VerificationEnodeConfigsSchema>

export const VerificationEnodeSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['enode', 'ENODE']),
    configs: v.optional(VerificationEnodeConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationEnode' }),
)

export type VerificationEnode = v.InferOutput<typeof VerificationEnodeSchema>

export const VerificationFavroConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationFavroConfigs' }),
)

export type VerificationFavroConfigs = v.InferOutput<typeof VerificationFavroConfigsSchema>

export const VerificationFavroSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['favro', 'FAVRO']),
    configs: v.optional(VerificationFavroConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationFavro' }),
)

export type VerificationFavro = v.InferOutput<typeof VerificationFavroSchema>

export const VerificationLinearConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationLinearConfigs' }),
)

export type VerificationLinearConfigs = v.InferOutput<typeof VerificationLinearConfigsSchema>

export const VerificationLinearSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['linear', 'LINEAR']),
    configs: v.optional(VerificationLinearConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationLinear' }),
)

export type VerificationLinear = v.InferOutput<typeof VerificationLinearSchema>

export const VerificationShoplineConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationShoplineConfigs' }),
)

export type VerificationShoplineConfigs = v.InferOutput<typeof VerificationShoplineConfigsSchema>

export const VerificationShoplineSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['shopline', 'SHOPLINE']),
    configs: v.optional(VerificationShoplineConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationShopline' }),
)

export type VerificationShopline = v.InferOutput<typeof VerificationShoplineSchema>

export const VerificationWixConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationWixConfigs' }),
)

export type VerificationWixConfigs = v.InferOutput<typeof VerificationWixConfigsSchema>

export const VerificationWixSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['wix', 'WIX']),
    configs: v.optional(VerificationWixConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationWix' }),
)

export type VerificationWix = v.InferOutput<typeof VerificationWixSchema>

export const VerificationNMIPaymentGatewayConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationNMIPaymentGatewayConfigs' }),
)

export type VerificationNMIPaymentGatewayConfigs = v.InferOutput<
  typeof VerificationNMIPaymentGatewayConfigsSchema
>

export const VerificationNMIPaymentGatewaySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['nmi', 'NMI']),
    configs: v.optional(VerificationNMIPaymentGatewayConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationNMIPaymentGateway' }),
)

export type VerificationNMIPaymentGateway = v.InferOutput<
  typeof VerificationNMIPaymentGatewaySchema
>

export const VerificationOrbConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationOrbConfigs' }),
)

export type VerificationOrbConfigs = v.InferOutput<typeof VerificationOrbConfigsSchema>

export const VerificationOrbSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['orb', 'ORB']),
    configs: v.optional(VerificationOrbConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationOrb' }),
)

export type VerificationOrb = v.InferOutput<typeof VerificationOrbSchema>

export const VerificationPylonConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPylonConfigs' }),
)

export type VerificationPylonConfigs = v.InferOutput<typeof VerificationPylonConfigsSchema>

export const VerificationPylonSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['pylon', 'PYLON']),
    configs: v.optional(VerificationPylonConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPylon' }),
)

export type VerificationPylon = v.InferOutput<typeof VerificationPylonSchema>

export const VerificationRepayConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationRepayConfigs' }),
)

export type VerificationRepayConfigs = v.InferOutput<typeof VerificationRepayConfigsSchema>

export const VerificationRepaySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['repay', 'REPAY']),
    configs: v.optional(VerificationRepayConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationRepay' }),
)

export type VerificationRepay = v.InferOutput<typeof VerificationRepaySchema>

export const VerificationSquareConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSquareConfigs' }),
)

export type VerificationSquareConfigs = v.InferOutput<typeof VerificationSquareConfigsSchema>

export const VerificationSquareSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['square', 'SQUARE']),
    configs: v.optional(VerificationSquareConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSquare' }),
)

export type VerificationSquare = v.InferOutput<typeof VerificationSquareSchema>

export const VerificationSolidGateConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSolidGateConfigs' }),
)

export type VerificationSolidGateConfigs = v.InferOutput<typeof VerificationSolidGateConfigsSchema>

export const VerificationSolidGateSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['solidgate', 'SOLIDGATE']),
    configs: v.optional(VerificationSolidGateConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSolidGate' }),
)

export type VerificationSolidGate = v.InferOutput<typeof VerificationSolidGateSchema>

export const VerificationTrelloConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTrelloConfigs' }),
)

export type VerificationTrelloConfigs = v.InferOutput<typeof VerificationTrelloConfigsSchema>

export const VerificationTrelloSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['trello', 'TRELLO']),
    configs: v.optional(VerificationTrelloConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTrello' }),
)

export type VerificationTrello = v.InferOutput<typeof VerificationTrelloSchema>

export const VerificationSanityConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSanityConfigs' }),
)

export type VerificationSanityConfigs = v.InferOutput<typeof VerificationSanityConfigsSchema>

export const VerificationSanitySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['sanity', 'SANITY']),
    configs: v.optional(VerificationSanityConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSanity' }),
)

export type VerificationSanity = v.InferOutput<typeof VerificationSanitySchema>

export const VerificationEbayConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      environment: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      dev_id: v.string(),
      verification_token: v.string(),
    }),
    v.description(
      'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationEbayConfigs' }),
)

export type VerificationEbayConfigs = v.InferOutput<typeof VerificationEbayConfigsSchema>

export const VerificationEbaySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['ebay', 'EBAY']),
    configs: v.optional(VerificationEbayConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationEbay' }),
)

export type VerificationEbay = v.InferOutput<typeof VerificationEbaySchema>

export const VerificationTelnyxConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ public_key: v.string() }),
    v.description(
      'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTelnyxConfigs' }),
)

export type VerificationTelnyxConfigs = v.InferOutput<typeof VerificationTelnyxConfigsSchema>

export const VerificationTelnyxSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['telnyx', 'TELNYX']),
    configs: v.optional(VerificationTelnyxConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTelnyx' }),
)

export type VerificationTelnyx = v.InferOutput<typeof VerificationTelnyxSchema>

export const VerificationDiscordConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ public_key: v.string() }),
    v.description(
      'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationDiscordConfigs' }),
)

export type VerificationDiscordConfigs = v.InferOutput<typeof VerificationDiscordConfigsSchema>

export const VerificationDiscordSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['discord', 'DISCORD']),
    configs: v.optional(VerificationDiscordConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationDiscord' }),
)

export type VerificationDiscord = v.InferOutput<typeof VerificationDiscordSchema>

export const VerificationTokenIOConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ public_key: v.string() }),
    v.description(
      'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTokenIOConfigs' }),
)

export type VerificationTokenIOConfigs = v.InferOutput<typeof VerificationTokenIOConfigsSchema>

export const VerificationTokenIOSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['tokenio', 'TOKENIO']),
    configs: v.optional(VerificationTokenIOConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTokenIO' }),
)

export type VerificationTokenIO = v.InferOutput<typeof VerificationTokenIOSchema>

export const VerificationFiservConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationFiservConfigs' }),
)

export type VerificationFiservConfigs = v.InferOutput<typeof VerificationFiservConfigsSchema>

export const VerificationFiservSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['fiserv', 'FISERV']),
    configs: v.optional(VerificationFiservConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationFiserv' }),
)

export type VerificationFiserv = v.InferOutput<typeof VerificationFiservSchema>

export const VerificationBondsmithConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationBondsmithConfigs' }),
)

export type VerificationBondsmithConfigs = v.InferOutput<typeof VerificationBondsmithConfigsSchema>

export const VerificationBondsmithSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['bondsmith', 'BONDSMITH']),
    configs: v.optional(VerificationBondsmithConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationBondsmith' }),
)

export type VerificationBondsmith = v.InferOutput<typeof VerificationBondsmithSchema>

export const VerificationVercelLogDrainsConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      webhook_secret_key: v.optional(v.nullable(v.string())),
      vercel_log_drains_secret: v.string(),
    }),
    v.description(
      'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationVercelLogDrainsConfigs' }),
)

export type VerificationVercelLogDrainsConfigs = v.InferOutput<
  typeof VerificationVercelLogDrainsConfigsSchema
>

export const VerificationVercelLogDrainsSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['vercel_log_drains', 'VERCEL_LOG_DRAINS']),
    configs: v.optional(VerificationVercelLogDrainsConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationVercelLogDrains' }),
)

export type VerificationVercelLogDrains = v.InferOutput<typeof VerificationVercelLogDrainsSchema>

export const VerificationVercelConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationVercelConfigs' }),
)

export type VerificationVercelConfigs = v.InferOutput<typeof VerificationVercelConfigsSchema>

export const VerificationVercelSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['vercel', 'VERCEL']),
    configs: v.optional(VerificationVercelConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationVercel' }),
)

export type VerificationVercel = v.InferOutput<typeof VerificationVercelSchema>

export const VerificationTebexConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTebexConfigs' }),
)

export type VerificationTebexConfigs = v.InferOutput<typeof VerificationTebexConfigsSchema>

export const VerificationTebexSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['tebex', 'TEBEX']),
    configs: v.optional(VerificationTebexConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTebex' }),
)

export type VerificationTebex = v.InferOutput<typeof VerificationTebexSchema>

export const VerificationSlackConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationSlackConfigs' }),
)

export type VerificationSlackConfigs = v.InferOutput<typeof VerificationSlackConfigsSchema>

export const VerificationSlackSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['slack', 'SLACK']),
    configs: v.optional(VerificationSlackConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationSlack' }),
)

export type VerificationSlack = v.InferOutput<typeof VerificationSlackSchema>

export const VerificationRazorpayConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationRazorpayConfigs' }),
)

export type VerificationRazorpayConfigs = v.InferOutput<typeof VerificationRazorpayConfigsSchema>

export const VerificationRazorpaySchema = v.pipe(
  v.strictObject({
    type: v.picklist(['razorpay', 'RAZORPAY']),
    configs: v.optional(VerificationRazorpayConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationRazorpay' }),
)

export type VerificationRazorpay = v.InferOutput<typeof VerificationRazorpaySchema>

export const VerificationMailchimpConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationMailchimpConfigs' }),
)

export type VerificationMailchimpConfigs = v.InferOutput<typeof VerificationMailchimpConfigsSchema>

export const VerificationMailchimpSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['mailchimp', 'MAILCHIMP']),
    configs: v.optional(VerificationMailchimpConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationMailchimp' }),
)

export type VerificationMailchimp = v.InferOutput<typeof VerificationMailchimpSchema>

export const VerificationPaddleConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPaddleConfigs' }),
)

export type VerificationPaddleConfigs = v.InferOutput<typeof VerificationPaddleConfigsSchema>

export const VerificationPaddleSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['paddle', 'PADDLE']),
    configs: v.optional(VerificationPaddleConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPaddle' }),
)

export type VerificationPaddle = v.InferOutput<typeof VerificationPaddleSchema>

export const VerificationPaypalConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_id: v.string() }),
    v.description(
      'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPaypalConfigs' }),
)

export type VerificationPaypalConfigs = v.InferOutput<typeof VerificationPaypalConfigsSchema>

export const VerificationPaypalSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['paypal', 'PAYPAL']),
    configs: v.optional(VerificationPaypalConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPaypal' }),
)

export type VerificationPaypal = v.InferOutput<typeof VerificationPaypalSchema>

export const VerificationTreezorConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationTreezorConfigs' }),
)

export type VerificationTreezorConfigs = v.InferOutput<typeof VerificationTreezorConfigsSchema>

export const VerificationTreezorSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['treezor', 'TREEZOR']),
    configs: v.optional(VerificationTreezorConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationTreezor' }),
)

export type VerificationTreezor = v.InferOutput<typeof VerificationTreezorSchema>

export const VerificationPraxisConfigsSchema = v.pipe(
  v.pipe(
    v.strictObject({ webhook_secret_key: v.string() }),
    v.description(
      'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
    ),
  ),
  v.metadata({ ref: 'VerificationPraxisConfigs' }),
)

export type VerificationPraxisConfigs = v.InferOutput<typeof VerificationPraxisConfigsSchema>

export const VerificationPraxisSchema = v.pipe(
  v.strictObject({
    type: v.picklist(['praxis', 'PRAXIS']),
    configs: v.optional(VerificationPraxisConfigsSchema),
  }),
  v.metadata({ ref: 'VerificationPraxis' }),
)

export type VerificationPraxis = v.InferOutput<typeof VerificationPraxisSchema>

export const VerificationConfigSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.union([
        VerificationHMACSchema,
        VerificationBasicAuthSchema,
        VerificationAPIKeySchema,
        VerificationBridgeSchema,
        VerificationCloudSignalSchema,
        VerificationCourierSchema,
        VerificationFrontAppSchema,
        VerificationTwitterSchema,
        VerificationStripeSchema,
        VerificationRechargeSchema,
        VerificationTwilioSchema,
        VerificationGitHubSchema,
        VerificationShopifySchema,
        VerificationPostmarkSchema,
        VerificationTypeformSchema,
        VerificationXeroSchema,
        VerificationSvixSchema,
        VerificationZoomSchema,
        VerificationAkeneoSchema,
        VerificationAdyenSchema,
        VerificationGitLabSchema,
        VerificationPropertyFinderSchema,
        VerificationWooCommerceSchema,
        VerificationOuraSchema,
        VerificationCommercelayerSchema,
        VerificationHubspotSchema,
        VerificationMailgunSchema,
        VerificationPersonaSchema,
        VerificationPipedriveSchema,
        VerificationSendGridSchema,
        VerificationWorkOSSchema,
        VerificationSyncteraSchema,
        VerificationAWSSNSSchema,
        Verification3dEyeSchema,
        VerificationTwitchSchema,
        VerificationEnodeSchema,
        VerificationFavroSchema,
        VerificationLinearSchema,
        VerificationShoplineSchema,
        VerificationWixSchema,
        VerificationNMIPaymentGatewaySchema,
        VerificationOrbSchema,
        VerificationPylonSchema,
        VerificationRepaySchema,
        VerificationSquareSchema,
        VerificationSolidGateSchema,
        VerificationTrelloSchema,
        VerificationSanitySchema,
        VerificationEbaySchema,
        VerificationTelnyxSchema,
        VerificationDiscordSchema,
        VerificationTokenIOSchema,
        VerificationFiservSchema,
        VerificationBondsmithSchema,
        VerificationVercelLogDrainsSchema,
        VerificationVercelSchema,
        VerificationTebexSchema,
        VerificationSlackSchema,
        VerificationRazorpaySchema,
        VerificationMailchimpSchema,
        VerificationPaddleSchema,
        VerificationPaypalSchema,
        VerificationTreezorSchema,
        VerificationPraxisSchema,
      ]),
    ),
    v.description('The verification configs for the specified verification type'),
  ),
  v.metadata({ ref: 'VerificationConfig' }),
)

export type VerificationConfig = v.InferOutput<typeof VerificationConfigSchema>

export const SourceAllowedHTTPMethodSchema = v.pipe(
  v.pipe(
    v.nullable(v.array(v.picklist(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']))),
    v.description('List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.'),
  ),
  v.metadata({ ref: 'SourceAllowedHTTPMethod' }),
)

export type SourceAllowedHTTPMethod = v.InferOutput<typeof SourceAllowedHTTPMethodSchema>

export const SourceCustomResponseContentTypeSchema = v.pipe(
  v.pipe(v.picklist(['json', 'text', 'xml']), v.description('Content type of the custom response')),
  v.metadata({ ref: 'SourceCustomResponseContentType' }),
)

export type SourceCustomResponseContentType = v.InferOutput<
  typeof SourceCustomResponseContentTypeSchema
>

export const SourceCustomResponseSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.strictObject({
        content_type: SourceCustomResponseContentTypeSchema,
        body: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Body of the custom response'),
        ),
      }),
    ),
    v.description('Custom response object'),
  ),
  v.metadata({ ref: 'SourceCustomResponse' }),
)

export type SourceCustomResponse = v.InferOutput<typeof SourceCustomResponseSchema>

export const SourceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.string(), v.description('ID of the source')),
      name: v.pipe(v.string(), v.description('Name for the source')),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Description of the source')),
      ),
      team_id: v.pipe(v.string(), v.description('ID of the project')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("A unique URL that must be supplied to your webhook's provider"),
      ),
      verification: v.optional(VerificationConfigSchema),
      allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
      custom_response: v.optional(SourceCustomResponseSchema),
      disabled_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Date the source was disabled'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the source was last updated'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the source was created'),
      ),
    }),
    v.description('Associated [Source](#source-object) object'),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const SourcePaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(SourceSchema),
    }),
  ),
  v.metadata({ ref: 'SourcePaginatedResult' }),
)

export type SourcePaginatedResult = v.InferOutput<typeof SourcePaginatedResultSchema>

export const TopicsValueSchema = v.pipe(
  v.pipe(
    v.picklist(['issue.opened', 'issue.updated', 'deprecated.attempt-failed', 'event.successful']),
    v.description('Supported topics'),
  ),
  v.metadata({ ref: 'TopicsValue' }),
)

export type TopicsValue = v.InferOutput<typeof TopicsValueSchema>

export const ToggleWebhookNotificationsSchema = v.pipe(
  v.strictObject({
    enabled: v.boolean(),
    topics: v.optional(v.nullable(v.array(TopicsValueSchema))),
    source_id: v.string(),
  }),
  v.metadata({ ref: 'ToggleWebhookNotifications' }),
)

export type ToggleWebhookNotifications = v.InferOutput<typeof ToggleWebhookNotificationsSchema>

export const AddCustomHostnameSchema = v.pipe(
  v.strictObject({
    hostname: v.pipe(v.string(), v.description('The custom hostname to attach to the project')),
  }),
  v.metadata({ ref: 'AddCustomHostname' }),
)

export type AddCustomHostname = v.InferOutput<typeof AddCustomHostnameSchema>

export const DeleteCustomDomainSchemaSchema = v.pipe(
  v.strictObject({ id: v.pipe(v.string(), v.description('The custom hostname ID')) }),
  v.metadata({ ref: 'DeleteCustomDomainSchema' }),
)

export type DeleteCustomDomainSchema = v.InferOutput<typeof DeleteCustomDomainSchemaSchema>

export const ListCustomDomainSchemaSchema = v.pipe(
  v.array(
    v.partial(
      v.strictObject({
        id: v.string(),
        hostname: v.string(),
        status: v.string(),
        ssl: v.partial(
          v.strictObject({
            id: v.string(),
            type: v.string(),
            method: v.string(),
            status: v.string(),
            txt_name: v.string(),
            txt_value: v.string(),
            validation_records: v.array(
              v.partial(
                v.strictObject({ status: v.string(), txt_name: v.string(), txt_value: v.string() }),
              ),
            ),
            dcv_delegation_records: v.array(
              v.partial(v.strictObject({ cname: v.string(), cname_target: v.string() })),
            ),
            settings: v.partial(v.strictObject({ min_tls_version: v.string() })),
            bundle_method: v.string(),
            wildcard: v.boolean(),
            certificate_authority: v.string(),
          }),
        ),
        verification_errors: v.array(v.string()),
        ownership_verification: v.partial(
          v.strictObject({ type: v.string(), name: v.string(), value: v.string() }),
        ),
        created_at: v.string(),
      }),
    ),
  ),
  v.metadata({ ref: 'ListCustomDomainSchema' }),
)

export type ListCustomDomainSchema = v.InferOutput<typeof ListCustomDomainSchemaSchema>

export const TransformationSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the transformation')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    name: v.pipe(v.string(), v.description('A unique, human-friendly name for the transformation')),
    code: v.pipe(v.string(), v.description('JavaScript code to be executed')),
    encrypted_env: v.optional(v.nullable(v.string())),
    iv: v.optional(v.nullable(v.string())),
    env: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.partial(v.looseObject({})),
            v.check((input) =>
              Object.values(input).every((value) => v.safeParse(v.string(), value).success),
            ),
          ),
        ),
        v.description('Key-value environment variables to be passed to the transformation'),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the transformation was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the transformation was created'),
    ),
  }),
  v.metadata({ ref: 'Transformation' }),
)

export type Transformation = v.InferOutput<typeof TransformationSchema>

export const TransformationPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(TransformationSchema),
    }),
  ),
  v.metadata({ ref: 'TransformationPaginatedResult' }),
)

export type TransformationPaginatedResult = v.InferOutput<
  typeof TransformationPaginatedResultSchema
>

export const TransformationExecutorOutputSchema = v.pipe(
  v.strictObject({
    request_id: v.optional(v.nullable(v.string())),
    transformation_id: v.optional(v.nullable(v.string())),
    execution_id: v.optional(v.nullable(v.string())),
    log_level: TransformationExecutionLogLevelSchema,
    request: v.optional(
      v.nullable(
        v.strictObject({
          headers: v.optional(
            v.nullable(
              v.union([
                v.string(),
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every(
                      (value) => v.safeParse(v.nullable(v.any()), value).success,
                    ),
                  ),
                ),
              ]),
            ),
          ),
          path: v.string(),
          query: v.optional(
            v.nullable(v.union([v.nullable(v.partial(v.strictObject({}))), v.string()])),
          ),
          parsed_query: v.optional(
            v.nullable(v.union([v.nullable(v.string()), v.partial(v.strictObject({}))])),
          ),
          body: v.optional(
            v.nullable(v.union([v.nullable(v.string()), v.partial(v.strictObject({}))])),
          ),
        }),
      ),
    ),
    console: v.optional(v.nullable(v.array(ConsoleLineSchema))),
  }),
  v.metadata({ ref: 'TransformationExecutorOutput' }),
)

export type TransformationExecutorOutput = v.InferOutput<typeof TransformationExecutorOutputSchema>

export const TransformationExecutionPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(TransformationExecutionSchema),
    }),
  ),
  v.metadata({ ref: 'TransformationExecutionPaginatedResult' }),
)

export type TransformationExecutionPaginatedResult = v.InferOutput<
  typeof TransformationExecutionPaginatedResultSchema
>

export const RetryStrategySchema = v.pipe(
  v.pipe(
    v.picklist(['linear', 'exponential']),
    v.description('Algorithm to use when calculating delay between retries'),
  ),
  v.metadata({ ref: 'RetryStrategy' }),
)

export type RetryStrategy = v.InferOutput<typeof RetryStrategySchema>

export const RetryRuleSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('retry'), v.description('A retry rule must be of type `retry`')),
    strategy: RetryStrategySchema,
    interval: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Time in MS between each retry'),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Maximum number of retries to attempt'),
      ),
    ),
    response_status_codes: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^(?:([2-5]\d{2})-([2-5]\d{2})|([><=]{1,2})([2-5]\d{2})|!?([2-5]\d{2}))$/),
              ),
            ),
            v.minLength(1),
            v.maxLength(10),
          ),
        ),
        v.description(
          'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'RetryRule' }),
)

export type RetryRule = v.InferOutput<typeof RetryRuleSchema>

export const FilterRulePropertySchema = v.pipe(
  v.pipe(
    v.nullable(
      v.union([
        v.nullable(v.string()),
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.nullable(v.boolean()),
        v.nullable(v.partial(v.looseObject({}))),
      ]),
    ),
    v.description('JSON using our filter syntax to filter on request headers'),
  ),
  v.metadata({ ref: 'FilterRuleProperty' }),
)

export type FilterRuleProperty = v.InferOutput<typeof FilterRulePropertySchema>

export const FilterRuleSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('filter'), v.description('A filter rule must be of type `filter`')),
    headers: v.optional(FilterRulePropertySchema),
    body: v.optional(FilterRulePropertySchema),
    query: v.optional(FilterRulePropertySchema),
    path: v.optional(FilterRulePropertySchema),
  }),
  v.metadata({ ref: 'FilterRule' }),
)

export type FilterRule = v.InferOutput<typeof FilterRuleSchema>

export const TransformRuleSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('transform'),
      v.description('A transformation rule must be of type `transformation`'),
    ),
    transformation_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'ID of the attached transformation object. Optional input, always set once the rule is defined',
        ),
      ),
    ),
    transformation: v.optional(
      v.pipe(
        v.strictObject({
          name: v.pipe(v.string(), v.description('The unique name of the transformation')),
          code: v.pipe(
            v.string(),
            v.description('A string representation of your JavaScript (ES6) code to run'),
          ),
          env: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every((value) => v.safeParse(v.string(), value).success),
                  ),
                ),
              ),
              v.description(
                'A key-value object of environment variables to encrypt and expose to your transformation code',
              ),
            ),
          ),
        }),
        v.description(
          'You can optionally define a new transformation while creating a transform rule',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'TransformRule' }),
)

export type TransformRule = v.InferOutput<typeof TransformRuleSchema>

export const DelayRuleSchema = v.pipe(
  v.strictObject({
    type: v.pipe(v.literal('delay'), v.description('A delay rule must be of type `delay`')),
    delay: v.pipe(v.pipe(v.number(), v.integer()), v.description('Delay to introduce in MS')),
  }),
  v.metadata({ ref: 'DelayRule' }),
)

export type DelayRule = v.InferOutput<typeof DelayRuleSchema>

export const RuleSchema = v.pipe(
  v.union([RetryRuleSchema, FilterRuleSchema, TransformRuleSchema, DelayRuleSchema]),
  v.metadata({ ref: 'Rule' }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ConnectionSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the connection')),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Unique name of the connection for this source'),
    ),
    full_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Full name of the connection concatenated from source, connection and desitnation name',
      ),
    ),
    description: v.pipe(v.nullable(v.string()), v.description('Description of the connection')),
    team_id: v.pipe(v.string(), v.description('ID of the project')),
    destination: DestinationSchema,
    source: SourceSchema,
    rules: v.pipe(
      v.nullable(v.array(RuleSchema)),
      v.description('Array of rules configured on the connection'),
    ),
    disabled_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the connection was disabled'),
    ),
    paused_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the connection was paused'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the connection was last updated'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the connection was created'),
    ),
  }),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionPaginatedResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      pagination: SeekPaginationSchema,
      count: v.pipe(v.number(), v.integer()),
      models: v.array(ConnectionSchema),
    }),
  ),
  v.metadata({ ref: 'ConnectionPaginatedResult' }),
)

export type ConnectionPaginatedResult = v.InferOutput<typeof ConnectionPaginatedResultSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

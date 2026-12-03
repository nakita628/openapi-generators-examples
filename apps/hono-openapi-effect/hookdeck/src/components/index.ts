import { Effect, Schema } from 'effect'

export const OrderByDirectionSchema = Schema.Union([
  Schema.Literal('asc'),
  Schema.Literal('desc'),
  Schema.Literal('ASC'),
  Schema.Literal('DESC'),
]).annotate({ identifier: 'OrderByDirection' })

export type OrderByDirection = Schema.Schema.Type<typeof OrderByDirectionSchema>

export const SeekPaginationSchema = Schema.StructWithRest(
  Schema.Struct({
    order_by: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
    dir: Schema.optionalKey(
      Schema.Union([OrderByDirectionSchema, Schema.Array(OrderByDirectionSchema)]),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    prev: Schema.optionalKey(Schema.String),
    next: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['order_by', 'dir', 'limit', 'prev', 'next'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SeekPagination' })

export type SeekPagination = Schema.Schema.Type<typeof SeekPaginationSchema>

export const IssueTypeSchema = Schema.Literals(['delivery', 'transformation', 'backpressure'])
  .annotate({ description: 'Issue type' })
  .annotate({ identifier: 'IssueType' })

export type IssueType = Schema.Schema.Type<typeof IssueTypeSchema>

export const IssueTriggerStrategySchema = Schema.Literals(['first_attempt', 'final_attempt'])
  .annotate({ description: 'The strategy uses to open the issue' })
  .annotate({ identifier: 'IssueTriggerStrategy' })

export type IssueTriggerStrategy = Schema.Schema.Type<typeof IssueTriggerStrategySchema>

export const IssueTriggerDeliveryConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    strategy: IssueTriggerStrategySchema,
    connections: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description:
        'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['strategy', 'connections'].includes(key)),
    ),
  )
  .annotate({ description: "Configurations for a 'delivery' issue trigger" })
  .annotate({ identifier: 'IssueTriggerDeliveryConfigs' })

export type IssueTriggerDeliveryConfigs = Schema.Schema.Type<
  typeof IssueTriggerDeliveryConfigsSchema
>

export const TransformationExecutionLogLevelSchema = Schema.Literals([
  'debug',
  'info',
  'warn',
  'error',
  'fatal',
])
  .annotate({ description: 'The minimum log level to open the issue on' })
  .annotate({ identifier: 'TransformationExecutionLogLevel' })

export type TransformationExecutionLogLevel = Schema.Schema.Type<
  typeof TransformationExecutionLogLevelSchema
>

export const IssueTriggerTransformationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    log_level: TransformationExecutionLogLevelSchema,
    transformations: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description:
        'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['log_level', 'transformations'].includes(key)),
    ),
  )
  .annotate({ description: "Configurations for a 'Transformation' issue trigger" })
  .annotate({ identifier: 'IssueTriggerTransformationConfigs' })

export type IssueTriggerTransformationConfigs = Schema.Schema.Type<
  typeof IssueTriggerTransformationConfigsSchema
>

export const IssueTriggerBackpressureDelaySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60000),
  Schema.isLessThanOrEqualTo(86400000),
)
  .annotate({
    description:
      'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
  })
  .annotate({ identifier: 'IssueTriggerBackpressureDelay' })

export type IssueTriggerBackpressureDelay = Schema.Schema.Type<
  typeof IssueTriggerBackpressureDelaySchema
>

export const IssueTriggerBackpressureConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    delay: IssueTriggerBackpressureDelaySchema,
    destinations: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
      description:
        'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['delay', 'destinations'].includes(key)),
    ),
  )
  .annotate({ description: "Configurations for a 'Backpressure' issue trigger" })
  .annotate({ identifier: 'IssueTriggerBackpressureConfigs' })

export type IssueTriggerBackpressureConfigs = Schema.Schema.Type<
  typeof IssueTriggerBackpressureConfigsSchema
>

export const IssueTriggerReferenceSchema = Schema.Union([
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTriggerBackpressureConfigsSchema,
])
  .annotate({ description: 'Configuration object for the specific issue type selected' })
  .annotate({ identifier: 'IssueTriggerReference' })

export type IssueTriggerReference = Schema.Schema.Type<typeof IssueTriggerReferenceSchema>

export const IssueTriggerSlackChannelSchema = Schema.StructWithRest(
  Schema.Struct({ channel_name: Schema.String.annotate({ description: 'Channel name' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['channel_name'].includes(key))),
  )
  .annotate({ description: 'Slack channel for an issue trigger' })
  .annotate({ identifier: 'IssueTriggerSlackChannel' })

export type IssueTriggerSlackChannel = Schema.Schema.Type<typeof IssueTriggerSlackChannelSchema>

export const IssueTriggerIntegrationChannelSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ description: 'Integration channel for an issue trigger' })
  .annotate({ identifier: 'IssueTriggerIntegrationChannel' })

export type IssueTriggerIntegrationChannel = Schema.Schema.Type<
  typeof IssueTriggerIntegrationChannelSchema
>

export const IssueTriggerEmailChannelSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ description: 'Email channel for an issue trigger' })
  .annotate({ identifier: 'IssueTriggerEmailChannel' })

export type IssueTriggerEmailChannel = Schema.Schema.Type<typeof IssueTriggerEmailChannelSchema>

export const IssueTriggerChannelsSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      slack: Schema.optionalKey(IssueTriggerSlackChannelSchema),
      opsgenie: Schema.optionalKey(IssueTriggerIntegrationChannelSchema),
      email: Schema.optionalKey(IssueTriggerEmailChannelSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['slack', 'opsgenie', 'email'].includes(key)),
    ),
  ),
)
  .annotate({ description: 'Notification channels object for the specific channel type' })
  .annotate({ identifier: 'IssueTriggerChannels' })

export type IssueTriggerChannels = Schema.Schema.Type<typeof IssueTriggerChannelsSchema>

export const IssueTriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the issue trigger' }),
    team_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'ID of the project' }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional unique name to use as reference when using the API',
      }),
    ),
    type: IssueTypeSchema,
    configs: IssueTriggerReferenceSchema,
    channels: Schema.optionalKey(IssueTriggerChannelsSchema),
    disabled_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue trigger was disabled' }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue trigger was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue trigger was created' }),
    deleted_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue trigger was deleted' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'name',
          'type',
          'configs',
          'channels',
          'disabled_at',
          'updated_at',
          'created_at',
          'deleted_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IssueTrigger' })

export type IssueTrigger = Schema.Schema.Type<typeof IssueTriggerSchema>

export const IssueTriggerPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(IssueTriggerSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IssueTriggerPaginatedResult' })

export type IssueTriggerPaginatedResult = Schema.Schema.Type<
  typeof IssueTriggerPaginatedResultSchema
>

export const APIErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({ description: 'Error code' }),
    status: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Status code' }),
    message: Schema.String.annotate({ description: 'Error description' }),
    data: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'status', 'message', 'data'].includes(key)),
    ),
  )
  .annotate({ description: 'Error response model' })
  .annotate({ identifier: 'APIErrorResponse' })

export type APIErrorResponse = Schema.Schema.Type<typeof APIErrorResponseSchema>

export const OperatorsSchema = Schema.StructWithRest(
  Schema.Struct({
    gt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    gte: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    le: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lte: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    any: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['gt', 'gte', 'le', 'lte', 'any'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Operators' })

export type Operators = Schema.Schema.Type<typeof OperatorsSchema>

export const DeletedIssueTriggerResponseSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'DeletedIssueTriggerResponse' })

export type DeletedIssueTriggerResponse = Schema.Schema.Type<
  typeof DeletedIssueTriggerResponseSchema
>

export const AttemptTriggerSchema = Schema.NullOr(
  Schema.Literals(['INITIAL', 'MANUAL', 'BULK_RETRY', 'UNPAUSE', 'AUTOMATIC']),
)
  .annotate({ description: 'How the attempt was triggered' })
  .annotate({ identifier: 'AttemptTrigger' })

export type AttemptTrigger = Schema.Schema.Type<typeof AttemptTriggerSchema>

export const AttemptErrorCodesSchema = Schema.Literals([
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
])
  .annotate({ description: 'Error code of the delivery attempt' })
  .annotate({ identifier: 'AttemptErrorCodes' })

export type AttemptErrorCodes = Schema.Schema.Type<typeof AttemptErrorCodesSchema>

export const AttemptStatusSchema = Schema.Literals(['FAILED', 'SUCCESSFUL'])
  .annotate({ description: 'Attempt status' })
  .annotate({ identifier: 'AttemptStatus' })

export type AttemptStatus = Schema.Schema.Type<typeof AttemptStatusSchema>

export const EventAttemptSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Attempt ID' }),
      team_id: Schema.String.annotate({ description: 'ID of the project' }),
      event_id: Schema.String.annotate({ description: 'Event ID' }),
      destination_id: Schema.String.annotate({ description: 'Destination ID' }),
      response_status: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: "Attempt's HTTP response code",
        }),
      ),
      attempt_number: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Sequential number of attempts (up to and including this one) made for the associated event',
        }),
      ),
      trigger: Schema.optionalKey(AttemptTriggerSchema),
      error_code: Schema.optionalKey(AttemptErrorCodesSchema),
      body: Schema.optionalKey(
        Schema.Union([
          Schema.NullOr(Schema.Struct({})).annotate({
            description: 'Response body from the destination',
          }),
          Schema.NullOr(Schema.String).annotate({
            description: 'Response body from the destination',
          }),
        ]),
      ),
      requested_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'URL of the destination where delivery was attempted',
        }),
      ),
      http_method: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])).annotate({
          description: 'HTTP method used to deliver the attempt',
        }),
      ),
      bulk_retry_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ID of associated bulk retry' }),
      ),
      status: AttemptStatusSchema,
      successful_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Date the attempt was successful' }),
      ),
      delivered_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Date the attempt was delivered' }),
      ),
      responded_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Date the destination responded to this attempt' }),
      ),
      delivery_latency: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Time elapsed between attempt initiation and final delivery (in ms)',
        }),
      ),
      response_latency: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Time elapsed between attempt initiation and a response from the destination (in ms)',
        }),
      ),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date the attempt was last updated' }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Date the attempt was created' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'event_id',
          'destination_id',
          'response_status',
          'attempt_number',
          'trigger',
          'error_code',
          'body',
          'requested_url',
          'http_method',
          'bulk_retry_id',
          'status',
          'successful_at',
          'delivered_at',
          'responded_at',
          'delivery_latency',
          'response_latency',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  ),
).annotate({ identifier: 'EventAttempt' })

export type EventAttempt = Schema.Schema.Type<typeof EventAttemptSchema>

export const EventAttemptPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(EventAttemptSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EventAttemptPaginatedResult' })

export type EventAttemptPaginatedResult = Schema.Schema.Type<
  typeof EventAttemptPaginatedResultSchema
>

export const ShortEventDataSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      path: Schema.String.annotate({ description: 'Request path' }),
      query: Schema.NullOr(Schema.String).annotate({ description: 'Raw query param string' }),
      parsed_query: Schema.NullOr(
        Schema.Union([Schema.NullOr(Schema.String), Schema.Struct({})]),
      ).annotate({ description: 'JSON representation of query params' }),
      headers: Schema.NullOr(
        Schema.Union([
          Schema.String,
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.values(input).every((value) =>
                Schema.is(Schema.toEncoded(Schema.NullOr(Schema.String)))(value),
              ),
            ),
          ),
        ]),
      ).annotate({ description: 'JSON representation of the headers' }),
      body: Schema.NullOr(
        Schema.Union([Schema.String, Schema.Struct({}), Schema.Array(Schema.Unknown)]),
      ).annotate({ description: 'JSON or string representation of the body' }),
      is_large_payload: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Whether the payload is considered large payload and not searchable',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['path', 'query', 'parsed_query', 'headers', 'body', 'is_large_payload'].includes(key),
      ),
    ),
  ),
)
  .annotate({ description: 'Request data' })
  .annotate({ identifier: 'ShortEventData' })

export type ShortEventData = Schema.Schema.Type<typeof ShortEventDataSchema>

export const BookmarkSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the bookmark' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    webhook_id: Schema.String.annotate({ description: 'ID of the associated connection' }),
    event_data_id: Schema.String.annotate({ description: 'ID of the bookmarked event data' }),
    label: Schema.String.annotate({ description: 'Descriptive name of the bookmark' }),
    alias: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Alternate alias for the bookmark' }),
    ),
    data: Schema.optionalKey(ShortEventDataSchema),
    last_used_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Date the bookmark was last manually triggered' }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the bookmark was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the bookmark was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'webhook_id',
          'event_data_id',
          'label',
          'alias',
          'data',
          'last_used_at',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Bookmark' })

export type Bookmark = Schema.Schema.Type<typeof BookmarkSchema>

export const BookmarkPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(BookmarkSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BookmarkPaginatedResult' })

export type BookmarkPaginatedResult = Schema.Schema.Type<typeof BookmarkPaginatedResultSchema>

export const RawBodySchema = Schema.StructWithRest(Schema.Struct({ body: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['body'].includes(key))))
  .annotate({ identifier: 'RawBody' })

export type RawBody = Schema.Schema.Type<typeof RawBodySchema>

export const EventStatusSchema = Schema.Literals([
  'SCHEDULED',
  'QUEUED',
  'HOLD',
  'SUCCESSFUL',
  'FAILED',
]).annotate({ identifier: 'EventStatus' })

export type EventStatus = Schema.Schema.Type<typeof EventStatusSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the event' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    webhook_id: Schema.String.annotate({ description: 'ID of the associated connection' }),
    source_id: Schema.String.annotate({ description: 'ID of the associated source' }),
    destination_id: Schema.String.annotate({ description: 'ID of the associated destination' }),
    event_data_id: Schema.String.annotate({ description: 'ID of the event data' }),
    request_id: Schema.String.annotate({ description: 'ID of the request that created the event' }),
    attempts: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of delivery attempts made',
    }),
    last_attempt_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the most recently attempted retry' }),
    next_attempt_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the next scheduled retry' }),
    response_status: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Event status' }),
    ),
    error_code: Schema.optionalKey(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the latest successful attempt' }),
    cli_id: Schema.NullOr(Schema.String).annotate({
      description: 'ID of the CLI the event is sent to',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the event was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the event was created' }),
    data: Schema.optionalKey(ShortEventDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'webhook_id',
          'source_id',
          'destination_id',
          'event_data_id',
          'request_id',
          'attempts',
          'last_attempt_at',
          'next_attempt_at',
          'response_status',
          'error_code',
          'status',
          'successful_at',
          'cli_id',
          'updated_at',
          'created_at',
          'data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventArraySchema = Schema.Array(EventSchema).annotate({ identifier: 'EventArray' })

export type EventArray = Schema.Schema.Type<typeof EventArraySchema>

export const DeletedBookmarkResponseSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String.annotate({ description: 'Bookmark ID' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'DeletedBookmarkResponse' })

export type DeletedBookmarkResponse = Schema.Schema.Type<typeof DeletedBookmarkResponseSchema>

export const DestinationRateLimitPeriodSchema = Schema.NullOr(
  Schema.Literals(['second', 'minute', 'hour', 'concurrent']),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('second')))
  .annotate({
    description:
      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
  })
  .annotate({ identifier: 'DestinationRateLimitPeriod' })

export type DestinationRateLimitPeriod = Schema.Schema.Type<typeof DestinationRateLimitPeriodSchema>

export const DestinationHTTPMethodSchema = Schema.NullOr(
  Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
)
  .annotate({
    description:
      'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
  })
  .annotate({ identifier: 'DestinationHTTPMethod' })

export type DestinationHTTPMethod = Schema.Schema.Type<typeof DestinationHTTPMethodSchema>

export const DestinationAuthMethodSignatureConfigSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ description: "Empty config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodSignatureConfig' })

export type DestinationAuthMethodSignatureConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodSignatureConfigSchema
>

export const AuthHookdeckSignatureSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('HOOKDECK_SIGNATURE').annotate({ description: 'Type of auth method' }),
    config: Schema.optionalKey(DestinationAuthMethodSignatureConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'Hookdeck Signature' })
  .annotate({ identifier: 'AuthHookdeckSignature' })

export type AuthHookdeckSignature = Schema.Schema.Type<typeof AuthHookdeckSignatureSchema>

export const DestinationAuthMethodBasicAuthConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.annotate({ description: 'Username for basic auth' }),
    password: Schema.String.annotate({ description: 'Password for basic auth' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({ description: "Basic auth config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodBasicAuthConfig' })

export type DestinationAuthMethodBasicAuthConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodBasicAuthConfigSchema
>

export const AuthBasicAuthSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('BASIC_AUTH').annotate({ description: 'Type of auth method' }),
    config: Schema.optionalKey(DestinationAuthMethodBasicAuthConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'Basic Auth' })
  .annotate({ identifier: 'AuthBasicAuth' })

export type AuthBasicAuth = Schema.Schema.Type<typeof AuthBasicAuthSchema>

export const DestinationAuthMethodApiKeyConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({ description: 'Key for the API key auth' }),
    api_key: Schema.String.annotate({ description: 'API key for the API key auth' }),
    to: Schema.Literals(['header', 'query'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('header')))
      .annotate({
        description: 'Whether the API key should be sent as a header or a query parameter',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'api_key', 'to'].includes(key)),
    ),
  )
  .annotate({ description: "API key config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodApiKeyConfig' })

export type DestinationAuthMethodApiKeyConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodApiKeyConfigSchema
>

export const AuthAPIKeySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('API_KEY').annotate({ description: 'Type of auth method' }),
    config: Schema.optionalKey(DestinationAuthMethodApiKeyConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'API Key' })
  .annotate({ identifier: 'AuthAPIKey' })

export type AuthAPIKey = Schema.Schema.Type<typeof AuthAPIKeySchema>

export const DestinationAuthMethodBearerTokenConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.String.annotate({ description: 'Token for the bearer token auth' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))))
  .annotate({ description: "Bearer token config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodBearerTokenConfig' })

export type DestinationAuthMethodBearerTokenConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodBearerTokenConfigSchema
>

export const AuthBearerTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('BEARER_TOKEN').annotate({ description: 'Type of auth method' }),
    config: Schema.optionalKey(DestinationAuthMethodBearerTokenConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'Bearer Token' })
  .annotate({ identifier: 'AuthBearerToken' })

export type AuthBearerToken = Schema.Schema.Type<typeof AuthBearerTokenSchema>

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.String.annotate({ description: 'Client id in the auth server' }),
    client_secret: Schema.String.annotate({ description: 'Client secret in the auth server' }),
    scope: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Scope to access' }),
    ),
    auth_server: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the auth server',
    }),
    authentication_type: Schema.Literals(['basic', 'bearer', 'x-www-form-urlencoded'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('basic')))
      .annotate({ description: 'Basic (default), Bearer Authentication or x-www-form-urlencoded' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['client_id', 'client_secret', 'scope', 'auth_server', 'authentication_type'].includes(key),
      ),
    ),
  )
  .annotate({ description: "OAuth2 Client Credentials config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodOAuth2ClientCredentialsConfig' })

export type DestinationAuthMethodOAuth2ClientCredentialsConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema
>

export const AuthOAuth2ClientCredentialsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('OAUTH2_CLIENT_CREDENTIALS').annotate({
      description: 'Type of auth method',
    }),
    config: Schema.optionalKey(DestinationAuthMethodOAuth2ClientCredentialsConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'OAuth2 Client Credentials' })
  .annotate({ identifier: 'AuthOAuth2ClientCredentials' })

export type AuthOAuth2ClientCredentials = Schema.Schema.Type<
  typeof AuthOAuth2ClientCredentialsSchema
>

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    client_id: Schema.String.annotate({ description: 'Client id in the auth server' }),
    client_secret: Schema.String.annotate({ description: 'Client secret in the auth server' }),
    refresh_token: Schema.String.annotate({
      description: 'Refresh token already returned by the auth server',
    }),
    scope: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Scope to access' }),
    ),
    auth_server: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the auth server',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['client_id', 'client_secret', 'refresh_token', 'scope', 'auth_server'].includes(key),
      ),
    ),
  )
  .annotate({ description: "OAuth2 Authorization Code config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodOAuth2AuthorizationCodeConfig' })

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema
>

export const AuthOAuth2AuthorizationCodeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('OAUTH2_AUTHORIZATION_CODE').annotate({
      description: 'Type of auth method',
    }),
    config: Schema.optionalKey(DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'OAuth2 Authorization Code' })
  .annotate({ identifier: 'AuthOAuth2AuthorizationCode' })

export type AuthOAuth2AuthorizationCode = Schema.Schema.Type<
  typeof AuthOAuth2AuthorizationCodeSchema
>

export const DestinationAuthMethodCustomSignatureConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.String.annotate({ description: 'Key for the custom signature auth' }),
    signing_secret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['key', 'signing_secret'].includes(key)),
    ),
  )
  .annotate({ description: "Custom signature config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodCustomSignatureConfig' })

export type DestinationAuthMethodCustomSignatureConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodCustomSignatureConfigSchema
>

export const AuthCustomSignatureSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('CUSTOM_SIGNATURE').annotate({ description: 'Type of auth method' }),
    config: DestinationAuthMethodCustomSignatureConfigSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'Custom Signature' })
  .annotate({ identifier: 'AuthCustomSignature' })

export type AuthCustomSignature = Schema.Schema.Type<typeof AuthCustomSignatureSchema>

export const DestinationAuthMethodAwsSignatureConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    access_key_id: Schema.String.annotate({ description: 'AWS access key id' }),
    secret_access_key: Schema.String.annotate({ description: 'AWS secret access key' }),
    region: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'AWS region' }),
    ),
    service: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'AWS service' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['access_key_id', 'secret_access_key', 'region', 'service'].includes(key),
      ),
    ),
  )
  .annotate({ description: "AWS Signature config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodAwsSignatureConfig' })

export type DestinationAuthMethodAwsSignatureConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodAwsSignatureConfigSchema
>

export const AuthAwsSignatureSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('AWS_SIGNATURE').annotate({ description: 'Type of auth method' }),
    config: Schema.optionalKey(DestinationAuthMethodAwsSignatureConfigSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'config'].includes(key)),
    ),
  )
  .annotate({ description: 'AWS Signature' })
  .annotate({ identifier: 'AuthAwsSignature' })

export type AuthAwsSignature = Schema.Schema.Type<typeof AuthAwsSignatureSchema>

export const DestinationAuthMethodConfigSchema = Schema.Union([
  AuthHookdeckSignatureSchema,
  AuthBasicAuthSchema,
  AuthAPIKeySchema,
  AuthBearerTokenSchema,
  AuthOAuth2ClientCredentialsSchema,
  AuthOAuth2AuthorizationCodeSchema,
  AuthCustomSignatureSchema,
  AuthAwsSignatureSchema,
])
  .annotate({ description: "Config for the destination's auth method" })
  .annotate({ identifier: 'DestinationAuthMethodConfig' })

export type DestinationAuthMethodConfig = Schema.Schema.Type<
  typeof DestinationAuthMethodConfigSchema
>

export const DestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the destination' }),
    name: Schema.String.annotate({
      description: 'A unique, human-friendly name for the destination',
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of the destination' }),
    ),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    path_forwarding_disabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    url: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ description: 'HTTP endpoint of the destination' }),
    ),
    cli_path: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Path for the CLI destination' }),
    ),
    rate_limit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      }),
    ),
    rate_limit_period: Schema.optionalKey(DestinationRateLimitPeriodSchema),
    http_method: Schema.optionalKey(DestinationHTTPMethodSchema),
    auth_method: Schema.optionalKey(DestinationAuthMethodConfigSchema),
    disabled_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the destination was disabled' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the destination was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the destination was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'team_id',
          'path_forwarding_disabled',
          'url',
          'cli_path',
          'rate_limit',
          'rate_limit_period',
          'http_method',
          'auth_method',
          'disabled_at',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Associated [Destination](#destination-object) object' })
  .annotate({ identifier: 'Destination' })

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const DestinationPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(DestinationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DestinationPaginatedResult' })

export type DestinationPaginatedResult = Schema.Schema.Type<typeof DestinationPaginatedResultSchema>

export const BatchOperationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the bulk retry' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    query: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.values(input).every((value) =>
                Schema.is(Schema.toEncoded(Schema.NullOr(Schema.Unknown)))(value),
              ),
            ),
          ),
          Schema.NullOr(Schema.String),
        ]),
      ).annotate({ description: 'Query object to filter records' }),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the bulk retry was created' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time the bulk retry was updated' }),
    cancelled_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Date the bulk retry was cancelled' }),
    ),
    completed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'Date the bulk retry was completed' }),
    ),
    estimated_batch: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of batches required to complete the bulk retry',
      }),
    ),
    estimated_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of estimated events to be retried',
      }),
    ),
    processed_batch: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of batches currently processed',
      }),
    ),
    completed_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of events that were successfully delivered',
      }),
    ),
    in_progress: Schema.Boolean.annotate({
      description: 'Indicates if the bulk retry is currently in progress',
    }),
    progress: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({ description: 'Progression of the batch operations, values 0 - 1' }),
    ),
    failed_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Number of events that failed to be delivered',
      }),
    ),
    number: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'query',
          'created_at',
          'updated_at',
          'cancelled_at',
          'completed_at',
          'estimated_batch',
          'estimated_count',
          'processed_batch',
          'completed_count',
          'in_progress',
          'progress',
          'failed_count',
          'number',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BatchOperation' })

export type BatchOperation = Schema.Schema.Type<typeof BatchOperationSchema>

export const BatchOperationPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(BatchOperationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BatchOperationPaginatedResult' })

export type BatchOperationPaginatedResult = Schema.Schema.Type<
  typeof BatchOperationPaginatedResultSchema
>

export const EventPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(EventSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EventPaginatedResult' })

export type EventPaginatedResult = Schema.Schema.Type<typeof EventPaginatedResultSchema>

export const RetriedEventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the event' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    webhook_id: Schema.String.annotate({ description: 'ID of the associated connection' }),
    source_id: Schema.String.annotate({ description: 'ID of the associated source' }),
    destination_id: Schema.String.annotate({ description: 'ID of the associated destination' }),
    event_data_id: Schema.String.annotate({ description: 'ID of the event data' }),
    request_id: Schema.String.annotate({ description: 'ID of the request that created the event' }),
    attempts: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of delivery attempts made',
    }),
    last_attempt_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the most recently attempted retry' }),
    next_attempt_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the next scheduled retry' }),
    response_status: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Event status' }),
    ),
    error_code: Schema.optionalKey(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date of the latest successful attempt' }),
    cli_id: Schema.NullOr(Schema.String).annotate({
      description: 'ID of the CLI the event is sent to',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the event was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the event was created' }),
    data: Schema.optionalKey(ShortEventDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'webhook_id',
          'source_id',
          'destination_id',
          'event_data_id',
          'request_id',
          'attempts',
          'last_attempt_at',
          'next_attempt_at',
          'response_status',
          'error_code',
          'status',
          'successful_at',
          'cli_id',
          'updated_at',
          'created_at',
          'data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RetriedEvent' })

export type RetriedEvent = Schema.Schema.Type<typeof RetriedEventSchema>

export const IntegrationProviderSchema = Schema.Literals([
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
]).annotate({ identifier: 'IntegrationProvider' })

export type IntegrationProvider = Schema.Schema.Type<typeof IntegrationProviderSchema>

export const IntegrationFeatureSchema = Schema.Literals(['VERIFICATION', 'HANDSHAKE']).annotate({
  identifier: 'IntegrationFeature',
})

export type IntegrationFeature = Schema.Schema.Type<typeof IntegrationFeatureSchema>

export const HMACAlgorithmsSchema = Schema.Literals(['md5', 'sha1', 'sha256', 'sha512']).annotate({
  identifier: 'HMACAlgorithms',
})

export type HMACAlgorithms = Schema.Schema.Type<typeof HMACAlgorithmsSchema>

export const HMACIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    webhook_secret_key: Schema.String,
    algorithm: HMACAlgorithmsSchema,
    header_key: Schema.String,
    encoding: Schema.Literals(['base64', 'hex']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['webhook_secret_key', 'algorithm', 'header_key', 'encoding'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HMACIntegrationConfigs' })

export type HMACIntegrationConfigs = Schema.Schema.Type<typeof HMACIntegrationConfigsSchema>

export const APIKeyIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ header_key: Schema.String, api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['header_key', 'api_key'].includes(key)),
    ),
  )
  .annotate({ identifier: 'APIKeyIntegrationConfigs' })

export type APIKeyIntegrationConfigs = Schema.Schema.Type<typeof APIKeyIntegrationConfigsSchema>

export const HandledAPIKeyIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['api_key'].includes(key))))
  .annotate({ identifier: 'HandledAPIKeyIntegrationConfigs' })

export type HandledAPIKeyIntegrationConfigs = Schema.Schema.Type<
  typeof HandledAPIKeyIntegrationConfigsSchema
>

export const HandledHMACConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({ identifier: 'HandledHMACConfigs' })

export type HandledHMACConfigs = Schema.Schema.Type<typeof HandledHMACConfigsSchema>

export const BasicAuthIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.String, password: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BasicAuthIntegrationConfigs' })

export type BasicAuthIntegrationConfigs = Schema.Schema.Type<
  typeof BasicAuthIntegrationConfigsSchema
>

export const ShopifyIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ShopifyIntegrationConfigs' })

export type ShopifyIntegrationConfigs = Schema.Schema.Type<typeof ShopifyIntegrationConfigsSchema>

export const VercelLogDrainsIntegrationConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    webhook_secret_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vercel_log_drains_secret: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['webhook_secret_key', 'vercel_log_drains_secret'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VercelLogDrainsIntegrationConfigs' })

export type VercelLogDrainsIntegrationConfigs = Schema.Schema.Type<
  typeof VercelLogDrainsIntegrationConfigsSchema
>

export const IntegrationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the integration' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    label: Schema.String.annotate({ description: 'Label of the integration' }),
    provider: IntegrationProviderSchema,
    features: Schema.Array(IntegrationFeatureSchema).annotate({
      description: 'List of features to enable (see features list below)',
    }),
    configs: Schema.Union([
      HMACIntegrationConfigsSchema,
      APIKeyIntegrationConfigsSchema,
      HandledAPIKeyIntegrationConfigsSchema,
      HandledHMACConfigsSchema,
      BasicAuthIntegrationConfigsSchema,
      ShopifyIntegrationConfigsSchema,
      VercelLogDrainsIntegrationConfigsSchema,
      Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
    ]).annotate({
      description: 'Decrypted Key/Value object of the associated configuration for that provider',
    }),
    sources: Schema.Array(Schema.String.annotate({ description: 'ID of the source' })).annotate({
      description: 'List of source IDs the integration is attached to',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the integration was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the integration was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'label',
          'provider',
          'features',
          'configs',
          'sources',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Integration' })

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const IntegrationPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(IntegrationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IntegrationPaginatedResult' })

export type IntegrationPaginatedResult = Schema.Schema.Type<typeof IntegrationPaginatedResultSchema>

export const AttachedIntegrationToSourceSchema = Schema.StructWithRest(
  Schema.Struct({ success: Schema.Boolean }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))))
  .annotate({ identifier: 'AttachedIntegrationToSource' })

export type AttachedIntegrationToSource = Schema.Schema.Type<
  typeof AttachedIntegrationToSourceSchema
>

export const DetachedIntegrationFromSourceSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ identifier: 'DetachedIntegrationFromSource' })

export type DetachedIntegrationFromSource = Schema.Schema.Type<
  typeof DetachedIntegrationFromSourceSchema
>

export const DeletedIntegrationSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'DeletedIntegration' })

export type DeletedIntegration = Schema.Schema.Type<typeof DeletedIntegrationSchema>

export const IssueStatusSchema = Schema.Literals(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
  .annotate({ description: 'Issue status' })
  .annotate({ identifier: 'IssueStatus' })

export type IssueStatus = Schema.Schema.Type<typeof IssueStatusSchema>

export const DeliveryIssueAggregationKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    webhook_id: Schema.Array(Schema.String),
    response_status: Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    error_code: Schema.Array(AttemptErrorCodesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['webhook_id', 'response_status', 'error_code'].includes(key),
      ),
    ),
  )
  .annotate({ description: "Keys used as the aggregation keys a 'delivery' type issue" })
  .annotate({ identifier: 'DeliveryIssueAggregationKeys' })

export type DeliveryIssueAggregationKeys = Schema.Schema.Type<
  typeof DeliveryIssueAggregationKeysSchema
>

export const DeliveryIssueReferenceSchema = Schema.StructWithRest(
  Schema.Struct({ event_id: Schema.String, attempt_id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['event_id', 'attempt_id'].includes(key)),
    ),
  )
  .annotate({ description: 'Reference to the event and attempt an issue is being created for.' })
  .annotate({ identifier: 'DeliveryIssueReference' })

export type DeliveryIssueReference = Schema.Schema.Type<typeof DeliveryIssueReferenceSchema>

export const DeliveryIssueDataSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      trigger_event: Schema.optionalKey(EventSchema),
      trigger_attempt: Schema.optionalKey(EventAttemptSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['trigger_event', 'trigger_attempt'].includes(key)),
    ),
  ),
)
  .annotate({ description: 'Delivery issue data' })
  .annotate({ identifier: 'DeliveryIssueData' })

export type DeliveryIssueData = Schema.Schema.Type<typeof DeliveryIssueDataSchema>

export const DeliveryIssueWithDataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'Issue ID',
      jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'],
    }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated, will always be set to null',
      }),
    ),
    dismissed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue was dismissed' }),
    ),
    auto_resolved_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was last updated',
    }),
    created_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was created',
    }),
    type: Schema.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
    data: Schema.optionalKey(DeliveryIssueDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'status',
          'opened_at',
          'first_seen_at',
          'last_seen_at',
          'last_updated_by',
          'dismissed_at',
          'auto_resolved_at',
          'merged_with',
          'updated_at',
          'created_at',
          'type',
          'aggregation_keys',
          'reference',
          'data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Delivery issue' })
  .annotate({ identifier: 'DeliveryIssueWithData' })

export type DeliveryIssueWithData = Schema.Schema.Type<typeof DeliveryIssueWithDataSchema>

export const TransformationIssueAggregationKeysSchema = Schema.StructWithRest(
  Schema.Struct({
    transformation_id: Schema.Array(Schema.String),
    log_level: TransformationExecutionLogLevelSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['transformation_id', 'log_level'].includes(key)),
    ),
  )
  .annotate({ description: "Keys used as the aggregation keys a 'transformation' type issue" })
  .annotate({ identifier: 'TransformationIssueAggregationKeys' })

export type TransformationIssueAggregationKeys = Schema.Schema.Type<
  typeof TransformationIssueAggregationKeysSchema
>

export const TransformationIssueReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    transformation_execution_id: Schema.String,
    trigger_event_request_transformation_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated but still found on historical issues',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['transformation_execution_id', 'trigger_event_request_transformation_id'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Reference to the event request transformation an issue is being created for.',
  })
  .annotate({ identifier: 'TransformationIssueReference' })

export type TransformationIssueReference = Schema.Schema.Type<
  typeof TransformationIssueReferenceSchema
>

export const ConsoleLineSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['error', 'log', 'warn', 'info', 'debug']),
    message: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'message'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConsoleLine' })

export type ConsoleLine = Schema.Schema.Type<typeof ConsoleLineSchema>

export const TransformationExecutionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    transformed_event_data_id: Schema.String,
    original_event_data_id: Schema.String,
    transformation_id: Schema.String,
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    webhook_id: Schema.String,
    log_level: TransformationExecutionLogLevelSchema,
    logs: Schema.Array(ConsoleLineSchema),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    original_event_data: Schema.optionalKey(ShortEventDataSchema),
    transformed_event_data: Schema.optionalKey(ShortEventDataSchema),
    issue_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'transformed_event_data_id',
          'original_event_data_id',
          'transformation_id',
          'team_id',
          'webhook_id',
          'log_level',
          'logs',
          'updated_at',
          'created_at',
          'original_event_data',
          'transformed_event_data',
          'issue_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransformationExecution' })

export type TransformationExecution = Schema.Schema.Type<typeof TransformationExecutionSchema>

export const TransformationIssueDataSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      transformation_execution: TransformationExecutionSchema,
      trigger_attempt: Schema.optionalKey(EventAttemptSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['transformation_execution', 'trigger_attempt'].includes(key),
      ),
    ),
  ),
)
  .annotate({ description: 'Transformation issue data' })
  .annotate({ identifier: 'TransformationIssueData' })

export type TransformationIssueData = Schema.Schema.Type<typeof TransformationIssueDataSchema>

export const TransformationIssueWithDataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'Issue ID',
      jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'],
    }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated, will always be set to null',
      }),
    ),
    dismissed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue was dismissed' }),
    ),
    auto_resolved_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was last updated',
    }),
    created_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was created',
    }),
    type: Schema.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
    data: Schema.optionalKey(TransformationIssueDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'status',
          'opened_at',
          'first_seen_at',
          'last_seen_at',
          'last_updated_by',
          'dismissed_at',
          'auto_resolved_at',
          'merged_with',
          'updated_at',
          'created_at',
          'type',
          'aggregation_keys',
          'reference',
          'data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Transformation issue' })
  .annotate({ identifier: 'TransformationIssueWithData' })

export type TransformationIssueWithData = Schema.Schema.Type<
  typeof TransformationIssueWithDataSchema
>

export const IssueWithDataSchema = Schema.Union([
  DeliveryIssueWithDataSchema,
  TransformationIssueWithDataSchema,
]).annotate({ identifier: 'IssueWithData' })

export type IssueWithData = Schema.Schema.Type<typeof IssueWithDataSchema>

export const IssueWithDataPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(IssueWithDataSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IssueWithDataPaginatedResult' })

export type IssueWithDataPaginatedResult = Schema.Schema.Type<
  typeof IssueWithDataPaginatedResultSchema
>

export const IssueCountSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of issues',
      jsonSchemaExamples: [5],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['count'].includes(key))))
  .annotate({ identifier: 'IssueCount' })

export type IssueCount = Schema.Schema.Type<typeof IssueCountSchema>

export const DeliveryIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'Issue ID',
      jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'],
    }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated, will always be set to null',
      }),
    ),
    dismissed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue was dismissed' }),
    ),
    auto_resolved_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was last updated',
    }),
    created_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was created',
    }),
    type: Schema.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'status',
          'opened_at',
          'first_seen_at',
          'last_seen_at',
          'last_updated_by',
          'dismissed_at',
          'auto_resolved_at',
          'merged_with',
          'updated_at',
          'created_at',
          'type',
          'aggregation_keys',
          'reference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Delivery issue' })
  .annotate({ identifier: 'DeliveryIssue' })

export type DeliveryIssue = Schema.Schema.Type<typeof DeliveryIssueSchema>

export const TransformationIssueSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'Issue ID',
      jsonSchemaExamples: ['iss_YXKv5OdJXCiVwkPhGy'],
    }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Deprecated, will always be set to null',
      }),
    ),
    dismissed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'ISO timestamp for when the issue was dismissed' }),
    ),
    auto_resolved_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    merged_with: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updated_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was last updated',
    }),
    created_at: Schema.String.annotate({
      description: 'ISO timestamp for when the issue was created',
    }),
    type: Schema.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'status',
          'opened_at',
          'first_seen_at',
          'last_seen_at',
          'last_updated_by',
          'dismissed_at',
          'auto_resolved_at',
          'merged_with',
          'updated_at',
          'created_at',
          'type',
          'aggregation_keys',
          'reference',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Transformation issue' })
  .annotate({ identifier: 'TransformationIssue' })

export type TransformationIssue = Schema.Schema.Type<typeof TransformationIssueSchema>

export const IssueSchema = Schema.Union([DeliveryIssueSchema, TransformationIssueSchema])
  .annotate({ description: 'Issue' })
  .annotate({ identifier: 'Issue' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const RequestRejectionCauseSchema = Schema.Literals([
  'SOURCE_DISABLED',
  'NO_CONNECTION',
  'VERIFICATION_FAILED',
  'UNSUPPORTED_HTTP_METHOD',
  'UNSUPPORTED_CONTENT_TYPE',
  'UNPARSABLE_JSON',
  'PAYLOAD_TOO_LARGE',
  'INGESTION_FATAL',
  'UNKNOWN',
]).annotate({ identifier: 'RequestRejectionCause' })

export type RequestRejectionCause = Schema.Schema.Type<typeof RequestRejectionCauseSchema>

export const RequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the request' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    verified: Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether or not the request was verified when received',
    }),
    original_event_data_id: Schema.NullOr(Schema.String).annotate({
      description: 'ID of the request data',
    }),
    rejection_cause: RequestRejectionCauseSchema,
    ingest_priority: Schema.NullOr(Schema.Literals(['NORMAL', 'LOW'])).annotate({
      description: 'The priority attributed to the request when received',
    }),
    ingested_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The time the request was originally received' }),
    source_id: Schema.String.annotate({ description: 'ID of the associated source' }),
    events_count: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The count of events created from this request (CLI events not included)',
    }),
    cli_events_count: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The count of CLI events created from this request',
    }),
    ignored_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the event was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: '\tDate the event was created' }),
    data: Schema.optionalKey(ShortEventDataSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'verified',
          'original_event_data_id',
          'rejection_cause',
          'ingest_priority',
          'ingested_at',
          'source_id',
          'events_count',
          'cli_events_count',
          'ignored_count',
          'updated_at',
          'created_at',
          'data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Request' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const RequestPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(RequestSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RequestPaginatedResult' })

export type RequestPaginatedResult = Schema.Schema.Type<typeof RequestPaginatedResultSchema>

export const RetryRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    request: RequestSchema,
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(EventSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['request', 'events'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RetryRequest' })

export type RetryRequest = Schema.Schema.Type<typeof RetryRequestSchema>

export const IgnoredEventCauseSchema = Schema.Literals([
  'DISABLED',
  'FILTERED',
  'TRANSFORMATION_FAILED',
  'CLI_DISCONNECTED',
]).annotate({ identifier: 'IgnoredEventCause' })

export type IgnoredEventCause = Schema.Schema.Type<typeof IgnoredEventCauseSchema>

export const FilteredMetaSchema = Schema.Array(
  Schema.Literals(['body', 'headers', 'path', 'query']),
).annotate({ identifier: 'FilteredMeta' })

export type FilteredMeta = Schema.Schema.Type<typeof FilteredMetaSchema>

export const TransformationFailedMetaSchema = Schema.StructWithRest(
  Schema.Struct({ transformation_id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['transformation_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TransformationFailedMeta' })

export type TransformationFailedMeta = Schema.Schema.Type<typeof TransformationFailedMetaSchema>

export const IgnoredEventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    webhook_id: Schema.String,
    cause: IgnoredEventCauseSchema,
    request_id: Schema.String,
    meta: Schema.optionalKey(
      Schema.NullOr(Schema.Union([FilteredMetaSchema, TransformationFailedMetaSchema])),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'team_id', 'webhook_id', 'cause', 'request_id', 'meta', 'created_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IgnoredEvent' })

export type IgnoredEvent = Schema.Schema.Type<typeof IgnoredEventSchema>

export const IgnoredEventPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(IgnoredEventSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IgnoredEventPaginatedResult' })

export type IgnoredEventPaginatedResult = Schema.Schema.Type<
  typeof IgnoredEventPaginatedResultSchema
>

export const VerificationHMACConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    webhook_secret_key: Schema.String,
    algorithm: HMACAlgorithmsSchema,
    header_key: Schema.String,
    encoding: Schema.Literals(['base64', 'base64url', 'hex']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['webhook_secret_key', 'algorithm', 'header_key', 'encoding'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationHMACConfigs' })

export type VerificationHMACConfigs = Schema.Schema.Type<typeof VerificationHMACConfigsSchema>

export const VerificationHMACSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['hmac', 'HMAC']),
    configs: Schema.optionalKey(VerificationHMACConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationHMAC' })

export type VerificationHMAC = Schema.Schema.Type<typeof VerificationHMACSchema>

export const VerificationBasicAuthConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.String, password: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationBasicAuthConfigs' })

export type VerificationBasicAuthConfigs = Schema.Schema.Type<
  typeof VerificationBasicAuthConfigsSchema
>

export const VerificationBasicAuthSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['basic_auth', 'BASIC_AUTH']),
    configs: Schema.optionalKey(VerificationBasicAuthConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationBasicAuth' })

export type VerificationBasicAuth = Schema.Schema.Type<typeof VerificationBasicAuthSchema>

export const VerificationAPIKeyConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ header_key: Schema.String, api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['header_key', 'api_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationAPIKeyConfigs' })

export type VerificationAPIKeyConfigs = Schema.Schema.Type<typeof VerificationAPIKeyConfigsSchema>

export const VerificationAPIKeySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['api_key', 'API_KEY']),
    configs: Schema.optionalKey(VerificationAPIKeyConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationAPIKey' })

export type VerificationAPIKey = Schema.Schema.Type<typeof VerificationAPIKeySchema>

export const VerificationBridgeConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ public_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['public_key'].includes(key))),
  )
  .annotate({
    description:
      'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationBridgeConfigs' })

export type VerificationBridgeConfigs = Schema.Schema.Type<typeof VerificationBridgeConfigsSchema>

export const VerificationBridgeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['bridge', 'BRIDGE']),
    configs: Schema.optionalKey(VerificationBridgeConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationBridge' })

export type VerificationBridge = Schema.Schema.Type<typeof VerificationBridgeSchema>

export const VerificationCloudSignalConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['api_key'].includes(key))))
  .annotate({
    description:
      'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationCloudSignalConfigs' })

export type VerificationCloudSignalConfigs = Schema.Schema.Type<
  typeof VerificationCloudSignalConfigsSchema
>

export const VerificationCloudSignalSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['cloudsignal', 'CLOUDSIGNAL']),
    configs: Schema.optionalKey(VerificationCloudSignalConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationCloudSignal' })

export type VerificationCloudSignal = Schema.Schema.Type<typeof VerificationCloudSignalSchema>

export const VerificationCourierConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationCourierConfigs' })

export type VerificationCourierConfigs = Schema.Schema.Type<typeof VerificationCourierConfigsSchema>

export const VerificationCourierSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['courier', 'COURIER']),
    configs: Schema.optionalKey(VerificationCourierConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationCourier' })

export type VerificationCourier = Schema.Schema.Type<typeof VerificationCourierSchema>

export const VerificationFrontAppConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationFrontAppConfigs' })

export type VerificationFrontAppConfigs = Schema.Schema.Type<
  typeof VerificationFrontAppConfigsSchema
>

export const VerificationFrontAppSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['frontapp', 'FRONTAPP']),
    configs: Schema.optionalKey(VerificationFrontAppConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationFrontApp' })

export type VerificationFrontApp = Schema.Schema.Type<typeof VerificationFrontAppSchema>

export const VerificationTwitterConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['api_key'].includes(key))))
  .annotate({
    description:
      'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTwitterConfigs' })

export type VerificationTwitterConfigs = Schema.Schema.Type<typeof VerificationTwitterConfigsSchema>

export const VerificationTwitterSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['twitter', 'TWITTER']),
    configs: Schema.optionalKey(VerificationTwitterConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTwitter' })

export type VerificationTwitter = Schema.Schema.Type<typeof VerificationTwitterSchema>

export const VerificationStripeConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationStripeConfigs' })

export type VerificationStripeConfigs = Schema.Schema.Type<typeof VerificationStripeConfigsSchema>

export const VerificationStripeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['stripe', 'STRIPE']),
    configs: Schema.optionalKey(VerificationStripeConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationStripe' })

export type VerificationStripe = Schema.Schema.Type<typeof VerificationStripeSchema>

export const VerificationRechargeConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationRechargeConfigs' })

export type VerificationRechargeConfigs = Schema.Schema.Type<
  typeof VerificationRechargeConfigsSchema
>

export const VerificationRechargeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['recharge', 'RECHARGE']),
    configs: Schema.optionalKey(VerificationRechargeConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationRecharge' })

export type VerificationRecharge = Schema.Schema.Type<typeof VerificationRechargeSchema>

export const VerificationTwilioConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTwilioConfigs' })

export type VerificationTwilioConfigs = Schema.Schema.Type<typeof VerificationTwilioConfigsSchema>

export const VerificationTwilioSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['twilio', 'TWILIO']),
    configs: Schema.optionalKey(VerificationTwilioConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTwilio' })

export type VerificationTwilio = Schema.Schema.Type<typeof VerificationTwilioSchema>

export const VerificationGitHubConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationGitHubConfigs' })

export type VerificationGitHubConfigs = Schema.Schema.Type<typeof VerificationGitHubConfigsSchema>

export const VerificationGitHubSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['github', 'GITHUB']),
    configs: Schema.optionalKey(VerificationGitHubConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationGitHub' })

export type VerificationGitHub = Schema.Schema.Type<typeof VerificationGitHubSchema>

export const VerificationShopifyConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationShopifyConfigs' })

export type VerificationShopifyConfigs = Schema.Schema.Type<typeof VerificationShopifyConfigsSchema>

export const VerificationShopifySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['shopify', 'SHOPIFY']),
    configs: Schema.optionalKey(VerificationShopifyConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationShopify' })

export type VerificationShopify = Schema.Schema.Type<typeof VerificationShopifySchema>

export const VerificationPostmarkConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.String, password: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPostmarkConfigs' })

export type VerificationPostmarkConfigs = Schema.Schema.Type<
  typeof VerificationPostmarkConfigsSchema
>

export const VerificationPostmarkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['postmark', 'POSTMARK']),
    configs: Schema.optionalKey(VerificationPostmarkConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPostmark' })

export type VerificationPostmark = Schema.Schema.Type<typeof VerificationPostmarkSchema>

export const VerificationTypeformConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTypeformConfigs' })

export type VerificationTypeformConfigs = Schema.Schema.Type<
  typeof VerificationTypeformConfigsSchema
>

export const VerificationTypeformSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['typeform', 'TYPEFORM']),
    configs: Schema.optionalKey(VerificationTypeformConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTypeform' })

export type VerificationTypeform = Schema.Schema.Type<typeof VerificationTypeformSchema>

export const VerificationXeroConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationXeroConfigs' })

export type VerificationXeroConfigs = Schema.Schema.Type<typeof VerificationXeroConfigsSchema>

export const VerificationXeroSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['xero', 'XERO']),
    configs: Schema.optionalKey(VerificationXeroConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationXero' })

export type VerificationXero = Schema.Schema.Type<typeof VerificationXeroSchema>

export const VerificationSvixConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSvixConfigs' })

export type VerificationSvixConfigs = Schema.Schema.Type<typeof VerificationSvixConfigsSchema>

export const VerificationSvixSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['svix', 'SVIX']),
    configs: Schema.optionalKey(VerificationSvixConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSvix' })

export type VerificationSvix = Schema.Schema.Type<typeof VerificationSvixSchema>

export const VerificationZoomConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationZoomConfigs' })

export type VerificationZoomConfigs = Schema.Schema.Type<typeof VerificationZoomConfigsSchema>

export const VerificationZoomSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['zoom', 'ZOOM']),
    configs: Schema.optionalKey(VerificationZoomConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationZoom' })

export type VerificationZoom = Schema.Schema.Type<typeof VerificationZoomSchema>

export const VerificationAkeneoConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationAkeneoConfigs' })

export type VerificationAkeneoConfigs = Schema.Schema.Type<typeof VerificationAkeneoConfigsSchema>

export const VerificationAkeneoSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['akeneo', 'AKENEO']),
    configs: Schema.optionalKey(VerificationAkeneoConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationAkeneo' })

export type VerificationAkeneo = Schema.Schema.Type<typeof VerificationAkeneoSchema>

export const VerificationAdyenConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationAdyenConfigs' })

export type VerificationAdyenConfigs = Schema.Schema.Type<typeof VerificationAdyenConfigsSchema>

export const VerificationAdyenSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['adyen', 'ADYEN']),
    configs: Schema.optionalKey(VerificationAdyenConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationAdyen' })

export type VerificationAdyen = Schema.Schema.Type<typeof VerificationAdyenSchema>

export const VerificationGitLabConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ api_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['api_key'].includes(key))))
  .annotate({
    description:
      'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationGitLabConfigs' })

export type VerificationGitLabConfigs = Schema.Schema.Type<typeof VerificationGitLabConfigsSchema>

export const VerificationGitLabSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['gitlab', 'GITLAB']),
    configs: Schema.optionalKey(VerificationGitLabConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationGitLab' })

export type VerificationGitLab = Schema.Schema.Type<typeof VerificationGitLabSchema>

export const VerificationPropertyFinderConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPropertyFinderConfigs' })

export type VerificationPropertyFinderConfigs = Schema.Schema.Type<
  typeof VerificationPropertyFinderConfigsSchema
>

export const VerificationPropertyFinderSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['property-finder', 'PROPERTY-FINDER']),
    configs: Schema.optionalKey(VerificationPropertyFinderConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPropertyFinder' })

export type VerificationPropertyFinder = Schema.Schema.Type<typeof VerificationPropertyFinderSchema>

export const VerificationWooCommerceConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationWooCommerceConfigs' })

export type VerificationWooCommerceConfigs = Schema.Schema.Type<
  typeof VerificationWooCommerceConfigsSchema
>

export const VerificationWooCommerceSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['woocommerce', 'WOOCOMMERCE']),
    configs: Schema.optionalKey(VerificationWooCommerceConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationWooCommerce' })

export type VerificationWooCommerce = Schema.Schema.Type<typeof VerificationWooCommerceSchema>

export const VerificationOuraConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationOuraConfigs' })

export type VerificationOuraConfigs = Schema.Schema.Type<typeof VerificationOuraConfigsSchema>

export const VerificationOuraSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['oura', 'OURA']),
    configs: Schema.optionalKey(VerificationOuraConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationOura' })

export type VerificationOura = Schema.Schema.Type<typeof VerificationOuraSchema>

export const VerificationCommercelayerConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationCommercelayerConfigs' })

export type VerificationCommercelayerConfigs = Schema.Schema.Type<
  typeof VerificationCommercelayerConfigsSchema
>

export const VerificationCommercelayerSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['commercelayer', 'COMMERCELAYER']),
    configs: Schema.optionalKey(VerificationCommercelayerConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationCommercelayer' })

export type VerificationCommercelayer = Schema.Schema.Type<typeof VerificationCommercelayerSchema>

export const VerificationHubspotConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationHubspotConfigs' })

export type VerificationHubspotConfigs = Schema.Schema.Type<typeof VerificationHubspotConfigsSchema>

export const VerificationHubspotSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['hubspot', 'HUBSPOT']),
    configs: Schema.optionalKey(VerificationHubspotConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationHubspot' })

export type VerificationHubspot = Schema.Schema.Type<typeof VerificationHubspotSchema>

export const VerificationMailgunConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationMailgunConfigs' })

export type VerificationMailgunConfigs = Schema.Schema.Type<typeof VerificationMailgunConfigsSchema>

export const VerificationMailgunSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['mailgun', 'MAILGUN']),
    configs: Schema.optionalKey(VerificationMailgunConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationMailgun' })

export type VerificationMailgun = Schema.Schema.Type<typeof VerificationMailgunSchema>

export const VerificationPersonaConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPersonaConfigs' })

export type VerificationPersonaConfigs = Schema.Schema.Type<typeof VerificationPersonaConfigsSchema>

export const VerificationPersonaSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['persona', 'PERSONA']),
    configs: Schema.optionalKey(VerificationPersonaConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPersona' })

export type VerificationPersona = Schema.Schema.Type<typeof VerificationPersonaSchema>

export const VerificationPipedriveConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ username: Schema.String, password: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPipedriveConfigs' })

export type VerificationPipedriveConfigs = Schema.Schema.Type<
  typeof VerificationPipedriveConfigsSchema
>

export const VerificationPipedriveSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['pipedrive', 'PIPEDRIVE']),
    configs: Schema.optionalKey(VerificationPipedriveConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPipedrive' })

export type VerificationPipedrive = Schema.Schema.Type<typeof VerificationPipedriveSchema>

export const VerificationSendGridConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSendGridConfigs' })

export type VerificationSendGridConfigs = Schema.Schema.Type<
  typeof VerificationSendGridConfigsSchema
>

export const VerificationSendGridSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['sendgrid', 'SENDGRID']),
    configs: Schema.optionalKey(VerificationSendGridConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSendGrid' })

export type VerificationSendGrid = Schema.Schema.Type<typeof VerificationSendGridSchema>

export const VerificationWorkOSConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationWorkOSConfigs' })

export type VerificationWorkOSConfigs = Schema.Schema.Type<typeof VerificationWorkOSConfigsSchema>

export const VerificationWorkOSSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['workos', 'WORKOS']),
    configs: Schema.optionalKey(VerificationWorkOSConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationWorkOS' })

export type VerificationWorkOS = Schema.Schema.Type<typeof VerificationWorkOSSchema>

export const VerificationSyncteraConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSyncteraConfigs' })

export type VerificationSyncteraConfigs = Schema.Schema.Type<
  typeof VerificationSyncteraConfigsSchema
>

export const VerificationSyncteraSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['synctera', 'SYNCTERA']),
    configs: Schema.optionalKey(VerificationSyncteraConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSynctera' })

export type VerificationSynctera = Schema.Schema.Type<typeof VerificationSyncteraSchema>

export const VerificationAWSSNSConfigsSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({
    description:
      'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationAWSSNSConfigs' })

export type VerificationAWSSNSConfigs = Schema.Schema.Type<typeof VerificationAWSSNSConfigsSchema>

export const VerificationAWSSNSSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['aws_sns', 'AWS_SNS']),
    configs: Schema.optionalKey(VerificationAWSSNSConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationAWSSNS' })

export type VerificationAWSSNS = Schema.Schema.Type<typeof VerificationAWSSNSSchema>

export const Verification3dEyeConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'Verification3dEyeConfigs' })

export type Verification3dEyeConfigs = Schema.Schema.Type<typeof Verification3dEyeConfigsSchema>

export const Verification3dEyeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['three_d_eye', 'THREE_D_EYE']),
    configs: Schema.optionalKey(Verification3dEyeConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Verification3dEye' })

export type Verification3dEye = Schema.Schema.Type<typeof Verification3dEyeSchema>

export const VerificationTwitchConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTwitchConfigs' })

export type VerificationTwitchConfigs = Schema.Schema.Type<typeof VerificationTwitchConfigsSchema>

export const VerificationTwitchSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['twitch', 'TWITCH']),
    configs: Schema.optionalKey(VerificationTwitchConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTwitch' })

export type VerificationTwitch = Schema.Schema.Type<typeof VerificationTwitchSchema>

export const VerificationEnodeConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationEnodeConfigs' })

export type VerificationEnodeConfigs = Schema.Schema.Type<typeof VerificationEnodeConfigsSchema>

export const VerificationEnodeSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['enode', 'ENODE']),
    configs: Schema.optionalKey(VerificationEnodeConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationEnode' })

export type VerificationEnode = Schema.Schema.Type<typeof VerificationEnodeSchema>

export const VerificationFavroConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationFavroConfigs' })

export type VerificationFavroConfigs = Schema.Schema.Type<typeof VerificationFavroConfigsSchema>

export const VerificationFavroSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['favro', 'FAVRO']),
    configs: Schema.optionalKey(VerificationFavroConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationFavro' })

export type VerificationFavro = Schema.Schema.Type<typeof VerificationFavroSchema>

export const VerificationLinearConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationLinearConfigs' })

export type VerificationLinearConfigs = Schema.Schema.Type<typeof VerificationLinearConfigsSchema>

export const VerificationLinearSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['linear', 'LINEAR']),
    configs: Schema.optionalKey(VerificationLinearConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationLinear' })

export type VerificationLinear = Schema.Schema.Type<typeof VerificationLinearSchema>

export const VerificationShoplineConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationShoplineConfigs' })

export type VerificationShoplineConfigs = Schema.Schema.Type<
  typeof VerificationShoplineConfigsSchema
>

export const VerificationShoplineSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['shopline', 'SHOPLINE']),
    configs: Schema.optionalKey(VerificationShoplineConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationShopline' })

export type VerificationShopline = Schema.Schema.Type<typeof VerificationShoplineSchema>

export const VerificationWixConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationWixConfigs' })

export type VerificationWixConfigs = Schema.Schema.Type<typeof VerificationWixConfigsSchema>

export const VerificationWixSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['wix', 'WIX']),
    configs: Schema.optionalKey(VerificationWixConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationWix' })

export type VerificationWix = Schema.Schema.Type<typeof VerificationWixSchema>

export const VerificationNMIPaymentGatewayConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationNMIPaymentGatewayConfigs' })

export type VerificationNMIPaymentGatewayConfigs = Schema.Schema.Type<
  typeof VerificationNMIPaymentGatewayConfigsSchema
>

export const VerificationNMIPaymentGatewaySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['nmi', 'NMI']),
    configs: Schema.optionalKey(VerificationNMIPaymentGatewayConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationNMIPaymentGateway' })

export type VerificationNMIPaymentGateway = Schema.Schema.Type<
  typeof VerificationNMIPaymentGatewaySchema
>

export const VerificationOrbConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationOrbConfigs' })

export type VerificationOrbConfigs = Schema.Schema.Type<typeof VerificationOrbConfigsSchema>

export const VerificationOrbSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['orb', 'ORB']),
    configs: Schema.optionalKey(VerificationOrbConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationOrb' })

export type VerificationOrb = Schema.Schema.Type<typeof VerificationOrbSchema>

export const VerificationPylonConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPylonConfigs' })

export type VerificationPylonConfigs = Schema.Schema.Type<typeof VerificationPylonConfigsSchema>

export const VerificationPylonSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['pylon', 'PYLON']),
    configs: Schema.optionalKey(VerificationPylonConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPylon' })

export type VerificationPylon = Schema.Schema.Type<typeof VerificationPylonSchema>

export const VerificationRepayConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationRepayConfigs' })

export type VerificationRepayConfigs = Schema.Schema.Type<typeof VerificationRepayConfigsSchema>

export const VerificationRepaySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['repay', 'REPAY']),
    configs: Schema.optionalKey(VerificationRepayConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationRepay' })

export type VerificationRepay = Schema.Schema.Type<typeof VerificationRepaySchema>

export const VerificationSquareConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSquareConfigs' })

export type VerificationSquareConfigs = Schema.Schema.Type<typeof VerificationSquareConfigsSchema>

export const VerificationSquareSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['square', 'SQUARE']),
    configs: Schema.optionalKey(VerificationSquareConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSquare' })

export type VerificationSquare = Schema.Schema.Type<typeof VerificationSquareSchema>

export const VerificationSolidGateConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSolidGateConfigs' })

export type VerificationSolidGateConfigs = Schema.Schema.Type<
  typeof VerificationSolidGateConfigsSchema
>

export const VerificationSolidGateSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['solidgate', 'SOLIDGATE']),
    configs: Schema.optionalKey(VerificationSolidGateConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSolidGate' })

export type VerificationSolidGate = Schema.Schema.Type<typeof VerificationSolidGateSchema>

export const VerificationTrelloConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTrelloConfigs' })

export type VerificationTrelloConfigs = Schema.Schema.Type<typeof VerificationTrelloConfigsSchema>

export const VerificationTrelloSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['trello', 'TRELLO']),
    configs: Schema.optionalKey(VerificationTrelloConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTrello' })

export type VerificationTrello = Schema.Schema.Type<typeof VerificationTrelloSchema>

export const VerificationSanityConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSanityConfigs' })

export type VerificationSanityConfigs = Schema.Schema.Type<typeof VerificationSanityConfigsSchema>

export const VerificationSanitySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['sanity', 'SANITY']),
    configs: Schema.optionalKey(VerificationSanityConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSanity' })

export type VerificationSanity = Schema.Schema.Type<typeof VerificationSanitySchema>

export const VerificationEbayConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    environment: Schema.String,
    client_id: Schema.String,
    client_secret: Schema.String,
    dev_id: Schema.String,
    verification_token: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['environment', 'client_id', 'client_secret', 'dev_id', 'verification_token'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationEbayConfigs' })

export type VerificationEbayConfigs = Schema.Schema.Type<typeof VerificationEbayConfigsSchema>

export const VerificationEbaySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['ebay', 'EBAY']),
    configs: Schema.optionalKey(VerificationEbayConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationEbay' })

export type VerificationEbay = Schema.Schema.Type<typeof VerificationEbaySchema>

export const VerificationTelnyxConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ public_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['public_key'].includes(key))),
  )
  .annotate({
    description:
      'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTelnyxConfigs' })

export type VerificationTelnyxConfigs = Schema.Schema.Type<typeof VerificationTelnyxConfigsSchema>

export const VerificationTelnyxSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['telnyx', 'TELNYX']),
    configs: Schema.optionalKey(VerificationTelnyxConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTelnyx' })

export type VerificationTelnyx = Schema.Schema.Type<typeof VerificationTelnyxSchema>

export const VerificationDiscordConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ public_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['public_key'].includes(key))),
  )
  .annotate({
    description:
      'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationDiscordConfigs' })

export type VerificationDiscordConfigs = Schema.Schema.Type<typeof VerificationDiscordConfigsSchema>

export const VerificationDiscordSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['discord', 'DISCORD']),
    configs: Schema.optionalKey(VerificationDiscordConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationDiscord' })

export type VerificationDiscord = Schema.Schema.Type<typeof VerificationDiscordSchema>

export const VerificationTokenIOConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ public_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['public_key'].includes(key))),
  )
  .annotate({
    description:
      'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTokenIOConfigs' })

export type VerificationTokenIOConfigs = Schema.Schema.Type<typeof VerificationTokenIOConfigsSchema>

export const VerificationTokenIOSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['tokenio', 'TOKENIO']),
    configs: Schema.optionalKey(VerificationTokenIOConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTokenIO' })

export type VerificationTokenIO = Schema.Schema.Type<typeof VerificationTokenIOSchema>

export const VerificationFiservConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationFiservConfigs' })

export type VerificationFiservConfigs = Schema.Schema.Type<typeof VerificationFiservConfigsSchema>

export const VerificationFiservSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['fiserv', 'FISERV']),
    configs: Schema.optionalKey(VerificationFiservConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationFiserv' })

export type VerificationFiserv = Schema.Schema.Type<typeof VerificationFiservSchema>

export const VerificationBondsmithConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationBondsmithConfigs' })

export type VerificationBondsmithConfigs = Schema.Schema.Type<
  typeof VerificationBondsmithConfigsSchema
>

export const VerificationBondsmithSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['bondsmith', 'BONDSMITH']),
    configs: Schema.optionalKey(VerificationBondsmithConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationBondsmith' })

export type VerificationBondsmith = Schema.Schema.Type<typeof VerificationBondsmithSchema>

export const VerificationVercelLogDrainsConfigsSchema = Schema.StructWithRest(
  Schema.Struct({
    webhook_secret_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
    vercel_log_drains_secret: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['webhook_secret_key', 'vercel_log_drains_secret'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationVercelLogDrainsConfigs' })

export type VerificationVercelLogDrainsConfigs = Schema.Schema.Type<
  typeof VerificationVercelLogDrainsConfigsSchema
>

export const VerificationVercelLogDrainsSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['vercel_log_drains', 'VERCEL_LOG_DRAINS']),
    configs: Schema.optionalKey(VerificationVercelLogDrainsConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationVercelLogDrains' })

export type VerificationVercelLogDrains = Schema.Schema.Type<
  typeof VerificationVercelLogDrainsSchema
>

export const VerificationVercelConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationVercelConfigs' })

export type VerificationVercelConfigs = Schema.Schema.Type<typeof VerificationVercelConfigsSchema>

export const VerificationVercelSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['vercel', 'VERCEL']),
    configs: Schema.optionalKey(VerificationVercelConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationVercel' })

export type VerificationVercel = Schema.Schema.Type<typeof VerificationVercelSchema>

export const VerificationTebexConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTebexConfigs' })

export type VerificationTebexConfigs = Schema.Schema.Type<typeof VerificationTebexConfigsSchema>

export const VerificationTebexSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['tebex', 'TEBEX']),
    configs: Schema.optionalKey(VerificationTebexConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTebex' })

export type VerificationTebex = Schema.Schema.Type<typeof VerificationTebexSchema>

export const VerificationSlackConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationSlackConfigs' })

export type VerificationSlackConfigs = Schema.Schema.Type<typeof VerificationSlackConfigsSchema>

export const VerificationSlackSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['slack', 'SLACK']),
    configs: Schema.optionalKey(VerificationSlackConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationSlack' })

export type VerificationSlack = Schema.Schema.Type<typeof VerificationSlackSchema>

export const VerificationRazorpayConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationRazorpayConfigs' })

export type VerificationRazorpayConfigs = Schema.Schema.Type<
  typeof VerificationRazorpayConfigsSchema
>

export const VerificationRazorpaySchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['razorpay', 'RAZORPAY']),
    configs: Schema.optionalKey(VerificationRazorpayConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationRazorpay' })

export type VerificationRazorpay = Schema.Schema.Type<typeof VerificationRazorpaySchema>

export const VerificationMailchimpConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationMailchimpConfigs' })

export type VerificationMailchimpConfigs = Schema.Schema.Type<
  typeof VerificationMailchimpConfigsSchema
>

export const VerificationMailchimpSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['mailchimp', 'MAILCHIMP']),
    configs: Schema.optionalKey(VerificationMailchimpConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationMailchimp' })

export type VerificationMailchimp = Schema.Schema.Type<typeof VerificationMailchimpSchema>

export const VerificationPaddleConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPaddleConfigs' })

export type VerificationPaddleConfigs = Schema.Schema.Type<typeof VerificationPaddleConfigsSchema>

export const VerificationPaddleSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['paddle', 'PADDLE']),
    configs: Schema.optionalKey(VerificationPaddleConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPaddle' })

export type VerificationPaddle = Schema.Schema.Type<typeof VerificationPaddleSchema>

export const VerificationPaypalConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_id: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['webhook_id'].includes(key))),
  )
  .annotate({
    description:
      'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPaypalConfigs' })

export type VerificationPaypalConfigs = Schema.Schema.Type<typeof VerificationPaypalConfigsSchema>

export const VerificationPaypalSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['paypal', 'PAYPAL']),
    configs: Schema.optionalKey(VerificationPaypalConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPaypal' })

export type VerificationPaypal = Schema.Schema.Type<typeof VerificationPaypalSchema>

export const VerificationTreezorConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationTreezorConfigs' })

export type VerificationTreezorConfigs = Schema.Schema.Type<typeof VerificationTreezorConfigsSchema>

export const VerificationTreezorSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['treezor', 'TREEZOR']),
    configs: Schema.optionalKey(VerificationTreezorConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationTreezor' })

export type VerificationTreezor = Schema.Schema.Type<typeof VerificationTreezorSchema>

export const VerificationPraxisConfigsSchema = Schema.StructWithRest(
  Schema.Struct({ webhook_secret_key: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['webhook_secret_key'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  })
  .annotate({ identifier: 'VerificationPraxisConfigs' })

export type VerificationPraxisConfigs = Schema.Schema.Type<typeof VerificationPraxisConfigsSchema>

export const VerificationPraxisSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals(['praxis', 'PRAXIS']),
    configs: Schema.optionalKey(VerificationPraxisConfigsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'configs'].includes(key)),
    ),
  )
  .annotate({ identifier: 'VerificationPraxis' })

export type VerificationPraxis = Schema.Schema.Type<typeof VerificationPraxisSchema>

export const VerificationConfigSchema = Schema.NullOr(
  Schema.Union([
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
)
  .annotate({ description: 'The verification configs for the specified verification type' })
  .annotate({ identifier: 'VerificationConfig' })

export type VerificationConfig = Schema.Schema.Type<typeof VerificationConfigSchema>

export const SourceAllowedHTTPMethodSchema = Schema.NullOr(
  Schema.Array(Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])),
)
  .annotate({ description: 'List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.' })
  .annotate({ identifier: 'SourceAllowedHTTPMethod' })

export type SourceAllowedHTTPMethod = Schema.Schema.Type<typeof SourceAllowedHTTPMethodSchema>

export const SourceCustomResponseContentTypeSchema = Schema.Literals(['json', 'text', 'xml'])
  .annotate({ description: 'Content type of the custom response' })
  .annotate({ identifier: 'SourceCustomResponseContentType' })

export type SourceCustomResponseContentType = Schema.Schema.Type<
  typeof SourceCustomResponseContentTypeSchema
>

export const SourceCustomResponseSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      content_type: SourceCustomResponseContentTypeSchema,
      body: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'Body of the custom response' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content_type', 'body'].includes(key)),
    ),
  ),
)
  .annotate({ description: 'Custom response object' })
  .annotate({ identifier: 'SourceCustomResponse' })

export type SourceCustomResponse = Schema.Schema.Type<typeof SourceCustomResponseSchema>

export const SourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the source' }),
    name: Schema.String.annotate({ description: 'Name for the source' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Description of the source' }),
    ),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "A unique URL that must be supplied to your webhook's provider",
    }),
    verification: Schema.optionalKey(VerificationConfigSchema),
    allowed_http_methods: Schema.optionalKey(SourceAllowedHTTPMethodSchema),
    custom_response: Schema.optionalKey(SourceCustomResponseSchema),
    disabled_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the source was disabled' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the source was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the source was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'team_id',
          'url',
          'verification',
          'allowed_http_methods',
          'custom_response',
          'disabled_at',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Associated [Source](#source-object) object' })
  .annotate({ identifier: 'Source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const SourcePaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(SourceSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SourcePaginatedResult' })

export type SourcePaginatedResult = Schema.Schema.Type<typeof SourcePaginatedResultSchema>

export const TopicsValueSchema = Schema.Literals([
  'issue.opened',
  'issue.updated',
  'deprecated.attempt-failed',
  'event.successful',
])
  .annotate({ description: 'Supported topics' })
  .annotate({ identifier: 'TopicsValue' })

export type TopicsValue = Schema.Schema.Type<typeof TopicsValueSchema>

export const ToggleWebhookNotificationsSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean,
    topics: Schema.optionalKey(Schema.NullOr(Schema.Array(TopicsValueSchema))),
    source_id: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'topics', 'source_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ToggleWebhookNotifications' })

export type ToggleWebhookNotifications = Schema.Schema.Type<typeof ToggleWebhookNotificationsSchema>

export const AddCustomHostnameSchema = Schema.StructWithRest(
  Schema.Struct({
    hostname: Schema.String.annotate({
      description: 'The custom hostname to attach to the project',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['hostname'].includes(key))),
  )
  .annotate({ identifier: 'AddCustomHostname' })

export type AddCustomHostname = Schema.Schema.Type<typeof AddCustomHostnameSchema>

export const DeleteCustomDomainSchemaSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String.annotate({ description: 'The custom hostname ID' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'DeleteCustomDomainSchema' })

export type DeleteCustomDomainSchema = Schema.Schema.Type<typeof DeleteCustomDomainSchemaSchema>

export const ListCustomDomainSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      hostname: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      ssl: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            method: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.String),
            txt_name: Schema.optionalKey(Schema.String),
            txt_value: Schema.optionalKey(Schema.String),
            validation_records: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.String),
                    txt_name: Schema.optionalKey(Schema.String),
                    txt_value: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['status', 'txt_name', 'txt_value'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            dcv_delegation_records: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    cname: Schema.optionalKey(Schema.String),
                    cname_target: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['cname', 'cname_target'].includes(key)),
                  ),
                ),
              ),
            ),
            settings: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({ min_tls_version: Schema.optionalKey(Schema.String) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['min_tls_version'].includes(key)),
                ),
              ),
            ),
            bundle_method: Schema.optionalKey(Schema.String),
            wildcard: Schema.optionalKey(Schema.Boolean),
            certificate_authority: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'type',
                'method',
                'status',
                'txt_name',
                'txt_value',
                'validation_records',
                'dcv_delegation_records',
                'settings',
                'bundle_method',
                'wildcard',
                'certificate_authority',
              ].includes(key),
            ),
          ),
        ),
      ),
      verification_errors: Schema.optionalKey(Schema.Array(Schema.String)),
      ownership_verification: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            value: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'name', 'value'].includes(key)),
          ),
        ),
      ),
      created_at: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'hostname',
          'status',
          'ssl',
          'verification_errors',
          'ownership_verification',
          'created_at',
        ].includes(key),
      ),
    ),
  ),
).annotate({ identifier: 'ListCustomDomainSchema' })

export type ListCustomDomainSchema = Schema.Schema.Type<typeof ListCustomDomainSchemaSchema>

export const TransformationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the transformation' }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    name: Schema.String.annotate({
      description: 'A unique, human-friendly name for the transformation',
    }),
    code: Schema.String.annotate({ description: 'JavaScript code to be executed' }),
    encrypted_env: Schema.optionalKey(Schema.NullOr(Schema.String)),
    iv: Schema.optionalKey(Schema.NullOr(Schema.String)),
    env: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.values(input).every((value) =>
              Schema.is(Schema.toEncoded(Schema.String))(value),
            ),
          ),
        ),
      ).annotate({
        description: 'Key-value environment variables to be passed to the transformation',
      }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the transformation was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the transformation was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'team_id',
          'name',
          'code',
          'encrypted_env',
          'iv',
          'env',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Transformation' })

export type Transformation = Schema.Schema.Type<typeof TransformationSchema>

export const TransformationPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(TransformationSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TransformationPaginatedResult' })

export type TransformationPaginatedResult = Schema.Schema.Type<
  typeof TransformationPaginatedResultSchema
>

export const TransformationExecutorOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    request_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    transformation_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    execution_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    log_level: TransformationExecutionLogLevelSchema,
    request: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            headers: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.String,
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.values(input).every((value) =>
                        Schema.is(Schema.toEncoded(Schema.NullOr(Schema.Unknown)))(value),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
            path: Schema.String,
            query: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.NullOr(
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ),
                  Schema.String,
                ]),
              ),
            ),
            parsed_query: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.NullOr(Schema.String),
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                ]),
              ),
            ),
            body: Schema.optionalKey(
              Schema.NullOr(
                Schema.Union([
                  Schema.NullOr(Schema.String),
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                ]),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['headers', 'path', 'query', 'parsed_query', 'body'].includes(key),
            ),
          ),
        ),
      ),
    ),
    console: Schema.optionalKey(Schema.NullOr(Schema.Array(ConsoleLineSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'request_id',
          'transformation_id',
          'execution_id',
          'log_level',
          'request',
          'console',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransformationExecutorOutput' })

export type TransformationExecutorOutput = Schema.Schema.Type<
  typeof TransformationExecutorOutputSchema
>

export const TransformationExecutionPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(TransformationExecutionSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TransformationExecutionPaginatedResult' })

export type TransformationExecutionPaginatedResult = Schema.Schema.Type<
  typeof TransformationExecutionPaginatedResultSchema
>

export const RetryStrategySchema = Schema.Literals(['linear', 'exponential'])
  .annotate({ description: 'Algorithm to use when calculating delay between retries' })
  .annotate({ identifier: 'RetryStrategy' })

export type RetryStrategy = Schema.Schema.Type<typeof RetryStrategySchema>

export const RetryRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('retry').annotate({ description: 'A retry rule must be of type `retry`' }),
    strategy: RetryStrategySchema,
    interval: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Time in MS between each retry',
      }),
    ),
    count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Maximum number of retries to attempt',
      }),
    ),
    response_status_codes: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:([2-5]\d{2})-([2-5]\d{2})|([><=]{1,2})([2-5]\d{2})|!?([2-5]\d{2}))$/,
            ),
          ),
        ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
      ).annotate({
        description:
          'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'strategy', 'interval', 'count', 'response_status_codes'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'RetryRule' })

export type RetryRule = Schema.Schema.Type<typeof RetryRuleSchema>

export const FilterRulePropertySchema = Schema.NullOr(
  Schema.Union([
    Schema.NullOr(Schema.String),
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    Schema.NullOr(Schema.Boolean),
    Schema.NullOr(Schema.Struct({})),
  ]),
)
  .annotate({ description: 'JSON using our filter syntax to filter on request headers' })
  .annotate({ identifier: 'FilterRuleProperty' })

export type FilterRuleProperty = Schema.Schema.Type<typeof FilterRulePropertySchema>

export const FilterRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('filter').annotate({
      description: 'A filter rule must be of type `filter`',
    }),
    headers: Schema.optionalKey(FilterRulePropertySchema),
    body: Schema.optionalKey(FilterRulePropertySchema),
    query: Schema.optionalKey(FilterRulePropertySchema),
    path: Schema.optionalKey(FilterRulePropertySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'headers', 'body', 'query', 'path'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FilterRule' })

export type FilterRule = Schema.Schema.Type<typeof FilterRuleSchema>

export const TransformRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('transform').annotate({
      description: 'A transformation rule must be of type `transformation`',
    }),
    transformation_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'ID of the attached transformation object. Optional input, always set once the rule is defined',
      }),
    ),
    transformation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The unique name of the transformation' }),
          code: Schema.String.annotate({
            description: 'A string representation of your JavaScript (ES6) code to run',
          }),
          env: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.values(input).every((value) =>
                    Schema.is(Schema.toEncoded(Schema.String))(value),
                  ),
                ),
              ),
            ).annotate({
              description:
                'A key-value object of environment variables to encrypt and expose to your transformation code',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        )
        .annotate({
          description:
            'You can optionally define a new transformation while creating a transform rule',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'transformation_id', 'transformation'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TransformRule' })

export type TransformRule = Schema.Schema.Type<typeof TransformRuleSchema>

export const DelayRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('delay').annotate({ description: 'A delay rule must be of type `delay`' }),
    delay: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Delay to introduce in MS',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'delay'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DelayRule' })

export type DelayRule = Schema.Schema.Type<typeof DelayRuleSchema>

export const RuleSchema = Schema.Union([
  RetryRuleSchema,
  FilterRuleSchema,
  TransformRuleSchema,
  DelayRuleSchema,
]).annotate({ identifier: 'Rule' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const ConnectionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the connection' }),
    name: Schema.NullOr(Schema.String).annotate({
      description: 'Unique name of the connection for this source',
    }),
    full_name: Schema.NullOr(Schema.String).annotate({
      description:
        'Full name of the connection concatenated from source, connection and desitnation name',
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Description of the connection',
    }),
    team_id: Schema.String.annotate({ description: 'ID of the project' }),
    destination: DestinationSchema,
    source: SourceSchema,
    rules: Schema.NullOr(Schema.Array(RuleSchema)).annotate({
      description: 'Array of rules configured on the connection',
    }),
    disabled_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the connection was disabled' }),
    paused_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Date the connection was paused' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the connection was last updated' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the connection was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'full_name',
          'description',
          'team_id',
          'destination',
          'source',
          'rules',
          'disabled_at',
          'paused_at',
          'updated_at',
          'created_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Connection' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionPaginatedResultSchema = Schema.StructWithRest(
  Schema.Struct({
    pagination: Schema.optionalKey(SeekPaginationSchema),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    models: Schema.optionalKey(Schema.Array(ConnectionSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['pagination', 'count', 'models'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ConnectionPaginatedResult' })

export type ConnectionPaginatedResult = Schema.Schema.Type<typeof ConnectionPaginatedResultSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

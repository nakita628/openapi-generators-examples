import { t } from 'elysia'

export const OrderByDirectionSchema = t.Union([
  t.Literal('asc'),
  t.Literal('desc'),
  t.Literal('ASC'),
  t.Literal('DESC'),
])

export const SeekPaginationSchema = t.Object(
  {
    order_by: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    dir: t.Optional(t.Union([OrderByDirectionSchema, t.Array(OrderByDirectionSchema)])),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    prev: t.Optional(t.String()),
    next: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const IssueTypeSchema = t.UnionEnum(['delivery', 'transformation', 'backpressure'], {
  description: 'Issue type',
  default: undefined,
})

export const IssueTriggerStrategySchema = t.UnionEnum(['first_attempt', 'final_attempt'], {
  description: 'The strategy uses to open the issue',
  default: undefined,
})

export const IssueTriggerDeliveryConfigsSchema = t.Object(
  {
    strategy: IssueTriggerStrategySchema,
    connections: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
    }),
  },
  { additionalProperties: false, description: "Configurations for a 'delivery' issue trigger" },
)

export const TransformationExecutionLogLevelSchema = t.UnionEnum(
  ['debug', 'info', 'warn', 'error', 'fatal'],
  { description: 'The minimum log level to open the issue on', default: undefined },
)

export const IssueTriggerTransformationConfigsSchema = t.Object(
  {
    log_level: TransformationExecutionLogLevelSchema,
    transformations: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
    }),
  },
  {
    additionalProperties: false,
    description: "Configurations for a 'Transformation' issue trigger",
  },
)

export const IssueTriggerBackpressureDelaySchema = t.Integer({
  minimum: 60000,
  maximum: 86400000,
  description:
    'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
})

export const IssueTriggerBackpressureConfigsSchema = t.Object(
  {
    delay: IssueTriggerBackpressureDelaySchema,
    destinations: t.Union([t.String(), t.Array(t.String())], {
      description:
        'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
    }),
  },
  { additionalProperties: false, description: "Configurations for a 'Backpressure' issue trigger" },
)

export const IssueTriggerReferenceSchema = t.Union(
  [
    IssueTriggerDeliveryConfigsSchema,
    IssueTriggerTransformationConfigsSchema,
    IssueTriggerBackpressureConfigsSchema,
  ],
  { description: 'Configuration object for the specific issue type selected' },
)

export const IssueTriggerSlackChannelSchema = t.Object(
  { channel_name: t.String({ description: 'Channel name' }) },
  { additionalProperties: false, description: 'Slack channel for an issue trigger' },
)

export const IssueTriggerIntegrationChannelSchema = t.Object(
  {},
  { additionalProperties: false, description: 'Integration channel for an issue trigger' },
)

export const IssueTriggerEmailChannelSchema = t.Object(
  {},
  { additionalProperties: false, description: 'Email channel for an issue trigger' },
)

export const IssueTriggerChannelsSchema = t.Union([
  t.Object(
    {
      slack: t.Optional(IssueTriggerSlackChannelSchema),
      opsgenie: t.Optional(IssueTriggerIntegrationChannelSchema),
      email: t.Optional(IssueTriggerEmailChannelSchema),
    },
    {
      additionalProperties: false,
      description: 'Notification channels object for the specific channel type',
    },
  ),
  t.Null(),
])

export const IssueTriggerSchema = t.Object(
  {
    id: t.String({ description: 'ID of the issue trigger' }),
    team_id: t.Optional(t.Union([t.String({ description: 'ID of the project' }), t.Null()])),
    name: t.Optional(
      t.Union([
        t.String({ description: 'Optional unique name to use as reference when using the API' }),
        t.Null(),
      ]),
    ),
    type: IssueTypeSchema,
    configs: IssueTriggerReferenceSchema,
    channels: t.Optional(IssueTriggerChannelsSchema),
    disabled_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue trigger was disabled' }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({
      description: 'ISO timestamp for when the issue trigger was last updated',
    }),
    created_at: t.Date({ description: 'ISO timestamp for when the issue trigger was created' }),
    deleted_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue trigger was deleted' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const IssueTriggerPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(IssueTriggerSchema)),
  },
  { additionalProperties: false },
)

export const APIErrorResponseSchema = t.Object(
  {
    code: t.String({ description: 'Error code' }),
    status: t.Number({ format: 'float', description: 'Status code' }),
    message: t.String({ description: 'Error description' }),
    data: t.Optional(t.Union([t.Object({}), t.Null()])),
  },
  { additionalProperties: false, description: 'Error response model' },
)

export const OperatorsSchema = t.Object(
  {
    gt: t.Optional(t.Union([t.Date(), t.Null()])),
    gte: t.Optional(t.Union([t.Date(), t.Null()])),
    le: t.Optional(t.Union([t.Date(), t.Null()])),
    lte: t.Optional(t.Union([t.Date(), t.Null()])),
    any: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const DeletedIssueTriggerResponseSchema = t.Object(
  { id: t.String() },
  { additionalProperties: false },
)

export const AttemptTriggerSchema = t.Union([
  t.UnionEnum(['INITIAL', 'MANUAL', 'BULK_RETRY', 'UNPAUSE', 'AUTOMATIC'], {
    description: 'How the attempt was triggered',
    default: undefined,
  }),
  t.Null(),
])

export const AttemptErrorCodesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Error code of the delivery attempt', default: undefined },
)

export const AttemptStatusSchema = t.UnionEnum(['FAILED', 'SUCCESSFUL'], {
  description: 'Attempt status',
  default: undefined,
})

export const EventAttemptSchema = t.Union([
  t.Object(
    {
      id: t.String({ description: 'Attempt ID' }),
      team_id: t.String({ description: 'ID of the project' }),
      event_id: t.String({ description: 'Event ID' }),
      destination_id: t.String({ description: 'Destination ID' }),
      response_status: t.Optional(
        t.Union([
          t.Integer({ maximum: 9007199254740991, description: "Attempt's HTTP response code" }),
          t.Null(),
        ]),
      ),
      attempt_number: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Sequential number of attempts (up to and including this one) made for the associated event',
          }),
          t.Null(),
        ]),
      ),
      trigger: t.Optional(AttemptTriggerSchema),
      error_code: t.Optional(AttemptErrorCodesSchema),
      body: t.Optional(
        t.Union([
          t.Union([t.Object({}, { description: 'Response body from the destination' }), t.Null()]),
          t.Union([t.String({ description: 'Response body from the destination' }), t.Null()]),
        ]),
      ),
      requested_url: t.Optional(
        t.Union([
          t.String({ description: 'URL of the destination where delivery was attempted' }),
          t.Null(),
        ]),
      ),
      http_method: t.Optional(
        t.Union([
          t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], {
            description: 'HTTP method used to deliver the attempt',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      bulk_retry_id: t.Optional(
        t.Union([t.String({ description: 'ID of associated bulk retry' }), t.Null()]),
      ),
      status: AttemptStatusSchema,
      successful_at: t.Optional(
        t.Union([t.Date({ description: 'Date the attempt was successful' }), t.Null()]),
      ),
      delivered_at: t.Optional(
        t.Union([t.Date({ description: 'Date the attempt was delivered' }), t.Null()]),
      ),
      responded_at: t.Optional(
        t.Union([
          t.Date({ description: 'Date the destination responded to this attempt' }),
          t.Null(),
        ]),
      ),
      delivery_latency: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Time elapsed between attempt initiation and final delivery (in ms)',
          }),
          t.Null(),
        ]),
      ),
      response_latency: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Time elapsed between attempt initiation and a response from the destination (in ms)',
          }),
          t.Null(),
        ]),
      ),
      updated_at: t.Date({ description: 'Date the attempt was last updated' }),
      created_at: t.Date({ description: 'Date the attempt was created' }),
    },
    { additionalProperties: false },
  ),
  t.Null(),
])

export const EventAttemptPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(EventAttemptSchema)),
  },
  { additionalProperties: false },
)

export const ShortEventDataSchema = t.Union([
  t.Object(
    {
      path: t.String({ description: 'Request path' }),
      query: t.Union([t.String({ description: 'Raw query param string' }), t.Null()]),
      parsed_query: t.Union([
        t.Union([t.Union([t.String(), t.Null()]), t.Object({})], {
          description: 'JSON representation of query params',
        }),
        t.Null(),
      ]),
      headers: t.Union([
        t.Union([t.String(), t.Record(t.String(), t.Union([t.String(), t.Null()]))], {
          description: 'JSON representation of the headers',
        }),
        t.Null(),
      ]),
      body: t.Union([
        t.Union([t.String(), t.Object({}), t.Array(t.Unknown())], {
          description: 'JSON or string representation of the body',
        }),
        t.Null(),
      ]),
      is_large_payload: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Whether the payload is considered large payload and not searchable',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false, description: 'Request data' },
  ),
  t.Null(),
])

export const BookmarkSchema = t.Object(
  {
    id: t.String({ description: 'ID of the bookmark' }),
    team_id: t.String({ description: 'ID of the project' }),
    webhook_id: t.String({ description: 'ID of the associated connection' }),
    event_data_id: t.String({ description: 'ID of the bookmarked event data' }),
    label: t.String({ description: 'Descriptive name of the bookmark' }),
    alias: t.Optional(
      t.Union([t.String({ description: 'Alternate alias for the bookmark' }), t.Null()]),
    ),
    data: t.Optional(ShortEventDataSchema),
    last_used_at: t.Optional(
      t.Union([t.Date({ description: 'Date the bookmark was last manually triggered' }), t.Null()]),
    ),
    updated_at: t.Date({ description: 'Date the bookmark was last updated' }),
    created_at: t.Date({ description: 'Date the bookmark was created' }),
  },
  { additionalProperties: false },
)

export const BookmarkPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(BookmarkSchema)),
  },
  { additionalProperties: false },
)

export const RawBodySchema = t.Object({ body: t.String() }, { additionalProperties: false })

export const EventStatusSchema = t.UnionEnum(
  ['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED'],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    id: t.String({ description: 'ID of the event' }),
    team_id: t.String({ description: 'ID of the project' }),
    webhook_id: t.String({ description: 'ID of the associated connection' }),
    source_id: t.String({ description: 'ID of the associated source' }),
    destination_id: t.String({ description: 'ID of the associated destination' }),
    event_data_id: t.String({ description: 'ID of the event data' }),
    request_id: t.String({ description: 'ID of the request that created the event' }),
    attempts: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of delivery attempts made',
    }),
    last_attempt_at: t.Union([
      t.Date({ description: 'Date of the most recently attempted retry' }),
      t.Null(),
    ]),
    next_attempt_at: t.Union([
      t.Date({ description: 'Date of the next scheduled retry' }),
      t.Null(),
    ]),
    response_status: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Event status' }), t.Null()]),
    ),
    error_code: t.Optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: t.Union([
      t.Date({ description: 'Date of the latest successful attempt' }),
      t.Null(),
    ]),
    cli_id: t.Union([t.String({ description: 'ID of the CLI the event is sent to' }), t.Null()]),
    updated_at: t.Date({ description: 'Date the event was last updated' }),
    created_at: t.Date({ description: 'Date the event was created' }),
    data: t.Optional(ShortEventDataSchema),
  },
  { additionalProperties: false },
)

export const EventArraySchema = t.Array(EventSchema)

export const DeletedBookmarkResponseSchema = t.Object(
  { id: t.String({ description: 'Bookmark ID' }) },
  { additionalProperties: false },
)

export const DestinationRateLimitPeriodSchema = t.Union([
  t.UnionEnum(['second', 'minute', 'hour', 'concurrent'], {
    description:
      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
    default: 'second',
  }),
  t.Null(),
])

export const DestinationHTTPMethodSchema = t.Union([
  t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], {
    description:
      'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
    default: undefined,
  }),
  t.Null(),
])

export const DestinationAuthMethodSignatureConfigSchema = t.Object(
  {},
  { additionalProperties: false, description: "Empty config for the destination's auth method" },
)

export const AuthHookdeckSignatureSchema = t.Object(
  {
    type: t.Literal('HOOKDECK_SIGNATURE', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodSignatureConfigSchema),
  },
  { additionalProperties: false, description: 'Hookdeck Signature' },
)

export const DestinationAuthMethodBasicAuthConfigSchema = t.Object(
  {
    username: t.String({ description: 'Username for basic auth' }),
    password: t.String({ description: 'Password for basic auth' }),
  },
  {
    additionalProperties: false,
    description: "Basic auth config for the destination's auth method",
  },
)

export const AuthBasicAuthSchema = t.Object(
  {
    type: t.Literal('BASIC_AUTH', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodBasicAuthConfigSchema),
  },
  { additionalProperties: false, description: 'Basic Auth' },
)

export const DestinationAuthMethodApiKeyConfigSchema = t.Object(
  {
    key: t.String({ description: 'Key for the API key auth' }),
    api_key: t.String({ description: 'API key for the API key auth' }),
    to: t.Optional(
      t.UnionEnum(['header', 'query'], {
        description: 'Whether the API key should be sent as a header or a query parameter',
        default: 'header',
      }),
    ),
  },
  { additionalProperties: false, description: "API key config for the destination's auth method" },
)

export const AuthAPIKeySchema = t.Object(
  {
    type: t.Literal('API_KEY', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodApiKeyConfigSchema),
  },
  { additionalProperties: false, description: 'API Key' },
)

export const DestinationAuthMethodBearerTokenConfigSchema = t.Object(
  { token: t.String({ description: 'Token for the bearer token auth' }) },
  {
    additionalProperties: false,
    description: "Bearer token config for the destination's auth method",
  },
)

export const AuthBearerTokenSchema = t.Object(
  {
    type: t.Literal('BEARER_TOKEN', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodBearerTokenConfigSchema),
  },
  { additionalProperties: false, description: 'Bearer Token' },
)

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = t.Object(
  {
    client_id: t.String({ description: 'Client id in the auth server' }),
    client_secret: t.String({ description: 'Client secret in the auth server' }),
    scope: t.Optional(t.Union([t.String({ description: 'Scope to access' }), t.Null()])),
    auth_server: t.String({ description: 'URL of the auth server' }),
    authentication_type: t.Optional(
      t.UnionEnum(['basic', 'bearer', 'x-www-form-urlencoded'], {
        description: 'Basic (default), Bearer Authentication or x-www-form-urlencoded',
        default: 'basic',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: "OAuth2 Client Credentials config for the destination's auth method",
  },
)

export const AuthOAuth2ClientCredentialsSchema = t.Object(
  {
    type: t.Literal('OAUTH2_CLIENT_CREDENTIALS', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodOAuth2ClientCredentialsConfigSchema),
  },
  { additionalProperties: false, description: 'OAuth2 Client Credentials' },
)

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = t.Object(
  {
    client_id: t.String({ description: 'Client id in the auth server' }),
    client_secret: t.String({ description: 'Client secret in the auth server' }),
    refresh_token: t.String({ description: 'Refresh token already returned by the auth server' }),
    scope: t.Optional(t.Union([t.String({ description: 'Scope to access' }), t.Null()])),
    auth_server: t.String({ description: 'URL of the auth server' }),
  },
  {
    additionalProperties: false,
    description: "OAuth2 Authorization Code config for the destination's auth method",
  },
)

export const AuthOAuth2AuthorizationCodeSchema = t.Object(
  {
    type: t.Literal('OAUTH2_AUTHORIZATION_CODE', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema),
  },
  { additionalProperties: false, description: 'OAuth2 Authorization Code' },
)

export const DestinationAuthMethodCustomSignatureConfigSchema = t.Object(
  {
    key: t.String({ description: 'Key for the custom signature auth' }),
    signing_secret: t.Optional(
      t.String({
        description:
          'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: "Custom signature config for the destination's auth method",
  },
)

export const AuthCustomSignatureSchema = t.Object(
  {
    type: t.Literal('CUSTOM_SIGNATURE', { description: 'Type of auth method' }),
    config: DestinationAuthMethodCustomSignatureConfigSchema,
  },
  { additionalProperties: false, description: 'Custom Signature' },
)

export const DestinationAuthMethodAwsSignatureConfigSchema = t.Object(
  {
    access_key_id: t.String({ description: 'AWS access key id' }),
    secret_access_key: t.String({ description: 'AWS secret access key' }),
    region: t.Optional(t.Union([t.String({ description: 'AWS region' }), t.Null()])),
    service: t.Optional(t.Union([t.String({ description: 'AWS service' }), t.Null()])),
  },
  {
    additionalProperties: false,
    description: "AWS Signature config for the destination's auth method",
  },
)

export const AuthAwsSignatureSchema = t.Object(
  {
    type: t.Literal('AWS_SIGNATURE', { description: 'Type of auth method' }),
    config: t.Optional(DestinationAuthMethodAwsSignatureConfigSchema),
  },
  { additionalProperties: false, description: 'AWS Signature' },
)

export const DestinationAuthMethodConfigSchema = t.Union(
  [
    AuthHookdeckSignatureSchema,
    AuthBasicAuthSchema,
    AuthAPIKeySchema,
    AuthBearerTokenSchema,
    AuthOAuth2ClientCredentialsSchema,
    AuthOAuth2AuthorizationCodeSchema,
    AuthCustomSignatureSchema,
    AuthAwsSignatureSchema,
  ],
  { description: "Config for the destination's auth method" },
)

export const DestinationSchema = t.Object(
  {
    id: t.String({ description: 'ID of the destination' }),
    name: t.String({ description: 'A unique, human-friendly name for the destination' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the destination' }), t.Null()]),
    ),
    team_id: t.String({ description: 'ID of the project' }),
    path_forwarding_disabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    url: t.Optional(
      t.Union([t.String({ description: 'HTTP endpoint of the destination' }), t.Null()]),
    ),
    cli_path: t.Optional(
      t.Union([t.String({ description: 'Path for the CLI destination' }), t.Null()]),
    ),
    rate_limit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        }),
        t.Null(),
      ]),
    ),
    rate_limit_period: t.Optional(DestinationRateLimitPeriodSchema),
    http_method: t.Optional(DestinationHTTPMethodSchema),
    auth_method: t.Optional(DestinationAuthMethodConfigSchema),
    disabled_at: t.Union([t.Date({ description: 'Date the destination was disabled' }), t.Null()]),
    updated_at: t.Date({ description: 'Date the destination was last updated' }),
    created_at: t.Date({ description: 'Date the destination was created' }),
  },
  {
    additionalProperties: false,
    description: 'Associated [Destination](#destination-object) object',
  },
)

export const DestinationPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(DestinationSchema)),
  },
  { additionalProperties: false },
)

export const BatchOperationSchema = t.Object(
  {
    id: t.String({ description: 'ID of the bulk retry' }),
    team_id: t.String({ description: 'ID of the project' }),
    query: t.Optional(
      t.Union([
        t.Union([t.Record(t.String(), t.Unknown()), t.Union([t.String(), t.Null()])], {
          description: 'Query object to filter records',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Date({ description: 'Date the bulk retry was created' }),
    updated_at: t.Date({ description: 'Last time the bulk retry was updated' }),
    cancelled_at: t.Optional(
      t.Union([t.Date({ description: 'Date the bulk retry was cancelled' }), t.Null()]),
    ),
    completed_at: t.Optional(
      t.Union([t.Date({ description: 'Date the bulk retry was completed' }), t.Null()]),
    ),
    estimated_batch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of batches required to complete the bulk retry',
        }),
        t.Null(),
      ]),
    ),
    estimated_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of estimated events to be retried',
        }),
        t.Null(),
      ]),
    ),
    processed_batch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of batches currently processed',
        }),
        t.Null(),
      ]),
    ),
    completed_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of events that were successfully delivered',
        }),
        t.Null(),
      ]),
    ),
    in_progress: t.Boolean({ description: 'Indicates if the bulk retry is currently in progress' }),
    progress: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description: 'Progression of the batch operations, values 0 - 1',
        }),
        t.Null(),
      ]),
    ),
    failed_count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of events that failed to be delivered',
        }),
        t.Null(),
      ]),
    ),
    number: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const BatchOperationPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(BatchOperationSchema)),
  },
  { additionalProperties: false },
)

export const EventPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(EventSchema)),
  },
  { additionalProperties: false },
)

export const RetriedEventSchema = t.Object(
  {
    id: t.String({ description: 'ID of the event' }),
    team_id: t.String({ description: 'ID of the project' }),
    webhook_id: t.String({ description: 'ID of the associated connection' }),
    source_id: t.String({ description: 'ID of the associated source' }),
    destination_id: t.String({ description: 'ID of the associated destination' }),
    event_data_id: t.String({ description: 'ID of the event data' }),
    request_id: t.String({ description: 'ID of the request that created the event' }),
    attempts: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of delivery attempts made',
    }),
    last_attempt_at: t.Union([
      t.Date({ description: 'Date of the most recently attempted retry' }),
      t.Null(),
    ]),
    next_attempt_at: t.Union([
      t.Date({ description: 'Date of the next scheduled retry' }),
      t.Null(),
    ]),
    response_status: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'Event status' }), t.Null()]),
    ),
    error_code: t.Optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: t.Union([
      t.Date({ description: 'Date of the latest successful attempt' }),
      t.Null(),
    ]),
    cli_id: t.Union([t.String({ description: 'ID of the CLI the event is sent to' }), t.Null()]),
    updated_at: t.Date({ description: 'Date the event was last updated' }),
    created_at: t.Date({ description: 'Date the event was created' }),
    data: t.Optional(ShortEventDataSchema),
  },
  { additionalProperties: false },
)

export const IntegrationProviderSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const IntegrationFeatureSchema = t.UnionEnum(['VERIFICATION', 'HANDSHAKE'], {
  default: undefined,
})

export const HMACAlgorithmsSchema = t.UnionEnum(['md5', 'sha1', 'sha256', 'sha512'], {
  default: undefined,
})

export const HMACIntegrationConfigsSchema = t.Object(
  {
    webhook_secret_key: t.String(),
    algorithm: HMACAlgorithmsSchema,
    header_key: t.String(),
    encoding: t.UnionEnum(['base64', 'hex'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const APIKeyIntegrationConfigsSchema = t.Object(
  { header_key: t.String(), api_key: t.String() },
  { additionalProperties: false },
)

export const HandledAPIKeyIntegrationConfigsSchema = t.Object(
  { api_key: t.String() },
  { additionalProperties: false },
)

export const HandledHMACConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  { additionalProperties: false },
)

export const BasicAuthIntegrationConfigsSchema = t.Object(
  { username: t.String(), password: t.String() },
  { additionalProperties: false },
)

export const ShopifyIntegrationConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  { additionalProperties: false },
)

export const VercelLogDrainsIntegrationConfigsSchema = t.Object(
  {
    webhook_secret_key: t.Optional(t.Union([t.String(), t.Null()])),
    vercel_log_drains_secret: t.String(),
  },
  { additionalProperties: false },
)

export const IntegrationSchema = t.Object(
  {
    id: t.String({ description: 'ID of the integration' }),
    team_id: t.String({ description: 'ID of the project' }),
    label: t.String({ description: 'Label of the integration' }),
    provider: IntegrationProviderSchema,
    features: t.Array(IntegrationFeatureSchema, {
      description: 'List of features to enable (see features list below)',
    }),
    configs: t.Union(
      [
        HMACIntegrationConfigsSchema,
        APIKeyIntegrationConfigsSchema,
        HandledAPIKeyIntegrationConfigsSchema,
        HandledHMACConfigsSchema,
        BasicAuthIntegrationConfigsSchema,
        ShopifyIntegrationConfigsSchema,
        VercelLogDrainsIntegrationConfigsSchema,
        t.Object({}, { additionalProperties: false }),
      ],
      {
        description: 'Decrypted Key/Value object of the associated configuration for that provider',
      },
    ),
    sources: t.Array(t.String({ description: 'ID of the source' }), {
      description: 'List of source IDs the integration is attached to',
    }),
    updated_at: t.Date({ description: 'Date the integration was last updated' }),
    created_at: t.Date({ description: 'Date the integration was created' }),
  },
  { additionalProperties: false },
)

export const IntegrationPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(IntegrationSchema)),
  },
  { additionalProperties: false },
)

export const AttachedIntegrationToSourceSchema = t.Object(
  { success: t.Boolean() },
  { additionalProperties: false },
)

export const DetachedIntegrationFromSourceSchema = t.Object({}, { additionalProperties: false })

export const DeletedIntegrationSchema = t.Object(
  { id: t.String() },
  { additionalProperties: false },
)

export const IssueStatusSchema = t.UnionEnum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'], {
  description: 'Issue status',
  default: undefined,
})

export const DeliveryIssueAggregationKeysSchema = t.Object(
  {
    webhook_id: t.Array(t.String()),
    response_status: t.Array(t.Number({ format: 'float' })),
    error_code: t.Array(AttemptErrorCodesSchema),
  },
  {
    additionalProperties: false,
    description: "Keys used as the aggregation keys a 'delivery' type issue",
  },
)

export const DeliveryIssueReferenceSchema = t.Object(
  { event_id: t.String(), attempt_id: t.String() },
  {
    additionalProperties: false,
    description: 'Reference to the event and attempt an issue is being created for.',
  },
)

export const DeliveryIssueDataSchema = t.Union([
  t.Object(
    { trigger_event: t.Optional(EventSchema), trigger_attempt: t.Optional(EventAttemptSchema) },
    { additionalProperties: false, description: 'Delivery issue data' },
  ),
  t.Null(),
])

export const DeliveryIssueWithDataSchema = t.Object(
  {
    id: t.String({ example: 'iss_YXKv5OdJXCiVwkPhGy', description: 'Issue ID' }),
    team_id: t.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: t.Date({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: t.Date({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: t.Date({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: t.Optional(
      t.Union([t.String({ description: 'Deprecated, will always be set to null' }), t.Null()]),
    ),
    dismissed_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue was dismissed' }),
        t.Null(),
      ]),
    ),
    auto_resolved_at: t.Optional(t.Union([t.Date(), t.Null()])),
    merged_with: t.Optional(t.Union([t.String(), t.Null()])),
    updated_at: t.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: t.String({ description: 'ISO timestamp for when the issue was created' }),
    type: t.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
    data: t.Optional(DeliveryIssueDataSchema),
  },
  { additionalProperties: false, description: 'Delivery issue' },
)

export const TransformationIssueAggregationKeysSchema = t.Object(
  { transformation_id: t.Array(t.String()), log_level: TransformationExecutionLogLevelSchema },
  {
    additionalProperties: false,
    description: "Keys used as the aggregation keys a 'transformation' type issue",
  },
)

export const TransformationIssueReferenceSchema = t.Object(
  {
    transformation_execution_id: t.String(),
    trigger_event_request_transformation_id: t.Optional(
      t.Union([
        t.String({ description: 'Deprecated but still found on historical issues' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Reference to the event request transformation an issue is being created for.',
  },
)

export const ConsoleLineSchema = t.Object(
  {
    type: t.UnionEnum(['error', 'log', 'warn', 'info', 'debug'], { default: undefined }),
    message: t.String(),
  },
  { additionalProperties: false },
)

export const TransformationExecutionSchema = t.Object(
  {
    id: t.String(),
    transformed_event_data_id: t.String(),
    original_event_data_id: t.String(),
    transformation_id: t.String(),
    team_id: t.String({ description: 'ID of the project' }),
    webhook_id: t.String(),
    log_level: TransformationExecutionLogLevelSchema,
    logs: t.Array(ConsoleLineSchema),
    updated_at: t.Date(),
    created_at: t.Date(),
    original_event_data: t.Optional(ShortEventDataSchema),
    transformed_event_data: t.Optional(ShortEventDataSchema),
    issue_id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TransformationIssueDataSchema = t.Union([
  t.Object(
    {
      transformation_execution: TransformationExecutionSchema,
      trigger_attempt: t.Optional(EventAttemptSchema),
    },
    { additionalProperties: false, description: 'Transformation issue data' },
  ),
  t.Null(),
])

export const TransformationIssueWithDataSchema = t.Object(
  {
    id: t.String({ example: 'iss_YXKv5OdJXCiVwkPhGy', description: 'Issue ID' }),
    team_id: t.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: t.Date({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: t.Date({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: t.Date({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: t.Optional(
      t.Union([t.String({ description: 'Deprecated, will always be set to null' }), t.Null()]),
    ),
    dismissed_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue was dismissed' }),
        t.Null(),
      ]),
    ),
    auto_resolved_at: t.Optional(t.Union([t.Date(), t.Null()])),
    merged_with: t.Optional(t.Union([t.String(), t.Null()])),
    updated_at: t.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: t.String({ description: 'ISO timestamp for when the issue was created' }),
    type: t.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
    data: t.Optional(TransformationIssueDataSchema),
  },
  { additionalProperties: false, description: 'Transformation issue' },
)

export const IssueWithDataSchema = t.Union([
  DeliveryIssueWithDataSchema,
  TransformationIssueWithDataSchema,
])

export const IssueWithDataPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(IssueWithDataSchema)),
  },
  { additionalProperties: false },
)

export const IssueCountSchema = t.Object(
  { count: t.Integer({ maximum: 9007199254740991, example: 5, description: 'Number of issues' }) },
  { additionalProperties: false },
)

export const DeliveryIssueSchema = t.Object(
  {
    id: t.String({ example: 'iss_YXKv5OdJXCiVwkPhGy', description: 'Issue ID' }),
    team_id: t.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: t.Date({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: t.Date({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: t.Date({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: t.Optional(
      t.Union([t.String({ description: 'Deprecated, will always be set to null' }), t.Null()]),
    ),
    dismissed_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue was dismissed' }),
        t.Null(),
      ]),
    ),
    auto_resolved_at: t.Optional(t.Union([t.Date(), t.Null()])),
    merged_with: t.Optional(t.Union([t.String(), t.Null()])),
    updated_at: t.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: t.String({ description: 'ISO timestamp for when the issue was created' }),
    type: t.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
  },
  { additionalProperties: false, description: 'Delivery issue' },
)

export const TransformationIssueSchema = t.Object(
  {
    id: t.String({ example: 'iss_YXKv5OdJXCiVwkPhGy', description: 'Issue ID' }),
    team_id: t.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: t.Date({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: t.Date({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: t.Date({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: t.Optional(
      t.Union([t.String({ description: 'Deprecated, will always be set to null' }), t.Null()]),
    ),
    dismissed_at: t.Optional(
      t.Union([
        t.Date({ description: 'ISO timestamp for when the issue was dismissed' }),
        t.Null(),
      ]),
    ),
    auto_resolved_at: t.Optional(t.Union([t.Date(), t.Null()])),
    merged_with: t.Optional(t.Union([t.String(), t.Null()])),
    updated_at: t.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: t.String({ description: 'ISO timestamp for when the issue was created' }),
    type: t.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
  },
  { additionalProperties: false, description: 'Transformation issue' },
)

export const IssueSchema = t.Union([DeliveryIssueSchema, TransformationIssueSchema], {
  description: 'Issue',
})

export const RequestRejectionCauseSchema = t.UnionEnum(
  [
    'SOURCE_DISABLED',
    'NO_CONNECTION',
    'VERIFICATION_FAILED',
    'UNSUPPORTED_HTTP_METHOD',
    'UNSUPPORTED_CONTENT_TYPE',
    'UNPARSABLE_JSON',
    'PAYLOAD_TOO_LARGE',
    'INGESTION_FATAL',
    'UNKNOWN',
  ],
  { default: undefined },
)

export const RequestSchema = t.Object(
  {
    id: t.String({ description: 'ID of the request' }),
    team_id: t.String({ description: 'ID of the project' }),
    verified: t.Union([
      t.Boolean({ description: 'Whether or not the request was verified when received' }),
      t.Null(),
    ]),
    original_event_data_id: t.Union([
      t.String({ description: 'ID of the request data' }),
      t.Null(),
    ]),
    rejection_cause: RequestRejectionCauseSchema,
    ingest_priority: t.Union([
      t.UnionEnum(['NORMAL', 'LOW'], {
        description: 'The priority attributed to the request when received',
        default: undefined,
      }),
      t.Null(),
    ]),
    ingested_at: t.Union([
      t.Date({ description: 'The time the request was originally received' }),
      t.Null(),
    ]),
    source_id: t.String({ description: 'ID of the associated source' }),
    events_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of events created from this request (CLI events not included)',
      }),
      t.Null(),
    ]),
    cli_events_count: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The count of CLI events created from this request',
      }),
      t.Null(),
    ]),
    ignored_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    updated_at: t.Date({ description: 'Date the event was last updated' }),
    created_at: t.Date({ description: '\tDate the event was created' }),
    data: t.Optional(ShortEventDataSchema),
  },
  { additionalProperties: false },
)

export const RequestPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(RequestSchema)),
  },
  { additionalProperties: false },
)

export const RetryRequestSchema = t.Object(
  { request: RequestSchema, events: t.Optional(t.Union([t.Array(EventSchema), t.Null()])) },
  { additionalProperties: false },
)

export const IgnoredEventCauseSchema = t.UnionEnum(
  ['DISABLED', 'FILTERED', 'TRANSFORMATION_FAILED', 'CLI_DISCONNECTED'],
  { default: undefined },
)

export const FilteredMetaSchema = t.Array(
  t.UnionEnum(['body', 'headers', 'path', 'query'], { default: undefined }),
)

export const TransformationFailedMetaSchema = t.Object(
  { transformation_id: t.String() },
  { additionalProperties: false },
)

export const IgnoredEventSchema = t.Object(
  {
    id: t.String(),
    team_id: t.String({ description: 'ID of the project' }),
    webhook_id: t.String(),
    cause: IgnoredEventCauseSchema,
    request_id: t.String(),
    meta: t.Optional(
      t.Union([t.Union([FilteredMetaSchema, TransformationFailedMetaSchema]), t.Null()]),
    ),
    created_at: t.Date(),
  },
  { additionalProperties: false },
)

export const IgnoredEventPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(IgnoredEventSchema)),
  },
  { additionalProperties: false },
)

export const VerificationHMACConfigsSchema = t.Object(
  {
    webhook_secret_key: t.String(),
    algorithm: HMACAlgorithmsSchema,
    header_key: t.String(),
    encoding: t.UnionEnum(['base64', 'base64url', 'hex'], { default: undefined }),
  },
  {
    additionalProperties: false,
    description:
      'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationHMACSchema = t.Object(
  {
    type: t.UnionEnum(['hmac', 'HMAC'], { default: undefined }),
    configs: t.Optional(VerificationHMACConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationBasicAuthConfigsSchema = t.Object(
  { username: t.String(), password: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationBasicAuthSchema = t.Object(
  {
    type: t.UnionEnum(['basic_auth', 'BASIC_AUTH'], { default: undefined }),
    configs: t.Optional(VerificationBasicAuthConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationAPIKeyConfigsSchema = t.Object(
  { header_key: t.String(), api_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationAPIKeySchema = t.Object(
  {
    type: t.UnionEnum(['api_key', 'API_KEY'], { default: undefined }),
    configs: t.Optional(VerificationAPIKeyConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationBridgeConfigsSchema = t.Object(
  { public_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationBridgeSchema = t.Object(
  {
    type: t.UnionEnum(['bridge', 'BRIDGE'], { default: undefined }),
    configs: t.Optional(VerificationBridgeConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationCloudSignalConfigsSchema = t.Object(
  { api_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationCloudSignalSchema = t.Object(
  {
    type: t.UnionEnum(['cloudsignal', 'CLOUDSIGNAL'], { default: undefined }),
    configs: t.Optional(VerificationCloudSignalConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationCourierConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationCourierSchema = t.Object(
  {
    type: t.UnionEnum(['courier', 'COURIER'], { default: undefined }),
    configs: t.Optional(VerificationCourierConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationFrontAppConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationFrontAppSchema = t.Object(
  {
    type: t.UnionEnum(['frontapp', 'FRONTAPP'], { default: undefined }),
    configs: t.Optional(VerificationFrontAppConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTwitterConfigsSchema = t.Object(
  { api_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTwitterSchema = t.Object(
  {
    type: t.UnionEnum(['twitter', 'TWITTER'], { default: undefined }),
    configs: t.Optional(VerificationTwitterConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationStripeConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationStripeSchema = t.Object(
  {
    type: t.UnionEnum(['stripe', 'STRIPE'], { default: undefined }),
    configs: t.Optional(VerificationStripeConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationRechargeConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationRechargeSchema = t.Object(
  {
    type: t.UnionEnum(['recharge', 'RECHARGE'], { default: undefined }),
    configs: t.Optional(VerificationRechargeConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTwilioConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTwilioSchema = t.Object(
  {
    type: t.UnionEnum(['twilio', 'TWILIO'], { default: undefined }),
    configs: t.Optional(VerificationTwilioConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationGitHubConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationGitHubSchema = t.Object(
  {
    type: t.UnionEnum(['github', 'GITHUB'], { default: undefined }),
    configs: t.Optional(VerificationGitHubConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationShopifyConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationShopifySchema = t.Object(
  {
    type: t.UnionEnum(['shopify', 'SHOPIFY'], { default: undefined }),
    configs: t.Optional(VerificationShopifyConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPostmarkConfigsSchema = t.Object(
  { username: t.String(), password: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPostmarkSchema = t.Object(
  {
    type: t.UnionEnum(['postmark', 'POSTMARK'], { default: undefined }),
    configs: t.Optional(VerificationPostmarkConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTypeformConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTypeformSchema = t.Object(
  {
    type: t.UnionEnum(['typeform', 'TYPEFORM'], { default: undefined }),
    configs: t.Optional(VerificationTypeformConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationXeroConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationXeroSchema = t.Object(
  {
    type: t.UnionEnum(['xero', 'XERO'], { default: undefined }),
    configs: t.Optional(VerificationXeroConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSvixConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSvixSchema = t.Object(
  {
    type: t.UnionEnum(['svix', 'SVIX'], { default: undefined }),
    configs: t.Optional(VerificationSvixConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationZoomConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationZoomSchema = t.Object(
  {
    type: t.UnionEnum(['zoom', 'ZOOM'], { default: undefined }),
    configs: t.Optional(VerificationZoomConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationAkeneoConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationAkeneoSchema = t.Object(
  {
    type: t.UnionEnum(['akeneo', 'AKENEO'], { default: undefined }),
    configs: t.Optional(VerificationAkeneoConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationAdyenConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationAdyenSchema = t.Object(
  {
    type: t.UnionEnum(['adyen', 'ADYEN'], { default: undefined }),
    configs: t.Optional(VerificationAdyenConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationGitLabConfigsSchema = t.Object(
  { api_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationGitLabSchema = t.Object(
  {
    type: t.UnionEnum(['gitlab', 'GITLAB'], { default: undefined }),
    configs: t.Optional(VerificationGitLabConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPropertyFinderConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPropertyFinderSchema = t.Object(
  {
    type: t.UnionEnum(['property-finder', 'PROPERTY-FINDER'], { default: undefined }),
    configs: t.Optional(VerificationPropertyFinderConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationWooCommerceConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationWooCommerceSchema = t.Object(
  {
    type: t.UnionEnum(['woocommerce', 'WOOCOMMERCE'], { default: undefined }),
    configs: t.Optional(VerificationWooCommerceConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationOuraConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationOuraSchema = t.Object(
  {
    type: t.UnionEnum(['oura', 'OURA'], { default: undefined }),
    configs: t.Optional(VerificationOuraConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationCommercelayerConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationCommercelayerSchema = t.Object(
  {
    type: t.UnionEnum(['commercelayer', 'COMMERCELAYER'], { default: undefined }),
    configs: t.Optional(VerificationCommercelayerConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationHubspotConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationHubspotSchema = t.Object(
  {
    type: t.UnionEnum(['hubspot', 'HUBSPOT'], { default: undefined }),
    configs: t.Optional(VerificationHubspotConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationMailgunConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationMailgunSchema = t.Object(
  {
    type: t.UnionEnum(['mailgun', 'MAILGUN'], { default: undefined }),
    configs: t.Optional(VerificationMailgunConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPersonaConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPersonaSchema = t.Object(
  {
    type: t.UnionEnum(['persona', 'PERSONA'], { default: undefined }),
    configs: t.Optional(VerificationPersonaConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPipedriveConfigsSchema = t.Object(
  { username: t.String(), password: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPipedriveSchema = t.Object(
  {
    type: t.UnionEnum(['pipedrive', 'PIPEDRIVE'], { default: undefined }),
    configs: t.Optional(VerificationPipedriveConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSendGridConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSendGridSchema = t.Object(
  {
    type: t.UnionEnum(['sendgrid', 'SENDGRID'], { default: undefined }),
    configs: t.Optional(VerificationSendGridConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationWorkOSConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationWorkOSSchema = t.Object(
  {
    type: t.UnionEnum(['workos', 'WORKOS'], { default: undefined }),
    configs: t.Optional(VerificationWorkOSConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSyncteraConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSyncteraSchema = t.Object(
  {
    type: t.UnionEnum(['synctera', 'SYNCTERA'], { default: undefined }),
    configs: t.Optional(VerificationSyncteraConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationAWSSNSConfigsSchema = t.Object(
  {},
  {
    additionalProperties: false,
    description:
      'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationAWSSNSSchema = t.Object(
  {
    type: t.UnionEnum(['aws_sns', 'AWS_SNS'], { default: undefined }),
    configs: t.Optional(VerificationAWSSNSConfigsSchema),
  },
  { additionalProperties: false },
)

export const Verification3dEyeConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  },
)

export const Verification3dEyeSchema = t.Object(
  {
    type: t.UnionEnum(['three_d_eye', 'THREE_D_EYE'], { default: undefined }),
    configs: t.Optional(Verification3dEyeConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTwitchConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTwitchSchema = t.Object(
  {
    type: t.UnionEnum(['twitch', 'TWITCH'], { default: undefined }),
    configs: t.Optional(VerificationTwitchConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationEnodeConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationEnodeSchema = t.Object(
  {
    type: t.UnionEnum(['enode', 'ENODE'], { default: undefined }),
    configs: t.Optional(VerificationEnodeConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationFavroConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationFavroSchema = t.Object(
  {
    type: t.UnionEnum(['favro', 'FAVRO'], { default: undefined }),
    configs: t.Optional(VerificationFavroConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationLinearConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationLinearSchema = t.Object(
  {
    type: t.UnionEnum(['linear', 'LINEAR'], { default: undefined }),
    configs: t.Optional(VerificationLinearConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationShoplineConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationShoplineSchema = t.Object(
  {
    type: t.UnionEnum(['shopline', 'SHOPLINE'], { default: undefined }),
    configs: t.Optional(VerificationShoplineConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationWixConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationWixSchema = t.Object(
  {
    type: t.UnionEnum(['wix', 'WIX'], { default: undefined }),
    configs: t.Optional(VerificationWixConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationNMIPaymentGatewayConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationNMIPaymentGatewaySchema = t.Object(
  {
    type: t.UnionEnum(['nmi', 'NMI'], { default: undefined }),
    configs: t.Optional(VerificationNMIPaymentGatewayConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationOrbConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationOrbSchema = t.Object(
  {
    type: t.UnionEnum(['orb', 'ORB'], { default: undefined }),
    configs: t.Optional(VerificationOrbConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPylonConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPylonSchema = t.Object(
  {
    type: t.UnionEnum(['pylon', 'PYLON'], { default: undefined }),
    configs: t.Optional(VerificationPylonConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationRepayConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationRepaySchema = t.Object(
  {
    type: t.UnionEnum(['repay', 'REPAY'], { default: undefined }),
    configs: t.Optional(VerificationRepayConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSquareConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSquareSchema = t.Object(
  {
    type: t.UnionEnum(['square', 'SQUARE'], { default: undefined }),
    configs: t.Optional(VerificationSquareConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSolidGateConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSolidGateSchema = t.Object(
  {
    type: t.UnionEnum(['solidgate', 'SOLIDGATE'], { default: undefined }),
    configs: t.Optional(VerificationSolidGateConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTrelloConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTrelloSchema = t.Object(
  {
    type: t.UnionEnum(['trello', 'TRELLO'], { default: undefined }),
    configs: t.Optional(VerificationTrelloConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSanityConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSanitySchema = t.Object(
  {
    type: t.UnionEnum(['sanity', 'SANITY'], { default: undefined }),
    configs: t.Optional(VerificationSanityConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationEbayConfigsSchema = t.Object(
  {
    environment: t.String(),
    client_id: t.String(),
    client_secret: t.String(),
    dev_id: t.String(),
    verification_token: t.String(),
  },
  {
    additionalProperties: false,
    description:
      'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationEbaySchema = t.Object(
  {
    type: t.UnionEnum(['ebay', 'EBAY'], { default: undefined }),
    configs: t.Optional(VerificationEbayConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTelnyxConfigsSchema = t.Object(
  { public_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTelnyxSchema = t.Object(
  {
    type: t.UnionEnum(['telnyx', 'TELNYX'], { default: undefined }),
    configs: t.Optional(VerificationTelnyxConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationDiscordConfigsSchema = t.Object(
  { public_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationDiscordSchema = t.Object(
  {
    type: t.UnionEnum(['discord', 'DISCORD'], { default: undefined }),
    configs: t.Optional(VerificationDiscordConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTokenIOConfigsSchema = t.Object(
  { public_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTokenIOSchema = t.Object(
  {
    type: t.UnionEnum(['tokenio', 'TOKENIO'], { default: undefined }),
    configs: t.Optional(VerificationTokenIOConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationFiservConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationFiservSchema = t.Object(
  {
    type: t.UnionEnum(['fiserv', 'FISERV'], { default: undefined }),
    configs: t.Optional(VerificationFiservConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationBondsmithConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationBondsmithSchema = t.Object(
  {
    type: t.UnionEnum(['bondsmith', 'BONDSMITH'], { default: undefined }),
    configs: t.Optional(VerificationBondsmithConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationVercelLogDrainsConfigsSchema = t.Object(
  {
    webhook_secret_key: t.Optional(t.Union([t.String(), t.Null()])),
    vercel_log_drains_secret: t.String(),
  },
  {
    additionalProperties: false,
    description:
      'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationVercelLogDrainsSchema = t.Object(
  {
    type: t.UnionEnum(['vercel_log_drains', 'VERCEL_LOG_DRAINS'], { default: undefined }),
    configs: t.Optional(VerificationVercelLogDrainsConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationVercelConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationVercelSchema = t.Object(
  {
    type: t.UnionEnum(['vercel', 'VERCEL'], { default: undefined }),
    configs: t.Optional(VerificationVercelConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTebexConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTebexSchema = t.Object(
  {
    type: t.UnionEnum(['tebex', 'TEBEX'], { default: undefined }),
    configs: t.Optional(VerificationTebexConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationSlackConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationSlackSchema = t.Object(
  {
    type: t.UnionEnum(['slack', 'SLACK'], { default: undefined }),
    configs: t.Optional(VerificationSlackConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationRazorpayConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationRazorpaySchema = t.Object(
  {
    type: t.UnionEnum(['razorpay', 'RAZORPAY'], { default: undefined }),
    configs: t.Optional(VerificationRazorpayConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationMailchimpConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationMailchimpSchema = t.Object(
  {
    type: t.UnionEnum(['mailchimp', 'MAILCHIMP'], { default: undefined }),
    configs: t.Optional(VerificationMailchimpConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPaddleConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPaddleSchema = t.Object(
  {
    type: t.UnionEnum(['paddle', 'PADDLE'], { default: undefined }),
    configs: t.Optional(VerificationPaddleConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPaypalConfigsSchema = t.Object(
  { webhook_id: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPaypalSchema = t.Object(
  {
    type: t.UnionEnum(['paypal', 'PAYPAL'], { default: undefined }),
    configs: t.Optional(VerificationPaypalConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationTreezorConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationTreezorSchema = t.Object(
  {
    type: t.UnionEnum(['treezor', 'TREEZOR'], { default: undefined }),
    configs: t.Optional(VerificationTreezorConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationPraxisConfigsSchema = t.Object(
  { webhook_secret_key: t.String() },
  {
    additionalProperties: false,
    description:
      'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  },
)

export const VerificationPraxisSchema = t.Object(
  {
    type: t.UnionEnum(['praxis', 'PRAXIS'], { default: undefined }),
    configs: t.Optional(VerificationPraxisConfigsSchema),
  },
  { additionalProperties: false },
)

export const VerificationConfigSchema = t.Union([
  t.Union(
    [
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
    ],
    { description: 'The verification configs for the specified verification type' },
  ),
  t.Null(),
])

export const SourceAllowedHTTPMethodSchema = t.Union([
  t.Array(t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], { default: undefined }), {
    description: 'List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.',
  }),
  t.Null(),
])

export const SourceCustomResponseContentTypeSchema = t.UnionEnum(['json', 'text', 'xml'], {
  description: 'Content type of the custom response',
  default: undefined,
})

export const SourceCustomResponseSchema = t.Union([
  t.Object(
    {
      content_type: SourceCustomResponseContentTypeSchema,
      body: t.String({ maxLength: 1000, description: 'Body of the custom response' }),
    },
    { additionalProperties: false, description: 'Custom response object' },
  ),
  t.Null(),
])

export const SourceSchema = t.Object(
  {
    id: t.String({ description: 'ID of the source' }),
    name: t.String({ description: 'Name for the source' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Description of the source' }), t.Null()]),
    ),
    team_id: t.String({ description: 'ID of the project' }),
    url: t.String({ description: "A unique URL that must be supplied to your webhook's provider" }),
    verification: t.Optional(VerificationConfigSchema),
    allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
    custom_response: t.Optional(SourceCustomResponseSchema),
    disabled_at: t.Union([t.Date({ description: 'Date the source was disabled' }), t.Null()]),
    updated_at: t.Date({ description: 'Date the source was last updated' }),
    created_at: t.Date({ description: 'Date the source was created' }),
  },
  { additionalProperties: false, description: 'Associated [Source](#source-object) object' },
)

export const SourcePaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(SourceSchema)),
  },
  { additionalProperties: false },
)

export const TopicsValueSchema = t.UnionEnum(
  ['issue.opened', 'issue.updated', 'deprecated.attempt-failed', 'event.successful'],
  { description: 'Supported topics', default: undefined },
)

export const ToggleWebhookNotificationsSchema = t.Object(
  {
    enabled: t.Boolean(),
    topics: t.Optional(t.Union([t.Array(TopicsValueSchema), t.Null()])),
    source_id: t.String(),
  },
  { additionalProperties: false },
)

export const AddCustomHostnameSchema = t.Object(
  { hostname: t.String({ description: 'The custom hostname to attach to the project' }) },
  { additionalProperties: false },
)

export const DeleteCustomDomainSchemaSchema = t.Object(
  { id: t.String({ description: 'The custom hostname ID' }) },
  { additionalProperties: false },
)

export const ListCustomDomainSchemaSchema = t.Array(
  t.Object(
    {
      id: t.Optional(t.String()),
      hostname: t.Optional(t.String()),
      status: t.Optional(t.String()),
      ssl: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String()),
            type: t.Optional(t.String()),
            method: t.Optional(t.String()),
            status: t.Optional(t.String()),
            txt_name: t.Optional(t.String()),
            txt_value: t.Optional(t.String()),
            validation_records: t.Optional(
              t.Array(
                t.Object(
                  {
                    status: t.Optional(t.String()),
                    txt_name: t.Optional(t.String()),
                    txt_value: t.Optional(t.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            dcv_delegation_records: t.Optional(
              t.Array(
                t.Object(
                  { cname: t.Optional(t.String()), cname_target: t.Optional(t.String()) },
                  { additionalProperties: false },
                ),
              ),
            ),
            settings: t.Optional(
              t.Object(
                { min_tls_version: t.Optional(t.String()) },
                { additionalProperties: false },
              ),
            ),
            bundle_method: t.Optional(t.String()),
            wildcard: t.Optional(t.Boolean()),
            certificate_authority: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
      verification_errors: t.Optional(t.Array(t.String())),
      ownership_verification: t.Optional(
        t.Object(
          {
            type: t.Optional(t.String()),
            name: t.Optional(t.String()),
            value: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
      created_at: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
)

export const TransformationSchema = t.Object(
  {
    id: t.String({ description: 'ID of the transformation' }),
    team_id: t.String({ description: 'ID of the project' }),
    name: t.String({ description: 'A unique, human-friendly name for the transformation' }),
    code: t.String({ description: 'JavaScript code to be executed' }),
    encrypted_env: t.Optional(t.Union([t.String(), t.Null()])),
    iv: t.Optional(t.Union([t.String(), t.Null()])),
    env: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description: 'Key-value environment variables to be passed to the transformation',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({ description: 'Date the transformation was last updated' }),
    created_at: t.Date({ description: 'Date the transformation was created' }),
  },
  { additionalProperties: false },
)

export const TransformationPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(TransformationSchema)),
  },
  { additionalProperties: false },
)

export const TransformationExecutorOutputSchema = t.Object(
  {
    request_id: t.Optional(t.Union([t.String(), t.Null()])),
    transformation_id: t.Optional(t.Union([t.String(), t.Null()])),
    execution_id: t.Optional(t.Union([t.String(), t.Null()])),
    log_level: TransformationExecutionLogLevelSchema,
    request: t.Optional(
      t.Union([
        t.Object(
          {
            headers: t.Optional(
              t.Union([t.Union([t.String(), t.Record(t.String(), t.Unknown())]), t.Null()]),
            ),
            path: t.String(),
            query: t.Optional(
              t.Union([
                t.Union([
                  t.Union([t.Object({}, { additionalProperties: false }), t.Null()]),
                  t.String(),
                ]),
                t.Null(),
              ]),
            ),
            parsed_query: t.Optional(
              t.Union([
                t.Union([
                  t.Union([t.String(), t.Null()]),
                  t.Object({}, { additionalProperties: false }),
                ]),
                t.Null(),
              ]),
            ),
            body: t.Optional(
              t.Union([
                t.Union([
                  t.Union([t.String(), t.Null()]),
                  t.Object({}, { additionalProperties: false }),
                ]),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
        t.Null(),
      ]),
    ),
    console: t.Optional(t.Union([t.Array(ConsoleLineSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const TransformationExecutionPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(TransformationExecutionSchema)),
  },
  { additionalProperties: false },
)

export const RetryStrategySchema = t.UnionEnum(['linear', 'exponential'], {
  description: 'Algorithm to use when calculating delay between retries',
  default: undefined,
})

export const RetryRuleSchema = t.Object(
  {
    type: t.Literal('retry', { description: 'A retry rule must be of type `retry`' }),
    strategy: RetryStrategySchema,
    interval: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Time in MS between each retry' }),
        t.Null(),
      ]),
    ),
    count: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum number of retries to attempt',
        }),
        t.Null(),
      ]),
    ),
    response_status_codes: t.Optional(
      t.Union([
        t.Array(
          t.String({
            pattern: '^(?:([2-5]\\d{2})-([2-5]\\d{2})|([><=]{1,2})([2-5]\\d{2})|!?([2-5]\\d{2}))$',
          }),
          {
            minItems: 1,
            maxItems: 10,
            description:
              'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FilterRulePropertySchema = t.Union([
  t.Union(
    [
      t.Union([t.String(), t.Null()]),
      t.Union([t.Number({ format: 'float' }), t.Null()]),
      t.Union([t.Boolean(), t.Null()]),
      t.Union([t.Object({}), t.Null()]),
    ],
    { description: 'JSON using our filter syntax to filter on request headers' },
  ),
  t.Null(),
])

export const FilterRuleSchema = t.Object(
  {
    type: t.Literal('filter', { description: 'A filter rule must be of type `filter`' }),
    headers: t.Optional(FilterRulePropertySchema),
    body: t.Optional(FilterRulePropertySchema),
    query: t.Optional(FilterRulePropertySchema),
    path: t.Optional(FilterRulePropertySchema),
  },
  { additionalProperties: false },
)

export const TransformRuleSchema = t.Object(
  {
    type: t.Literal('transform', {
      description: 'A transformation rule must be of type `transformation`',
    }),
    transformation_id: t.Optional(
      t.Union([
        t.String({
          description:
            'ID of the attached transformation object. Optional input, always set once the rule is defined',
        }),
        t.Null(),
      ]),
    ),
    transformation: t.Optional(
      t.Object(
        {
          name: t.String({ description: 'The unique name of the transformation' }),
          code: t.String({
            description: 'A string representation of your JavaScript (ES6) code to run',
          }),
          env: t.Optional(
            t.Union([
              t.Record(t.String(), t.String(), {
                description:
                  'A key-value object of environment variables to encrypt and expose to your transformation code',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'You can optionally define a new transformation while creating a transform rule',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const DelayRuleSchema = t.Object(
  {
    type: t.Literal('delay', { description: 'A delay rule must be of type `delay`' }),
    delay: t.Integer({ maximum: 9007199254740991, description: 'Delay to introduce in MS' }),
  },
  { additionalProperties: false },
)

export const RuleSchema = t.Union([
  RetryRuleSchema,
  FilterRuleSchema,
  TransformRuleSchema,
  DelayRuleSchema,
])

export const ConnectionSchema = t.Object(
  {
    id: t.String({ description: 'ID of the connection' }),
    name: t.Union([
      t.String({ description: 'Unique name of the connection for this source' }),
      t.Null(),
    ]),
    full_name: t.Union([
      t.String({
        description:
          'Full name of the connection concatenated from source, connection and desitnation name',
      }),
      t.Null(),
    ]),
    description: t.Union([t.String({ description: 'Description of the connection' }), t.Null()]),
    team_id: t.String({ description: 'ID of the project' }),
    destination: DestinationSchema,
    source: SourceSchema,
    rules: t.Union([
      t.Array(RuleSchema, { description: 'Array of rules configured on the connection' }),
      t.Null(),
    ]),
    disabled_at: t.Union([t.Date({ description: 'Date the connection was disabled' }), t.Null()]),
    paused_at: t.Union([t.Date({ description: 'Date the connection was paused' }), t.Null()]),
    updated_at: t.Date({ description: 'Date the connection was last updated' }),
    created_at: t.Date({ description: 'Date the connection was created' }),
  },
  { additionalProperties: false },
)

export const ConnectionPaginatedResultSchema = t.Object(
  {
    pagination: t.Optional(SeekPaginationSchema),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    models: t.Optional(t.Array(ConnectionSchema)),
  },
  { additionalProperties: false },
)

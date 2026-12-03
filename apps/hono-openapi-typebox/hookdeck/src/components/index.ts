import { Type, type Static } from 'typebox'

export const OrderByDirectionSchema = Type.Union(
  [Type.Literal('asc'), Type.Literal('desc'), Type.Literal('ASC'), Type.Literal('DESC')],
  { ref: 'OrderByDirection' },
)

export type OrderByDirection = Static<typeof OrderByDirectionSchema>

export const SeekPaginationSchema = Type.Object(
  {
    order_by: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
    dir: Type.Optional(Type.Union([OrderByDirectionSchema, Type.Array(OrderByDirectionSchema)])),
    limit: Type.Optional(Type.Integer()),
    prev: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
  },
  { ref: 'SeekPagination', additionalProperties: false },
)

export type SeekPagination = Static<typeof SeekPaginationSchema>

export const IssueTypeSchema = Type.Union(
  [Type.Literal('delivery'), Type.Literal('transformation'), Type.Literal('backpressure')],
  { ref: 'IssueType', description: 'Issue type' },
)

export type IssueType = Static<typeof IssueTypeSchema>

export const IssueTriggerStrategySchema = Type.Union(
  [Type.Literal('first_attempt'), Type.Literal('final_attempt')],
  { ref: 'IssueTriggerStrategy', description: 'The strategy uses to open the issue' },
)

export type IssueTriggerStrategy = Static<typeof IssueTriggerStrategySchema>

export const IssueTriggerDeliveryConfigsSchema = Type.Object(
  {
    strategy: IssueTriggerStrategySchema,
    connections: Type.Union([Type.String(), Type.Array(Type.String())], {
      description:
        'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
    }),
  },
  {
    ref: 'IssueTriggerDeliveryConfigs',
    additionalProperties: false,
    description: "Configurations for a 'delivery' issue trigger",
  },
)

export type IssueTriggerDeliveryConfigs = Static<typeof IssueTriggerDeliveryConfigsSchema>

export const TransformationExecutionLogLevelSchema = Type.Union(
  [
    Type.Literal('debug'),
    Type.Literal('info'),
    Type.Literal('warn'),
    Type.Literal('error'),
    Type.Literal('fatal'),
  ],
  {
    ref: 'TransformationExecutionLogLevel',
    description: 'The minimum log level to open the issue on',
  },
)

export type TransformationExecutionLogLevel = Static<typeof TransformationExecutionLogLevelSchema>

export const IssueTriggerTransformationConfigsSchema = Type.Object(
  {
    log_level: TransformationExecutionLogLevelSchema,
    transformations: Type.Union([Type.String(), Type.Array(Type.String())], {
      description:
        'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
    }),
  },
  {
    ref: 'IssueTriggerTransformationConfigs',
    additionalProperties: false,
    description: "Configurations for a 'Transformation' issue trigger",
  },
)

export type IssueTriggerTransformationConfigs = Static<
  typeof IssueTriggerTransformationConfigsSchema
>

export const IssueTriggerBackpressureDelaySchema = Type.Integer({
  ref: 'IssueTriggerBackpressureDelay',
  minimum: 60000,
  maximum: 86400000,
  description:
    'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
})

export type IssueTriggerBackpressureDelay = Static<typeof IssueTriggerBackpressureDelaySchema>

export const IssueTriggerBackpressureConfigsSchema = Type.Object(
  {
    delay: IssueTriggerBackpressureDelaySchema,
    destinations: Type.Union([Type.String(), Type.Array(Type.String())], {
      description:
        'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
    }),
  },
  {
    ref: 'IssueTriggerBackpressureConfigs',
    additionalProperties: false,
    description: "Configurations for a 'Backpressure' issue trigger",
  },
)

export type IssueTriggerBackpressureConfigs = Static<typeof IssueTriggerBackpressureConfigsSchema>

export const IssueTriggerReferenceSchema = Type.Union(
  [
    IssueTriggerDeliveryConfigsSchema,
    IssueTriggerTransformationConfigsSchema,
    IssueTriggerBackpressureConfigsSchema,
  ],
  {
    ref: 'IssueTriggerReference',
    description: 'Configuration object for the specific issue type selected',
  },
)

export type IssueTriggerReference = Static<typeof IssueTriggerReferenceSchema>

export const IssueTriggerSlackChannelSchema = Type.Object(
  { channel_name: Type.String({ description: 'Channel name' }) },
  {
    ref: 'IssueTriggerSlackChannel',
    additionalProperties: false,
    description: 'Slack channel for an issue trigger',
  },
)

export type IssueTriggerSlackChannel = Static<typeof IssueTriggerSlackChannelSchema>

export const IssueTriggerIntegrationChannelSchema = Type.Object(
  {},
  {
    ref: 'IssueTriggerIntegrationChannel',
    additionalProperties: false,
    description: 'Integration channel for an issue trigger',
  },
)

export type IssueTriggerIntegrationChannel = Static<typeof IssueTriggerIntegrationChannelSchema>

export const IssueTriggerEmailChannelSchema = Type.Object(
  {},
  {
    ref: 'IssueTriggerEmailChannel',
    additionalProperties: false,
    description: 'Email channel for an issue trigger',
  },
)

export type IssueTriggerEmailChannel = Static<typeof IssueTriggerEmailChannelSchema>

export const IssueTriggerChannelsSchema = Type.Union([
  Type.Object(
    {
      slack: Type.Optional(IssueTriggerSlackChannelSchema),
      opsgenie: Type.Optional(IssueTriggerIntegrationChannelSchema),
      email: Type.Optional(IssueTriggerEmailChannelSchema),
    },
    {
      ref: 'IssueTriggerChannels',
      additionalProperties: false,
      description: 'Notification channels object for the specific channel type',
    },
  ),
  Type.Null(),
])

export type IssueTriggerChannels = Static<typeof IssueTriggerChannelsSchema>

export const IssueTriggerSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the issue trigger' }),
    team_id: Type.Optional(
      Type.Union([Type.String({ description: 'ID of the project' }), Type.Null()]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional unique name to use as reference when using the API' }),
        Type.Null(),
      ]),
    ),
    type: IssueTypeSchema,
    configs: IssueTriggerReferenceSchema,
    channels: Type.Optional(IssueTriggerChannelsSchema),
    disabled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue trigger was disabled',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue trigger was last updated',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue trigger was created',
    }),
    deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue trigger was deleted',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'IssueTrigger', additionalProperties: false },
)

export type IssueTrigger = Static<typeof IssueTriggerSchema>

export const IssueTriggerPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(IssueTriggerSchema)),
  },
  { ref: 'IssueTriggerPaginatedResult', additionalProperties: false },
)

export type IssueTriggerPaginatedResult = Static<typeof IssueTriggerPaginatedResultSchema>

export const APIErrorResponseSchema = Type.Object(
  {
    code: Type.String({ description: 'Error code' }),
    status: Type.Number({ description: 'Status code' }),
    message: Type.String({ description: 'Error description' }),
    data: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
  },
  { ref: 'APIErrorResponse', additionalProperties: false, description: 'Error response model' },
)

export type APIErrorResponse = Static<typeof APIErrorResponseSchema>

export const OperatorsSchema = Type.Object(
  {
    gt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    gte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    le: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lte: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    any: Type.Optional(Type.Boolean()),
  },
  { ref: 'Operators', additionalProperties: false },
)

export type Operators = Static<typeof OperatorsSchema>

export const DeletedIssueTriggerResponseSchema = Type.Object(
  { id: Type.String() },
  { ref: 'DeletedIssueTriggerResponse', additionalProperties: false },
)

export type DeletedIssueTriggerResponse = Static<typeof DeletedIssueTriggerResponseSchema>

export const AttemptTriggerSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('INITIAL'),
      Type.Literal('MANUAL'),
      Type.Literal('BULK_RETRY'),
      Type.Literal('UNPAUSE'),
      Type.Literal('AUTOMATIC'),
    ],
    { ref: 'AttemptTrigger', description: 'How the attempt was triggered' },
  ),
  Type.Null(),
])

export type AttemptTrigger = Static<typeof AttemptTriggerSchema>

export const AttemptErrorCodesSchema = Type.Union(
  [
    Type.Literal('CANCELLED'),
    Type.Literal('TIMEOUT'),
    Type.Literal('NOT_FOUND'),
    Type.Literal('CONNECTION_REFUSED'),
    Type.Literal('CONNECTION_RESET'),
    Type.Literal('MISSING_URL'),
    Type.Literal('CLI'),
    Type.Literal('CLI_UNAVAILABLE'),
    Type.Literal('SELF_SIGNED_CERT'),
    Type.Literal('ERR_TLS_CERT_ALTNAME_INVALID'),
    Type.Literal('ERR_SSL_WRONG_VERSION_NUMBER'),
    Type.Literal('SSL_ERROR_CA_UNKNOWN'),
    Type.Literal('TTL_EXPIRED'),
    Type.Literal('DATA_ARCHIVED'),
    Type.Literal('SSL_CERT_EXPIRED'),
    Type.Literal('BULK_RETRY_CANCELLED'),
    Type.Literal('DNS_LOOKUP_FAILED'),
    Type.Literal('HOST_UNREACHABLE'),
    Type.Literal('PROTOCOL_ERROR'),
    Type.Literal('SOCKET_CLOSED'),
    Type.Literal('OAUTH2_HANDSHAKE_FAILED'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'AttemptErrorCodes', description: 'Error code of the delivery attempt' },
)

export type AttemptErrorCodes = Static<typeof AttemptErrorCodesSchema>

export const AttemptStatusSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('SUCCESSFUL')],
  { ref: 'AttemptStatus', description: 'Attempt status' },
)

export type AttemptStatus = Static<typeof AttemptStatusSchema>

export const EventAttemptSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({ description: 'Attempt ID' }),
      team_id: Type.String({ description: 'ID of the project' }),
      event_id: Type.String({ description: 'Event ID' }),
      destination_id: Type.String({ description: 'Destination ID' }),
      response_status: Type.Optional(
        Type.Union([Type.Integer({ description: "Attempt's HTTP response code" }), Type.Null()]),
      ),
      attempt_number: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Sequential number of attempts (up to and including this one) made for the associated event',
          }),
          Type.Null(),
        ]),
      ),
      trigger: Type.Optional(AttemptTriggerSchema),
      error_code: Type.Optional(AttemptErrorCodesSchema),
      body: Type.Optional(
        Type.Union([
          Type.Union([
            Type.Object({}, { description: 'Response body from the destination' }),
            Type.Null(),
          ]),
          Type.Union([
            Type.String({ description: 'Response body from the destination' }),
            Type.Null(),
          ]),
        ]),
      ),
      requested_url: Type.Optional(
        Type.Union([
          Type.String({ description: 'URL of the destination where delivery was attempted' }),
          Type.Null(),
        ]),
      ),
      http_method: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('GET'),
              Type.Literal('POST'),
              Type.Literal('PUT'),
              Type.Literal('PATCH'),
              Type.Literal('DELETE'),
            ],
            { description: 'HTTP method used to deliver the attempt' },
          ),
          Type.Null(),
        ]),
      ),
      bulk_retry_id: Type.Optional(
        Type.Union([Type.String({ description: 'ID of associated bulk retry' }), Type.Null()]),
      ),
      status: AttemptStatusSchema,
      successful_at: Type.Optional(
        Type.Union([
          Type.String({ format: 'date-time', description: 'Date the attempt was successful' }),
          Type.Null(),
        ]),
      ),
      delivered_at: Type.Optional(
        Type.Union([
          Type.String({ format: 'date-time', description: 'Date the attempt was delivered' }),
          Type.Null(),
        ]),
      ),
      responded_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description: 'Date the destination responded to this attempt',
          }),
          Type.Null(),
        ]),
      ),
      delivery_latency: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'Time elapsed between attempt initiation and final delivery (in ms)',
          }),
          Type.Null(),
        ]),
      ),
      response_latency: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Time elapsed between attempt initiation and a response from the destination (in ms)',
          }),
          Type.Null(),
        ]),
      ),
      updated_at: Type.String({
        format: 'date-time',
        description: 'Date the attempt was last updated',
      }),
      created_at: Type.String({ format: 'date-time', description: 'Date the attempt was created' }),
    },
    { ref: 'EventAttempt', additionalProperties: false },
  ),
  Type.Null(),
])

export type EventAttempt = Static<typeof EventAttemptSchema>

export const EventAttemptPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(EventAttemptSchema)),
  },
  { ref: 'EventAttemptPaginatedResult', additionalProperties: false },
)

export type EventAttemptPaginatedResult = Static<typeof EventAttemptPaginatedResultSchema>

export const ShortEventDataSchema = Type.Union([
  Type.Object(
    {
      path: Type.String({ description: 'Request path' }),
      query: Type.Union([Type.String({ description: 'Raw query param string' }), Type.Null()]),
      parsed_query: Type.Union([
        Type.Union([Type.Union([Type.String(), Type.Null()]), Type.Object({})], {
          description: 'JSON representation of query params',
        }),
        Type.Null(),
      ]),
      headers: Type.Union([
        Type.Union(
          [
            Type.String(),
            Type.Object({}, { additionalProperties: Type.Union([Type.String(), Type.Null()]) }),
          ],
          { description: 'JSON representation of the headers' },
        ),
        Type.Null(),
      ]),
      body: Type.Union([
        Type.Union([Type.String(), Type.Object({}), Type.Array(Type.Any())], {
          description: 'JSON or string representation of the body',
        }),
        Type.Null(),
      ]),
      is_large_payload: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'Whether the payload is considered large payload and not searchable',
          }),
          Type.Null(),
        ]),
      ),
    },
    { ref: 'ShortEventData', additionalProperties: false, description: 'Request data' },
  ),
  Type.Null(),
])

export type ShortEventData = Static<typeof ShortEventDataSchema>

export const BookmarkSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the bookmark' }),
    team_id: Type.String({ description: 'ID of the project' }),
    webhook_id: Type.String({ description: 'ID of the associated connection' }),
    event_data_id: Type.String({ description: 'ID of the bookmarked event data' }),
    label: Type.String({ description: 'Descriptive name of the bookmark' }),
    alias: Type.Optional(
      Type.Union([Type.String({ description: 'Alternate alias for the bookmark' }), Type.Null()]),
    ),
    data: Type.Optional(ShortEventDataSchema),
    last_used_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date the bookmark was last manually triggered',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the bookmark was last updated',
    }),
    created_at: Type.String({ format: 'date-time', description: 'Date the bookmark was created' }),
  },
  { ref: 'Bookmark', additionalProperties: false },
)

export type Bookmark = Static<typeof BookmarkSchema>

export const BookmarkPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(BookmarkSchema)),
  },
  { ref: 'BookmarkPaginatedResult', additionalProperties: false },
)

export type BookmarkPaginatedResult = Static<typeof BookmarkPaginatedResultSchema>

export const RawBodySchema = Type.Object(
  { body: Type.String() },
  { ref: 'RawBody', additionalProperties: false },
)

export type RawBody = Static<typeof RawBodySchema>

export const EventStatusSchema = Type.Union(
  [
    Type.Literal('SCHEDULED'),
    Type.Literal('QUEUED'),
    Type.Literal('HOLD'),
    Type.Literal('SUCCESSFUL'),
    Type.Literal('FAILED'),
  ],
  { ref: 'EventStatus' },
)

export type EventStatus = Static<typeof EventStatusSchema>

export const EventSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the event' }),
    team_id: Type.String({ description: 'ID of the project' }),
    webhook_id: Type.String({ description: 'ID of the associated connection' }),
    source_id: Type.String({ description: 'ID of the associated source' }),
    destination_id: Type.String({ description: 'ID of the associated destination' }),
    event_data_id: Type.String({ description: 'ID of the event data' }),
    request_id: Type.String({ description: 'ID of the request that created the event' }),
    attempts: Type.Integer({ description: 'Number of delivery attempts made' }),
    last_attempt_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Date of the most recently attempted retry',
      }),
      Type.Null(),
    ]),
    next_attempt_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date of the next scheduled retry' }),
      Type.Null(),
    ]),
    response_status: Type.Optional(
      Type.Union([Type.Integer({ description: 'Event status' }), Type.Null()]),
    ),
    error_code: Type.Optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date of the latest successful attempt' }),
      Type.Null(),
    ]),
    cli_id: Type.Union([
      Type.String({ description: 'ID of the CLI the event is sent to' }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the event was last updated',
    }),
    created_at: Type.String({ format: 'date-time', description: 'Date the event was created' }),
    data: Type.Optional(ShortEventDataSchema),
  },
  { ref: 'Event', additionalProperties: false },
)

export type Event = Static<typeof EventSchema>

export const EventArraySchema = Type.Array(EventSchema, { ref: 'EventArray' })

export type EventArray = Static<typeof EventArraySchema>

export const DeletedBookmarkResponseSchema = Type.Object(
  { id: Type.String({ description: 'Bookmark ID' }) },
  { ref: 'DeletedBookmarkResponse', additionalProperties: false },
)

export type DeletedBookmarkResponse = Static<typeof DeletedBookmarkResponseSchema>

export const DestinationRateLimitPeriodSchema = Type.Optional(
  Type.Union([
    Type.Union(
      [
        Type.Literal('second'),
        Type.Literal('minute'),
        Type.Literal('hour'),
        Type.Literal('concurrent'),
      ],
      {
        ref: 'DestinationRateLimitPeriod',
        description:
          'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
        default: 'second',
      },
    ),
    Type.Null(),
  ]),
)

export type DestinationRateLimitPeriod = Static<typeof DestinationRateLimitPeriodSchema>

export const DestinationHTTPMethodSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('GET'),
      Type.Literal('POST'),
      Type.Literal('PUT'),
      Type.Literal('PATCH'),
      Type.Literal('DELETE'),
    ],
    {
      ref: 'DestinationHTTPMethod',
      description:
        'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
    },
  ),
  Type.Null(),
])

export type DestinationHTTPMethod = Static<typeof DestinationHTTPMethodSchema>

export const DestinationAuthMethodSignatureConfigSchema = Type.Object(
  {},
  {
    ref: 'DestinationAuthMethodSignatureConfig',
    additionalProperties: false,
    description: "Empty config for the destination's auth method",
  },
)

export type DestinationAuthMethodSignatureConfig = Static<
  typeof DestinationAuthMethodSignatureConfigSchema
>

export const AuthHookdeckSignatureSchema = Type.Object(
  {
    type: Type.Literal('HOOKDECK_SIGNATURE', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodSignatureConfigSchema),
  },
  { ref: 'AuthHookdeckSignature', additionalProperties: false, description: 'Hookdeck Signature' },
)

export type AuthHookdeckSignature = Static<typeof AuthHookdeckSignatureSchema>

export const DestinationAuthMethodBasicAuthConfigSchema = Type.Object(
  {
    username: Type.String({ description: 'Username for basic auth' }),
    password: Type.String({ description: 'Password for basic auth' }),
  },
  {
    ref: 'DestinationAuthMethodBasicAuthConfig',
    additionalProperties: false,
    description: "Basic auth config for the destination's auth method",
  },
)

export type DestinationAuthMethodBasicAuthConfig = Static<
  typeof DestinationAuthMethodBasicAuthConfigSchema
>

export const AuthBasicAuthSchema = Type.Object(
  {
    type: Type.Literal('BASIC_AUTH', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodBasicAuthConfigSchema),
  },
  { ref: 'AuthBasicAuth', additionalProperties: false, description: 'Basic Auth' },
)

export type AuthBasicAuth = Static<typeof AuthBasicAuthSchema>

export const DestinationAuthMethodApiKeyConfigSchema = Type.Object(
  {
    key: Type.String({ description: 'Key for the API key auth' }),
    api_key: Type.String({ description: 'API key for the API key auth' }),
    to: Type.Optional(
      Type.Union([Type.Literal('header'), Type.Literal('query')], {
        description: 'Whether the API key should be sent as a header or a query parameter',
        default: 'header',
      }),
    ),
  },
  {
    ref: 'DestinationAuthMethodApiKeyConfig',
    additionalProperties: false,
    description: "API key config for the destination's auth method",
  },
)

export type DestinationAuthMethodApiKeyConfig = Static<
  typeof DestinationAuthMethodApiKeyConfigSchema
>

export const AuthAPIKeySchema = Type.Object(
  {
    type: Type.Literal('API_KEY', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodApiKeyConfigSchema),
  },
  { ref: 'AuthAPIKey', additionalProperties: false, description: 'API Key' },
)

export type AuthAPIKey = Static<typeof AuthAPIKeySchema>

export const DestinationAuthMethodBearerTokenConfigSchema = Type.Object(
  { token: Type.String({ description: 'Token for the bearer token auth' }) },
  {
    ref: 'DestinationAuthMethodBearerTokenConfig',
    additionalProperties: false,
    description: "Bearer token config for the destination's auth method",
  },
)

export type DestinationAuthMethodBearerTokenConfig = Static<
  typeof DestinationAuthMethodBearerTokenConfigSchema
>

export const AuthBearerTokenSchema = Type.Object(
  {
    type: Type.Literal('BEARER_TOKEN', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodBearerTokenConfigSchema),
  },
  { ref: 'AuthBearerToken', additionalProperties: false, description: 'Bearer Token' },
)

export type AuthBearerToken = Static<typeof AuthBearerTokenSchema>

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = Type.Object(
  {
    client_id: Type.String({ description: 'Client id in the auth server' }),
    client_secret: Type.String({ description: 'Client secret in the auth server' }),
    scope: Type.Optional(
      Type.Union([Type.String({ description: 'Scope to access' }), Type.Null()]),
    ),
    auth_server: Type.String({ description: 'URL of the auth server' }),
    authentication_type: Type.Optional(
      Type.Union(
        [Type.Literal('basic'), Type.Literal('bearer'), Type.Literal('x-www-form-urlencoded')],
        {
          description: 'Basic (default), Bearer Authentication or x-www-form-urlencoded',
          default: 'basic',
        },
      ),
    ),
  },
  {
    ref: 'DestinationAuthMethodOAuth2ClientCredentialsConfig',
    additionalProperties: false,
    description: "OAuth2 Client Credentials config for the destination's auth method",
  },
)

export type DestinationAuthMethodOAuth2ClientCredentialsConfig = Static<
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema
>

export const AuthOAuth2ClientCredentialsSchema = Type.Object(
  {
    type: Type.Literal('OAUTH2_CLIENT_CREDENTIALS', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodOAuth2ClientCredentialsConfigSchema),
  },
  {
    ref: 'AuthOAuth2ClientCredentials',
    additionalProperties: false,
    description: 'OAuth2 Client Credentials',
  },
)

export type AuthOAuth2ClientCredentials = Static<typeof AuthOAuth2ClientCredentialsSchema>

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = Type.Object(
  {
    client_id: Type.String({ description: 'Client id in the auth server' }),
    client_secret: Type.String({ description: 'Client secret in the auth server' }),
    refresh_token: Type.String({
      description: 'Refresh token already returned by the auth server',
    }),
    scope: Type.Optional(
      Type.Union([Type.String({ description: 'Scope to access' }), Type.Null()]),
    ),
    auth_server: Type.String({ description: 'URL of the auth server' }),
  },
  {
    ref: 'DestinationAuthMethodOAuth2AuthorizationCodeConfig',
    additionalProperties: false,
    description: "OAuth2 Authorization Code config for the destination's auth method",
  },
)

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig = Static<
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema
>

export const AuthOAuth2AuthorizationCodeSchema = Type.Object(
  {
    type: Type.Literal('OAUTH2_AUTHORIZATION_CODE', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema),
  },
  {
    ref: 'AuthOAuth2AuthorizationCode',
    additionalProperties: false,
    description: 'OAuth2 Authorization Code',
  },
)

export type AuthOAuth2AuthorizationCode = Static<typeof AuthOAuth2AuthorizationCodeSchema>

export const DestinationAuthMethodCustomSignatureConfigSchema = Type.Object(
  {
    key: Type.String({ description: 'Key for the custom signature auth' }),
    signing_secret: Type.Optional(
      Type.String({
        description:
          'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
      }),
    ),
  },
  {
    ref: 'DestinationAuthMethodCustomSignatureConfig',
    additionalProperties: false,
    description: "Custom signature config for the destination's auth method",
  },
)

export type DestinationAuthMethodCustomSignatureConfig = Static<
  typeof DestinationAuthMethodCustomSignatureConfigSchema
>

export const AuthCustomSignatureSchema = Type.Object(
  {
    type: Type.Literal('CUSTOM_SIGNATURE', { description: 'Type of auth method' }),
    config: DestinationAuthMethodCustomSignatureConfigSchema,
  },
  { ref: 'AuthCustomSignature', additionalProperties: false, description: 'Custom Signature' },
)

export type AuthCustomSignature = Static<typeof AuthCustomSignatureSchema>

export const DestinationAuthMethodAwsSignatureConfigSchema = Type.Object(
  {
    access_key_id: Type.String({ description: 'AWS access key id' }),
    secret_access_key: Type.String({ description: 'AWS secret access key' }),
    region: Type.Optional(Type.Union([Type.String({ description: 'AWS region' }), Type.Null()])),
    service: Type.Optional(Type.Union([Type.String({ description: 'AWS service' }), Type.Null()])),
  },
  {
    ref: 'DestinationAuthMethodAwsSignatureConfig',
    additionalProperties: false,
    description: "AWS Signature config for the destination's auth method",
  },
)

export type DestinationAuthMethodAwsSignatureConfig = Static<
  typeof DestinationAuthMethodAwsSignatureConfigSchema
>

export const AuthAwsSignatureSchema = Type.Object(
  {
    type: Type.Literal('AWS_SIGNATURE', { description: 'Type of auth method' }),
    config: Type.Optional(DestinationAuthMethodAwsSignatureConfigSchema),
  },
  { ref: 'AuthAwsSignature', additionalProperties: false, description: 'AWS Signature' },
)

export type AuthAwsSignature = Static<typeof AuthAwsSignatureSchema>

export const DestinationAuthMethodConfigSchema = Type.Union(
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
  { ref: 'DestinationAuthMethodConfig', description: "Config for the destination's auth method" },
)

export type DestinationAuthMethodConfig = Static<typeof DestinationAuthMethodConfigSchema>

export const DestinationSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the destination' }),
    name: Type.String({ description: 'A unique, human-friendly name for the destination' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the destination' }), Type.Null()]),
    ),
    team_id: Type.String({ description: 'ID of the project' }),
    path_forwarding_disabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    url: Type.Optional(
      Type.Union([Type.String({ description: 'HTTP endpoint of the destination' }), Type.Null()]),
    ),
    cli_path: Type.Optional(
      Type.Union([Type.String({ description: 'Path for the CLI destination' }), Type.Null()]),
    ),
    rate_limit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
        }),
        Type.Null(),
      ]),
    ),
    rate_limit_period: Type.Optional(DestinationRateLimitPeriodSchema),
    http_method: Type.Optional(DestinationHTTPMethodSchema),
    auth_method: Type.Optional(DestinationAuthMethodConfigSchema),
    disabled_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date the destination was disabled' }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the destination was last updated',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the destination was created',
    }),
  },
  {
    ref: 'Destination',
    additionalProperties: false,
    description: 'Associated [Destination](#destination-object) object',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DestinationPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(DestinationSchema)),
  },
  { ref: 'DestinationPaginatedResult', additionalProperties: false },
)

export type DestinationPaginatedResult = Static<typeof DestinationPaginatedResultSchema>

export const BatchOperationSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the bulk retry' }),
    team_id: Type.String({ description: 'ID of the project' }),
    query: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Object({}, { additionalProperties: Type.Union([Type.Any(), Type.Null()]) }),
            Type.Union([Type.String(), Type.Null()]),
          ],
          { description: 'Query object to filter records' },
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the bulk retry was created',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Last time the bulk retry was updated',
    }),
    cancelled_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Date the bulk retry was cancelled' }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Date the bulk retry was completed' }),
        Type.Null(),
      ]),
    ),
    estimated_batch: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of batches required to complete the bulk retry' }),
        Type.Null(),
      ]),
    ),
    estimated_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of estimated events to be retried' }),
        Type.Null(),
      ]),
    ),
    processed_batch: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of batches currently processed' }),
        Type.Null(),
      ]),
    ),
    completed_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of events that were successfully delivered' }),
        Type.Null(),
      ]),
    ),
    in_progress: Type.Boolean({
      description: 'Indicates if the bulk retry is currently in progress',
    }),
    progress: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Progression of the batch operations, values 0 - 1' }),
        Type.Null(),
      ]),
    ),
    failed_count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Number of events that failed to be delivered' }),
        Type.Null(),
      ]),
    ),
    number: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'BatchOperation', additionalProperties: false },
)

export type BatchOperation = Static<typeof BatchOperationSchema>

export const BatchOperationPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(BatchOperationSchema)),
  },
  { ref: 'BatchOperationPaginatedResult', additionalProperties: false },
)

export type BatchOperationPaginatedResult = Static<typeof BatchOperationPaginatedResultSchema>

export const EventPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(EventSchema)),
  },
  { ref: 'EventPaginatedResult', additionalProperties: false },
)

export type EventPaginatedResult = Static<typeof EventPaginatedResultSchema>

export const RetriedEventSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the event' }),
    team_id: Type.String({ description: 'ID of the project' }),
    webhook_id: Type.String({ description: 'ID of the associated connection' }),
    source_id: Type.String({ description: 'ID of the associated source' }),
    destination_id: Type.String({ description: 'ID of the associated destination' }),
    event_data_id: Type.String({ description: 'ID of the event data' }),
    request_id: Type.String({ description: 'ID of the request that created the event' }),
    attempts: Type.Integer({ description: 'Number of delivery attempts made' }),
    last_attempt_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Date of the most recently attempted retry',
      }),
      Type.Null(),
    ]),
    next_attempt_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date of the next scheduled retry' }),
      Type.Null(),
    ]),
    response_status: Type.Optional(
      Type.Union([Type.Integer({ description: 'Event status' }), Type.Null()]),
    ),
    error_code: Type.Optional(AttemptErrorCodesSchema),
    status: EventStatusSchema,
    successful_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date of the latest successful attempt' }),
      Type.Null(),
    ]),
    cli_id: Type.Union([
      Type.String({ description: 'ID of the CLI the event is sent to' }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the event was last updated',
    }),
    created_at: Type.String({ format: 'date-time', description: 'Date the event was created' }),
    data: Type.Optional(ShortEventDataSchema),
  },
  { ref: 'RetriedEvent', additionalProperties: false },
)

export type RetriedEvent = Static<typeof RetriedEventSchema>

export const IntegrationProviderSchema = Type.Union(
  [
    Type.Literal('HMAC'),
    Type.Literal('BASIC_AUTH'),
    Type.Literal('API_KEY'),
    Type.Literal('BRIDGE'),
    Type.Literal('CLOUDSIGNAL'),
    Type.Literal('COURIER'),
    Type.Literal('FRONTAPP'),
    Type.Literal('TWITTER'),
    Type.Literal('STRIPE'),
    Type.Literal('RECHARGE'),
    Type.Literal('TWILIO'),
    Type.Literal('GITHUB'),
    Type.Literal('SHOPIFY'),
    Type.Literal('POSTMARK'),
    Type.Literal('TYPEFORM'),
    Type.Literal('XERO'),
    Type.Literal('SVIX'),
    Type.Literal('ZOOM'),
    Type.Literal('AKENEO'),
    Type.Literal('ADYEN'),
    Type.Literal('GITLAB'),
    Type.Literal('PROPERTY-FINDER'),
    Type.Literal('WOOCOMMERCE'),
    Type.Literal('OURA'),
    Type.Literal('COMMERCELAYER'),
    Type.Literal('HUBSPOT'),
    Type.Literal('MAILGUN'),
    Type.Literal('PERSONA'),
    Type.Literal('PIPEDRIVE'),
    Type.Literal('SENDGRID'),
    Type.Literal('WORKOS'),
    Type.Literal('SYNCTERA'),
    Type.Literal('AWS_SNS'),
    Type.Literal('THREE_D_EYE'),
    Type.Literal('TWITCH'),
    Type.Literal('ENODE'),
    Type.Literal('FAVRO'),
    Type.Literal('LINEAR'),
    Type.Literal('SHOPLINE'),
    Type.Literal('WIX'),
    Type.Literal('NMI'),
    Type.Literal('ORB'),
    Type.Literal('PYLON'),
    Type.Literal('REPAY'),
    Type.Literal('SQUARE'),
    Type.Literal('SOLIDGATE'),
    Type.Literal('TRELLO'),
    Type.Literal('SANITY'),
    Type.Literal('EBAY'),
    Type.Literal('TELNYX'),
    Type.Literal('DISCORD'),
    Type.Literal('TOKENIO'),
    Type.Literal('FISERV'),
    Type.Literal('BONDSMITH'),
    Type.Literal('VERCEL_LOG_DRAINS'),
    Type.Literal('VERCEL'),
    Type.Literal('TEBEX'),
    Type.Literal('SLACK'),
    Type.Literal('RAZORPAY'),
    Type.Literal('MAILCHIMP'),
    Type.Literal('PADDLE'),
    Type.Literal('PAYPAL'),
    Type.Literal('TREEZOR'),
    Type.Literal('PRAXIS'),
  ],
  { ref: 'IntegrationProvider' },
)

export type IntegrationProvider = Static<typeof IntegrationProviderSchema>

export const IntegrationFeatureSchema = Type.Union(
  [Type.Literal('VERIFICATION'), Type.Literal('HANDSHAKE')],
  { ref: 'IntegrationFeature' },
)

export type IntegrationFeature = Static<typeof IntegrationFeatureSchema>

export const HMACAlgorithmsSchema = Type.Union(
  [Type.Literal('md5'), Type.Literal('sha1'), Type.Literal('sha256'), Type.Literal('sha512')],
  { ref: 'HMACAlgorithms' },
)

export type HMACAlgorithms = Static<typeof HMACAlgorithmsSchema>

export const HMACIntegrationConfigsSchema = Type.Object(
  {
    webhook_secret_key: Type.String(),
    algorithm: HMACAlgorithmsSchema,
    header_key: Type.String(),
    encoding: Type.Union([Type.Literal('base64'), Type.Literal('hex')]),
  },
  { ref: 'HMACIntegrationConfigs', additionalProperties: false },
)

export type HMACIntegrationConfigs = Static<typeof HMACIntegrationConfigsSchema>

export const APIKeyIntegrationConfigsSchema = Type.Object(
  { header_key: Type.String(), api_key: Type.String() },
  { ref: 'APIKeyIntegrationConfigs', additionalProperties: false },
)

export type APIKeyIntegrationConfigs = Static<typeof APIKeyIntegrationConfigsSchema>

export const HandledAPIKeyIntegrationConfigsSchema = Type.Object(
  { api_key: Type.String() },
  { ref: 'HandledAPIKeyIntegrationConfigs', additionalProperties: false },
)

export type HandledAPIKeyIntegrationConfigs = Static<typeof HandledAPIKeyIntegrationConfigsSchema>

export const HandledHMACConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  { ref: 'HandledHMACConfigs', additionalProperties: false },
)

export type HandledHMACConfigs = Static<typeof HandledHMACConfigsSchema>

export const BasicAuthIntegrationConfigsSchema = Type.Object(
  { username: Type.String(), password: Type.String() },
  { ref: 'BasicAuthIntegrationConfigs', additionalProperties: false },
)

export type BasicAuthIntegrationConfigs = Static<typeof BasicAuthIntegrationConfigsSchema>

export const ShopifyIntegrationConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  { ref: 'ShopifyIntegrationConfigs', additionalProperties: false },
)

export type ShopifyIntegrationConfigs = Static<typeof ShopifyIntegrationConfigsSchema>

export const VercelLogDrainsIntegrationConfigsSchema = Type.Object(
  {
    webhook_secret_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vercel_log_drains_secret: Type.String(),
  },
  { ref: 'VercelLogDrainsIntegrationConfigs', additionalProperties: false },
)

export type VercelLogDrainsIntegrationConfigs = Static<
  typeof VercelLogDrainsIntegrationConfigsSchema
>

export const IntegrationSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the integration' }),
    team_id: Type.String({ description: 'ID of the project' }),
    label: Type.String({ description: 'Label of the integration' }),
    provider: IntegrationProviderSchema,
    features: Type.Array(IntegrationFeatureSchema, {
      description: 'List of features to enable (see features list below)',
    }),
    configs: Type.Union(
      [
        HMACIntegrationConfigsSchema,
        APIKeyIntegrationConfigsSchema,
        HandledAPIKeyIntegrationConfigsSchema,
        HandledHMACConfigsSchema,
        BasicAuthIntegrationConfigsSchema,
        ShopifyIntegrationConfigsSchema,
        VercelLogDrainsIntegrationConfigsSchema,
        Type.Object({}, { additionalProperties: false }),
      ],
      {
        description: 'Decrypted Key/Value object of the associated configuration for that provider',
      },
    ),
    sources: Type.Array(Type.String({ description: 'ID of the source' }), {
      description: 'List of source IDs the integration is attached to',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the integration was last updated',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the integration was created',
    }),
  },
  { ref: 'Integration', additionalProperties: false },
)

export type Integration = Static<typeof IntegrationSchema>

export const IntegrationPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(IntegrationSchema)),
  },
  { ref: 'IntegrationPaginatedResult', additionalProperties: false },
)

export type IntegrationPaginatedResult = Static<typeof IntegrationPaginatedResultSchema>

export const AttachedIntegrationToSourceSchema = Type.Object(
  { success: Type.Boolean() },
  { ref: 'AttachedIntegrationToSource', additionalProperties: false },
)

export type AttachedIntegrationToSource = Static<typeof AttachedIntegrationToSourceSchema>

export const DetachedIntegrationFromSourceSchema = Type.Object(
  {},
  { ref: 'DetachedIntegrationFromSource', additionalProperties: false },
)

export type DetachedIntegrationFromSource = Static<typeof DetachedIntegrationFromSourceSchema>

export const DeletedIntegrationSchema = Type.Object(
  { id: Type.String() },
  { ref: 'DeletedIntegration', additionalProperties: false },
)

export type DeletedIntegration = Static<typeof DeletedIntegrationSchema>

export const IssueStatusSchema = Type.Union(
  [
    Type.Literal('OPENED'),
    Type.Literal('IGNORED'),
    Type.Literal('ACKNOWLEDGED'),
    Type.Literal('RESOLVED'),
  ],
  { ref: 'IssueStatus', description: 'Issue status' },
)

export type IssueStatus = Static<typeof IssueStatusSchema>

export const DeliveryIssueAggregationKeysSchema = Type.Object(
  {
    webhook_id: Type.Array(Type.String()),
    response_status: Type.Array(Type.Number()),
    error_code: Type.Array(AttemptErrorCodesSchema),
  },
  {
    ref: 'DeliveryIssueAggregationKeys',
    additionalProperties: false,
    description: "Keys used as the aggregation keys a 'delivery' type issue",
  },
)

export type DeliveryIssueAggregationKeys = Static<typeof DeliveryIssueAggregationKeysSchema>

export const DeliveryIssueReferenceSchema = Type.Object(
  { event_id: Type.String(), attempt_id: Type.String() },
  {
    ref: 'DeliveryIssueReference',
    additionalProperties: false,
    description: 'Reference to the event and attempt an issue is being created for.',
  },
)

export type DeliveryIssueReference = Static<typeof DeliveryIssueReferenceSchema>

export const DeliveryIssueDataSchema = Type.Union([
  Type.Object(
    {
      trigger_event: Type.Optional(EventSchema),
      trigger_attempt: Type.Optional(EventAttemptSchema),
    },
    { ref: 'DeliveryIssueData', additionalProperties: false, description: 'Delivery issue data' },
  ),
  Type.Null(),
])

export type DeliveryIssueData = Static<typeof DeliveryIssueDataSchema>

export const DeliveryIssueWithDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: Type.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was last opened',
    }),
    first_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was first opened',
    }),
    last_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue last occured',
    }),
    last_updated_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Deprecated, will always be set to null' }),
        Type.Null(),
      ]),
    ),
    dismissed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue was dismissed',
        }),
        Type.Null(),
      ]),
    ),
    auto_resolved_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    merged_with: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated_at: Type.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: Type.String({ description: 'ISO timestamp for when the issue was created' }),
    type: Type.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
    data: Type.Optional(DeliveryIssueDataSchema),
  },
  { ref: 'DeliveryIssueWithData', additionalProperties: false, description: 'Delivery issue' },
)

export type DeliveryIssueWithData = Static<typeof DeliveryIssueWithDataSchema>

export const TransformationIssueAggregationKeysSchema = Type.Object(
  {
    transformation_id: Type.Array(Type.String()),
    log_level: TransformationExecutionLogLevelSchema,
  },
  {
    ref: 'TransformationIssueAggregationKeys',
    additionalProperties: false,
    description: "Keys used as the aggregation keys a 'transformation' type issue",
  },
)

export type TransformationIssueAggregationKeys = Static<
  typeof TransformationIssueAggregationKeysSchema
>

export const TransformationIssueReferenceSchema = Type.Object(
  {
    transformation_execution_id: Type.String(),
    trigger_event_request_transformation_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Deprecated but still found on historical issues' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TransformationIssueReference',
    additionalProperties: false,
    description: 'Reference to the event request transformation an issue is being created for.',
  },
)

export type TransformationIssueReference = Static<typeof TransformationIssueReferenceSchema>

export const ConsoleLineSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('error'),
      Type.Literal('log'),
      Type.Literal('warn'),
      Type.Literal('info'),
      Type.Literal('debug'),
    ]),
    message: Type.String(),
  },
  { ref: 'ConsoleLine', additionalProperties: false },
)

export type ConsoleLine = Static<typeof ConsoleLineSchema>

export const TransformationExecutionSchema = Type.Object(
  {
    id: Type.String(),
    transformed_event_data_id: Type.String(),
    original_event_data_id: Type.String(),
    transformation_id: Type.String(),
    team_id: Type.String({ description: 'ID of the project' }),
    webhook_id: Type.String(),
    log_level: TransformationExecutionLogLevelSchema,
    logs: Type.Array(ConsoleLineSchema),
    updated_at: Type.String({ format: 'date-time' }),
    created_at: Type.String({ format: 'date-time' }),
    original_event_data: Type.Optional(ShortEventDataSchema),
    transformed_event_data: Type.Optional(ShortEventDataSchema),
    issue_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TransformationExecution', additionalProperties: false },
)

export type TransformationExecution = Static<typeof TransformationExecutionSchema>

export const TransformationIssueDataSchema = Type.Union([
  Type.Object(
    {
      transformation_execution: TransformationExecutionSchema,
      trigger_attempt: Type.Optional(EventAttemptSchema),
    },
    {
      ref: 'TransformationIssueData',
      additionalProperties: false,
      description: 'Transformation issue data',
    },
  ),
  Type.Null(),
])

export type TransformationIssueData = Static<typeof TransformationIssueDataSchema>

export const TransformationIssueWithDataSchema = Type.Object(
  {
    id: Type.String({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: Type.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was last opened',
    }),
    first_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was first opened',
    }),
    last_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue last occured',
    }),
    last_updated_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Deprecated, will always be set to null' }),
        Type.Null(),
      ]),
    ),
    dismissed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue was dismissed',
        }),
        Type.Null(),
      ]),
    ),
    auto_resolved_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    merged_with: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated_at: Type.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: Type.String({ description: 'ISO timestamp for when the issue was created' }),
    type: Type.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
    data: Type.Optional(TransformationIssueDataSchema),
  },
  {
    ref: 'TransformationIssueWithData',
    additionalProperties: false,
    description: 'Transformation issue',
  },
)

export type TransformationIssueWithData = Static<typeof TransformationIssueWithDataSchema>

export const IssueWithDataSchema = Type.Union(
  [DeliveryIssueWithDataSchema, TransformationIssueWithDataSchema],
  { ref: 'IssueWithData' },
)

export type IssueWithData = Static<typeof IssueWithDataSchema>

export const IssueWithDataPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(IssueWithDataSchema)),
  },
  { ref: 'IssueWithDataPaginatedResult', additionalProperties: false },
)

export type IssueWithDataPaginatedResult = Static<typeof IssueWithDataPaginatedResultSchema>

export const IssueCountSchema = Type.Object(
  { count: Type.Integer({ description: 'Number of issues', examples: [5] }) },
  { ref: 'IssueCount', additionalProperties: false },
)

export type IssueCount = Static<typeof IssueCountSchema>

export const DeliveryIssueSchema = Type.Object(
  {
    id: Type.String({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: Type.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was last opened',
    }),
    first_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was first opened',
    }),
    last_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue last occured',
    }),
    last_updated_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Deprecated, will always be set to null' }),
        Type.Null(),
      ]),
    ),
    dismissed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue was dismissed',
        }),
        Type.Null(),
      ]),
    ),
    auto_resolved_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    merged_with: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated_at: Type.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: Type.String({ description: 'ISO timestamp for when the issue was created' }),
    type: Type.Literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
  },
  { ref: 'DeliveryIssue', additionalProperties: false, description: 'Delivery issue' },
)

export type DeliveryIssue = Static<typeof DeliveryIssueSchema>

export const TransformationIssueSchema = Type.Object(
  {
    id: Type.String({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: Type.String({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was last opened',
    }),
    first_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue was first opened',
    }),
    last_seen_at: Type.String({
      format: 'date-time',
      description: 'ISO timestamp for when the issue last occured',
    }),
    last_updated_by: Type.Optional(
      Type.Union([
        Type.String({ description: 'Deprecated, will always be set to null' }),
        Type.Null(),
      ]),
    ),
    dismissed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'ISO timestamp for when the issue was dismissed',
        }),
        Type.Null(),
      ]),
    ),
    auto_resolved_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    merged_with: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updated_at: Type.String({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: Type.String({ description: 'ISO timestamp for when the issue was created' }),
    type: Type.Literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
  },
  { ref: 'TransformationIssue', additionalProperties: false, description: 'Transformation issue' },
)

export type TransformationIssue = Static<typeof TransformationIssueSchema>

export const IssueSchema = Type.Union([DeliveryIssueSchema, TransformationIssueSchema], {
  ref: 'Issue',
  description: 'Issue',
})

export type Issue = Static<typeof IssueSchema>

export const RequestRejectionCauseSchema = Type.Union(
  [
    Type.Literal('SOURCE_DISABLED'),
    Type.Literal('NO_CONNECTION'),
    Type.Literal('VERIFICATION_FAILED'),
    Type.Literal('UNSUPPORTED_HTTP_METHOD'),
    Type.Literal('UNSUPPORTED_CONTENT_TYPE'),
    Type.Literal('UNPARSABLE_JSON'),
    Type.Literal('PAYLOAD_TOO_LARGE'),
    Type.Literal('INGESTION_FATAL'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'RequestRejectionCause' },
)

export type RequestRejectionCause = Static<typeof RequestRejectionCauseSchema>

export const RequestSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the request' }),
    team_id: Type.String({ description: 'ID of the project' }),
    verified: Type.Union([
      Type.Boolean({ description: 'Whether or not the request was verified when received' }),
      Type.Null(),
    ]),
    original_event_data_id: Type.Union([
      Type.String({ description: 'ID of the request data' }),
      Type.Null(),
    ]),
    rejection_cause: RequestRejectionCauseSchema,
    ingest_priority: Type.Union([
      Type.Union([Type.Literal('NORMAL'), Type.Literal('LOW')], {
        description: 'The priority attributed to the request when received',
      }),
      Type.Null(),
    ]),
    ingested_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The time the request was originally received',
      }),
      Type.Null(),
    ]),
    source_id: Type.String({ description: 'ID of the associated source' }),
    events_count: Type.Union([
      Type.Integer({
        description: 'The count of events created from this request (CLI events not included)',
      }),
      Type.Null(),
    ]),
    cli_events_count: Type.Union([
      Type.Integer({ description: 'The count of CLI events created from this request' }),
      Type.Null(),
    ]),
    ignored_count: Type.Union([Type.Integer(), Type.Null()]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the event was last updated',
    }),
    created_at: Type.String({ format: 'date-time', description: '\tDate the event was created' }),
    data: Type.Optional(ShortEventDataSchema),
  },
  { ref: 'Request', additionalProperties: false },
)

export type Request = Static<typeof RequestSchema>

export const RequestPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(RequestSchema)),
  },
  { ref: 'RequestPaginatedResult', additionalProperties: false },
)

export type RequestPaginatedResult = Static<typeof RequestPaginatedResultSchema>

export const RetryRequestSchema = Type.Object(
  {
    request: RequestSchema,
    events: Type.Optional(Type.Union([Type.Array(EventSchema), Type.Null()])),
  },
  { ref: 'RetryRequest', additionalProperties: false },
)

export type RetryRequest = Static<typeof RetryRequestSchema>

export const IgnoredEventCauseSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('FILTERED'),
    Type.Literal('TRANSFORMATION_FAILED'),
    Type.Literal('CLI_DISCONNECTED'),
  ],
  { ref: 'IgnoredEventCause' },
)

export type IgnoredEventCause = Static<typeof IgnoredEventCauseSchema>

export const FilteredMetaSchema = Type.Array(
  Type.Union([
    Type.Literal('body'),
    Type.Literal('headers'),
    Type.Literal('path'),
    Type.Literal('query'),
  ]),
  { ref: 'FilteredMeta' },
)

export type FilteredMeta = Static<typeof FilteredMetaSchema>

export const TransformationFailedMetaSchema = Type.Object(
  { transformation_id: Type.String() },
  { ref: 'TransformationFailedMeta', additionalProperties: false },
)

export type TransformationFailedMeta = Static<typeof TransformationFailedMetaSchema>

export const IgnoredEventSchema = Type.Object(
  {
    id: Type.String(),
    team_id: Type.String({ description: 'ID of the project' }),
    webhook_id: Type.String(),
    cause: IgnoredEventCauseSchema,
    request_id: Type.String(),
    meta: Type.Optional(
      Type.Union([Type.Union([FilteredMetaSchema, TransformationFailedMetaSchema]), Type.Null()]),
    ),
    created_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'IgnoredEvent', additionalProperties: false },
)

export type IgnoredEvent = Static<typeof IgnoredEventSchema>

export const IgnoredEventPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(IgnoredEventSchema)),
  },
  { ref: 'IgnoredEventPaginatedResult', additionalProperties: false },
)

export type IgnoredEventPaginatedResult = Static<typeof IgnoredEventPaginatedResultSchema>

export const VerificationHMACConfigsSchema = Type.Object(
  {
    webhook_secret_key: Type.String(),
    algorithm: HMACAlgorithmsSchema,
    header_key: Type.String(),
    encoding: Type.Union([Type.Literal('base64'), Type.Literal('base64url'), Type.Literal('hex')]),
  },
  {
    ref: 'VerificationHMACConfigs',
    additionalProperties: false,
    description:
      'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationHMACConfigs = Static<typeof VerificationHMACConfigsSchema>

export const VerificationHMACSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('hmac'), Type.Literal('HMAC')]),
    configs: Type.Optional(VerificationHMACConfigsSchema),
  },
  { ref: 'VerificationHMAC', additionalProperties: false },
)

export type VerificationHMAC = Static<typeof VerificationHMACSchema>

export const VerificationBasicAuthConfigsSchema = Type.Object(
  { username: Type.String(), password: Type.String() },
  {
    ref: 'VerificationBasicAuthConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationBasicAuthConfigs = Static<typeof VerificationBasicAuthConfigsSchema>

export const VerificationBasicAuthSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('basic_auth'), Type.Literal('BASIC_AUTH')]),
    configs: Type.Optional(VerificationBasicAuthConfigsSchema),
  },
  { ref: 'VerificationBasicAuth', additionalProperties: false },
)

export type VerificationBasicAuth = Static<typeof VerificationBasicAuthSchema>

export const VerificationAPIKeyConfigsSchema = Type.Object(
  { header_key: Type.String(), api_key: Type.String() },
  {
    ref: 'VerificationAPIKeyConfigs',
    additionalProperties: false,
    description:
      'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationAPIKeyConfigs = Static<typeof VerificationAPIKeyConfigsSchema>

export const VerificationAPIKeySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('api_key'), Type.Literal('API_KEY')]),
    configs: Type.Optional(VerificationAPIKeyConfigsSchema),
  },
  { ref: 'VerificationAPIKey', additionalProperties: false },
)

export type VerificationAPIKey = Static<typeof VerificationAPIKeySchema>

export const VerificationBridgeConfigsSchema = Type.Object(
  { public_key: Type.String() },
  {
    ref: 'VerificationBridgeConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationBridgeConfigs = Static<typeof VerificationBridgeConfigsSchema>

export const VerificationBridgeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('bridge'), Type.Literal('BRIDGE')]),
    configs: Type.Optional(VerificationBridgeConfigsSchema),
  },
  { ref: 'VerificationBridge', additionalProperties: false },
)

export type VerificationBridge = Static<typeof VerificationBridgeSchema>

export const VerificationCloudSignalConfigsSchema = Type.Object(
  { api_key: Type.String() },
  {
    ref: 'VerificationCloudSignalConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationCloudSignalConfigs = Static<typeof VerificationCloudSignalConfigsSchema>

export const VerificationCloudSignalSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('cloudsignal'), Type.Literal('CLOUDSIGNAL')]),
    configs: Type.Optional(VerificationCloudSignalConfigsSchema),
  },
  { ref: 'VerificationCloudSignal', additionalProperties: false },
)

export type VerificationCloudSignal = Static<typeof VerificationCloudSignalSchema>

export const VerificationCourierConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationCourierConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationCourierConfigs = Static<typeof VerificationCourierConfigsSchema>

export const VerificationCourierSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('courier'), Type.Literal('COURIER')]),
    configs: Type.Optional(VerificationCourierConfigsSchema),
  },
  { ref: 'VerificationCourier', additionalProperties: false },
)

export type VerificationCourier = Static<typeof VerificationCourierSchema>

export const VerificationFrontAppConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationFrontAppConfigs',
    additionalProperties: false,
    description:
      'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationFrontAppConfigs = Static<typeof VerificationFrontAppConfigsSchema>

export const VerificationFrontAppSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('frontapp'), Type.Literal('FRONTAPP')]),
    configs: Type.Optional(VerificationFrontAppConfigsSchema),
  },
  { ref: 'VerificationFrontApp', additionalProperties: false },
)

export type VerificationFrontApp = Static<typeof VerificationFrontAppSchema>

export const VerificationTwitterConfigsSchema = Type.Object(
  { api_key: Type.String() },
  {
    ref: 'VerificationTwitterConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTwitterConfigs = Static<typeof VerificationTwitterConfigsSchema>

export const VerificationTwitterSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('twitter'), Type.Literal('TWITTER')]),
    configs: Type.Optional(VerificationTwitterConfigsSchema),
  },
  { ref: 'VerificationTwitter', additionalProperties: false },
)

export type VerificationTwitter = Static<typeof VerificationTwitterSchema>

export const VerificationStripeConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationStripeConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationStripeConfigs = Static<typeof VerificationStripeConfigsSchema>

export const VerificationStripeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('stripe'), Type.Literal('STRIPE')]),
    configs: Type.Optional(VerificationStripeConfigsSchema),
  },
  { ref: 'VerificationStripe', additionalProperties: false },
)

export type VerificationStripe = Static<typeof VerificationStripeSchema>

export const VerificationRechargeConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationRechargeConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationRechargeConfigs = Static<typeof VerificationRechargeConfigsSchema>

export const VerificationRechargeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('recharge'), Type.Literal('RECHARGE')]),
    configs: Type.Optional(VerificationRechargeConfigsSchema),
  },
  { ref: 'VerificationRecharge', additionalProperties: false },
)

export type VerificationRecharge = Static<typeof VerificationRechargeSchema>

export const VerificationTwilioConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTwilioConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTwilioConfigs = Static<typeof VerificationTwilioConfigsSchema>

export const VerificationTwilioSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('twilio'), Type.Literal('TWILIO')]),
    configs: Type.Optional(VerificationTwilioConfigsSchema),
  },
  { ref: 'VerificationTwilio', additionalProperties: false },
)

export type VerificationTwilio = Static<typeof VerificationTwilioSchema>

export const VerificationGitHubConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationGitHubConfigs',
    additionalProperties: false,
    description:
      'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationGitHubConfigs = Static<typeof VerificationGitHubConfigsSchema>

export const VerificationGitHubSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('github'), Type.Literal('GITHUB')]),
    configs: Type.Optional(VerificationGitHubConfigsSchema),
  },
  { ref: 'VerificationGitHub', additionalProperties: false },
)

export type VerificationGitHub = Static<typeof VerificationGitHubSchema>

export const VerificationShopifyConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationShopifyConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationShopifyConfigs = Static<typeof VerificationShopifyConfigsSchema>

export const VerificationShopifySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('shopify'), Type.Literal('SHOPIFY')]),
    configs: Type.Optional(VerificationShopifyConfigsSchema),
  },
  { ref: 'VerificationShopify', additionalProperties: false },
)

export type VerificationShopify = Static<typeof VerificationShopifySchema>

export const VerificationPostmarkConfigsSchema = Type.Object(
  { username: Type.String(), password: Type.String() },
  {
    ref: 'VerificationPostmarkConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPostmarkConfigs = Static<typeof VerificationPostmarkConfigsSchema>

export const VerificationPostmarkSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('postmark'), Type.Literal('POSTMARK')]),
    configs: Type.Optional(VerificationPostmarkConfigsSchema),
  },
  { ref: 'VerificationPostmark', additionalProperties: false },
)

export type VerificationPostmark = Static<typeof VerificationPostmarkSchema>

export const VerificationTypeformConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTypeformConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTypeformConfigs = Static<typeof VerificationTypeformConfigsSchema>

export const VerificationTypeformSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('typeform'), Type.Literal('TYPEFORM')]),
    configs: Type.Optional(VerificationTypeformConfigsSchema),
  },
  { ref: 'VerificationTypeform', additionalProperties: false },
)

export type VerificationTypeform = Static<typeof VerificationTypeformSchema>

export const VerificationXeroConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationXeroConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationXeroConfigs = Static<typeof VerificationXeroConfigsSchema>

export const VerificationXeroSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('xero'), Type.Literal('XERO')]),
    configs: Type.Optional(VerificationXeroConfigsSchema),
  },
  { ref: 'VerificationXero', additionalProperties: false },
)

export type VerificationXero = Static<typeof VerificationXeroSchema>

export const VerificationSvixConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSvixConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSvixConfigs = Static<typeof VerificationSvixConfigsSchema>

export const VerificationSvixSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('svix'), Type.Literal('SVIX')]),
    configs: Type.Optional(VerificationSvixConfigsSchema),
  },
  { ref: 'VerificationSvix', additionalProperties: false },
)

export type VerificationSvix = Static<typeof VerificationSvixSchema>

export const VerificationZoomConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationZoomConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationZoomConfigs = Static<typeof VerificationZoomConfigsSchema>

export const VerificationZoomSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('zoom'), Type.Literal('ZOOM')]),
    configs: Type.Optional(VerificationZoomConfigsSchema),
  },
  { ref: 'VerificationZoom', additionalProperties: false },
)

export type VerificationZoom = Static<typeof VerificationZoomSchema>

export const VerificationAkeneoConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationAkeneoConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationAkeneoConfigs = Static<typeof VerificationAkeneoConfigsSchema>

export const VerificationAkeneoSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('akeneo'), Type.Literal('AKENEO')]),
    configs: Type.Optional(VerificationAkeneoConfigsSchema),
  },
  { ref: 'VerificationAkeneo', additionalProperties: false },
)

export type VerificationAkeneo = Static<typeof VerificationAkeneoSchema>

export const VerificationAdyenConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationAdyenConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationAdyenConfigs = Static<typeof VerificationAdyenConfigsSchema>

export const VerificationAdyenSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('adyen'), Type.Literal('ADYEN')]),
    configs: Type.Optional(VerificationAdyenConfigsSchema),
  },
  { ref: 'VerificationAdyen', additionalProperties: false },
)

export type VerificationAdyen = Static<typeof VerificationAdyenSchema>

export const VerificationGitLabConfigsSchema = Type.Object(
  { api_key: Type.String() },
  {
    ref: 'VerificationGitLabConfigs',
    additionalProperties: false,
    description:
      'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationGitLabConfigs = Static<typeof VerificationGitLabConfigsSchema>

export const VerificationGitLabSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('gitlab'), Type.Literal('GITLAB')]),
    configs: Type.Optional(VerificationGitLabConfigsSchema),
  },
  { ref: 'VerificationGitLab', additionalProperties: false },
)

export type VerificationGitLab = Static<typeof VerificationGitLabSchema>

export const VerificationPropertyFinderConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationPropertyFinderConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPropertyFinderConfigs = Static<
  typeof VerificationPropertyFinderConfigsSchema
>

export const VerificationPropertyFinderSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('property-finder'), Type.Literal('PROPERTY-FINDER')]),
    configs: Type.Optional(VerificationPropertyFinderConfigsSchema),
  },
  { ref: 'VerificationPropertyFinder', additionalProperties: false },
)

export type VerificationPropertyFinder = Static<typeof VerificationPropertyFinderSchema>

export const VerificationWooCommerceConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationWooCommerceConfigs',
    additionalProperties: false,
    description:
      'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationWooCommerceConfigs = Static<typeof VerificationWooCommerceConfigsSchema>

export const VerificationWooCommerceSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('woocommerce'), Type.Literal('WOOCOMMERCE')]),
    configs: Type.Optional(VerificationWooCommerceConfigsSchema),
  },
  { ref: 'VerificationWooCommerce', additionalProperties: false },
)

export type VerificationWooCommerce = Static<typeof VerificationWooCommerceSchema>

export const VerificationOuraConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationOuraConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationOuraConfigs = Static<typeof VerificationOuraConfigsSchema>

export const VerificationOuraSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('oura'), Type.Literal('OURA')]),
    configs: Type.Optional(VerificationOuraConfigsSchema),
  },
  { ref: 'VerificationOura', additionalProperties: false },
)

export type VerificationOura = Static<typeof VerificationOuraSchema>

export const VerificationCommercelayerConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationCommercelayerConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationCommercelayerConfigs = Static<typeof VerificationCommercelayerConfigsSchema>

export const VerificationCommercelayerSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('commercelayer'), Type.Literal('COMMERCELAYER')]),
    configs: Type.Optional(VerificationCommercelayerConfigsSchema),
  },
  { ref: 'VerificationCommercelayer', additionalProperties: false },
)

export type VerificationCommercelayer = Static<typeof VerificationCommercelayerSchema>

export const VerificationHubspotConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationHubspotConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationHubspotConfigs = Static<typeof VerificationHubspotConfigsSchema>

export const VerificationHubspotSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('hubspot'), Type.Literal('HUBSPOT')]),
    configs: Type.Optional(VerificationHubspotConfigsSchema),
  },
  { ref: 'VerificationHubspot', additionalProperties: false },
)

export type VerificationHubspot = Static<typeof VerificationHubspotSchema>

export const VerificationMailgunConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationMailgunConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationMailgunConfigs = Static<typeof VerificationMailgunConfigsSchema>

export const VerificationMailgunSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('mailgun'), Type.Literal('MAILGUN')]),
    configs: Type.Optional(VerificationMailgunConfigsSchema),
  },
  { ref: 'VerificationMailgun', additionalProperties: false },
)

export type VerificationMailgun = Static<typeof VerificationMailgunSchema>

export const VerificationPersonaConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationPersonaConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPersonaConfigs = Static<typeof VerificationPersonaConfigsSchema>

export const VerificationPersonaSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('persona'), Type.Literal('PERSONA')]),
    configs: Type.Optional(VerificationPersonaConfigsSchema),
  },
  { ref: 'VerificationPersona', additionalProperties: false },
)

export type VerificationPersona = Static<typeof VerificationPersonaSchema>

export const VerificationPipedriveConfigsSchema = Type.Object(
  { username: Type.String(), password: Type.String() },
  {
    ref: 'VerificationPipedriveConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPipedriveConfigs = Static<typeof VerificationPipedriveConfigsSchema>

export const VerificationPipedriveSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('pipedrive'), Type.Literal('PIPEDRIVE')]),
    configs: Type.Optional(VerificationPipedriveConfigsSchema),
  },
  { ref: 'VerificationPipedrive', additionalProperties: false },
)

export type VerificationPipedrive = Static<typeof VerificationPipedriveSchema>

export const VerificationSendGridConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSendGridConfigs',
    additionalProperties: false,
    description:
      'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSendGridConfigs = Static<typeof VerificationSendGridConfigsSchema>

export const VerificationSendGridSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('sendgrid'), Type.Literal('SENDGRID')]),
    configs: Type.Optional(VerificationSendGridConfigsSchema),
  },
  { ref: 'VerificationSendGrid', additionalProperties: false },
)

export type VerificationSendGrid = Static<typeof VerificationSendGridSchema>

export const VerificationWorkOSConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationWorkOSConfigs',
    additionalProperties: false,
    description:
      'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationWorkOSConfigs = Static<typeof VerificationWorkOSConfigsSchema>

export const VerificationWorkOSSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('workos'), Type.Literal('WORKOS')]),
    configs: Type.Optional(VerificationWorkOSConfigsSchema),
  },
  { ref: 'VerificationWorkOS', additionalProperties: false },
)

export type VerificationWorkOS = Static<typeof VerificationWorkOSSchema>

export const VerificationSyncteraConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSyncteraConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSyncteraConfigs = Static<typeof VerificationSyncteraConfigsSchema>

export const VerificationSyncteraSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('synctera'), Type.Literal('SYNCTERA')]),
    configs: Type.Optional(VerificationSyncteraConfigsSchema),
  },
  { ref: 'VerificationSynctera', additionalProperties: false },
)

export type VerificationSynctera = Static<typeof VerificationSyncteraSchema>

export const VerificationAWSSNSConfigsSchema = Type.Object(
  {},
  {
    ref: 'VerificationAWSSNSConfigs',
    additionalProperties: false,
    description:
      'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationAWSSNSConfigs = Static<typeof VerificationAWSSNSConfigsSchema>

export const VerificationAWSSNSSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('aws_sns'), Type.Literal('AWS_SNS')]),
    configs: Type.Optional(VerificationAWSSNSConfigsSchema),
  },
  { ref: 'VerificationAWSSNS', additionalProperties: false },
)

export type VerificationAWSSNS = Static<typeof VerificationAWSSNSSchema>

export const Verification3dEyeConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'Verification3dEyeConfigs',
    additionalProperties: false,
    description:
      'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  },
)

export type Verification3dEyeConfigs = Static<typeof Verification3dEyeConfigsSchema>

export const Verification3dEyeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('three_d_eye'), Type.Literal('THREE_D_EYE')]),
    configs: Type.Optional(Verification3dEyeConfigsSchema),
  },
  { ref: 'Verification3dEye', additionalProperties: false },
)

export type Verification3dEye = Static<typeof Verification3dEyeSchema>

export const VerificationTwitchConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTwitchConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTwitchConfigs = Static<typeof VerificationTwitchConfigsSchema>

export const VerificationTwitchSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('twitch'), Type.Literal('TWITCH')]),
    configs: Type.Optional(VerificationTwitchConfigsSchema),
  },
  { ref: 'VerificationTwitch', additionalProperties: false },
)

export type VerificationTwitch = Static<typeof VerificationTwitchSchema>

export const VerificationEnodeConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationEnodeConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationEnodeConfigs = Static<typeof VerificationEnodeConfigsSchema>

export const VerificationEnodeSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('enode'), Type.Literal('ENODE')]),
    configs: Type.Optional(VerificationEnodeConfigsSchema),
  },
  { ref: 'VerificationEnode', additionalProperties: false },
)

export type VerificationEnode = Static<typeof VerificationEnodeSchema>

export const VerificationFavroConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationFavroConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationFavroConfigs = Static<typeof VerificationFavroConfigsSchema>

export const VerificationFavroSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('favro'), Type.Literal('FAVRO')]),
    configs: Type.Optional(VerificationFavroConfigsSchema),
  },
  { ref: 'VerificationFavro', additionalProperties: false },
)

export type VerificationFavro = Static<typeof VerificationFavroSchema>

export const VerificationLinearConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationLinearConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationLinearConfigs = Static<typeof VerificationLinearConfigsSchema>

export const VerificationLinearSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('linear'), Type.Literal('LINEAR')]),
    configs: Type.Optional(VerificationLinearConfigsSchema),
  },
  { ref: 'VerificationLinear', additionalProperties: false },
)

export type VerificationLinear = Static<typeof VerificationLinearSchema>

export const VerificationShoplineConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationShoplineConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationShoplineConfigs = Static<typeof VerificationShoplineConfigsSchema>

export const VerificationShoplineSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('shopline'), Type.Literal('SHOPLINE')]),
    configs: Type.Optional(VerificationShoplineConfigsSchema),
  },
  { ref: 'VerificationShopline', additionalProperties: false },
)

export type VerificationShopline = Static<typeof VerificationShoplineSchema>

export const VerificationWixConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationWixConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationWixConfigs = Static<typeof VerificationWixConfigsSchema>

export const VerificationWixSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('wix'), Type.Literal('WIX')]),
    configs: Type.Optional(VerificationWixConfigsSchema),
  },
  { ref: 'VerificationWix', additionalProperties: false },
)

export type VerificationWix = Static<typeof VerificationWixSchema>

export const VerificationNMIPaymentGatewayConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationNMIPaymentGatewayConfigs',
    additionalProperties: false,
    description:
      'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationNMIPaymentGatewayConfigs = Static<
  typeof VerificationNMIPaymentGatewayConfigsSchema
>

export const VerificationNMIPaymentGatewaySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('nmi'), Type.Literal('NMI')]),
    configs: Type.Optional(VerificationNMIPaymentGatewayConfigsSchema),
  },
  { ref: 'VerificationNMIPaymentGateway', additionalProperties: false },
)

export type VerificationNMIPaymentGateway = Static<typeof VerificationNMIPaymentGatewaySchema>

export const VerificationOrbConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationOrbConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationOrbConfigs = Static<typeof VerificationOrbConfigsSchema>

export const VerificationOrbSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('orb'), Type.Literal('ORB')]),
    configs: Type.Optional(VerificationOrbConfigsSchema),
  },
  { ref: 'VerificationOrb', additionalProperties: false },
)

export type VerificationOrb = Static<typeof VerificationOrbSchema>

export const VerificationPylonConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationPylonConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPylonConfigs = Static<typeof VerificationPylonConfigsSchema>

export const VerificationPylonSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('pylon'), Type.Literal('PYLON')]),
    configs: Type.Optional(VerificationPylonConfigsSchema),
  },
  { ref: 'VerificationPylon', additionalProperties: false },
)

export type VerificationPylon = Static<typeof VerificationPylonSchema>

export const VerificationRepayConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationRepayConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationRepayConfigs = Static<typeof VerificationRepayConfigsSchema>

export const VerificationRepaySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('repay'), Type.Literal('REPAY')]),
    configs: Type.Optional(VerificationRepayConfigsSchema),
  },
  { ref: 'VerificationRepay', additionalProperties: false },
)

export type VerificationRepay = Static<typeof VerificationRepaySchema>

export const VerificationSquareConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSquareConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSquareConfigs = Static<typeof VerificationSquareConfigsSchema>

export const VerificationSquareSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('square'), Type.Literal('SQUARE')]),
    configs: Type.Optional(VerificationSquareConfigsSchema),
  },
  { ref: 'VerificationSquare', additionalProperties: false },
)

export type VerificationSquare = Static<typeof VerificationSquareSchema>

export const VerificationSolidGateConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSolidGateConfigs',
    additionalProperties: false,
    description:
      'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSolidGateConfigs = Static<typeof VerificationSolidGateConfigsSchema>

export const VerificationSolidGateSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('solidgate'), Type.Literal('SOLIDGATE')]),
    configs: Type.Optional(VerificationSolidGateConfigsSchema),
  },
  { ref: 'VerificationSolidGate', additionalProperties: false },
)

export type VerificationSolidGate = Static<typeof VerificationSolidGateSchema>

export const VerificationTrelloConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTrelloConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTrelloConfigs = Static<typeof VerificationTrelloConfigsSchema>

export const VerificationTrelloSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('trello'), Type.Literal('TRELLO')]),
    configs: Type.Optional(VerificationTrelloConfigsSchema),
  },
  { ref: 'VerificationTrello', additionalProperties: false },
)

export type VerificationTrello = Static<typeof VerificationTrelloSchema>

export const VerificationSanityConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSanityConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSanityConfigs = Static<typeof VerificationSanityConfigsSchema>

export const VerificationSanitySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('sanity'), Type.Literal('SANITY')]),
    configs: Type.Optional(VerificationSanityConfigsSchema),
  },
  { ref: 'VerificationSanity', additionalProperties: false },
)

export type VerificationSanity = Static<typeof VerificationSanitySchema>

export const VerificationEbayConfigsSchema = Type.Object(
  {
    environment: Type.String(),
    client_id: Type.String(),
    client_secret: Type.String(),
    dev_id: Type.String(),
    verification_token: Type.String(),
  },
  {
    ref: 'VerificationEbayConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationEbayConfigs = Static<typeof VerificationEbayConfigsSchema>

export const VerificationEbaySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('ebay'), Type.Literal('EBAY')]),
    configs: Type.Optional(VerificationEbayConfigsSchema),
  },
  { ref: 'VerificationEbay', additionalProperties: false },
)

export type VerificationEbay = Static<typeof VerificationEbaySchema>

export const VerificationTelnyxConfigsSchema = Type.Object(
  { public_key: Type.String() },
  {
    ref: 'VerificationTelnyxConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTelnyxConfigs = Static<typeof VerificationTelnyxConfigsSchema>

export const VerificationTelnyxSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('telnyx'), Type.Literal('TELNYX')]),
    configs: Type.Optional(VerificationTelnyxConfigsSchema),
  },
  { ref: 'VerificationTelnyx', additionalProperties: false },
)

export type VerificationTelnyx = Static<typeof VerificationTelnyxSchema>

export const VerificationDiscordConfigsSchema = Type.Object(
  { public_key: Type.String() },
  {
    ref: 'VerificationDiscordConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationDiscordConfigs = Static<typeof VerificationDiscordConfigsSchema>

export const VerificationDiscordSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('discord'), Type.Literal('DISCORD')]),
    configs: Type.Optional(VerificationDiscordConfigsSchema),
  },
  { ref: 'VerificationDiscord', additionalProperties: false },
)

export type VerificationDiscord = Static<typeof VerificationDiscordSchema>

export const VerificationTokenIOConfigsSchema = Type.Object(
  { public_key: Type.String() },
  {
    ref: 'VerificationTokenIOConfigs',
    additionalProperties: false,
    description:
      'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTokenIOConfigs = Static<typeof VerificationTokenIOConfigsSchema>

export const VerificationTokenIOSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('tokenio'), Type.Literal('TOKENIO')]),
    configs: Type.Optional(VerificationTokenIOConfigsSchema),
  },
  { ref: 'VerificationTokenIO', additionalProperties: false },
)

export type VerificationTokenIO = Static<typeof VerificationTokenIOSchema>

export const VerificationFiservConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationFiservConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationFiservConfigs = Static<typeof VerificationFiservConfigsSchema>

export const VerificationFiservSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('fiserv'), Type.Literal('FISERV')]),
    configs: Type.Optional(VerificationFiservConfigsSchema),
  },
  { ref: 'VerificationFiserv', additionalProperties: false },
)

export type VerificationFiserv = Static<typeof VerificationFiservSchema>

export const VerificationBondsmithConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationBondsmithConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationBondsmithConfigs = Static<typeof VerificationBondsmithConfigsSchema>

export const VerificationBondsmithSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('bondsmith'), Type.Literal('BONDSMITH')]),
    configs: Type.Optional(VerificationBondsmithConfigsSchema),
  },
  { ref: 'VerificationBondsmith', additionalProperties: false },
)

export type VerificationBondsmith = Static<typeof VerificationBondsmithSchema>

export const VerificationVercelLogDrainsConfigsSchema = Type.Object(
  {
    webhook_secret_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    vercel_log_drains_secret: Type.String(),
  },
  {
    ref: 'VerificationVercelLogDrainsConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationVercelLogDrainsConfigs = Static<
  typeof VerificationVercelLogDrainsConfigsSchema
>

export const VerificationVercelLogDrainsSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('vercel_log_drains'), Type.Literal('VERCEL_LOG_DRAINS')]),
    configs: Type.Optional(VerificationVercelLogDrainsConfigsSchema),
  },
  { ref: 'VerificationVercelLogDrains', additionalProperties: false },
)

export type VerificationVercelLogDrains = Static<typeof VerificationVercelLogDrainsSchema>

export const VerificationVercelConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationVercelConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationVercelConfigs = Static<typeof VerificationVercelConfigsSchema>

export const VerificationVercelSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('vercel'), Type.Literal('VERCEL')]),
    configs: Type.Optional(VerificationVercelConfigsSchema),
  },
  { ref: 'VerificationVercel', additionalProperties: false },
)

export type VerificationVercel = Static<typeof VerificationVercelSchema>

export const VerificationTebexConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTebexConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTebexConfigs = Static<typeof VerificationTebexConfigsSchema>

export const VerificationTebexSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('tebex'), Type.Literal('TEBEX')]),
    configs: Type.Optional(VerificationTebexConfigsSchema),
  },
  { ref: 'VerificationTebex', additionalProperties: false },
)

export type VerificationTebex = Static<typeof VerificationTebexSchema>

export const VerificationSlackConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationSlackConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationSlackConfigs = Static<typeof VerificationSlackConfigsSchema>

export const VerificationSlackSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('slack'), Type.Literal('SLACK')]),
    configs: Type.Optional(VerificationSlackConfigsSchema),
  },
  { ref: 'VerificationSlack', additionalProperties: false },
)

export type VerificationSlack = Static<typeof VerificationSlackSchema>

export const VerificationRazorpayConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationRazorpayConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationRazorpayConfigs = Static<typeof VerificationRazorpayConfigsSchema>

export const VerificationRazorpaySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('razorpay'), Type.Literal('RAZORPAY')]),
    configs: Type.Optional(VerificationRazorpayConfigsSchema),
  },
  { ref: 'VerificationRazorpay', additionalProperties: false },
)

export type VerificationRazorpay = Static<typeof VerificationRazorpaySchema>

export const VerificationMailchimpConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationMailchimpConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationMailchimpConfigs = Static<typeof VerificationMailchimpConfigsSchema>

export const VerificationMailchimpSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('mailchimp'), Type.Literal('MAILCHIMP')]),
    configs: Type.Optional(VerificationMailchimpConfigsSchema),
  },
  { ref: 'VerificationMailchimp', additionalProperties: false },
)

export type VerificationMailchimp = Static<typeof VerificationMailchimpSchema>

export const VerificationPaddleConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationPaddleConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPaddleConfigs = Static<typeof VerificationPaddleConfigsSchema>

export const VerificationPaddleSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('paddle'), Type.Literal('PADDLE')]),
    configs: Type.Optional(VerificationPaddleConfigsSchema),
  },
  { ref: 'VerificationPaddle', additionalProperties: false },
)

export type VerificationPaddle = Static<typeof VerificationPaddleSchema>

export const VerificationPaypalConfigsSchema = Type.Object(
  { webhook_id: Type.String() },
  {
    ref: 'VerificationPaypalConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPaypalConfigs = Static<typeof VerificationPaypalConfigsSchema>

export const VerificationPaypalSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('paypal'), Type.Literal('PAYPAL')]),
    configs: Type.Optional(VerificationPaypalConfigsSchema),
  },
  { ref: 'VerificationPaypal', additionalProperties: false },
)

export type VerificationPaypal = Static<typeof VerificationPaypalSchema>

export const VerificationTreezorConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationTreezorConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationTreezorConfigs = Static<typeof VerificationTreezorConfigsSchema>

export const VerificationTreezorSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('treezor'), Type.Literal('TREEZOR')]),
    configs: Type.Optional(VerificationTreezorConfigsSchema),
  },
  { ref: 'VerificationTreezor', additionalProperties: false },
)

export type VerificationTreezor = Static<typeof VerificationTreezorSchema>

export const VerificationPraxisConfigsSchema = Type.Object(
  { webhook_secret_key: Type.String() },
  {
    ref: 'VerificationPraxisConfigs',
    additionalProperties: false,
    description:
      'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  },
)

export type VerificationPraxisConfigs = Static<typeof VerificationPraxisConfigsSchema>

export const VerificationPraxisSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('praxis'), Type.Literal('PRAXIS')]),
    configs: Type.Optional(VerificationPraxisConfigsSchema),
  },
  { ref: 'VerificationPraxis', additionalProperties: false },
)

export type VerificationPraxis = Static<typeof VerificationPraxisSchema>

export const VerificationConfigSchema = Type.Union([
  Type.Union(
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
    {
      ref: 'VerificationConfig',
      description: 'The verification configs for the specified verification type',
    },
  ),
  Type.Null(),
])

export type VerificationConfig = Static<typeof VerificationConfigSchema>

export const SourceAllowedHTTPMethodSchema = Type.Union([
  Type.Array(
    Type.Union([
      Type.Literal('GET'),
      Type.Literal('POST'),
      Type.Literal('PUT'),
      Type.Literal('PATCH'),
      Type.Literal('DELETE'),
    ]),
    {
      ref: 'SourceAllowedHTTPMethod',
      description: 'List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.',
    },
  ),
  Type.Null(),
])

export type SourceAllowedHTTPMethod = Static<typeof SourceAllowedHTTPMethodSchema>

export const SourceCustomResponseContentTypeSchema = Type.Union(
  [Type.Literal('json'), Type.Literal('text'), Type.Literal('xml')],
  { ref: 'SourceCustomResponseContentType', description: 'Content type of the custom response' },
)

export type SourceCustomResponseContentType = Static<typeof SourceCustomResponseContentTypeSchema>

export const SourceCustomResponseSchema = Type.Union([
  Type.Object(
    {
      content_type: SourceCustomResponseContentTypeSchema,
      body: Type.String({ maxLength: 1000, description: 'Body of the custom response' }),
    },
    {
      ref: 'SourceCustomResponse',
      additionalProperties: false,
      description: 'Custom response object',
    },
  ),
  Type.Null(),
])

export type SourceCustomResponse = Static<typeof SourceCustomResponseSchema>

export const SourceSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the source' }),
    name: Type.String({ description: 'Name for the source' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Description of the source' }), Type.Null()]),
    ),
    team_id: Type.String({ description: 'ID of the project' }),
    url: Type.String({
      description: "A unique URL that must be supplied to your webhook's provider",
    }),
    verification: Type.Optional(VerificationConfigSchema),
    allowed_http_methods: Type.Optional(SourceAllowedHTTPMethodSchema),
    custom_response: Type.Optional(SourceCustomResponseSchema),
    disabled_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date the source was disabled' }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the source was last updated',
    }),
    created_at: Type.String({ format: 'date-time', description: 'Date the source was created' }),
  },
  {
    ref: 'Source',
    additionalProperties: false,
    description: 'Associated [Source](#source-object) object',
  },
)

export type Source = Static<typeof SourceSchema>

export const SourcePaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(SourceSchema)),
  },
  { ref: 'SourcePaginatedResult', additionalProperties: false },
)

export type SourcePaginatedResult = Static<typeof SourcePaginatedResultSchema>

export const TopicsValueSchema = Type.Union(
  [
    Type.Literal('issue.opened'),
    Type.Literal('issue.updated'),
    Type.Literal('deprecated.attempt-failed'),
    Type.Literal('event.successful'),
  ],
  { ref: 'TopicsValue', description: 'Supported topics' },
)

export type TopicsValue = Static<typeof TopicsValueSchema>

export const ToggleWebhookNotificationsSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    topics: Type.Optional(Type.Union([Type.Array(TopicsValueSchema), Type.Null()])),
    source_id: Type.String(),
  },
  { ref: 'ToggleWebhookNotifications', additionalProperties: false },
)

export type ToggleWebhookNotifications = Static<typeof ToggleWebhookNotificationsSchema>

export const AddCustomHostnameSchema = Type.Object(
  { hostname: Type.String({ description: 'The custom hostname to attach to the project' }) },
  { ref: 'AddCustomHostname', additionalProperties: false },
)

export type AddCustomHostname = Static<typeof AddCustomHostnameSchema>

export const DeleteCustomDomainSchemaSchema = Type.Object(
  { id: Type.String({ description: 'The custom hostname ID' }) },
  { ref: 'DeleteCustomDomainSchema', additionalProperties: false },
)

export type DeleteCustomDomainSchema = Static<typeof DeleteCustomDomainSchemaSchema>

export const ListCustomDomainSchemaSchema = Type.Array(
  Type.Object(
    {
      id: Type.Optional(Type.String()),
      hostname: Type.Optional(Type.String()),
      status: Type.Optional(Type.String()),
      ssl: Type.Optional(
        Type.Object(
          {
            id: Type.Optional(Type.String()),
            type: Type.Optional(Type.String()),
            method: Type.Optional(Type.String()),
            status: Type.Optional(Type.String()),
            txt_name: Type.Optional(Type.String()),
            txt_value: Type.Optional(Type.String()),
            validation_records: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    status: Type.Optional(Type.String()),
                    txt_name: Type.Optional(Type.String()),
                    txt_value: Type.Optional(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            dcv_delegation_records: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    cname: Type.Optional(Type.String()),
                    cname_target: Type.Optional(Type.String()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            settings: Type.Optional(
              Type.Object(
                { min_tls_version: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
            ),
            bundle_method: Type.Optional(Type.String()),
            wildcard: Type.Optional(Type.Boolean()),
            certificate_authority: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
      verification_errors: Type.Optional(Type.Array(Type.String())),
      ownership_verification: Type.Optional(
        Type.Object(
          {
            type: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            value: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
        ),
      ),
      created_at: Type.Optional(Type.String()),
    },
    { additionalProperties: false },
  ),
  { ref: 'ListCustomDomainSchema' },
)

export type ListCustomDomainSchema = Static<typeof ListCustomDomainSchemaSchema>

export const TransformationSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the transformation' }),
    team_id: Type.String({ description: 'ID of the project' }),
    name: Type.String({ description: 'A unique, human-friendly name for the transformation' }),
    code: Type.String({ description: 'JavaScript code to be executed' }),
    encrypted_env: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    iv: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    env: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            additionalProperties: Type.String(),
            description: 'Key-value environment variables to be passed to the transformation',
          },
        ),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the transformation was last updated',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the transformation was created',
    }),
  },
  { ref: 'Transformation', additionalProperties: false },
)

export type Transformation = Static<typeof TransformationSchema>

export const TransformationPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(TransformationSchema)),
  },
  { ref: 'TransformationPaginatedResult', additionalProperties: false },
)

export type TransformationPaginatedResult = Static<typeof TransformationPaginatedResultSchema>

export const TransformationExecutorOutputSchema = Type.Object(
  {
    request_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transformation_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    execution_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    log_level: TransformationExecutionLogLevelSchema,
    request: Type.Optional(
      Type.Union([
        Type.Object(
          {
            headers: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.String(),
                  Type.Object({}, { additionalProperties: Type.Union([Type.Any(), Type.Null()]) }),
                ]),
                Type.Null(),
              ]),
            ),
            path: Type.String(),
            query: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Union([Type.Object({}, { additionalProperties: false }), Type.Null()]),
                  Type.String(),
                ]),
                Type.Null(),
              ]),
            ),
            parsed_query: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Union([Type.String(), Type.Null()]),
                  Type.Object({}, { additionalProperties: false }),
                ]),
                Type.Null(),
              ]),
            ),
            body: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Union([Type.String(), Type.Null()]),
                  Type.Object({}, { additionalProperties: false }),
                ]),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Null(),
      ]),
    ),
    console: Type.Optional(Type.Union([Type.Array(ConsoleLineSchema), Type.Null()])),
  },
  { ref: 'TransformationExecutorOutput', additionalProperties: false },
)

export type TransformationExecutorOutput = Static<typeof TransformationExecutorOutputSchema>

export const TransformationExecutionPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(TransformationExecutionSchema)),
  },
  { ref: 'TransformationExecutionPaginatedResult', additionalProperties: false },
)

export type TransformationExecutionPaginatedResult = Static<
  typeof TransformationExecutionPaginatedResultSchema
>

export const RetryStrategySchema = Type.Union(
  [Type.Literal('linear'), Type.Literal('exponential')],
  { ref: 'RetryStrategy', description: 'Algorithm to use when calculating delay between retries' },
)

export type RetryStrategy = Static<typeof RetryStrategySchema>

export const RetryRuleSchema = Type.Object(
  {
    type: Type.Literal('retry', { description: 'A retry rule must be of type `retry`' }),
    strategy: RetryStrategySchema,
    interval: Type.Optional(
      Type.Union([Type.Integer({ description: 'Time in MS between each retry' }), Type.Null()]),
    ),
    count: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Maximum number of retries to attempt' }),
        Type.Null(),
      ]),
    ),
    response_status_codes: Type.Optional(
      Type.Union([
        Type.Array(
          Type.String({
            pattern: '^(?:([2-5]\\d{2})-([2-5]\\d{2})|([><=]{1,2})([2-5]\\d{2})|!?([2-5]\\d{2}))$',
          }),
          {
            minItems: 1,
            maxItems: 10,
            description:
              'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'RetryRule', additionalProperties: false },
)

export type RetryRule = Static<typeof RetryRuleSchema>

export const FilterRulePropertySchema = Type.Union([
  Type.Union(
    [
      Type.Union([Type.String(), Type.Null()]),
      Type.Union([Type.Number(), Type.Null()]),
      Type.Union([Type.Boolean(), Type.Null()]),
      Type.Union([Type.Object({}), Type.Null()]),
    ],
    {
      ref: 'FilterRuleProperty',
      description: 'JSON using our filter syntax to filter on request headers',
    },
  ),
  Type.Null(),
])

export type FilterRuleProperty = Static<typeof FilterRulePropertySchema>

export const FilterRuleSchema = Type.Object(
  {
    type: Type.Literal('filter', { description: 'A filter rule must be of type `filter`' }),
    headers: Type.Optional(FilterRulePropertySchema),
    body: Type.Optional(FilterRulePropertySchema),
    query: Type.Optional(FilterRulePropertySchema),
    path: Type.Optional(FilterRulePropertySchema),
  },
  { ref: 'FilterRule', additionalProperties: false },
)

export type FilterRule = Static<typeof FilterRuleSchema>

export const TransformRuleSchema = Type.Object(
  {
    type: Type.Literal('transform', {
      description: 'A transformation rule must be of type `transformation`',
    }),
    transformation_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ID of the attached transformation object. Optional input, always set once the rule is defined',
        }),
        Type.Null(),
      ]),
    ),
    transformation: Type.Optional(
      Type.Object(
        {
          name: Type.String({ description: 'The unique name of the transformation' }),
          code: Type.String({
            description: 'A string representation of your JavaScript (ES6) code to run',
          }),
          env: Type.Optional(
            Type.Union([
              Type.Object(
                {},
                {
                  additionalProperties: Type.String(),
                  description:
                    'A key-value object of environment variables to encrypt and expose to your transformation code',
                },
              ),
              Type.Null(),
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
  { ref: 'TransformRule', additionalProperties: false },
)

export type TransformRule = Static<typeof TransformRuleSchema>

export const DelayRuleSchema = Type.Object(
  {
    type: Type.Literal('delay', { description: 'A delay rule must be of type `delay`' }),
    delay: Type.Integer({ description: 'Delay to introduce in MS' }),
  },
  { ref: 'DelayRule', additionalProperties: false },
)

export type DelayRule = Static<typeof DelayRuleSchema>

export const RuleSchema = Type.Union(
  [RetryRuleSchema, FilterRuleSchema, TransformRuleSchema, DelayRuleSchema],
  { ref: 'Rule' },
)

export type Rule = Static<typeof RuleSchema>

export const ConnectionSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the connection' }),
    name: Type.Union([
      Type.String({ description: 'Unique name of the connection for this source' }),
      Type.Null(),
    ]),
    full_name: Type.Union([
      Type.String({
        description:
          'Full name of the connection concatenated from source, connection and desitnation name',
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'Description of the connection' }),
      Type.Null(),
    ]),
    team_id: Type.String({ description: 'ID of the project' }),
    destination: DestinationSchema,
    source: SourceSchema,
    rules: Type.Union([
      Type.Array(RuleSchema, { description: 'Array of rules configured on the connection' }),
      Type.Null(),
    ]),
    disabled_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date the connection was disabled' }),
      Type.Null(),
    ]),
    paused_at: Type.Union([
      Type.String({ format: 'date-time', description: 'Date the connection was paused' }),
      Type.Null(),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date the connection was last updated',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date the connection was created',
    }),
  },
  { ref: 'Connection', additionalProperties: false },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionPaginatedResultSchema = Type.Object(
  {
    pagination: Type.Optional(SeekPaginationSchema),
    count: Type.Optional(Type.Integer()),
    models: Type.Optional(Type.Array(ConnectionSchema)),
  },
  { ref: 'ConnectionPaginatedResult', additionalProperties: false },
)

export type ConnectionPaginatedResult = Static<typeof ConnectionPaginatedResultSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

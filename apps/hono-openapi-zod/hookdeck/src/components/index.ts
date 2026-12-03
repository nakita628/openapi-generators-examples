import * as z from 'zod'

export const OrderByDirectionSchema = z
  .union([z.literal('asc'), z.literal('desc'), z.literal('ASC'), z.literal('DESC')])
  .meta({ ref: 'OrderByDirection' })

export type OrderByDirection = z.infer<typeof OrderByDirectionSchema>

export const SeekPaginationSchema = z
  .strictObject({
    order_by: z.union([z.string(), z.array(z.string())]).exactOptional(),
    dir: z.union([OrderByDirectionSchema, z.array(OrderByDirectionSchema)]).exactOptional(),
    limit: z.int().exactOptional(),
    prev: z.string().exactOptional(),
    next: z.string().exactOptional(),
  })
  .meta({ ref: 'SeekPagination' })

export type SeekPagination = z.infer<typeof SeekPaginationSchema>

export const IssueTypeSchema = z
  .enum(['delivery', 'transformation', 'backpressure'])
  .meta({ description: 'Issue type' })
  .meta({ ref: 'IssueType' })

export type IssueType = z.infer<typeof IssueTypeSchema>

export const IssueTriggerStrategySchema = z
  .enum(['first_attempt', 'final_attempt'])
  .meta({ description: 'The strategy uses to open the issue' })
  .meta({ ref: 'IssueTriggerStrategy' })

export type IssueTriggerStrategy = z.infer<typeof IssueTriggerStrategySchema>

export const IssueTriggerDeliveryConfigsSchema = z
  .strictObject({
    strategy: IssueTriggerStrategySchema,
    connections: z
      .union([z.string(), z.array(z.string())])
      .meta({
        description:
          'A pattern to match on the connection name or array of connection IDs. Use `*` as wildcard.',
      }),
  })
  .meta({ description: "Configurations for a 'delivery' issue trigger" })
  .meta({ ref: 'IssueTriggerDeliveryConfigs' })

export type IssueTriggerDeliveryConfigs = z.infer<typeof IssueTriggerDeliveryConfigsSchema>

export const TransformationExecutionLogLevelSchema = z
  .enum(['debug', 'info', 'warn', 'error', 'fatal'])
  .meta({ description: 'The minimum log level to open the issue on' })
  .meta({ ref: 'TransformationExecutionLogLevel' })

export type TransformationExecutionLogLevel = z.infer<typeof TransformationExecutionLogLevelSchema>

export const IssueTriggerTransformationConfigsSchema = z
  .strictObject({
    log_level: TransformationExecutionLogLevelSchema,
    transformations: z
      .union([z.string(), z.array(z.string())])
      .meta({
        description:
          'A pattern to match on the transformation name or array of transformation IDs. Use `*` as wildcard.',
      }),
  })
  .meta({ description: "Configurations for a 'Transformation' issue trigger" })
  .meta({ ref: 'IssueTriggerTransformationConfigs' })

export type IssueTriggerTransformationConfigs = z.infer<
  typeof IssueTriggerTransformationConfigsSchema
>

export const IssueTriggerBackpressureDelaySchema = z
  .int()
  .min(60000)
  .max(86400000)
  .meta({
    description:
      'The minimum delay (backpressure) to open the issue for min of 1 minute (60000) and max of 1 day (86400000)',
  })
  .meta({ ref: 'IssueTriggerBackpressureDelay' })

export type IssueTriggerBackpressureDelay = z.infer<typeof IssueTriggerBackpressureDelaySchema>

export const IssueTriggerBackpressureConfigsSchema = z
  .strictObject({
    delay: IssueTriggerBackpressureDelaySchema,
    destinations: z
      .union([z.string(), z.array(z.string())])
      .meta({
        description:
          'A pattern to match on the destination name or array of destination IDs. Use `*` as wildcard.',
      }),
  })
  .meta({ description: "Configurations for a 'Backpressure' issue trigger" })
  .meta({ ref: 'IssueTriggerBackpressureConfigs' })

export type IssueTriggerBackpressureConfigs = z.infer<typeof IssueTriggerBackpressureConfigsSchema>

export const IssueTriggerReferenceSchema = z
  .union([
    IssueTriggerDeliveryConfigsSchema,
    IssueTriggerTransformationConfigsSchema,
    IssueTriggerBackpressureConfigsSchema,
  ])
  .meta({ description: 'Configuration object for the specific issue type selected' })
  .meta({ ref: 'IssueTriggerReference' })

export type IssueTriggerReference = z.infer<typeof IssueTriggerReferenceSchema>

export const IssueTriggerSlackChannelSchema = z
  .strictObject({ channel_name: z.string().meta({ description: 'Channel name' }) })
  .meta({ description: 'Slack channel for an issue trigger' })
  .meta({ ref: 'IssueTriggerSlackChannel' })

export type IssueTriggerSlackChannel = z.infer<typeof IssueTriggerSlackChannelSchema>

export const IssueTriggerIntegrationChannelSchema = z
  .strictObject({})
  .meta({ description: 'Integration channel for an issue trigger' })
  .meta({ ref: 'IssueTriggerIntegrationChannel' })

export type IssueTriggerIntegrationChannel = z.infer<typeof IssueTriggerIntegrationChannelSchema>

export const IssueTriggerEmailChannelSchema = z
  .strictObject({})
  .meta({ description: 'Email channel for an issue trigger' })
  .meta({ ref: 'IssueTriggerEmailChannel' })

export type IssueTriggerEmailChannel = z.infer<typeof IssueTriggerEmailChannelSchema>

export const IssueTriggerChannelsSchema = z
  .strictObject({
    slack: IssueTriggerSlackChannelSchema.exactOptional(),
    opsgenie: IssueTriggerIntegrationChannelSchema.exactOptional(),
    email: IssueTriggerEmailChannelSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Notification channels object for the specific channel type' })
  .meta({ ref: 'IssueTriggerChannels' })

export type IssueTriggerChannels = z.infer<typeof IssueTriggerChannelsSchema>

export const IssueTriggerSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the issue trigger' }),
    team_id: z.string().nullable().meta({ description: 'ID of the project' }).exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Optional unique name to use as reference when using the API' })
      .exactOptional(),
    type: IssueTypeSchema,
    configs: IssueTriggerReferenceSchema,
    channels: IssueTriggerChannelsSchema.exactOptional(),
    disabled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue trigger was disabled' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue trigger was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue trigger was created' }),
    deleted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue trigger was deleted' })
      .exactOptional(),
  })
  .meta({ ref: 'IssueTrigger' })

export type IssueTrigger = z.infer<typeof IssueTriggerSchema>

export const IssueTriggerPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(IssueTriggerSchema).exactOptional(),
  })
  .meta({ ref: 'IssueTriggerPaginatedResult' })

export type IssueTriggerPaginatedResult = z.infer<typeof IssueTriggerPaginatedResultSchema>

export const APIErrorResponseSchema = z
  .strictObject({
    code: z.string().meta({ description: 'Error code' }),
    status: z.float32().meta({ description: 'Status code' }),
    message: z.string().meta({ description: 'Error description' }),
    data: z.object({}).nullable().exactOptional(),
  })
  .meta({ description: 'Error response model' })
  .meta({ ref: 'APIErrorResponse' })

export type APIErrorResponse = z.infer<typeof APIErrorResponseSchema>

export const OperatorsSchema = z
  .strictObject({
    gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    any: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Operators' })

export type Operators = z.infer<typeof OperatorsSchema>

export const DeletedIssueTriggerResponseSchema = z
  .strictObject({ id: z.string() })
  .meta({ ref: 'DeletedIssueTriggerResponse' })

export type DeletedIssueTriggerResponse = z.infer<typeof DeletedIssueTriggerResponseSchema>

export const AttemptTriggerSchema = z
  .enum(['INITIAL', 'MANUAL', 'BULK_RETRY', 'UNPAUSE', 'AUTOMATIC'])
  .nullable()
  .meta({ description: 'How the attempt was triggered' })
  .meta({ ref: 'AttemptTrigger' })

export type AttemptTrigger = z.infer<typeof AttemptTriggerSchema>

export const AttemptErrorCodesSchema = z
  .enum([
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
  .meta({ description: 'Error code of the delivery attempt' })
  .meta({ ref: 'AttemptErrorCodes' })

export type AttemptErrorCodes = z.infer<typeof AttemptErrorCodesSchema>

export const AttemptStatusSchema = z
  .enum(['FAILED', 'SUCCESSFUL'])
  .meta({ description: 'Attempt status' })
  .meta({ ref: 'AttemptStatus' })

export type AttemptStatus = z.infer<typeof AttemptStatusSchema>

export const EventAttemptSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Attempt ID' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    event_id: z.string().meta({ description: 'Event ID' }),
    destination_id: z.string().meta({ description: 'Destination ID' }),
    response_status: z
      .int()
      .nullable()
      .meta({ description: "Attempt's HTTP response code" })
      .exactOptional(),
    attempt_number: z
      .int()
      .nullable()
      .meta({
        description:
          'Sequential number of attempts (up to and including this one) made for the associated event',
      })
      .exactOptional(),
    trigger: AttemptTriggerSchema.exactOptional(),
    error_code: AttemptErrorCodesSchema.exactOptional(),
    body: z
      .union([
        z.object({}).nullable().meta({ description: 'Response body from the destination' }),
        z.string().nullable().meta({ description: 'Response body from the destination' }),
      ])
      .exactOptional(),
    requested_url: z
      .string()
      .nullable()
      .meta({ description: 'URL of the destination where delivery was attempted' })
      .exactOptional(),
    http_method: z
      .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
      .nullable()
      .meta({ description: 'HTTP method used to deliver the attempt' })
      .exactOptional(),
    bulk_retry_id: z
      .string()
      .nullable()
      .meta({ description: 'ID of associated bulk retry' })
      .exactOptional(),
    status: AttemptStatusSchema,
    successful_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the attempt was successful' })
      .exactOptional(),
    delivered_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the attempt was delivered' })
      .exactOptional(),
    responded_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the destination responded to this attempt' })
      .exactOptional(),
    delivery_latency: z
      .int()
      .nullable()
      .meta({ description: 'Time elapsed between attempt initiation and final delivery (in ms)' })
      .exactOptional(),
    response_latency: z
      .int()
      .nullable()
      .meta({
        description:
          'Time elapsed between attempt initiation and a response from the destination (in ms)',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the attempt was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the attempt was created' }),
  })
  .nullable()
  .meta({ ref: 'EventAttempt' })

export type EventAttempt = z.infer<typeof EventAttemptSchema>

export const EventAttemptPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(EventAttemptSchema).exactOptional(),
  })
  .meta({ ref: 'EventAttemptPaginatedResult' })

export type EventAttemptPaginatedResult = z.infer<typeof EventAttemptPaginatedResultSchema>

export const ShortEventDataSchema = z
  .strictObject({
    path: z.string().meta({ description: 'Request path' }),
    query: z.string().nullable().meta({ description: 'Raw query param string' }),
    parsed_query: z
      .union([z.string().nullable(), z.object({})])
      .nullable()
      .meta({ description: 'JSON representation of query params' }),
    headers: z
      .union([
        z.string(),
        z
          .looseObject({})
          .refine((val) =>
            Object.values(val).every((value) => z.string().nullable().safeParse(value).success),
          ),
      ])
      .nullable()
      .meta({ description: 'JSON representation of the headers' }),
    body: z
      .union([z.string(), z.object({}), z.array(z.any())])
      .nullable()
      .meta({ description: 'JSON or string representation of the body' }),
    is_large_payload: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the payload is considered large payload and not searchable' })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'Request data' })
  .meta({ ref: 'ShortEventData' })

export type ShortEventData = z.infer<typeof ShortEventDataSchema>

export const BookmarkSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the bookmark' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    webhook_id: z.string().meta({ description: 'ID of the associated connection' }),
    event_data_id: z.string().meta({ description: 'ID of the bookmarked event data' }),
    label: z.string().meta({ description: 'Descriptive name of the bookmark' }),
    alias: z
      .string()
      .nullable()
      .meta({ description: 'Alternate alias for the bookmark' })
      .exactOptional(),
    data: ShortEventDataSchema.exactOptional(),
    last_used_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the bookmark was last manually triggered' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the bookmark was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the bookmark was created' }),
  })
  .meta({ ref: 'Bookmark' })

export type Bookmark = z.infer<typeof BookmarkSchema>

export const BookmarkPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(BookmarkSchema).exactOptional(),
  })
  .meta({ ref: 'BookmarkPaginatedResult' })

export type BookmarkPaginatedResult = z.infer<typeof BookmarkPaginatedResultSchema>

export const RawBodySchema = z.strictObject({ body: z.string() }).meta({ ref: 'RawBody' })

export type RawBody = z.infer<typeof RawBodySchema>

export const EventStatusSchema = z
  .enum(['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED'])
  .meta({ ref: 'EventStatus' })

export type EventStatus = z.infer<typeof EventStatusSchema>

export const EventSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the event' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    webhook_id: z.string().meta({ description: 'ID of the associated connection' }),
    source_id: z.string().meta({ description: 'ID of the associated source' }),
    destination_id: z.string().meta({ description: 'ID of the associated destination' }),
    event_data_id: z.string().meta({ description: 'ID of the event data' }),
    request_id: z.string().meta({ description: 'ID of the request that created the event' }),
    attempts: z.int().meta({ description: 'Number of delivery attempts made' }),
    last_attempt_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the most recently attempted retry' }),
    next_attempt_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the next scheduled retry' }),
    response_status: z.int().nullable().meta({ description: 'Event status' }).exactOptional(),
    error_code: AttemptErrorCodesSchema.exactOptional(),
    status: EventStatusSchema,
    successful_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the latest successful attempt' }),
    cli_id: z.string().nullable().meta({ description: 'ID of the CLI the event is sent to' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the event was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the event was created' }),
    data: ShortEventDataSchema.exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventArraySchema = z.array(EventSchema).meta({ ref: 'EventArray' })

export type EventArray = z.infer<typeof EventArraySchema>

export const DeletedBookmarkResponseSchema = z
  .strictObject({ id: z.string().meta({ description: 'Bookmark ID' }) })
  .meta({ ref: 'DeletedBookmarkResponse' })

export type DeletedBookmarkResponse = z.infer<typeof DeletedBookmarkResponseSchema>

export const DestinationRateLimitPeriodSchema = z
  .enum(['second', 'minute', 'hour', 'concurrent'])
  .nullable()
  .default('second')
  .meta({
    description:
      'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
  })
  .meta({ ref: 'DestinationRateLimitPeriod' })

export type DestinationRateLimitPeriod = z.infer<typeof DestinationRateLimitPeriodSchema>

export const DestinationHTTPMethodSchema = z
  .enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'])
  .nullable()
  .meta({
    description:
      'HTTP method used on requests sent to the destination, overrides the method used on requests sent to the source.',
  })
  .meta({ ref: 'DestinationHTTPMethod' })

export type DestinationHTTPMethod = z.infer<typeof DestinationHTTPMethodSchema>

export const DestinationAuthMethodSignatureConfigSchema = z
  .strictObject({})
  .meta({ description: "Empty config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodSignatureConfig' })

export type DestinationAuthMethodSignatureConfig = z.infer<
  typeof DestinationAuthMethodSignatureConfigSchema
>

export const AuthHookdeckSignatureSchema = z
  .strictObject({
    type: z.literal('HOOKDECK_SIGNATURE').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodSignatureConfigSchema.exactOptional(),
  })
  .meta({ description: 'Hookdeck Signature' })
  .meta({ ref: 'AuthHookdeckSignature' })

export type AuthHookdeckSignature = z.infer<typeof AuthHookdeckSignatureSchema>

export const DestinationAuthMethodBasicAuthConfigSchema = z
  .strictObject({
    username: z.string().meta({ description: 'Username for basic auth' }),
    password: z.string().meta({ description: 'Password for basic auth' }),
  })
  .meta({ description: "Basic auth config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodBasicAuthConfig' })

export type DestinationAuthMethodBasicAuthConfig = z.infer<
  typeof DestinationAuthMethodBasicAuthConfigSchema
>

export const AuthBasicAuthSchema = z
  .strictObject({
    type: z.literal('BASIC_AUTH').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodBasicAuthConfigSchema.exactOptional(),
  })
  .meta({ description: 'Basic Auth' })
  .meta({ ref: 'AuthBasicAuth' })

export type AuthBasicAuth = z.infer<typeof AuthBasicAuthSchema>

export const DestinationAuthMethodApiKeyConfigSchema = z
  .strictObject({
    key: z.string().meta({ description: 'Key for the API key auth' }),
    api_key: z.string().meta({ description: 'API key for the API key auth' }),
    to: z
      .enum(['header', 'query'])
      .default('header')
      .meta({ description: 'Whether the API key should be sent as a header or a query parameter' })
      .exactOptional(),
  })
  .meta({ description: "API key config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodApiKeyConfig' })

export type DestinationAuthMethodApiKeyConfig = z.infer<
  typeof DestinationAuthMethodApiKeyConfigSchema
>

export const AuthAPIKeySchema = z
  .strictObject({
    type: z.literal('API_KEY').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodApiKeyConfigSchema.exactOptional(),
  })
  .meta({ description: 'API Key' })
  .meta({ ref: 'AuthAPIKey' })

export type AuthAPIKey = z.infer<typeof AuthAPIKeySchema>

export const DestinationAuthMethodBearerTokenConfigSchema = z
  .strictObject({ token: z.string().meta({ description: 'Token for the bearer token auth' }) })
  .meta({ description: "Bearer token config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodBearerTokenConfig' })

export type DestinationAuthMethodBearerTokenConfig = z.infer<
  typeof DestinationAuthMethodBearerTokenConfigSchema
>

export const AuthBearerTokenSchema = z
  .strictObject({
    type: z.literal('BEARER_TOKEN').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodBearerTokenConfigSchema.exactOptional(),
  })
  .meta({ description: 'Bearer Token' })
  .meta({ ref: 'AuthBearerToken' })

export type AuthBearerToken = z.infer<typeof AuthBearerTokenSchema>

export const DestinationAuthMethodOAuth2ClientCredentialsConfigSchema = z
  .strictObject({
    client_id: z.string().meta({ description: 'Client id in the auth server' }),
    client_secret: z.string().meta({ description: 'Client secret in the auth server' }),
    scope: z.string().nullable().meta({ description: 'Scope to access' }).exactOptional(),
    auth_server: z.url().meta({ description: 'URL of the auth server' }),
    authentication_type: z
      .enum(['basic', 'bearer', 'x-www-form-urlencoded'])
      .default('basic')
      .meta({ description: 'Basic (default), Bearer Authentication or x-www-form-urlencoded' })
      .exactOptional(),
  })
  .meta({ description: "OAuth2 Client Credentials config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodOAuth2ClientCredentialsConfig' })

export type DestinationAuthMethodOAuth2ClientCredentialsConfig = z.infer<
  typeof DestinationAuthMethodOAuth2ClientCredentialsConfigSchema
>

export const AuthOAuth2ClientCredentialsSchema = z
  .strictObject({
    type: z.literal('OAUTH2_CLIENT_CREDENTIALS').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodOAuth2ClientCredentialsConfigSchema.exactOptional(),
  })
  .meta({ description: 'OAuth2 Client Credentials' })
  .meta({ ref: 'AuthOAuth2ClientCredentials' })

export type AuthOAuth2ClientCredentials = z.infer<typeof AuthOAuth2ClientCredentialsSchema>

export const DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema = z
  .strictObject({
    client_id: z.string().meta({ description: 'Client id in the auth server' }),
    client_secret: z.string().meta({ description: 'Client secret in the auth server' }),
    refresh_token: z
      .string()
      .meta({ description: 'Refresh token already returned by the auth server' }),
    scope: z.string().nullable().meta({ description: 'Scope to access' }).exactOptional(),
    auth_server: z.url().meta({ description: 'URL of the auth server' }),
  })
  .meta({ description: "OAuth2 Authorization Code config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodOAuth2AuthorizationCodeConfig' })

export type DestinationAuthMethodOAuth2AuthorizationCodeConfig = z.infer<
  typeof DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema
>

export const AuthOAuth2AuthorizationCodeSchema = z
  .strictObject({
    type: z.literal('OAUTH2_AUTHORIZATION_CODE').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema.exactOptional(),
  })
  .meta({ description: 'OAuth2 Authorization Code' })
  .meta({ ref: 'AuthOAuth2AuthorizationCode' })

export type AuthOAuth2AuthorizationCode = z.infer<typeof AuthOAuth2AuthorizationCodeSchema>

export const DestinationAuthMethodCustomSignatureConfigSchema = z
  .strictObject({
    key: z.string().meta({ description: 'Key for the custom signature auth' }),
    signing_secret: z
      .string()
      .meta({
        description:
          'Signing secret for the custom signature auth. If left empty a secret will be generated for you.',
      })
      .exactOptional(),
  })
  .meta({ description: "Custom signature config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodCustomSignatureConfig' })

export type DestinationAuthMethodCustomSignatureConfig = z.infer<
  typeof DestinationAuthMethodCustomSignatureConfigSchema
>

export const AuthCustomSignatureSchema = z
  .strictObject({
    type: z.literal('CUSTOM_SIGNATURE').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodCustomSignatureConfigSchema,
  })
  .meta({ description: 'Custom Signature' })
  .meta({ ref: 'AuthCustomSignature' })

export type AuthCustomSignature = z.infer<typeof AuthCustomSignatureSchema>

export const DestinationAuthMethodAwsSignatureConfigSchema = z
  .strictObject({
    access_key_id: z.string().meta({ description: 'AWS access key id' }),
    secret_access_key: z.string().meta({ description: 'AWS secret access key' }),
    region: z.string().nullable().meta({ description: 'AWS region' }).exactOptional(),
    service: z.string().nullable().meta({ description: 'AWS service' }).exactOptional(),
  })
  .meta({ description: "AWS Signature config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodAwsSignatureConfig' })

export type DestinationAuthMethodAwsSignatureConfig = z.infer<
  typeof DestinationAuthMethodAwsSignatureConfigSchema
>

export const AuthAwsSignatureSchema = z
  .strictObject({
    type: z.literal('AWS_SIGNATURE').meta({ description: 'Type of auth method' }),
    config: DestinationAuthMethodAwsSignatureConfigSchema.exactOptional(),
  })
  .meta({ description: 'AWS Signature' })
  .meta({ ref: 'AuthAwsSignature' })

export type AuthAwsSignature = z.infer<typeof AuthAwsSignatureSchema>

export const DestinationAuthMethodConfigSchema = z
  .union([
    AuthHookdeckSignatureSchema,
    AuthBasicAuthSchema,
    AuthAPIKeySchema,
    AuthBearerTokenSchema,
    AuthOAuth2ClientCredentialsSchema,
    AuthOAuth2AuthorizationCodeSchema,
    AuthCustomSignatureSchema,
    AuthAwsSignatureSchema,
  ])
  .meta({ description: "Config for the destination's auth method" })
  .meta({ ref: 'DestinationAuthMethodConfig' })

export type DestinationAuthMethodConfig = z.infer<typeof DestinationAuthMethodConfigSchema>

export const DestinationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the destination' }),
    name: z.string().meta({ description: 'A unique, human-friendly name for the destination' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the destination' })
      .exactOptional(),
    team_id: z.string().meta({ description: 'ID of the project' }),
    path_forwarding_disabled: z.boolean().nullable().exactOptional(),
    url: z
      .url()
      .nullable()
      .meta({ description: 'HTTP endpoint of the destination' })
      .exactOptional(),
    cli_path: z
      .string()
      .nullable()
      .meta({ description: 'Path for the CLI destination' })
      .exactOptional(),
    rate_limit: z
      .int()
      .nullable()
      .meta({
        description:
          'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      })
      .exactOptional(),
    rate_limit_period: DestinationRateLimitPeriodSchema.exactOptional(),
    http_method: DestinationHTTPMethodSchema.exactOptional(),
    auth_method: DestinationAuthMethodConfigSchema.exactOptional(),
    disabled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the destination was disabled' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the destination was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the destination was created' }),
  })
  .meta({ description: 'Associated [Destination](#destination-object) object' })
  .meta({ ref: 'Destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const DestinationPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(DestinationSchema).exactOptional(),
  })
  .meta({ ref: 'DestinationPaginatedResult' })

export type DestinationPaginatedResult = z.infer<typeof DestinationPaginatedResultSchema>

export const BatchOperationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the bulk retry' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    query: z
      .union([
        z
          .looseObject({})
          .refine((val) =>
            Object.values(val).every((value) => z.any().nullable().safeParse(value).success),
          ),
        z.string().nullable(),
      ])
      .nullable()
      .meta({ description: 'Query object to filter records' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the bulk retry was created' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time the bulk retry was updated' }),
    cancelled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the bulk retry was cancelled' })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the bulk retry was completed' })
      .exactOptional(),
    estimated_batch: z
      .int()
      .nullable()
      .meta({ description: 'Number of batches required to complete the bulk retry' })
      .exactOptional(),
    estimated_count: z
      .int()
      .nullable()
      .meta({ description: 'Number of estimated events to be retried' })
      .exactOptional(),
    processed_batch: z
      .int()
      .nullable()
      .meta({ description: 'Number of batches currently processed' })
      .exactOptional(),
    completed_count: z
      .int()
      .nullable()
      .meta({ description: 'Number of events that were successfully delivered' })
      .exactOptional(),
    in_progress: z
      .boolean()
      .meta({ description: 'Indicates if the bulk retry is currently in progress' }),
    progress: z
      .float32()
      .nullable()
      .meta({ description: 'Progression of the batch operations, values 0 - 1' })
      .exactOptional(),
    failed_count: z
      .int()
      .nullable()
      .meta({ description: 'Number of events that failed to be delivered' })
      .exactOptional(),
    number: z.float32().nullable().exactOptional(),
  })
  .meta({ ref: 'BatchOperation' })

export type BatchOperation = z.infer<typeof BatchOperationSchema>

export const BatchOperationPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(BatchOperationSchema).exactOptional(),
  })
  .meta({ ref: 'BatchOperationPaginatedResult' })

export type BatchOperationPaginatedResult = z.infer<typeof BatchOperationPaginatedResultSchema>

export const EventPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(EventSchema).exactOptional(),
  })
  .meta({ ref: 'EventPaginatedResult' })

export type EventPaginatedResult = z.infer<typeof EventPaginatedResultSchema>

export const RetriedEventSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the event' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    webhook_id: z.string().meta({ description: 'ID of the associated connection' }),
    source_id: z.string().meta({ description: 'ID of the associated source' }),
    destination_id: z.string().meta({ description: 'ID of the associated destination' }),
    event_data_id: z.string().meta({ description: 'ID of the event data' }),
    request_id: z.string().meta({ description: 'ID of the request that created the event' }),
    attempts: z.int().meta({ description: 'Number of delivery attempts made' }),
    last_attempt_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the most recently attempted retry' }),
    next_attempt_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the next scheduled retry' }),
    response_status: z.int().nullable().meta({ description: 'Event status' }).exactOptional(),
    error_code: AttemptErrorCodesSchema.exactOptional(),
    status: EventStatusSchema,
    successful_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date of the latest successful attempt' }),
    cli_id: z.string().nullable().meta({ description: 'ID of the CLI the event is sent to' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the event was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the event was created' }),
    data: ShortEventDataSchema.exactOptional(),
  })
  .meta({ ref: 'RetriedEvent' })

export type RetriedEvent = z.infer<typeof RetriedEventSchema>

export const IntegrationProviderSchema = z
  .enum([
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
  ])
  .meta({ ref: 'IntegrationProvider' })

export type IntegrationProvider = z.infer<typeof IntegrationProviderSchema>

export const IntegrationFeatureSchema = z
  .enum(['VERIFICATION', 'HANDSHAKE'])
  .meta({ ref: 'IntegrationFeature' })

export type IntegrationFeature = z.infer<typeof IntegrationFeatureSchema>

export const HMACAlgorithmsSchema = z
  .enum(['md5', 'sha1', 'sha256', 'sha512'])
  .meta({ ref: 'HMACAlgorithms' })

export type HMACAlgorithms = z.infer<typeof HMACAlgorithmsSchema>

export const HMACIntegrationConfigsSchema = z
  .strictObject({
    webhook_secret_key: z.string(),
    algorithm: HMACAlgorithmsSchema,
    header_key: z.string(),
    encoding: z.enum(['base64', 'hex']),
  })
  .meta({ ref: 'HMACIntegrationConfigs' })

export type HMACIntegrationConfigs = z.infer<typeof HMACIntegrationConfigsSchema>

export const APIKeyIntegrationConfigsSchema = z
  .strictObject({ header_key: z.string(), api_key: z.string() })
  .meta({ ref: 'APIKeyIntegrationConfigs' })

export type APIKeyIntegrationConfigs = z.infer<typeof APIKeyIntegrationConfigsSchema>

export const HandledAPIKeyIntegrationConfigsSchema = z
  .strictObject({ api_key: z.string() })
  .meta({ ref: 'HandledAPIKeyIntegrationConfigs' })

export type HandledAPIKeyIntegrationConfigs = z.infer<typeof HandledAPIKeyIntegrationConfigsSchema>

export const HandledHMACConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({ ref: 'HandledHMACConfigs' })

export type HandledHMACConfigs = z.infer<typeof HandledHMACConfigsSchema>

export const BasicAuthIntegrationConfigsSchema = z
  .strictObject({ username: z.string(), password: z.string() })
  .meta({ ref: 'BasicAuthIntegrationConfigs' })

export type BasicAuthIntegrationConfigs = z.infer<typeof BasicAuthIntegrationConfigsSchema>

export const ShopifyIntegrationConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({ ref: 'ShopifyIntegrationConfigs' })

export type ShopifyIntegrationConfigs = z.infer<typeof ShopifyIntegrationConfigsSchema>

export const VercelLogDrainsIntegrationConfigsSchema = z
  .strictObject({
    webhook_secret_key: z.string().nullable().exactOptional(),
    vercel_log_drains_secret: z.string(),
  })
  .meta({ ref: 'VercelLogDrainsIntegrationConfigs' })

export type VercelLogDrainsIntegrationConfigs = z.infer<
  typeof VercelLogDrainsIntegrationConfigsSchema
>

export const IntegrationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the integration' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    label: z.string().meta({ description: 'Label of the integration' }),
    provider: IntegrationProviderSchema,
    features: z
      .array(IntegrationFeatureSchema)
      .meta({ description: 'List of features to enable (see features list below)' }),
    configs: z
      .union([
        HMACIntegrationConfigsSchema,
        APIKeyIntegrationConfigsSchema,
        HandledAPIKeyIntegrationConfigsSchema,
        HandledHMACConfigsSchema,
        BasicAuthIntegrationConfigsSchema,
        ShopifyIntegrationConfigsSchema,
        VercelLogDrainsIntegrationConfigsSchema,
        z.strictObject({}),
      ])
      .meta({
        description: 'Decrypted Key/Value object of the associated configuration for that provider',
      }),
    sources: z
      .array(z.string().meta({ description: 'ID of the source' }))
      .meta({ description: 'List of source IDs the integration is attached to' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the integration was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the integration was created' }),
  })
  .meta({ ref: 'Integration' })

export type Integration = z.infer<typeof IntegrationSchema>

export const IntegrationPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(IntegrationSchema).exactOptional(),
  })
  .meta({ ref: 'IntegrationPaginatedResult' })

export type IntegrationPaginatedResult = z.infer<typeof IntegrationPaginatedResultSchema>

export const AttachedIntegrationToSourceSchema = z
  .strictObject({ success: z.boolean() })
  .meta({ ref: 'AttachedIntegrationToSource' })

export type AttachedIntegrationToSource = z.infer<typeof AttachedIntegrationToSourceSchema>

export const DetachedIntegrationFromSourceSchema = z
  .strictObject({})
  .meta({ ref: 'DetachedIntegrationFromSource' })

export type DetachedIntegrationFromSource = z.infer<typeof DetachedIntegrationFromSourceSchema>

export const DeletedIntegrationSchema = z
  .strictObject({ id: z.string() })
  .meta({ ref: 'DeletedIntegration' })

export type DeletedIntegration = z.infer<typeof DeletedIntegrationSchema>

export const IssueStatusSchema = z
  .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
  .meta({ description: 'Issue status' })
  .meta({ ref: 'IssueStatus' })

export type IssueStatus = z.infer<typeof IssueStatusSchema>

export const DeliveryIssueAggregationKeysSchema = z
  .strictObject({
    webhook_id: z.array(z.string()),
    response_status: z.array(z.float32()),
    error_code: z.array(AttemptErrorCodesSchema),
  })
  .meta({ description: "Keys used as the aggregation keys a 'delivery' type issue" })
  .meta({ ref: 'DeliveryIssueAggregationKeys' })

export type DeliveryIssueAggregationKeys = z.infer<typeof DeliveryIssueAggregationKeysSchema>

export const DeliveryIssueReferenceSchema = z
  .strictObject({ event_id: z.string(), attempt_id: z.string() })
  .meta({ description: 'Reference to the event and attempt an issue is being created for.' })
  .meta({ ref: 'DeliveryIssueReference' })

export type DeliveryIssueReference = z.infer<typeof DeliveryIssueReferenceSchema>

export const DeliveryIssueDataSchema = z
  .strictObject({
    trigger_event: EventSchema.exactOptional(),
    trigger_attempt: EventAttemptSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Delivery issue data' })
  .meta({ ref: 'DeliveryIssueData' })

export type DeliveryIssueData = z.infer<typeof DeliveryIssueDataSchema>

export const DeliveryIssueWithDataSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated, will always be set to null' })
      .exactOptional(),
    dismissed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue was dismissed' })
      .exactOptional(),
    auto_resolved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    merged_with: z.string().nullable().exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: z.string().meta({ description: 'ISO timestamp for when the issue was created' }),
    type: z.literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
    data: DeliveryIssueDataSchema.exactOptional(),
  })
  .meta({ description: 'Delivery issue' })
  .meta({ ref: 'DeliveryIssueWithData' })

export type DeliveryIssueWithData = z.infer<typeof DeliveryIssueWithDataSchema>

export const TransformationIssueAggregationKeysSchema = z
  .strictObject({
    transformation_id: z.array(z.string()),
    log_level: TransformationExecutionLogLevelSchema,
  })
  .meta({ description: "Keys used as the aggregation keys a 'transformation' type issue" })
  .meta({ ref: 'TransformationIssueAggregationKeys' })

export type TransformationIssueAggregationKeys = z.infer<
  typeof TransformationIssueAggregationKeysSchema
>

export const TransformationIssueReferenceSchema = z
  .strictObject({
    transformation_execution_id: z.string(),
    trigger_event_request_transformation_id: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated but still found on historical issues' })
      .exactOptional(),
  })
  .meta({
    description: 'Reference to the event request transformation an issue is being created for.',
  })
  .meta({ ref: 'TransformationIssueReference' })

export type TransformationIssueReference = z.infer<typeof TransformationIssueReferenceSchema>

export const ConsoleLineSchema = z
  .strictObject({ type: z.enum(['error', 'log', 'warn', 'info', 'debug']), message: z.string() })
  .meta({ ref: 'ConsoleLine' })

export type ConsoleLine = z.infer<typeof ConsoleLineSchema>

export const TransformationExecutionSchema = z
  .strictObject({
    id: z.string(),
    transformed_event_data_id: z.string(),
    original_event_data_id: z.string(),
    transformation_id: z.string(),
    team_id: z.string().meta({ description: 'ID of the project' }),
    webhook_id: z.string(),
    log_level: TransformationExecutionLogLevelSchema,
    logs: z.array(ConsoleLineSchema),
    updated_at: z.iso.datetime({ offset: true }),
    created_at: z.iso.datetime({ offset: true }),
    original_event_data: ShortEventDataSchema.exactOptional(),
    transformed_event_data: ShortEventDataSchema.exactOptional(),
    issue_id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TransformationExecution' })

export type TransformationExecution = z.infer<typeof TransformationExecutionSchema>

export const TransformationIssueDataSchema = z
  .strictObject({
    transformation_execution: TransformationExecutionSchema,
    trigger_attempt: EventAttemptSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Transformation issue data' })
  .meta({ ref: 'TransformationIssueData' })

export type TransformationIssueData = z.infer<typeof TransformationIssueDataSchema>

export const TransformationIssueWithDataSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated, will always be set to null' })
      .exactOptional(),
    dismissed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue was dismissed' })
      .exactOptional(),
    auto_resolved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    merged_with: z.string().nullable().exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: z.string().meta({ description: 'ISO timestamp for when the issue was created' }),
    type: z.literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
    data: TransformationIssueDataSchema.exactOptional(),
  })
  .meta({ description: 'Transformation issue' })
  .meta({ ref: 'TransformationIssueWithData' })

export type TransformationIssueWithData = z.infer<typeof TransformationIssueWithDataSchema>

export const IssueWithDataSchema = z
  .union([DeliveryIssueWithDataSchema, TransformationIssueWithDataSchema])
  .meta({ ref: 'IssueWithData' })

export type IssueWithData = z.infer<typeof IssueWithDataSchema>

export const IssueWithDataPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(IssueWithDataSchema).exactOptional(),
  })
  .meta({ ref: 'IssueWithDataPaginatedResult' })

export type IssueWithDataPaginatedResult = z.infer<typeof IssueWithDataPaginatedResultSchema>

export const IssueCountSchema = z
  .strictObject({ count: z.int().meta({ description: 'Number of issues', examples: [5] }) })
  .meta({ ref: 'IssueCount' })

export type IssueCount = z.infer<typeof IssueCountSchema>

export const DeliveryIssueSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated, will always be set to null' })
      .exactOptional(),
    dismissed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue was dismissed' })
      .exactOptional(),
    auto_resolved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    merged_with: z.string().nullable().exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: z.string().meta({ description: 'ISO timestamp for when the issue was created' }),
    type: z.literal('delivery'),
    aggregation_keys: DeliveryIssueAggregationKeysSchema,
    reference: DeliveryIssueReferenceSchema,
  })
  .meta({ description: 'Delivery issue' })
  .meta({ ref: 'DeliveryIssue' })

export type DeliveryIssue = z.infer<typeof DeliveryIssueSchema>

export const TransformationIssueSchema = z
  .strictObject({
    id: z.string().meta({ description: 'Issue ID', examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    status: IssueStatusSchema,
    opened_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was last opened' }),
    first_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue was first opened' }),
    last_seen_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'ISO timestamp for when the issue last occured' }),
    last_updated_by: z
      .string()
      .nullable()
      .meta({ description: 'Deprecated, will always be set to null' })
      .exactOptional(),
    dismissed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'ISO timestamp for when the issue was dismissed' })
      .exactOptional(),
    auto_resolved_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    merged_with: z.string().nullable().exactOptional(),
    updated_at: z
      .string()
      .meta({ description: 'ISO timestamp for when the issue was last updated' }),
    created_at: z.string().meta({ description: 'ISO timestamp for when the issue was created' }),
    type: z.literal('transformation'),
    aggregation_keys: TransformationIssueAggregationKeysSchema,
    reference: TransformationIssueReferenceSchema,
  })
  .meta({ description: 'Transformation issue' })
  .meta({ ref: 'TransformationIssue' })

export type TransformationIssue = z.infer<typeof TransformationIssueSchema>

export const IssueSchema = z
  .union([DeliveryIssueSchema, TransformationIssueSchema])
  .meta({ description: 'Issue' })
  .meta({ ref: 'Issue' })

export type Issue = z.infer<typeof IssueSchema>

export const RequestRejectionCauseSchema = z
  .enum([
    'SOURCE_DISABLED',
    'NO_CONNECTION',
    'VERIFICATION_FAILED',
    'UNSUPPORTED_HTTP_METHOD',
    'UNSUPPORTED_CONTENT_TYPE',
    'UNPARSABLE_JSON',
    'PAYLOAD_TOO_LARGE',
    'INGESTION_FATAL',
    'UNKNOWN',
  ])
  .meta({ ref: 'RequestRejectionCause' })

export type RequestRejectionCause = z.infer<typeof RequestRejectionCauseSchema>

export const RequestSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the request' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    verified: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether or not the request was verified when received' }),
    original_event_data_id: z.string().nullable().meta({ description: 'ID of the request data' }),
    rejection_cause: RequestRejectionCauseSchema,
    ingest_priority: z
      .enum(['NORMAL', 'LOW'])
      .nullable()
      .meta({ description: 'The priority attributed to the request when received' }),
    ingested_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The time the request was originally received' }),
    source_id: z.string().meta({ description: 'ID of the associated source' }),
    events_count: z
      .int()
      .nullable()
      .meta({
        description: 'The count of events created from this request (CLI events not included)',
      }),
    cli_events_count: z
      .int()
      .nullable()
      .meta({ description: 'The count of CLI events created from this request' }),
    ignored_count: z.int().nullable(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the event was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: '\tDate the event was created' }),
    data: ShortEventDataSchema.exactOptional(),
  })
  .meta({ ref: 'Request' })

export type Request = z.infer<typeof RequestSchema>

export const RequestPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(RequestSchema).exactOptional(),
  })
  .meta({ ref: 'RequestPaginatedResult' })

export type RequestPaginatedResult = z.infer<typeof RequestPaginatedResultSchema>

export const RetryRequestSchema = z
  .strictObject({ request: RequestSchema, events: z.array(EventSchema).nullable().exactOptional() })
  .meta({ ref: 'RetryRequest' })

export type RetryRequest = z.infer<typeof RetryRequestSchema>

export const IgnoredEventCauseSchema = z
  .enum(['DISABLED', 'FILTERED', 'TRANSFORMATION_FAILED', 'CLI_DISCONNECTED'])
  .meta({ ref: 'IgnoredEventCause' })

export type IgnoredEventCause = z.infer<typeof IgnoredEventCauseSchema>

export const FilteredMetaSchema = z
  .array(z.enum(['body', 'headers', 'path', 'query']))
  .meta({ ref: 'FilteredMeta' })

export type FilteredMeta = z.infer<typeof FilteredMetaSchema>

export const TransformationFailedMetaSchema = z
  .strictObject({ transformation_id: z.string() })
  .meta({ ref: 'TransformationFailedMeta' })

export type TransformationFailedMeta = z.infer<typeof TransformationFailedMetaSchema>

export const IgnoredEventSchema = z
  .strictObject({
    id: z.string(),
    team_id: z.string().meta({ description: 'ID of the project' }),
    webhook_id: z.string(),
    cause: IgnoredEventCauseSchema,
    request_id: z.string(),
    meta: z.union([FilteredMetaSchema, TransformationFailedMetaSchema]).nullable().exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
  })
  .meta({ ref: 'IgnoredEvent' })

export type IgnoredEvent = z.infer<typeof IgnoredEventSchema>

export const IgnoredEventPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(IgnoredEventSchema).exactOptional(),
  })
  .meta({ ref: 'IgnoredEventPaginatedResult' })

export type IgnoredEventPaginatedResult = z.infer<typeof IgnoredEventPaginatedResultSchema>

export const VerificationHMACConfigsSchema = z
  .strictObject({
    webhook_secret_key: z.string(),
    algorithm: HMACAlgorithmsSchema,
    header_key: z.string(),
    encoding: z.enum(['base64', 'base64url', 'hex']),
  })
  .meta({
    description:
      'The verification configs for HMAC. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationHMACConfigs' })

export type VerificationHMACConfigs = z.infer<typeof VerificationHMACConfigsSchema>

export const VerificationHMACSchema = z
  .strictObject({
    type: z.enum(['hmac', 'HMAC']),
    configs: VerificationHMACConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationHMAC' })

export type VerificationHMAC = z.infer<typeof VerificationHMACSchema>

export const VerificationBasicAuthConfigsSchema = z
  .strictObject({ username: z.string(), password: z.string() })
  .meta({
    description:
      'The verification configs for Basic Auth. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationBasicAuthConfigs' })

export type VerificationBasicAuthConfigs = z.infer<typeof VerificationBasicAuthConfigsSchema>

export const VerificationBasicAuthSchema = z
  .strictObject({
    type: z.enum(['basic_auth', 'BASIC_AUTH']),
    configs: VerificationBasicAuthConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationBasicAuth' })

export type VerificationBasicAuth = z.infer<typeof VerificationBasicAuthSchema>

export const VerificationAPIKeyConfigsSchema = z
  .strictObject({ header_key: z.string(), api_key: z.string() })
  .meta({
    description:
      'The verification configs for API Key. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationAPIKeyConfigs' })

export type VerificationAPIKeyConfigs = z.infer<typeof VerificationAPIKeyConfigsSchema>

export const VerificationAPIKeySchema = z
  .strictObject({
    type: z.enum(['api_key', 'API_KEY']),
    configs: VerificationAPIKeyConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationAPIKey' })

export type VerificationAPIKey = z.infer<typeof VerificationAPIKeySchema>

export const VerificationBridgeConfigsSchema = z
  .strictObject({ public_key: z.string() })
  .meta({
    description:
      'The verification configs for Bridge. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationBridgeConfigs' })

export type VerificationBridgeConfigs = z.infer<typeof VerificationBridgeConfigsSchema>

export const VerificationBridgeSchema = z
  .strictObject({
    type: z.enum(['bridge', 'BRIDGE']),
    configs: VerificationBridgeConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationBridge' })

export type VerificationBridge = z.infer<typeof VerificationBridgeSchema>

export const VerificationCloudSignalConfigsSchema = z
  .strictObject({ api_key: z.string() })
  .meta({
    description:
      'The verification configs for Cloud Signal. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationCloudSignalConfigs' })

export type VerificationCloudSignalConfigs = z.infer<typeof VerificationCloudSignalConfigsSchema>

export const VerificationCloudSignalSchema = z
  .strictObject({
    type: z.enum(['cloudsignal', 'CLOUDSIGNAL']),
    configs: VerificationCloudSignalConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationCloudSignal' })

export type VerificationCloudSignal = z.infer<typeof VerificationCloudSignalSchema>

export const VerificationCourierConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Courier. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationCourierConfigs' })

export type VerificationCourierConfigs = z.infer<typeof VerificationCourierConfigsSchema>

export const VerificationCourierSchema = z
  .strictObject({
    type: z.enum(['courier', 'COURIER']),
    configs: VerificationCourierConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationCourier' })

export type VerificationCourier = z.infer<typeof VerificationCourierSchema>

export const VerificationFrontAppConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for FrontApp. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationFrontAppConfigs' })

export type VerificationFrontAppConfigs = z.infer<typeof VerificationFrontAppConfigsSchema>

export const VerificationFrontAppSchema = z
  .strictObject({
    type: z.enum(['frontapp', 'FRONTAPP']),
    configs: VerificationFrontAppConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationFrontApp' })

export type VerificationFrontApp = z.infer<typeof VerificationFrontAppSchema>

export const VerificationTwitterConfigsSchema = z
  .strictObject({ api_key: z.string() })
  .meta({
    description:
      'The verification configs for Twitter. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTwitterConfigs' })

export type VerificationTwitterConfigs = z.infer<typeof VerificationTwitterConfigsSchema>

export const VerificationTwitterSchema = z
  .strictObject({
    type: z.enum(['twitter', 'TWITTER']),
    configs: VerificationTwitterConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTwitter' })

export type VerificationTwitter = z.infer<typeof VerificationTwitterSchema>

export const VerificationStripeConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Stripe. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationStripeConfigs' })

export type VerificationStripeConfigs = z.infer<typeof VerificationStripeConfigsSchema>

export const VerificationStripeSchema = z
  .strictObject({
    type: z.enum(['stripe', 'STRIPE']),
    configs: VerificationStripeConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationStripe' })

export type VerificationStripe = z.infer<typeof VerificationStripeSchema>

export const VerificationRechargeConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Recharge. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationRechargeConfigs' })

export type VerificationRechargeConfigs = z.infer<typeof VerificationRechargeConfigsSchema>

export const VerificationRechargeSchema = z
  .strictObject({
    type: z.enum(['recharge', 'RECHARGE']),
    configs: VerificationRechargeConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationRecharge' })

export type VerificationRecharge = z.infer<typeof VerificationRechargeSchema>

export const VerificationTwilioConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Twilio. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTwilioConfigs' })

export type VerificationTwilioConfigs = z.infer<typeof VerificationTwilioConfigsSchema>

export const VerificationTwilioSchema = z
  .strictObject({
    type: z.enum(['twilio', 'TWILIO']),
    configs: VerificationTwilioConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTwilio' })

export type VerificationTwilio = z.infer<typeof VerificationTwilioSchema>

export const VerificationGitHubConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for GitHub. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationGitHubConfigs' })

export type VerificationGitHubConfigs = z.infer<typeof VerificationGitHubConfigsSchema>

export const VerificationGitHubSchema = z
  .strictObject({
    type: z.enum(['github', 'GITHUB']),
    configs: VerificationGitHubConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationGitHub' })

export type VerificationGitHub = z.infer<typeof VerificationGitHubSchema>

export const VerificationShopifyConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Shopify. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationShopifyConfigs' })

export type VerificationShopifyConfigs = z.infer<typeof VerificationShopifyConfigsSchema>

export const VerificationShopifySchema = z
  .strictObject({
    type: z.enum(['shopify', 'SHOPIFY']),
    configs: VerificationShopifyConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationShopify' })

export type VerificationShopify = z.infer<typeof VerificationShopifySchema>

export const VerificationPostmarkConfigsSchema = z
  .strictObject({ username: z.string(), password: z.string() })
  .meta({
    description:
      'The verification configs for Postmark. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPostmarkConfigs' })

export type VerificationPostmarkConfigs = z.infer<typeof VerificationPostmarkConfigsSchema>

export const VerificationPostmarkSchema = z
  .strictObject({
    type: z.enum(['postmark', 'POSTMARK']),
    configs: VerificationPostmarkConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPostmark' })

export type VerificationPostmark = z.infer<typeof VerificationPostmarkSchema>

export const VerificationTypeformConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Typeform. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTypeformConfigs' })

export type VerificationTypeformConfigs = z.infer<typeof VerificationTypeformConfigsSchema>

export const VerificationTypeformSchema = z
  .strictObject({
    type: z.enum(['typeform', 'TYPEFORM']),
    configs: VerificationTypeformConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTypeform' })

export type VerificationTypeform = z.infer<typeof VerificationTypeformSchema>

export const VerificationXeroConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Xero. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationXeroConfigs' })

export type VerificationXeroConfigs = z.infer<typeof VerificationXeroConfigsSchema>

export const VerificationXeroSchema = z
  .strictObject({
    type: z.enum(['xero', 'XERO']),
    configs: VerificationXeroConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationXero' })

export type VerificationXero = z.infer<typeof VerificationXeroSchema>

export const VerificationSvixConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Svix. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSvixConfigs' })

export type VerificationSvixConfigs = z.infer<typeof VerificationSvixConfigsSchema>

export const VerificationSvixSchema = z
  .strictObject({
    type: z.enum(['svix', 'SVIX']),
    configs: VerificationSvixConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSvix' })

export type VerificationSvix = z.infer<typeof VerificationSvixSchema>

export const VerificationZoomConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Zoom. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationZoomConfigs' })

export type VerificationZoomConfigs = z.infer<typeof VerificationZoomConfigsSchema>

export const VerificationZoomSchema = z
  .strictObject({
    type: z.enum(['zoom', 'ZOOM']),
    configs: VerificationZoomConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationZoom' })

export type VerificationZoom = z.infer<typeof VerificationZoomSchema>

export const VerificationAkeneoConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Akeneo. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationAkeneoConfigs' })

export type VerificationAkeneoConfigs = z.infer<typeof VerificationAkeneoConfigsSchema>

export const VerificationAkeneoSchema = z
  .strictObject({
    type: z.enum(['akeneo', 'AKENEO']),
    configs: VerificationAkeneoConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationAkeneo' })

export type VerificationAkeneo = z.infer<typeof VerificationAkeneoSchema>

export const VerificationAdyenConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Adyen. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationAdyenConfigs' })

export type VerificationAdyenConfigs = z.infer<typeof VerificationAdyenConfigsSchema>

export const VerificationAdyenSchema = z
  .strictObject({
    type: z.enum(['adyen', 'ADYEN']),
    configs: VerificationAdyenConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationAdyen' })

export type VerificationAdyen = z.infer<typeof VerificationAdyenSchema>

export const VerificationGitLabConfigsSchema = z
  .strictObject({ api_key: z.string() })
  .meta({
    description:
      'The verification configs for GitLab. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationGitLabConfigs' })

export type VerificationGitLabConfigs = z.infer<typeof VerificationGitLabConfigsSchema>

export const VerificationGitLabSchema = z
  .strictObject({
    type: z.enum(['gitlab', 'GITLAB']),
    configs: VerificationGitLabConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationGitLab' })

export type VerificationGitLab = z.infer<typeof VerificationGitLabSchema>

export const VerificationPropertyFinderConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Property Finder. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPropertyFinderConfigs' })

export type VerificationPropertyFinderConfigs = z.infer<
  typeof VerificationPropertyFinderConfigsSchema
>

export const VerificationPropertyFinderSchema = z
  .strictObject({
    type: z.enum(['property-finder', 'PROPERTY-FINDER']),
    configs: VerificationPropertyFinderConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPropertyFinder' })

export type VerificationPropertyFinder = z.infer<typeof VerificationPropertyFinderSchema>

export const VerificationWooCommerceConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for WooCommerce. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationWooCommerceConfigs' })

export type VerificationWooCommerceConfigs = z.infer<typeof VerificationWooCommerceConfigsSchema>

export const VerificationWooCommerceSchema = z
  .strictObject({
    type: z.enum(['woocommerce', 'WOOCOMMERCE']),
    configs: VerificationWooCommerceConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationWooCommerce' })

export type VerificationWooCommerce = z.infer<typeof VerificationWooCommerceSchema>

export const VerificationOuraConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Oura. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationOuraConfigs' })

export type VerificationOuraConfigs = z.infer<typeof VerificationOuraConfigsSchema>

export const VerificationOuraSchema = z
  .strictObject({
    type: z.enum(['oura', 'OURA']),
    configs: VerificationOuraConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationOura' })

export type VerificationOura = z.infer<typeof VerificationOuraSchema>

export const VerificationCommercelayerConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Commercelayer. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationCommercelayerConfigs' })

export type VerificationCommercelayerConfigs = z.infer<
  typeof VerificationCommercelayerConfigsSchema
>

export const VerificationCommercelayerSchema = z
  .strictObject({
    type: z.enum(['commercelayer', 'COMMERCELAYER']),
    configs: VerificationCommercelayerConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationCommercelayer' })

export type VerificationCommercelayer = z.infer<typeof VerificationCommercelayerSchema>

export const VerificationHubspotConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Hubspot. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationHubspotConfigs' })

export type VerificationHubspotConfigs = z.infer<typeof VerificationHubspotConfigsSchema>

export const VerificationHubspotSchema = z
  .strictObject({
    type: z.enum(['hubspot', 'HUBSPOT']),
    configs: VerificationHubspotConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationHubspot' })

export type VerificationHubspot = z.infer<typeof VerificationHubspotSchema>

export const VerificationMailgunConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Mailgun. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationMailgunConfigs' })

export type VerificationMailgunConfigs = z.infer<typeof VerificationMailgunConfigsSchema>

export const VerificationMailgunSchema = z
  .strictObject({
    type: z.enum(['mailgun', 'MAILGUN']),
    configs: VerificationMailgunConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationMailgun' })

export type VerificationMailgun = z.infer<typeof VerificationMailgunSchema>

export const VerificationPersonaConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Persona. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPersonaConfigs' })

export type VerificationPersonaConfigs = z.infer<typeof VerificationPersonaConfigsSchema>

export const VerificationPersonaSchema = z
  .strictObject({
    type: z.enum(['persona', 'PERSONA']),
    configs: VerificationPersonaConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPersona' })

export type VerificationPersona = z.infer<typeof VerificationPersonaSchema>

export const VerificationPipedriveConfigsSchema = z
  .strictObject({ username: z.string(), password: z.string() })
  .meta({
    description:
      'The verification configs for Pipedrive. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPipedriveConfigs' })

export type VerificationPipedriveConfigs = z.infer<typeof VerificationPipedriveConfigsSchema>

export const VerificationPipedriveSchema = z
  .strictObject({
    type: z.enum(['pipedrive', 'PIPEDRIVE']),
    configs: VerificationPipedriveConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPipedrive' })

export type VerificationPipedrive = z.infer<typeof VerificationPipedriveSchema>

export const VerificationSendGridConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for SendGrid. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSendGridConfigs' })

export type VerificationSendGridConfigs = z.infer<typeof VerificationSendGridConfigsSchema>

export const VerificationSendGridSchema = z
  .strictObject({
    type: z.enum(['sendgrid', 'SENDGRID']),
    configs: VerificationSendGridConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSendGrid' })

export type VerificationSendGrid = z.infer<typeof VerificationSendGridSchema>

export const VerificationWorkOSConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for WorkOS. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationWorkOSConfigs' })

export type VerificationWorkOSConfigs = z.infer<typeof VerificationWorkOSConfigsSchema>

export const VerificationWorkOSSchema = z
  .strictObject({
    type: z.enum(['workos', 'WORKOS']),
    configs: VerificationWorkOSConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationWorkOS' })

export type VerificationWorkOS = z.infer<typeof VerificationWorkOSSchema>

export const VerificationSyncteraConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Synctera. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSyncteraConfigs' })

export type VerificationSyncteraConfigs = z.infer<typeof VerificationSyncteraConfigsSchema>

export const VerificationSyncteraSchema = z
  .strictObject({
    type: z.enum(['synctera', 'SYNCTERA']),
    configs: VerificationSyncteraConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSynctera' })

export type VerificationSynctera = z.infer<typeof VerificationSyncteraSchema>

export const VerificationAWSSNSConfigsSchema = z
  .strictObject({})
  .meta({
    description:
      'The verification configs for AWS SNS. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationAWSSNSConfigs' })

export type VerificationAWSSNSConfigs = z.infer<typeof VerificationAWSSNSConfigsSchema>

export const VerificationAWSSNSSchema = z
  .strictObject({
    type: z.enum(['aws_sns', 'AWS_SNS']),
    configs: VerificationAWSSNSConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationAWSSNS' })

export type VerificationAWSSNS = z.infer<typeof VerificationAWSSNSSchema>

export const Verification3dEyeConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for 3dEye. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'Verification3dEyeConfigs' })

export type Verification3dEyeConfigs = z.infer<typeof Verification3dEyeConfigsSchema>

export const Verification3dEyeSchema = z
  .strictObject({
    type: z.enum(['three_d_eye', 'THREE_D_EYE']),
    configs: Verification3dEyeConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'Verification3dEye' })

export type Verification3dEye = z.infer<typeof Verification3dEyeSchema>

export const VerificationTwitchConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Twitch. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTwitchConfigs' })

export type VerificationTwitchConfigs = z.infer<typeof VerificationTwitchConfigsSchema>

export const VerificationTwitchSchema = z
  .strictObject({
    type: z.enum(['twitch', 'TWITCH']),
    configs: VerificationTwitchConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTwitch' })

export type VerificationTwitch = z.infer<typeof VerificationTwitchSchema>

export const VerificationEnodeConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Enode. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationEnodeConfigs' })

export type VerificationEnodeConfigs = z.infer<typeof VerificationEnodeConfigsSchema>

export const VerificationEnodeSchema = z
  .strictObject({
    type: z.enum(['enode', 'ENODE']),
    configs: VerificationEnodeConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationEnode' })

export type VerificationEnode = z.infer<typeof VerificationEnodeSchema>

export const VerificationFavroConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Favro. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationFavroConfigs' })

export type VerificationFavroConfigs = z.infer<typeof VerificationFavroConfigsSchema>

export const VerificationFavroSchema = z
  .strictObject({
    type: z.enum(['favro', 'FAVRO']),
    configs: VerificationFavroConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationFavro' })

export type VerificationFavro = z.infer<typeof VerificationFavroSchema>

export const VerificationLinearConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Linear. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationLinearConfigs' })

export type VerificationLinearConfigs = z.infer<typeof VerificationLinearConfigsSchema>

export const VerificationLinearSchema = z
  .strictObject({
    type: z.enum(['linear', 'LINEAR']),
    configs: VerificationLinearConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationLinear' })

export type VerificationLinear = z.infer<typeof VerificationLinearSchema>

export const VerificationShoplineConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Shopline. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationShoplineConfigs' })

export type VerificationShoplineConfigs = z.infer<typeof VerificationShoplineConfigsSchema>

export const VerificationShoplineSchema = z
  .strictObject({
    type: z.enum(['shopline', 'SHOPLINE']),
    configs: VerificationShoplineConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationShopline' })

export type VerificationShopline = z.infer<typeof VerificationShoplineSchema>

export const VerificationWixConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Wix. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationWixConfigs' })

export type VerificationWixConfigs = z.infer<typeof VerificationWixConfigsSchema>

export const VerificationWixSchema = z
  .strictObject({
    type: z.enum(['wix', 'WIX']),
    configs: VerificationWixConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationWix' })

export type VerificationWix = z.infer<typeof VerificationWixSchema>

export const VerificationNMIPaymentGatewayConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for NMI Payment Gateway. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationNMIPaymentGatewayConfigs' })

export type VerificationNMIPaymentGatewayConfigs = z.infer<
  typeof VerificationNMIPaymentGatewayConfigsSchema
>

export const VerificationNMIPaymentGatewaySchema = z
  .strictObject({
    type: z.enum(['nmi', 'NMI']),
    configs: VerificationNMIPaymentGatewayConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationNMIPaymentGateway' })

export type VerificationNMIPaymentGateway = z.infer<typeof VerificationNMIPaymentGatewaySchema>

export const VerificationOrbConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Orb. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationOrbConfigs' })

export type VerificationOrbConfigs = z.infer<typeof VerificationOrbConfigsSchema>

export const VerificationOrbSchema = z
  .strictObject({
    type: z.enum(['orb', 'ORB']),
    configs: VerificationOrbConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationOrb' })

export type VerificationOrb = z.infer<typeof VerificationOrbSchema>

export const VerificationPylonConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Pylon. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPylonConfigs' })

export type VerificationPylonConfigs = z.infer<typeof VerificationPylonConfigsSchema>

export const VerificationPylonSchema = z
  .strictObject({
    type: z.enum(['pylon', 'PYLON']),
    configs: VerificationPylonConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPylon' })

export type VerificationPylon = z.infer<typeof VerificationPylonSchema>

export const VerificationRepayConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Repay. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationRepayConfigs' })

export type VerificationRepayConfigs = z.infer<typeof VerificationRepayConfigsSchema>

export const VerificationRepaySchema = z
  .strictObject({
    type: z.enum(['repay', 'REPAY']),
    configs: VerificationRepayConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationRepay' })

export type VerificationRepay = z.infer<typeof VerificationRepaySchema>

export const VerificationSquareConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Square. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSquareConfigs' })

export type VerificationSquareConfigs = z.infer<typeof VerificationSquareConfigsSchema>

export const VerificationSquareSchema = z
  .strictObject({
    type: z.enum(['square', 'SQUARE']),
    configs: VerificationSquareConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSquare' })

export type VerificationSquare = z.infer<typeof VerificationSquareSchema>

export const VerificationSolidGateConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for SolidGate. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSolidGateConfigs' })

export type VerificationSolidGateConfigs = z.infer<typeof VerificationSolidGateConfigsSchema>

export const VerificationSolidGateSchema = z
  .strictObject({
    type: z.enum(['solidgate', 'SOLIDGATE']),
    configs: VerificationSolidGateConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSolidGate' })

export type VerificationSolidGate = z.infer<typeof VerificationSolidGateSchema>

export const VerificationTrelloConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Trello. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTrelloConfigs' })

export type VerificationTrelloConfigs = z.infer<typeof VerificationTrelloConfigsSchema>

export const VerificationTrelloSchema = z
  .strictObject({
    type: z.enum(['trello', 'TRELLO']),
    configs: VerificationTrelloConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTrello' })

export type VerificationTrello = z.infer<typeof VerificationTrelloSchema>

export const VerificationSanityConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Sanity. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSanityConfigs' })

export type VerificationSanityConfigs = z.infer<typeof VerificationSanityConfigsSchema>

export const VerificationSanitySchema = z
  .strictObject({
    type: z.enum(['sanity', 'SANITY']),
    configs: VerificationSanityConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSanity' })

export type VerificationSanity = z.infer<typeof VerificationSanitySchema>

export const VerificationEbayConfigsSchema = z
  .strictObject({
    environment: z.string(),
    client_id: z.string(),
    client_secret: z.string(),
    dev_id: z.string(),
    verification_token: z.string(),
  })
  .meta({
    description:
      'The verification configs for Ebay. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationEbayConfigs' })

export type VerificationEbayConfigs = z.infer<typeof VerificationEbayConfigsSchema>

export const VerificationEbaySchema = z
  .strictObject({
    type: z.enum(['ebay', 'EBAY']),
    configs: VerificationEbayConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationEbay' })

export type VerificationEbay = z.infer<typeof VerificationEbaySchema>

export const VerificationTelnyxConfigsSchema = z
  .strictObject({ public_key: z.string() })
  .meta({
    description:
      'The verification configs for Telnyx. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTelnyxConfigs' })

export type VerificationTelnyxConfigs = z.infer<typeof VerificationTelnyxConfigsSchema>

export const VerificationTelnyxSchema = z
  .strictObject({
    type: z.enum(['telnyx', 'TELNYX']),
    configs: VerificationTelnyxConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTelnyx' })

export type VerificationTelnyx = z.infer<typeof VerificationTelnyxSchema>

export const VerificationDiscordConfigsSchema = z
  .strictObject({ public_key: z.string() })
  .meta({
    description:
      'The verification configs for Discord. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationDiscordConfigs' })

export type VerificationDiscordConfigs = z.infer<typeof VerificationDiscordConfigsSchema>

export const VerificationDiscordSchema = z
  .strictObject({
    type: z.enum(['discord', 'DISCORD']),
    configs: VerificationDiscordConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationDiscord' })

export type VerificationDiscord = z.infer<typeof VerificationDiscordSchema>

export const VerificationTokenIOConfigsSchema = z
  .strictObject({ public_key: z.string() })
  .meta({
    description:
      'The verification configs for TokenIO. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTokenIOConfigs' })

export type VerificationTokenIOConfigs = z.infer<typeof VerificationTokenIOConfigsSchema>

export const VerificationTokenIOSchema = z
  .strictObject({
    type: z.enum(['tokenio', 'TOKENIO']),
    configs: VerificationTokenIOConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTokenIO' })

export type VerificationTokenIO = z.infer<typeof VerificationTokenIOSchema>

export const VerificationFiservConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Fiserv. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationFiservConfigs' })

export type VerificationFiservConfigs = z.infer<typeof VerificationFiservConfigsSchema>

export const VerificationFiservSchema = z
  .strictObject({
    type: z.enum(['fiserv', 'FISERV']),
    configs: VerificationFiservConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationFiserv' })

export type VerificationFiserv = z.infer<typeof VerificationFiservSchema>

export const VerificationBondsmithConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Bondsmith. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationBondsmithConfigs' })

export type VerificationBondsmithConfigs = z.infer<typeof VerificationBondsmithConfigsSchema>

export const VerificationBondsmithSchema = z
  .strictObject({
    type: z.enum(['bondsmith', 'BONDSMITH']),
    configs: VerificationBondsmithConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationBondsmith' })

export type VerificationBondsmith = z.infer<typeof VerificationBondsmithSchema>

export const VerificationVercelLogDrainsConfigsSchema = z
  .strictObject({
    webhook_secret_key: z.string().nullable().exactOptional(),
    vercel_log_drains_secret: z.string(),
  })
  .meta({
    description:
      'The verification configs for Vercel Log Drains. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationVercelLogDrainsConfigs' })

export type VerificationVercelLogDrainsConfigs = z.infer<
  typeof VerificationVercelLogDrainsConfigsSchema
>

export const VerificationVercelLogDrainsSchema = z
  .strictObject({
    type: z.enum(['vercel_log_drains', 'VERCEL_LOG_DRAINS']),
    configs: VerificationVercelLogDrainsConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationVercelLogDrains' })

export type VerificationVercelLogDrains = z.infer<typeof VerificationVercelLogDrainsSchema>

export const VerificationVercelConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Vercel. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationVercelConfigs' })

export type VerificationVercelConfigs = z.infer<typeof VerificationVercelConfigsSchema>

export const VerificationVercelSchema = z
  .strictObject({
    type: z.enum(['vercel', 'VERCEL']),
    configs: VerificationVercelConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationVercel' })

export type VerificationVercel = z.infer<typeof VerificationVercelSchema>

export const VerificationTebexConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Tebex. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTebexConfigs' })

export type VerificationTebexConfigs = z.infer<typeof VerificationTebexConfigsSchema>

export const VerificationTebexSchema = z
  .strictObject({
    type: z.enum(['tebex', 'TEBEX']),
    configs: VerificationTebexConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTebex' })

export type VerificationTebex = z.infer<typeof VerificationTebexSchema>

export const VerificationSlackConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Slack. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationSlackConfigs' })

export type VerificationSlackConfigs = z.infer<typeof VerificationSlackConfigsSchema>

export const VerificationSlackSchema = z
  .strictObject({
    type: z.enum(['slack', 'SLACK']),
    configs: VerificationSlackConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationSlack' })

export type VerificationSlack = z.infer<typeof VerificationSlackSchema>

export const VerificationRazorpayConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Razorpay. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationRazorpayConfigs' })

export type VerificationRazorpayConfigs = z.infer<typeof VerificationRazorpayConfigsSchema>

export const VerificationRazorpaySchema = z
  .strictObject({
    type: z.enum(['razorpay', 'RAZORPAY']),
    configs: VerificationRazorpayConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationRazorpay' })

export type VerificationRazorpay = z.infer<typeof VerificationRazorpaySchema>

export const VerificationMailchimpConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Mailchimp. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationMailchimpConfigs' })

export type VerificationMailchimpConfigs = z.infer<typeof VerificationMailchimpConfigsSchema>

export const VerificationMailchimpSchema = z
  .strictObject({
    type: z.enum(['mailchimp', 'MAILCHIMP']),
    configs: VerificationMailchimpConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationMailchimp' })

export type VerificationMailchimp = z.infer<typeof VerificationMailchimpSchema>

export const VerificationPaddleConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Paddle. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPaddleConfigs' })

export type VerificationPaddleConfigs = z.infer<typeof VerificationPaddleConfigsSchema>

export const VerificationPaddleSchema = z
  .strictObject({
    type: z.enum(['paddle', 'PADDLE']),
    configs: VerificationPaddleConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPaddle' })

export type VerificationPaddle = z.infer<typeof VerificationPaddleSchema>

export const VerificationPaypalConfigsSchema = z
  .strictObject({ webhook_id: z.string() })
  .meta({
    description:
      'The verification configs for Paypal. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPaypalConfigs' })

export type VerificationPaypalConfigs = z.infer<typeof VerificationPaypalConfigsSchema>

export const VerificationPaypalSchema = z
  .strictObject({
    type: z.enum(['paypal', 'PAYPAL']),
    configs: VerificationPaypalConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPaypal' })

export type VerificationPaypal = z.infer<typeof VerificationPaypalSchema>

export const VerificationTreezorConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Treezor. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationTreezorConfigs' })

export type VerificationTreezorConfigs = z.infer<typeof VerificationTreezorConfigsSchema>

export const VerificationTreezorSchema = z
  .strictObject({
    type: z.enum(['treezor', 'TREEZOR']),
    configs: VerificationTreezorConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationTreezor' })

export type VerificationTreezor = z.infer<typeof VerificationTreezorSchema>

export const VerificationPraxisConfigsSchema = z
  .strictObject({ webhook_secret_key: z.string() })
  .meta({
    description:
      'The verification configs for Praxis. Only included if the ?include=verification.configs query param is present',
  })
  .meta({ ref: 'VerificationPraxisConfigs' })

export type VerificationPraxisConfigs = z.infer<typeof VerificationPraxisConfigsSchema>

export const VerificationPraxisSchema = z
  .strictObject({
    type: z.enum(['praxis', 'PRAXIS']),
    configs: VerificationPraxisConfigsSchema.exactOptional(),
  })
  .meta({ ref: 'VerificationPraxis' })

export type VerificationPraxis = z.infer<typeof VerificationPraxisSchema>

export const VerificationConfigSchema = z
  .xor([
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
  ])
  .nullable()
  .meta({ description: 'The verification configs for the specified verification type' })
  .meta({ ref: 'VerificationConfig' })

export type VerificationConfig = z.infer<typeof VerificationConfigSchema>

export const SourceAllowedHTTPMethodSchema = z
  .array(z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']))
  .nullable()
  .meta({ description: 'List of allowed HTTP methods. Defaults to PUT, POST, PATCH, DELETE.' })
  .meta({ ref: 'SourceAllowedHTTPMethod' })

export type SourceAllowedHTTPMethod = z.infer<typeof SourceAllowedHTTPMethodSchema>

export const SourceCustomResponseContentTypeSchema = z
  .enum(['json', 'text', 'xml'])
  .meta({ description: 'Content type of the custom response' })
  .meta({ ref: 'SourceCustomResponseContentType' })

export type SourceCustomResponseContentType = z.infer<typeof SourceCustomResponseContentTypeSchema>

export const SourceCustomResponseSchema = z
  .strictObject({
    content_type: SourceCustomResponseContentTypeSchema,
    body: z.string().max(1000).meta({ description: 'Body of the custom response' }),
  })
  .nullable()
  .meta({ description: 'Custom response object' })
  .meta({ ref: 'SourceCustomResponse' })

export type SourceCustomResponse = z.infer<typeof SourceCustomResponseSchema>

export const SourceSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the source' }),
    name: z.string().meta({ description: 'Name for the source' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description of the source' })
      .exactOptional(),
    team_id: z.string().meta({ description: 'ID of the project' }),
    url: z
      .url()
      .meta({ description: "A unique URL that must be supplied to your webhook's provider" }),
    verification: VerificationConfigSchema.exactOptional(),
    allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
    custom_response: SourceCustomResponseSchema.exactOptional(),
    disabled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the source was disabled' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the source was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the source was created' }),
  })
  .meta({ description: 'Associated [Source](#source-object) object' })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const SourcePaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(SourceSchema).exactOptional(),
  })
  .meta({ ref: 'SourcePaginatedResult' })

export type SourcePaginatedResult = z.infer<typeof SourcePaginatedResultSchema>

export const TopicsValueSchema = z
  .enum(['issue.opened', 'issue.updated', 'deprecated.attempt-failed', 'event.successful'])
  .meta({ description: 'Supported topics' })
  .meta({ ref: 'TopicsValue' })

export type TopicsValue = z.infer<typeof TopicsValueSchema>

export const ToggleWebhookNotificationsSchema = z
  .strictObject({
    enabled: z.boolean(),
    topics: z.array(TopicsValueSchema).nullable().exactOptional(),
    source_id: z.string(),
  })
  .meta({ ref: 'ToggleWebhookNotifications' })

export type ToggleWebhookNotifications = z.infer<typeof ToggleWebhookNotificationsSchema>

export const AddCustomHostnameSchema = z
  .strictObject({
    hostname: z.string().meta({ description: 'The custom hostname to attach to the project' }),
  })
  .meta({ ref: 'AddCustomHostname' })

export type AddCustomHostname = z.infer<typeof AddCustomHostnameSchema>

export const DeleteCustomDomainSchemaSchema = z
  .strictObject({ id: z.string().meta({ description: 'The custom hostname ID' }) })
  .meta({ ref: 'DeleteCustomDomainSchema' })

export type DeleteCustomDomainSchema = z.infer<typeof DeleteCustomDomainSchemaSchema>

export const ListCustomDomainSchemaSchema = z
  .array(
    z.strictObject({
      id: z.string().exactOptional(),
      hostname: z.string().exactOptional(),
      status: z.string().exactOptional(),
      ssl: z
        .strictObject({
          id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          method: z.string().exactOptional(),
          status: z.string().exactOptional(),
          txt_name: z.string().exactOptional(),
          txt_value: z.string().exactOptional(),
          validation_records: z
            .array(
              z.strictObject({
                status: z.string().exactOptional(),
                txt_name: z.string().exactOptional(),
                txt_value: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          dcv_delegation_records: z
            .array(
              z.strictObject({
                cname: z.string().exactOptional(),
                cname_target: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          settings: z.strictObject({ min_tls_version: z.string().exactOptional() }).exactOptional(),
          bundle_method: z.string().exactOptional(),
          wildcard: z.boolean().exactOptional(),
          certificate_authority: z.string().exactOptional(),
        })
        .exactOptional(),
      verification_errors: z.array(z.string()).exactOptional(),
      ownership_verification: z
        .strictObject({
          type: z.string().exactOptional(),
          name: z.string().exactOptional(),
          value: z.string().exactOptional(),
        })
        .exactOptional(),
      created_at: z.string().exactOptional(),
    }),
  )
  .meta({ ref: 'ListCustomDomainSchema' })

export type ListCustomDomainSchema = z.infer<typeof ListCustomDomainSchemaSchema>

export const TransformationSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the transformation' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    name: z.string().meta({ description: 'A unique, human-friendly name for the transformation' }),
    code: z.string().meta({ description: 'JavaScript code to be executed' }),
    encrypted_env: z.string().nullable().exactOptional(),
    iv: z.string().nullable().exactOptional(),
    env: z
      .looseObject({})
      .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
      .nullable()
      .meta({ description: 'Key-value environment variables to be passed to the transformation' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the transformation was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the transformation was created' }),
  })
  .meta({ ref: 'Transformation' })

export type Transformation = z.infer<typeof TransformationSchema>

export const TransformationPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(TransformationSchema).exactOptional(),
  })
  .meta({ ref: 'TransformationPaginatedResult' })

export type TransformationPaginatedResult = z.infer<typeof TransformationPaginatedResultSchema>

export const TransformationExecutorOutputSchema = z
  .strictObject({
    request_id: z.string().nullable().exactOptional(),
    transformation_id: z.string().nullable().exactOptional(),
    execution_id: z.string().nullable().exactOptional(),
    log_level: TransformationExecutionLogLevelSchema,
    request: z
      .strictObject({
        headers: z
          .union([
            z.string(),
            z
              .looseObject({})
              .refine((val) =>
                Object.values(val).every((value) => z.any().nullable().safeParse(value).success),
              ),
          ])
          .nullable()
          .exactOptional(),
        path: z.string(),
        query: z
          .union([z.strictObject({}).nullable(), z.string()])
          .nullable()
          .exactOptional(),
        parsed_query: z
          .union([z.string().nullable(), z.strictObject({})])
          .nullable()
          .exactOptional(),
        body: z
          .union([z.string().nullable(), z.strictObject({})])
          .nullable()
          .exactOptional(),
      })
      .nullable()
      .exactOptional(),
    console: z.array(ConsoleLineSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'TransformationExecutorOutput' })

export type TransformationExecutorOutput = z.infer<typeof TransformationExecutorOutputSchema>

export const TransformationExecutionPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(TransformationExecutionSchema).exactOptional(),
  })
  .meta({ ref: 'TransformationExecutionPaginatedResult' })

export type TransformationExecutionPaginatedResult = z.infer<
  typeof TransformationExecutionPaginatedResultSchema
>

export const RetryStrategySchema = z
  .enum(['linear', 'exponential'])
  .meta({ description: 'Algorithm to use when calculating delay between retries' })
  .meta({ ref: 'RetryStrategy' })

export type RetryStrategy = z.infer<typeof RetryStrategySchema>

export const RetryRuleSchema = z
  .strictObject({
    type: z.literal('retry').meta({ description: 'A retry rule must be of type `retry`' }),
    strategy: RetryStrategySchema,
    interval: z
      .int()
      .nullable()
      .meta({ description: 'Time in MS between each retry' })
      .exactOptional(),
    count: z
      .int()
      .nullable()
      .meta({ description: 'Maximum number of retries to attempt' })
      .exactOptional(),
    response_status_codes: z
      .array(
        z.string().regex(/^(?:([2-5]\d{2})-([2-5]\d{2})|([><=]{1,2})([2-5]\d{2})|!?([2-5]\d{2}))$/),
      )
      .min(1)
      .max(10)
      .nullable()
      .meta({
        description:
          'HTTP codes to retry on. Accepts: range expressions (e.g., "400-499", ">400"), specific codes (e.g., 404), and exclusions (e.g., "!401"). Example: ["500-599", ">400", 404, "!401"]',
      })
      .exactOptional(),
  })
  .meta({ ref: 'RetryRule' })

export type RetryRule = z.infer<typeof RetryRuleSchema>

export const FilterRulePropertySchema = z
  .union([
    z.string().nullable(),
    z.float32().nullable(),
    z.boolean().nullable(),
    z.looseObject({}).nullable(),
  ])
  .nullable()
  .meta({ description: 'JSON using our filter syntax to filter on request headers' })
  .meta({ ref: 'FilterRuleProperty' })

export type FilterRuleProperty = z.infer<typeof FilterRulePropertySchema>

export const FilterRuleSchema = z
  .strictObject({
    type: z.literal('filter').meta({ description: 'A filter rule must be of type `filter`' }),
    headers: FilterRulePropertySchema.exactOptional(),
    body: FilterRulePropertySchema.exactOptional(),
    query: FilterRulePropertySchema.exactOptional(),
    path: FilterRulePropertySchema.exactOptional(),
  })
  .meta({ ref: 'FilterRule' })

export type FilterRule = z.infer<typeof FilterRuleSchema>

export const TransformRuleSchema = z
  .strictObject({
    type: z
      .literal('transform')
      .meta({ description: 'A transformation rule must be of type `transformation`' }),
    transformation_id: z
      .string()
      .nullable()
      .meta({
        description:
          'ID of the attached transformation object. Optional input, always set once the rule is defined',
      })
      .exactOptional(),
    transformation: z
      .strictObject({
        name: z.string().meta({ description: 'The unique name of the transformation' }),
        code: z
          .string()
          .meta({ description: 'A string representation of your JavaScript (ES6) code to run' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .nullable()
          .meta({
            description:
              'A key-value object of environment variables to encrypt and expose to your transformation code',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'You can optionally define a new transformation while creating a transform rule',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransformRule' })

export type TransformRule = z.infer<typeof TransformRuleSchema>

export const DelayRuleSchema = z
  .strictObject({
    type: z.literal('delay').meta({ description: 'A delay rule must be of type `delay`' }),
    delay: z.int().meta({ description: 'Delay to introduce in MS' }),
  })
  .meta({ ref: 'DelayRule' })

export type DelayRule = z.infer<typeof DelayRuleSchema>

export const RuleSchema = z
  .union([RetryRuleSchema, FilterRuleSchema, TransformRuleSchema, DelayRuleSchema])
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const ConnectionSchema = z
  .strictObject({
    id: z.string().meta({ description: 'ID of the connection' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Unique name of the connection for this source' }),
    full_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Full name of the connection concatenated from source, connection and desitnation name',
      }),
    description: z.string().nullable().meta({ description: 'Description of the connection' }),
    team_id: z.string().meta({ description: 'ID of the project' }),
    destination: DestinationSchema,
    source: SourceSchema,
    rules: z
      .array(RuleSchema)
      .nullable()
      .meta({ description: 'Array of rules configured on the connection' }),
    disabled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the connection was disabled' }),
    paused_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Date the connection was paused' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the connection was last updated' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the connection was created' }),
  })
  .meta({ ref: 'Connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionPaginatedResultSchema = z
  .strictObject({
    pagination: SeekPaginationSchema.exactOptional(),
    count: z.int().exactOptional(),
    models: z.array(ConnectionSchema).exactOptional(),
  })
  .meta({ ref: 'ConnectionPaginatedResult' })

export type ConnectionPaginatedResult = z.infer<typeof ConnectionPaginatedResultSchema>

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

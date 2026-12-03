import { t } from 'elysia'

export const EventSourceNameSchema = t.String({
  pattern: 'aws\\.partner(/[\\.\\-_A-Za-z0-9]+){2,}',
  minLength: 1,
  maxLength: 256,
})

export const ActivateEventSourceRequestSchema = t.Object(
  { Name: t.Intersect([EventSourceNameSchema, t.Unknown()]) },
  { title: 'ActivateEventSourceRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const InvalidStateExceptionSchema = t.Unknown()

export const InternalExceptionSchema = t.Unknown()

export const OperationDisabledExceptionSchema = t.Unknown()

export const ReplayArnSchema = t.String({
  pattern: '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export const ReplayStateSchema = t.UnionEnum(
  ['STARTING', 'RUNNING', 'CANCELLING', 'COMPLETED', 'CANCELLED', 'FAILED'],
  { default: undefined },
)

export const ReplayStateReasonSchema = t.String({ pattern: '.*', maxLength: 512 })

export const CancelReplayResponseSchema = t.Object({
  ReplayArn: t.Optional(t.Intersect([ReplayArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ReplayStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ReplayStateReasonSchema, t.Unknown()])),
})

export const ReplayNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const CancelReplayRequestSchema = t.Object(
  { ReplayName: t.Intersect([ReplayNameSchema, t.Unknown()]) },
  { title: 'CancelReplayRequest' },
)

export const IllegalStatusExceptionSchema = t.Unknown()

export const ApiDestinationArnSchema = t.String({
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export const ApiDestinationStateSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const TimestampSchema = t.Date()

export const CreateApiDestinationResponseSchema = t.Object({
  ApiDestinationArn: t.Optional(t.Intersect([ApiDestinationArnSchema, t.Unknown()])),
  ApiDestinationState: t.Optional(t.Intersect([ApiDestinationStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ApiDestinationNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const ApiDestinationDescriptionSchema = t.String({ pattern: '.*', maxLength: 512 })

export const ConnectionArnSchema = t.String({
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export const HttpsEndpointSchema = t.String({
  pattern: "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
  minLength: 1,
  maxLength: 2048,
})

export const ApiDestinationHttpMethodSchema = t.UnionEnum(
  ['POST', 'GET', 'HEAD', 'OPTIONS', 'PUT', 'PATCH', 'DELETE'],
  { default: undefined },
)

export const ApiDestinationInvocationRateLimitPerSecondSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const CreateApiDestinationRequestSchema = t.Object(
  {
    Name: t.Intersect([ApiDestinationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ApiDestinationDescriptionSchema, t.Unknown()])),
    ConnectionArn: t.Intersect([ConnectionArnSchema, t.Unknown()]),
    InvocationEndpoint: t.Intersect([HttpsEndpointSchema, t.Unknown()]),
    HttpMethod: t.Intersect([ApiDestinationHttpMethodSchema, t.Unknown()]),
    InvocationRateLimitPerSecond: t.Optional(
      t.Intersect([ApiDestinationInvocationRateLimitPerSecondSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateApiDestinationRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ArchiveArnSchema = t.String({
  pattern: '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:.+\\/.+$',
  minLength: 1,
  maxLength: 1600,
})

export const ArchiveStateSchema = t.UnionEnum(
  ['ENABLED', 'DISABLED', 'CREATING', 'UPDATING', 'CREATE_FAILED', 'UPDATE_FAILED'],
  { default: undefined },
)

export const ArchiveStateReasonSchema = t.String({ pattern: '.*', maxLength: 512 })

export const CreateArchiveResponseSchema = t.Object({
  ArchiveArn: t.Optional(t.Intersect([ArchiveArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ArchiveStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ArchiveStateReasonSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ArchiveNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 48,
})

export const ArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const ArchiveDescriptionSchema = t.String({ pattern: '.*', maxLength: 512 })

export const EventPatternSchema = t.String({ maxLength: 4096 })

export const RetentionDaysSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CreateArchiveRequestSchema = t.Object(
  {
    ArchiveName: t.Intersect([ArchiveNameSchema, t.Unknown()]),
    EventSourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ArchiveDescriptionSchema, t.Unknown()])),
    EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
    RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])),
  },
  { title: 'CreateArchiveRequest' },
)

export const InvalidEventPatternExceptionSchema = t.Unknown()

export const ConnectionStateSchema = t.UnionEnum(
  [
    'CREATING',
    'UPDATING',
    'DELETING',
    'AUTHORIZED',
    'DEAUTHORIZED',
    'AUTHORIZING',
    'DEAUTHORIZING',
  ],
  { default: undefined },
)

export const CreateConnectionResponseSchema = t.Object({
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const ConnectionNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const ConnectionDescriptionSchema = t.String({ pattern: '.*', maxLength: 512 })

export const ConnectionAuthorizationTypeSchema = t.UnionEnum(
  ['BASIC', 'OAUTH_CLIENT_CREDENTIALS', 'API_KEY'],
  { default: undefined },
)

export const AuthHeaderParametersSchema = t.String({
  pattern: '^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$',
  minLength: 1,
  maxLength: 512,
})

export const CreateConnectionBasicAuthRequestParametersSchema = t.Object(
  {
    Username: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
    Password: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
  },
  { description: 'Contains the Basic authorization parameters to use for the connection.' },
)

export const CreateConnectionOAuthClientRequestParametersSchema = t.Object(
  {
    ClientID: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
    ClientSecret: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
  },
  { description: 'Contains the Basic authorization parameters to use for the connection.' },
)

export const ConnectionOAuthHttpMethodSchema = t.UnionEnum(['GET', 'POST', 'PUT'], {
  default: undefined,
})

export const HeaderKeySchema = t.String({
  pattern: "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$",
  maxLength: 512,
})

export const HeaderValueSchema = t.String({
  pattern: '^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$',
  maxLength: 512,
})

export const BooleanSchema = t.Boolean()

export const ConnectionHeaderParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([HeaderKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([HeaderValueSchema, t.Unknown()])),
    IsValueSecret: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Additional parameter included in the header. You can include up to 100 additional header parameters per request. An event payload cannot exceed 64 KB.',
  },
)

export const ConnectionHeaderParametersListSchema = t.Array(ConnectionHeaderParameterSchema, {
  minItems: 0,
  maxItems: 100,
})

export const QueryStringKeySchema = t.String({ pattern: '[^\\x00-\\x1F\\x7F]+', maxLength: 512 })

export const QueryStringValueSchema = t.String({
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+',
  maxLength: 512,
})

export const ConnectionQueryStringParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([QueryStringKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([QueryStringValueSchema, t.Unknown()])),
    IsValueSecret: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Additional query string parameter for the connection. You can include up to 100 additional query string parameters per request. Each additional parameter counts towards the event payload size, which cannot exceed 64 KB.',
  },
)

export const ConnectionQueryStringParametersListSchema = t.Array(
  ConnectionQueryStringParameterSchema,
  { minItems: 0, maxItems: 100 },
)

export const StringSchema = t.String()

export const ConnectionBodyParameterSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IsValueSecret: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'Additional parameter included in the body. You can include up to 100 additional body parameters per request. An event payload cannot exceed 64 KB.',
  },
)

export const ConnectionBodyParametersListSchema = t.Array(ConnectionBodyParameterSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ConnectionHttpParametersSchema = t.Object(
  {
    HeaderParameters: t.Optional(t.Intersect([ConnectionHeaderParametersListSchema, t.Unknown()])),
    QueryStringParameters: t.Optional(
      t.Intersect([ConnectionQueryStringParametersListSchema, t.Unknown()]),
    ),
    BodyParameters: t.Optional(t.Intersect([ConnectionBodyParametersListSchema, t.Unknown()])),
  },
  { description: 'Contains additional parameters for the connection.' },
)

export const CreateConnectionOAuthRequestParametersSchema = t.Object(
  {
    ClientParameters: t.Intersect([
      CreateConnectionOAuthClientRequestParametersSchema,
      t.Unknown(),
    ]),
    AuthorizationEndpoint: t.Intersect([HttpsEndpointSchema, t.Unknown()]),
    HttpMethod: t.Intersect([ConnectionOAuthHttpMethodSchema, t.Unknown()]),
    OAuthHttpParameters: t.Optional(t.Intersect([ConnectionHttpParametersSchema, t.Unknown()])),
  },
  { description: 'Contains the OAuth authorization parameters to use for the connection.' },
)

export const CreateConnectionApiKeyAuthRequestParametersSchema = t.Object(
  {
    ApiKeyName: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
    ApiKeyValue: t.Intersect([AuthHeaderParametersSchema, t.Unknown()]),
  },
  { description: 'Contains the API key authorization parameters for the connection.' },
)

export const CreateConnectionAuthRequestParametersSchema = t.Object(
  {
    BasicAuthParameters: t.Optional(
      t.Intersect([CreateConnectionBasicAuthRequestParametersSchema, t.Unknown()]),
    ),
    OAuthParameters: t.Optional(
      t.Intersect([CreateConnectionOAuthRequestParametersSchema, t.Unknown()]),
    ),
    ApiKeyAuthParameters: t.Optional(
      t.Intersect([CreateConnectionApiKeyAuthRequestParametersSchema, t.Unknown()]),
    ),
    InvocationHttpParameters: t.Optional(
      t.Intersect([ConnectionHttpParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the authorization parameters for the connection.' },
)

export const CreateConnectionRequestSchema = t.Object(
  {
    Name: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConnectionDescriptionSchema, t.Unknown()])),
    AuthorizationType: t.Intersect([ConnectionAuthorizationTypeSchema, t.Unknown()]),
    AuthParameters: t.Intersect([CreateConnectionAuthRequestParametersSchema, t.Unknown()]),
  },
  { title: 'CreateConnectionRequest' },
)

export const EndpointNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const EndpointArnSchema = t.String({
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export const HealthCheckSchema = t.String({
  pattern: '^arn:aws([a-z]|\\-)*:route53:::healthcheck/[\\-a-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export const PrimarySchema = t.Object(
  { HealthCheck: t.Intersect([HealthCheckSchema, t.Unknown()]) },
  { description: 'The primary Region of the endpoint.' },
)

export const RouteSchema = t.String({ pattern: '^[\\-a-z0-9]+$', minLength: 9, maxLength: 20 })

export const SecondarySchema = t.Object(
  { Route: t.Intersect([RouteSchema, t.Unknown()]) },
  {
    description:
      'The secondary Region that processes events when failover is triggered or replication is enabled.',
  },
)

export const FailoverConfigSchema = t.Object(
  {
    Primary: t.Intersect([PrimarySchema, t.Unknown()]),
    Secondary: t.Intersect([SecondarySchema, t.Unknown()]),
  },
  {
    description:
      "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
  },
)

export const RoutingConfigSchema = t.Object(
  { FailoverConfig: t.Intersect([FailoverConfigSchema, t.Unknown()]) },
  { description: 'The routing configuration of the endpoint.' },
)

export const ReplicationStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const ReplicationConfigSchema = t.Object(
  { State: t.Optional(t.Intersect([ReplicationStateSchema, t.Unknown()])) },
  { description: 'Endpoints can replicate all events to the secondary Region.' },
)

export const NonPartnerEventBusArnSchema = t.String({
  pattern: '^arn:aws[a-z-]*:events:[a-z]{2}-[a-z-]+-\\d+:\\d{12}:event-bus/[\\w.-]+$',
  minLength: 1,
  maxLength: 512,
})

export const EndpointEventBusSchema = t.Object(
  { EventBusArn: t.Intersect([NonPartnerEventBusArnSchema, t.Unknown()]) },
  { description: 'The event buses the endpoint is associated with.' },
)

export const EndpointEventBusListSchema = t.Array(EndpointEventBusSchema, {
  minItems: 2,
  maxItems: 2,
})

export const IamRoleArnSchema = t.String({
  pattern: '^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const EndpointStateSchema = t.UnionEnum(
  ['ACTIVE', 'CREATING', 'UPDATING', 'DELETING', 'CREATE_FAILED', 'UPDATE_FAILED', 'DELETE_FAILED'],
  { default: undefined },
)

export const CreateEndpointResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
  RoutingConfig: t.Optional(t.Intersect([RoutingConfigSchema, t.Unknown()])),
  ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
  EventBuses: t.Optional(t.Intersect([EndpointEventBusListSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EndpointStateSchema, t.Unknown()])),
})

export const EndpointDescriptionSchema = t.String({ pattern: '.*', maxLength: 512 })

export const CreateEndpointRequestSchema = t.Object(
  {
    Name: t.Intersect([EndpointNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EndpointDescriptionSchema, t.Unknown()])),
    RoutingConfig: t.Intersect([RoutingConfigSchema, t.Unknown()]),
    ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
    EventBuses: t.Intersect([EndpointEventBusListSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointRequest' },
)

export const CreateEventBusResponseSchema = t.Object({
  EventBusArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EventBusNameSchema = t.String({
  pattern: '[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key-value pair associated with an Amazon Web Services resource. In EventBridge, rules and event buses support tagging.',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateEventBusRequestSchema = t.Object(
  {
    Name: t.Intersect([EventBusNameSchema, t.Unknown()]),
    EventSourceName: t.Optional(t.Intersect([EventSourceNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateEventBusRequest' },
)

export const CreatePartnerEventSourceResponseSchema = t.Object({
  EventSourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AccountIdSchema = t.String({ pattern: '\\d{12}', minLength: 12, maxLength: 12 })

export const CreatePartnerEventSourceRequestSchema = t.Object(
  {
    Name: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    Account: t.Intersect([AccountIdSchema, t.Unknown()]),
  },
  { title: 'CreatePartnerEventSourceRequest' },
)

export const DeactivateEventSourceRequestSchema = t.Object(
  { Name: t.Intersect([EventSourceNameSchema, t.Unknown()]) },
  { title: 'DeactivateEventSourceRequest' },
)

export const DeauthorizeConnectionResponseSchema = t.Object({
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastAuthorizedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DeauthorizeConnectionRequestSchema = t.Object(
  { Name: t.Intersect([ConnectionNameSchema, t.Unknown()]) },
  { title: 'DeauthorizeConnectionRequest' },
)

export const DeleteApiDestinationResponseSchema = t.Object({})

export const DeleteApiDestinationRequestSchema = t.Object(
  { Name: t.Intersect([ApiDestinationNameSchema, t.Unknown()]) },
  { title: 'DeleteApiDestinationRequest' },
)

export const DeleteArchiveResponseSchema = t.Object({})

export const DeleteArchiveRequestSchema = t.Object(
  { ArchiveName: t.Intersect([ArchiveNameSchema, t.Unknown()]) },
  { title: 'DeleteArchiveRequest' },
)

export const DeleteConnectionResponseSchema = t.Object({
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastAuthorizedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DeleteConnectionRequestSchema = t.Object(
  { Name: t.Intersect([ConnectionNameSchema, t.Unknown()]) },
  { title: 'DeleteConnectionRequest' },
)

export const DeleteEndpointResponseSchema = t.Object({})

export const DeleteEndpointRequestSchema = t.Object(
  { Name: t.Intersect([EndpointNameSchema, t.Unknown()]) },
  { title: 'DeleteEndpointRequest' },
)

export const DeleteEventBusRequestSchema = t.Object(
  { Name: t.Intersect([EventBusNameSchema, t.Unknown()]) },
  { title: 'DeleteEventBusRequest' },
)

export const DeletePartnerEventSourceRequestSchema = t.Object(
  {
    Name: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    Account: t.Intersect([AccountIdSchema, t.Unknown()]),
  },
  { title: 'DeletePartnerEventSourceRequest' },
)

export const RuleNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const EventBusNameOrArnSchema = t.String({
  pattern:
    '(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 1600,
})

export const DeleteRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteRuleRequest' },
)

export const ManagedRuleExceptionSchema = t.Unknown()

export const DescribeApiDestinationResponseSchema = t.Object({
  ApiDestinationArn: t.Optional(t.Intersect([ApiDestinationArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ApiDestinationNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ApiDestinationDescriptionSchema, t.Unknown()])),
  ApiDestinationState: t.Optional(t.Intersect([ApiDestinationStateSchema, t.Unknown()])),
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  InvocationEndpoint: t.Optional(t.Intersect([HttpsEndpointSchema, t.Unknown()])),
  HttpMethod: t.Optional(t.Intersect([ApiDestinationHttpMethodSchema, t.Unknown()])),
  InvocationRateLimitPerSecond: t.Optional(
    t.Intersect([ApiDestinationInvocationRateLimitPerSecondSchema, t.Unknown()]),
  ),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeApiDestinationRequestSchema = t.Object(
  { Name: t.Intersect([ApiDestinationNameSchema, t.Unknown()]) },
  { title: 'DescribeApiDestinationRequest' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribeArchiveResponseSchema = t.Object({
  ArchiveArn: t.Optional(t.Intersect([ArchiveArnSchema, t.Unknown()])),
  ArchiveName: t.Optional(t.Intersect([ArchiveNameSchema, t.Unknown()])),
  EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ArchiveDescriptionSchema, t.Unknown()])),
  EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ArchiveStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ArchiveStateReasonSchema, t.Unknown()])),
  RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])),
  SizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  EventCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeArchiveRequestSchema = t.Object(
  { ArchiveName: t.Intersect([ArchiveNameSchema, t.Unknown()]) },
  { title: 'DescribeArchiveRequest' },
)

export const ConnectionStateReasonSchema = t.String({ pattern: '.*', maxLength: 512 })

export const SecretsManagerSecretArnSchema = t.String({
  pattern:
    '^arn:aws([a-z]|\\-)*:secretsmanager:([a-z]|\\d|\\-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$',
  minLength: 20,
  maxLength: 2048,
})

export const ConnectionBasicAuthResponseParametersSchema = t.Object(
  { Username: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])) },
  {
    description:
      'Contains the authorization parameters for the connection if Basic is specified as the authorization type.',
  },
)

export const ConnectionOAuthClientResponseParametersSchema = t.Object(
  { ClientID: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])) },
  {
    description:
      'Contains the client response parameters for the connection when OAuth is specified as the authorization type.',
  },
)

export const ConnectionOAuthResponseParametersSchema = t.Object(
  {
    ClientParameters: t.Optional(
      t.Intersect([ConnectionOAuthClientResponseParametersSchema, t.Unknown()]),
    ),
    AuthorizationEndpoint: t.Optional(t.Intersect([HttpsEndpointSchema, t.Unknown()])),
    HttpMethod: t.Optional(t.Intersect([ConnectionOAuthHttpMethodSchema, t.Unknown()])),
    OAuthHttpParameters: t.Optional(t.Intersect([ConnectionHttpParametersSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the response parameters when OAuth is specified as the authorization type.',
  },
)

export const ConnectionApiKeyAuthResponseParametersSchema = t.Object(
  { ApiKeyName: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])) },
  {
    description:
      'Contains the authorization parameters for the connection if API Key is specified as the authorization type.',
  },
)

export const ConnectionAuthResponseParametersSchema = t.Object(
  {
    BasicAuthParameters: t.Optional(
      t.Intersect([ConnectionBasicAuthResponseParametersSchema, t.Unknown()]),
    ),
    OAuthParameters: t.Optional(
      t.Intersect([ConnectionOAuthResponseParametersSchema, t.Unknown()]),
    ),
    ApiKeyAuthParameters: t.Optional(
      t.Intersect([ConnectionApiKeyAuthResponseParametersSchema, t.Unknown()]),
    ),
    InvocationHttpParameters: t.Optional(
      t.Intersect([ConnectionHttpParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the authorization parameters to use for the connection.' },
)

export const DescribeConnectionResponseSchema = t.Object({
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ConnectionDescriptionSchema, t.Unknown()])),
  ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ConnectionStateReasonSchema, t.Unknown()])),
  AuthorizationType: t.Optional(t.Intersect([ConnectionAuthorizationTypeSchema, t.Unknown()])),
  SecretArn: t.Optional(t.Intersect([SecretsManagerSecretArnSchema, t.Unknown()])),
  AuthParameters: t.Optional(t.Intersect([ConnectionAuthResponseParametersSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastAuthorizedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeConnectionRequestSchema = t.Object(
  { Name: t.Intersect([ConnectionNameSchema, t.Unknown()]) },
  { title: 'DescribeConnectionRequest' },
)

export const EndpointIdSchema = t.String({
  pattern: '^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$',
  minLength: 1,
  maxLength: 50,
})

export const EndpointUrlSchema = t.String({
  pattern: '^(https://)?[\\.\\-a-z0-9]+$',
  minLength: 1,
  maxLength: 256,
})

export const EndpointStateReasonSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const DescribeEndpointResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([EndpointDescriptionSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
  RoutingConfig: t.Optional(t.Intersect([RoutingConfigSchema, t.Unknown()])),
  ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
  EventBuses: t.Optional(t.Intersect([EndpointEventBusListSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  EndpointId: t.Optional(t.Intersect([EndpointIdSchema, t.Unknown()])),
  EndpointUrl: t.Optional(t.Intersect([EndpointUrlSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EndpointStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([EndpointStateReasonSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const HomeRegionSchema = t.String({ pattern: '^[\\-a-z0-9]+$', minLength: 9, maxLength: 20 })

export const DescribeEndpointRequestSchema = t.Object(
  {
    Name: t.Intersect([EndpointNameSchema, t.Unknown()]),
    HomeRegion: t.Optional(t.Intersect([HomeRegionSchema, t.Unknown()])),
  },
  { title: 'DescribeEndpointRequest' },
)

export const DescribeEventBusResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeEventBusRequestSchema = t.Object(
  { Name: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])) },
  { title: 'DescribeEventBusRequest' },
)

export const EventSourceStateSchema = t.UnionEnum(['PENDING', 'ACTIVE', 'DELETED'], {
  default: undefined,
})

export const DescribeEventSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EventSourceStateSchema, t.Unknown()])),
})

export const DescribeEventSourceRequestSchema = t.Object(
  { Name: t.Intersect([EventSourceNameSchema, t.Unknown()]) },
  { title: 'DescribeEventSourceRequest' },
)

export const DescribePartnerEventSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribePartnerEventSourceRequestSchema = t.Object(
  { Name: t.Intersect([EventSourceNameSchema, t.Unknown()]) },
  { title: 'DescribePartnerEventSourceRequest' },
)

export const ReplayDescriptionSchema = t.String({ pattern: '.*', maxLength: 512 })

export const ReplayDestinationFiltersSchema = t.Array(ArnSchema)

export const ReplayDestinationSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    FilterArns: t.Optional(t.Intersect([ReplayDestinationFiltersSchema, t.Unknown()])),
  },
  { description: 'A <code>ReplayDestination</code> object that contains details about a replay.' },
)

export const DescribeReplayResponseSchema = t.Object({
  ReplayName: t.Optional(t.Intersect([ReplayNameSchema, t.Unknown()])),
  ReplayArn: t.Optional(t.Intersect([ReplayArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ReplayDescriptionSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ReplayStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ReplayStateReasonSchema, t.Unknown()])),
  EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Destination: t.Optional(t.Intersect([ReplayDestinationSchema, t.Unknown()])),
  EventStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EventEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EventLastReplayedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ReplayStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ReplayEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeReplayRequestSchema = t.Object(
  { ReplayName: t.Intersect([ReplayNameSchema, t.Unknown()]) },
  { title: 'DescribeReplayRequest' },
)

export const RuleArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const ScheduleExpressionSchema = t.String({ maxLength: 256 })

export const RuleStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const RuleDescriptionSchema = t.String({ maxLength: 512 })

export const RoleArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const ManagedBySchema = t.String({ minLength: 1, maxLength: 128 })

export const CreatedBySchema = t.String({ minLength: 1, maxLength: 128 })

export const DescribeRuleResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
  EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
  ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([RuleStateSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([RuleDescriptionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  ManagedBy: t.Optional(t.Intersect([ManagedBySchema, t.Unknown()])),
  EventBusName: t.Optional(t.Intersect([EventBusNameSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
})

export const DescribeRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
  },
  { title: 'DescribeRuleRequest' },
)

export const DisableRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
  },
  { title: 'DisableRuleRequest' },
)

export const EnableRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
  },
  { title: 'EnableRuleRequest' },
)

export const ApiDestinationSchema = t.Object(
  {
    ApiDestinationArn: t.Optional(t.Intersect([ApiDestinationArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ApiDestinationNameSchema, t.Unknown()])),
    ApiDestinationState: t.Optional(t.Intersect([ApiDestinationStateSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    InvocationEndpoint: t.Optional(t.Intersect([HttpsEndpointSchema, t.Unknown()])),
    HttpMethod: t.Optional(t.Intersect([ApiDestinationHttpMethodSchema, t.Unknown()])),
    InvocationRateLimitPerSecond: t.Optional(
      t.Intersect([ApiDestinationInvocationRateLimitPerSecondSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains details about an API destination.' },
)

export const ApiDestinationResponseListSchema = t.Array(ApiDestinationSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 2048 })

export const ListApiDestinationsResponseSchema = t.Object({
  ApiDestinations: t.Optional(t.Intersect([ApiDestinationResponseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LimitMax100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const ListApiDestinationsRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([ApiDestinationNameSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListApiDestinationsRequest' },
)

export const ArchiveSchema = t.Object(
  {
    ArchiveName: t.Optional(t.Intersect([ArchiveNameSchema, t.Unknown()])),
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ArchiveStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([ArchiveStateReasonSchema, t.Unknown()])),
    RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])),
    SizeBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EventCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An <code>Archive</code> object that contains details about an archive.' },
)

export const ArchiveResponseListSchema = t.Array(ArchiveSchema)

export const ListArchivesResponseSchema = t.Object({
  Archives: t.Optional(t.Intersect([ArchiveResponseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListArchivesRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([ArchiveNameSchema, t.Unknown()])),
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ArchiveStateSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListArchivesRequest' },
)

export const ConnectionSchema = t.Object(
  {
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([ConnectionStateReasonSchema, t.Unknown()])),
    AuthorizationType: t.Optional(t.Intersect([ConnectionAuthorizationTypeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAuthorizedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about a connection.' },
)

export const ConnectionResponseListSchema = t.Array(ConnectionSchema)

export const ListConnectionsResponseSchema = t.Object({
  Connections: t.Optional(t.Intersect([ConnectionResponseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListConnectionsRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListConnectionsRequest' },
)

export const EndpointSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EndpointDescriptionSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
    RoutingConfig: t.Optional(t.Intersect([RoutingConfigSchema, t.Unknown()])),
    ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
    EventBuses: t.Optional(t.Intersect([EndpointEventBusListSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    EndpointId: t.Optional(t.Intersect([EndpointIdSchema, t.Unknown()])),
    EndpointUrl: t.Optional(t.Intersect([EndpointUrlSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EndpointStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([EndpointStateReasonSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A global endpoint used to improve your application\'s availability by making it regional-fault tolerant. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
  },
)

export const EndpointListSchema = t.Array(EndpointSchema)

export const ListEndpointsResponseSchema = t.Object({
  Endpoints: t.Optional(t.Intersect([EndpointListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEndpointsRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([HomeRegionSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListEndpointsRequest' },
)

export const EventBusSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "An event bus receives events from a source, uses rules to evaluate them, applies any configured input transformation, and routes them to the appropriate target(s). Your account's default event bus receives events from Amazon Web Services services. A custom event bus can receive events from your custom applications and services. A partner event bus receives events from an event source created by an SaaS partner. These events come from the partners services or applications.",
  },
)

export const EventBusListSchema = t.Array(EventBusSchema)

export const ListEventBusesResponseSchema = t.Object({
  EventBuses: t.Optional(t.Intersect([EventBusListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListEventBusesRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([EventBusNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListEventBusesRequest' },
)

export const EventSourceSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EventSourceStateSchema, t.Unknown()])),
  },
  {
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  },
)

export const EventSourceListSchema = t.Array(EventSourceSchema)

export const ListEventSourcesResponseSchema = t.Object({
  EventSources: t.Optional(t.Intersect([EventSourceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventSourceNamePrefixSchema = t.String({
  pattern: '[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export const ListEventSourcesRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([EventSourceNamePrefixSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListEventSourcesRequest' },
)

export const PartnerEventSourceAccountSchema = t.Object(
  {
    Account: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EventSourceStateSchema, t.Unknown()])),
  },
  {
    description: 'The Amazon Web Services account that a partner event source has been offered to.',
  },
)

export const PartnerEventSourceAccountListSchema = t.Array(PartnerEventSourceAccountSchema)

export const ListPartnerEventSourceAccountsResponseSchema = t.Object({
  PartnerEventSourceAccounts: t.Optional(
    t.Intersect([PartnerEventSourceAccountListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListPartnerEventSourceAccountsRequestSchema = t.Object(
  {
    EventSourceName: t.Intersect([EventSourceNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListPartnerEventSourceAccountsRequest' },
)

export const PartnerEventSourceSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  },
)

export const PartnerEventSourceListSchema = t.Array(PartnerEventSourceSchema)

export const ListPartnerEventSourcesResponseSchema = t.Object({
  PartnerEventSources: t.Optional(t.Intersect([PartnerEventSourceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PartnerEventSourceNamePrefixSchema = t.String({
  pattern: 'aws\\.partner/[\\.\\-_A-Za-z0-9]+/[/\\.\\-_A-Za-z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export const ListPartnerEventSourcesRequestSchema = t.Object(
  {
    NamePrefix: t.Intersect([PartnerEventSourceNamePrefixSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListPartnerEventSourcesRequest' },
)

export const ReplaySchema = t.Object(
  {
    ReplayName: t.Optional(t.Intersect([ReplayNameSchema, t.Unknown()])),
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReplayStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([ReplayStateReasonSchema, t.Unknown()])),
    EventStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EventEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EventLastReplayedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ReplayStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ReplayEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A <code>Replay</code> object that contains details about a replay.' },
)

export const ReplayListSchema = t.Array(ReplaySchema)

export const ListReplaysResponseSchema = t.Object({
  Replays: t.Optional(t.Intersect([ReplayListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListReplaysRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([ReplayNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ReplayStateSchema, t.Unknown()])),
    EventSourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListReplaysRequest' },
)

export const RuleNameListSchema = t.Array(RuleNameSchema)

export const ListRuleNamesByTargetResponseSchema = t.Object({
  RuleNames: t.Optional(t.Intersect([RuleNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TargetArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const ListRuleNamesByTargetRequestSchema = t.Object(
  {
    TargetArn: t.Intersect([TargetArnSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListRuleNamesByTargetRequest' },
)

export const RuleSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
    EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RuleStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RuleDescriptionSchema, t.Unknown()])),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    ManagedBy: t.Optional(t.Intersect([ManagedBySchema, t.Unknown()])),
    EventBusName: t.Optional(t.Intersect([EventBusNameSchema, t.Unknown()])),
  },
  { description: 'Contains information about a rule in Amazon EventBridge.' },
)

export const RuleResponseListSchema = t.Array(RuleSchema)

export const ListRulesResponseSchema = t.Object({
  Rules: t.Optional(t.Intersect([RuleResponseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListRulesRequestSchema = t.Object(
  {
    NamePrefix: t.Optional(t.Intersect([RuleNameSchema, t.Unknown()])),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListRulesRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TargetIdSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export const TargetInputSchema = t.String({ maxLength: 8192 })

export const TargetInputPathSchema = t.String({ maxLength: 256 })

export const TransformerPathsSchema = t.Record(t.String(), TargetInputPathSchema, {
  maxProperties: 100,
})

export const TransformerInputSchema = t.String({ minLength: 1, maxLength: 8192 })

export const InputTransformerSchema = t.Object(
  {
    InputPathsMap: t.Optional(t.Intersect([TransformerPathsSchema, t.Unknown()])),
    InputTemplate: t.Intersect([TransformerInputSchema, t.Unknown()]),
  },
  {
    description:
      'Contains the parameters needed for you to provide custom input to a target based on one or more pieces of data extracted from the event.',
  },
)

export const TargetPartitionKeyPathSchema = t.String({ maxLength: 256 })

export const KinesisParametersSchema = t.Object(
  { PartitionKeyPath: t.Intersect([TargetPartitionKeyPathSchema, t.Unknown()]) },
  {
    description:
      'This object enables you to specify a JSON path to extract from the event and use as the partition key for the Amazon Kinesis data stream, so that you can control the shard to which the event goes. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
  },
)

export const RunCommandTargetKeySchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$',
  minLength: 1,
  maxLength: 128,
})

export const RunCommandTargetValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const RunCommandTargetValuesSchema = t.Array(RunCommandTargetValueSchema, {
  minItems: 1,
  maxItems: 50,
})

export const RunCommandTargetSchema = t.Object(
  {
    Key: t.Intersect([RunCommandTargetKeySchema, t.Unknown()]),
    Values: t.Intersect([RunCommandTargetValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Information about the EC2 instances that are to be sent the command, specified as key-value pairs. Each <code>RunCommandTarget</code> block can include only one key, but this key may specify multiple values.',
  },
)

export const RunCommandTargetsSchema = t.Array(RunCommandTargetSchema, { minItems: 1, maxItems: 5 })

export const RunCommandParametersSchema = t.Object(
  { RunCommandTargets: t.Intersect([RunCommandTargetsSchema, t.Unknown()]) },
  {
    description:
      'This parameter contains the criteria (either InstanceIds or a tag) used to specify which EC2 instances are to be sent the command. ',
  },
)

export const LimitMin1Schema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LaunchTypeSchema = t.UnionEnum(['EC2', 'FARGATE', 'EXTERNAL'], { default: undefined })

export const StringListSchema = t.Array(StringSchema)

export const AssignPublicIpSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const AwsVpcConfigurationSchema = t.Object(
  {
    Subnets: t.Intersect([StringListSchema, t.Unknown()]),
    SecurityGroups: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    AssignPublicIp: t.Optional(t.Intersect([AssignPublicIpSchema, t.Unknown()])),
  },
  {
    description:
      'This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
  },
)

export const NetworkConfigurationSchema = t.Object(
  { awsvpcConfiguration: t.Optional(t.Intersect([AwsVpcConfigurationSchema, t.Unknown()])) },
  { description: 'This structure specifies the network configuration for an ECS task.' },
)

export const CapacityProviderSchema = t.String({ minLength: 1, maxLength: 255 })

export const CapacityProviderStrategyItemWeightSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const CapacityProviderStrategyItemBaseSchema = t.Integer({ minimum: 0, maximum: 100000 })

export const CapacityProviderStrategyItemSchema = t.Object(
  {
    capacityProvider: t.Intersect([CapacityProviderSchema, t.Unknown()]),
    weight: t.Optional(t.Intersect([CapacityProviderStrategyItemWeightSchema, t.Unknown()])),
    base: t.Optional(t.Intersect([CapacityProviderStrategyItemBaseSchema, t.Unknown()])),
  },
  {
    description:
      'The details of a capacity provider strategy. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html">CapacityProviderStrategyItem</a> in the Amazon ECS API Reference.',
  },
)

export const CapacityProviderStrategySchema = t.Array(CapacityProviderStrategyItemSchema, {
  maxItems: 6,
})

export const PlacementConstraintTypeSchema = t.UnionEnum(['distinctInstance', 'memberOf'], {
  default: undefined,
})

export const PlacementConstraintExpressionSchema = t.String({ maxLength: 2000 })

export const PlacementConstraintSchema = t.Object(
  {
    type: t.Optional(t.Intersect([PlacementConstraintTypeSchema, t.Unknown()])),
    expression: t.Optional(t.Intersect([PlacementConstraintExpressionSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing a constraint on task placement. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task Placement Constraints</a> in the Amazon Elastic Container Service Developer Guide.',
  },
)

export const PlacementConstraintsSchema = t.Array(PlacementConstraintSchema, { maxItems: 10 })

export const PlacementStrategyTypeSchema = t.UnionEnum(['random', 'spread', 'binpack'], {
  default: undefined,
})

export const PlacementStrategyFieldSchema = t.String({ maxLength: 255 })

export const PlacementStrategySchema = t.Object(
  {
    type: t.Optional(t.Intersect([PlacementStrategyTypeSchema, t.Unknown()])),
    field: t.Optional(t.Intersect([PlacementStrategyFieldSchema, t.Unknown()])),
  },
  {
    description:
      'The task placement strategy for a task or service. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task Placement Strategies</a> in the Amazon Elastic Container Service Service Developer Guide.',
  },
)

export const PlacementStrategiesSchema = t.Array(PlacementStrategySchema, { maxItems: 5 })

export const PropagateTagsSchema = t.Literal('TASK_DEFINITION')

export const ReferenceIdSchema = t.String({ maxLength: 1024 })

export const EcsParametersSchema = t.Object(
  {
    TaskDefinitionArn: t.Intersect([ArnSchema, t.Unknown()]),
    TaskCount: t.Optional(t.Intersect([LimitMin1Schema, t.Unknown()])),
    LaunchType: t.Optional(t.Intersect([LaunchTypeSchema, t.Unknown()])),
    NetworkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Group: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CapacityProviderStrategy: t.Optional(
      t.Intersect([CapacityProviderStrategySchema, t.Unknown()]),
    ),
    EnableECSManagedTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EnableExecuteCommand: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PlacementConstraints: t.Optional(t.Intersect([PlacementConstraintsSchema, t.Unknown()])),
    PlacementStrategy: t.Optional(t.Intersect([PlacementStrategiesSchema, t.Unknown()])),
    PropagateTags: t.Optional(t.Intersect([PropagateTagsSchema, t.Unknown()])),
    ReferenceId: t.Optional(t.Intersect([ReferenceIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'The custom parameters to be used when the target is an Amazon ECS task.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BatchArrayPropertiesSchema = t.Object(
  { Size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
  },
)

export const BatchRetryStrategySchema = t.Object(
  { Attempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  {
    description:
      'The retry strategy to use for failed jobs, if the target is an Batch job. If you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
  },
)

export const BatchParametersSchema = t.Object(
  {
    JobDefinition: t.Intersect([StringSchema, t.Unknown()]),
    JobName: t.Intersect([StringSchema, t.Unknown()]),
    ArrayProperties: t.Optional(t.Intersect([BatchArrayPropertiesSchema, t.Unknown()])),
    RetryStrategy: t.Optional(t.Intersect([BatchRetryStrategySchema, t.Unknown()])),
  },
  { description: 'The custom parameters to be used when the target is an Batch job.' },
)

export const MessageGroupIdSchema = t.String({ maxLength: 100 })

export const SqsParametersSchema = t.Object(
  { MessageGroupId: t.Optional(t.Intersect([MessageGroupIdSchema, t.Unknown()])) },
  {
    description:
      'This structure includes the custom parameter to be used when the target is an SQS FIFO queue.',
  },
)

export const PathParameterSchema = t.String({ pattern: '^(?!\\s*$).+' })

export const PathParameterListSchema = t.Array(PathParameterSchema)

export const HeaderParametersMapSchema = t.Record(t.String(), HeaderValueSchema)

export const QueryStringParametersMapSchema = t.Record(t.String(), QueryStringValueSchema)

export const HttpParametersSchema = t.Object(
  {
    PathParameterValues: t.Optional(t.Intersect([PathParameterListSchema, t.Unknown()])),
    HeaderParameters: t.Optional(t.Intersect([HeaderParametersMapSchema, t.Unknown()])),
    QueryStringParameters: t.Optional(t.Intersect([QueryStringParametersMapSchema, t.Unknown()])),
  },
  {
    description:
      'These are custom parameter to be used when the target is an API Gateway APIs or EventBridge ApiDestinations. In the latter case, these are merged with any InvocationParameters specified on the Connection, with any values from the Connection taking precedence.',
  },
)

export const RedshiftSecretManagerArnSchema = t.String({
  pattern:
    '(^arn:aws([a-z]|\\-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)',
  minLength: 1,
  maxLength: 1600,
  description: 'Optional SecretManager ARN which stores the database credentials',
})

export const DatabaseSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'Redshift Database',
})

export const DbUserSchema = t.String({
  minLength: 1,
  maxLength: 128,
  description: 'Database user name',
})

export const SqlSchema = t.String({
  minLength: 1,
  maxLength: 100000,
  description: 'A single Redshift SQL',
})

export const StatementNameSchema = t.String({
  minLength: 1,
  maxLength: 500,
  description:
    'A name for Redshift DataAPI statement which can be used as filter of ListStatement.',
})

export const SqlsSchema = t.Array(SqlSchema, {
  minItems: 0,
  maxItems: 40,
  description: 'A list of SQLs.',
})

export const RedshiftDataParametersSchema = t.Object(
  {
    SecretManagerArn: t.Optional(t.Intersect([RedshiftSecretManagerArnSchema, t.Unknown()])),
    Database: t.Intersect([DatabaseSchema, t.Unknown()]),
    DbUser: t.Optional(t.Intersect([DbUserSchema, t.Unknown()])),
    Sql: t.Optional(t.Intersect([SqlSchema, t.Unknown()])),
    StatementName: t.Optional(t.Intersect([StatementNameSchema, t.Unknown()])),
    WithEvent: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Sqls: t.Optional(SqlsSchema),
  },
  {
    description:
      'These are custom parameters to be used when the target is a Amazon Redshift cluster or Redshift Serverless workgroup to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.',
  },
)

export const SageMakerPipelineParameterNameSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 256,
})

export const SageMakerPipelineParameterValueSchema = t.String({ maxLength: 1024 })

export const SageMakerPipelineParameterSchema = t.Object(
  {
    Name: t.Intersect([SageMakerPipelineParameterNameSchema, t.Unknown()]),
    Value: t.Intersect([SageMakerPipelineParameterValueSchema, t.Unknown()]),
  },
  {
    description:
      'Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.',
  },
)

export const SageMakerPipelineParameterListSchema = t.Array(SageMakerPipelineParameterSchema, {
  minItems: 0,
  maxItems: 200,
})

export const SageMakerPipelineParametersSchema = t.Object(
  {
    PipelineParameterList: t.Optional(
      t.Intersect([SageMakerPipelineParameterListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on EventBridge events.',
  },
)

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 1600 })

export const DeadLetterConfigSchema = t.Object(
  { Arn: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])) },
  {
    description:
      'A <code>DeadLetterConfig</code> object that contains information about a dead-letter queue configuration.',
  },
)

export const MaximumRetryAttemptsSchema = t.Integer({ minimum: 0, maximum: 185 })

export const MaximumEventAgeInSecondsSchema = t.Integer({ minimum: 60, maximum: 86400 })

export const RetryPolicySchema = t.Object(
  {
    MaximumRetryAttempts: t.Optional(t.Intersect([MaximumRetryAttemptsSchema, t.Unknown()])),
    MaximumEventAgeInSeconds: t.Optional(
      t.Intersect([MaximumEventAgeInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A <code>RetryPolicy</code> object that includes information about the retry policy settings.',
  },
)

export const TargetSchema = t.Object(
  {
    Id: t.Intersect([TargetIdSchema, t.Unknown()]),
    Arn: t.Intersect([TargetArnSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Input: t.Optional(t.Intersect([TargetInputSchema, t.Unknown()])),
    InputPath: t.Optional(t.Intersect([TargetInputPathSchema, t.Unknown()])),
    InputTransformer: t.Optional(t.Intersect([InputTransformerSchema, t.Unknown()])),
    KinesisParameters: t.Optional(t.Intersect([KinesisParametersSchema, t.Unknown()])),
    RunCommandParameters: t.Optional(t.Intersect([RunCommandParametersSchema, t.Unknown()])),
    EcsParameters: t.Optional(t.Intersect([EcsParametersSchema, t.Unknown()])),
    BatchParameters: t.Optional(t.Intersect([BatchParametersSchema, t.Unknown()])),
    SqsParameters: t.Optional(t.Intersect([SqsParametersSchema, t.Unknown()])),
    HttpParameters: t.Optional(t.Intersect([HttpParametersSchema, t.Unknown()])),
    RedshiftDataParameters: t.Optional(t.Intersect([RedshiftDataParametersSchema, t.Unknown()])),
    SageMakerPipelineParameters: t.Optional(
      t.Intersect([SageMakerPipelineParametersSchema, t.Unknown()]),
    ),
    DeadLetterConfig: t.Optional(t.Intersect([DeadLetterConfigSchema, t.Unknown()])),
    RetryPolicy: t.Optional(t.Intersect([RetryPolicySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Targets are the resources to be invoked when a rule is triggered. For a complete list of services and resources that can be set as a target, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html">PutTargets</a>.</p> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p>',
  },
)

export const TargetListSchema = t.Array(TargetSchema, { minItems: 1, maxItems: 100 })

export const ListTargetsByRuleResponseSchema = t.Object({
  Targets: t.Optional(t.Intersect([TargetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTargetsByRuleRequestSchema = t.Object(
  {
    Rule: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitMax100Schema, t.Unknown()])),
  },
  { title: 'ListTargetsByRuleRequest' },
)

export const EventIdSchema = t.String({ maxLength: 64 })

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const PutEventsResultEntrySchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an event that failed to be submitted. For information about the errors that are common to all actions, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/CommonErrors.html">Common Errors</a>.',
  },
)

export const PutEventsResultEntryListSchema = t.Array(PutEventsResultEntrySchema)

export const PutEventsResponseSchema = t.Object({
  FailedEntryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Entries: t.Optional(t.Intersect([PutEventsResultEntryListSchema, t.Unknown()])),
})

export const EventTimeSchema = t.Date()

export const EventResourceSchema = t.String({ maxLength: 2048 })

export const EventResourceListSchema = t.Array(EventResourceSchema)

export const NonPartnerEventBusNameOrArnSchema = t.String({
  pattern:
    '(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 1600,
})

export const TraceHeaderSchema = t.String({ minLength: 1, maxLength: 500 })

export const PutEventsRequestEntrySchema = t.Object(
  {
    Time: t.Optional(t.Intersect([EventTimeSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([EventResourceListSchema, t.Unknown()])),
    DetailType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Detail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EventBusName: t.Optional(t.Intersect([NonPartnerEventBusNameOrArnSchema, t.Unknown()])),
    TraceHeader: t.Optional(t.Intersect([TraceHeaderSchema, t.Unknown()])),
  },
  { description: 'Represents an event to be submitted.' },
)

export const PutEventsRequestEntryListSchema = t.Array(PutEventsRequestEntrySchema, {
  minItems: 1,
  maxItems: 10,
})

export const PutEventsRequestSchema = t.Object(
  {
    Entries: t.Intersect([PutEventsRequestEntryListSchema, t.Unknown()]),
    EndpointId: t.Optional(t.Intersect([EndpointIdSchema, t.Unknown()])),
  },
  { title: 'PutEventsRequest' },
)

export const PutPartnerEventsResultEntrySchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([EventIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Represents an event that a partner tried to generate, but failed.' },
)

export const PutPartnerEventsResultEntryListSchema = t.Array(PutPartnerEventsResultEntrySchema)

export const PutPartnerEventsResponseSchema = t.Object({
  FailedEntryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  Entries: t.Optional(t.Intersect([PutPartnerEventsResultEntryListSchema, t.Unknown()])),
})

export const PutPartnerEventsRequestEntrySchema = t.Object(
  {
    Time: t.Optional(t.Intersect([EventTimeSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([EventSourceNameSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([EventResourceListSchema, t.Unknown()])),
    DetailType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Detail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The details about an event generated by an SaaS partner.' },
)

export const PutPartnerEventsRequestEntryListSchema = t.Array(PutPartnerEventsRequestEntrySchema, {
  minItems: 1,
  maxItems: 20,
})

export const PutPartnerEventsRequestSchema = t.Object(
  { Entries: t.Intersect([PutPartnerEventsRequestEntryListSchema, t.Unknown()]) },
  { title: 'PutPartnerEventsRequest' },
)

export const NonPartnerEventBusNameSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export const ActionSchema = t.String({ pattern: 'events:[a-zA-Z]+', minLength: 1, maxLength: 64 })

export const PrincipalSchema = t.String({ pattern: '(\\d{12}|\\*)', minLength: 1, maxLength: 12 })

export const StatementIdSchema = t.String({
  pattern: '[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 64,
})

export const ConditionSchema = t.Object(
  {
    Type: t.Intersect([StringSchema, t.Unknown()]),
    Key: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A JSON string which you can use to limit the event bus permissions you are granting to only accounts that fulfill the condition. Currently, the only supported condition is membership in a certain Amazon Web Services organization. The string must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields. The <code>Value</code> field specifies the ID of the Amazon Web Services organization. Following is an example value for <code>Condition</code>:</p> <p> <code>\'{"Type" : "StringEquals", "Key": "aws:PrincipalOrgID", "Value": "o-1234567890"}\'</code> </p>',
  },
)

export const PutPermissionRequestSchema = t.Object(
  {
    EventBusName: t.Optional(t.Intersect([NonPartnerEventBusNameSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    Principal: t.Optional(t.Intersect([PrincipalSchema, t.Unknown()])),
    StatementId: t.Optional(t.Intersect([StatementIdSchema, t.Unknown()])),
    Condition: t.Optional(t.Intersect([ConditionSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PutPermissionRequest' },
)

export const PolicyLengthExceededExceptionSchema = t.Unknown()

export const PutRuleResponseSchema = t.Object({
  RuleArn: t.Optional(t.Intersect([RuleArnSchema, t.Unknown()])),
})

export const PutRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    ScheduleExpression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])),
    EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([RuleStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RuleDescriptionSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
  },
  { title: 'PutRuleRequest' },
)

export const PutTargetsResultEntrySchema = t.Object(
  {
    TargetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Represents a target that failed to be added to a rule.' },
)

export const PutTargetsResultEntryListSchema = t.Array(PutTargetsResultEntrySchema)

export const PutTargetsResponseSchema = t.Object({
  FailedEntryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  FailedEntries: t.Optional(t.Intersect([PutTargetsResultEntryListSchema, t.Unknown()])),
})

export const PutTargetsRequestSchema = t.Object(
  {
    Rule: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    Targets: t.Intersect([TargetListSchema, t.Unknown()]),
  },
  { title: 'PutTargetsRequest' },
)

export const RemovePermissionRequestSchema = t.Object(
  {
    StatementId: t.Optional(t.Intersect([StatementIdSchema, t.Unknown()])),
    RemoveAllPermissions: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    EventBusName: t.Optional(t.Intersect([NonPartnerEventBusNameSchema, t.Unknown()])),
  },
  { title: 'RemovePermissionRequest' },
)

export const RemoveTargetsResultEntrySchema = t.Object(
  {
    TargetId: t.Optional(t.Intersect([TargetIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Represents a target that failed to be removed from a rule.' },
)

export const RemoveTargetsResultEntryListSchema = t.Array(RemoveTargetsResultEntrySchema)

export const RemoveTargetsResponseSchema = t.Object({
  FailedEntryCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  FailedEntries: t.Optional(t.Intersect([RemoveTargetsResultEntryListSchema, t.Unknown()])),
})

export const TargetIdListSchema = t.Array(TargetIdSchema, { minItems: 1, maxItems: 100 })

export const RemoveTargetsRequestSchema = t.Object(
  {
    Rule: t.Intersect([RuleNameSchema, t.Unknown()]),
    EventBusName: t.Optional(t.Intersect([EventBusNameOrArnSchema, t.Unknown()])),
    Ids: t.Intersect([TargetIdListSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'RemoveTargetsRequest' },
)

export const StartReplayResponseSchema = t.Object({
  ReplayArn: t.Optional(t.Intersect([ReplayArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ReplayStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ReplayStateReasonSchema, t.Unknown()])),
  ReplayStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const StartReplayRequestSchema = t.Object(
  {
    ReplayName: t.Intersect([ReplayNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ReplayDescriptionSchema, t.Unknown()])),
    EventSourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    EventStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EventEndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Destination: t.Intersect([ReplayDestinationSchema, t.Unknown()]),
  },
  { title: 'StartReplayRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TestEventPatternResponseSchema = t.Object({
  Result: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const TestEventPatternRequestSchema = t.Object(
  {
    EventPattern: t.Intersect([EventPatternSchema, t.Unknown()]),
    Event: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'TestEventPatternRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateApiDestinationResponseSchema = t.Object({
  ApiDestinationArn: t.Optional(t.Intersect([ApiDestinationArnSchema, t.Unknown()])),
  ApiDestinationState: t.Optional(t.Intersect([ApiDestinationStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateApiDestinationRequestSchema = t.Object(
  {
    Name: t.Intersect([ApiDestinationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ApiDestinationDescriptionSchema, t.Unknown()])),
    ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
    InvocationEndpoint: t.Optional(t.Intersect([HttpsEndpointSchema, t.Unknown()])),
    HttpMethod: t.Optional(t.Intersect([ApiDestinationHttpMethodSchema, t.Unknown()])),
    InvocationRateLimitPerSecond: t.Optional(
      t.Intersect([ApiDestinationInvocationRateLimitPerSecondSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateApiDestinationRequest' },
)

export const UpdateArchiveResponseSchema = t.Object({
  ArchiveArn: t.Optional(t.Intersect([ArchiveArnSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([ArchiveStateSchema, t.Unknown()])),
  StateReason: t.Optional(t.Intersect([ArchiveStateReasonSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateArchiveRequestSchema = t.Object(
  {
    ArchiveName: t.Intersect([ArchiveNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ArchiveDescriptionSchema, t.Unknown()])),
    EventPattern: t.Optional(t.Intersect([EventPatternSchema, t.Unknown()])),
    RetentionDays: t.Optional(t.Intersect([RetentionDaysSchema, t.Unknown()])),
  },
  { title: 'UpdateArchiveRequest' },
)

export const UpdateConnectionResponseSchema = t.Object({
  ConnectionArn: t.Optional(t.Intersect([ConnectionArnSchema, t.Unknown()])),
  ConnectionState: t.Optional(t.Intersect([ConnectionStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastAuthorizedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateConnectionBasicAuthRequestParametersSchema = t.Object(
  {
    Username: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
  },
  { description: 'Contains the Basic authorization parameters for the connection.' },
)

export const UpdateConnectionOAuthClientRequestParametersSchema = t.Object(
  {
    ClientID: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
    ClientSecret: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
  },
  { description: 'Contains the OAuth authorization parameters to use for the connection.' },
)

export const UpdateConnectionOAuthRequestParametersSchema = t.Object(
  {
    ClientParameters: t.Optional(
      t.Intersect([UpdateConnectionOAuthClientRequestParametersSchema, t.Unknown()]),
    ),
    AuthorizationEndpoint: t.Optional(t.Intersect([HttpsEndpointSchema, t.Unknown()])),
    HttpMethod: t.Optional(t.Intersect([ConnectionOAuthHttpMethodSchema, t.Unknown()])),
    OAuthHttpParameters: t.Optional(t.Intersect([ConnectionHttpParametersSchema, t.Unknown()])),
  },
  { description: 'Contains the OAuth request parameters to use for the connection.' },
)

export const UpdateConnectionApiKeyAuthRequestParametersSchema = t.Object(
  {
    ApiKeyName: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
    ApiKeyValue: t.Optional(t.Intersect([AuthHeaderParametersSchema, t.Unknown()])),
  },
  { description: 'Contains the API key authorization parameters to use to update the connection.' },
)

export const UpdateConnectionAuthRequestParametersSchema = t.Object(
  {
    BasicAuthParameters: t.Optional(
      t.Intersect([UpdateConnectionBasicAuthRequestParametersSchema, t.Unknown()]),
    ),
    OAuthParameters: t.Optional(
      t.Intersect([UpdateConnectionOAuthRequestParametersSchema, t.Unknown()]),
    ),
    ApiKeyAuthParameters: t.Optional(
      t.Intersect([UpdateConnectionApiKeyAuthRequestParametersSchema, t.Unknown()]),
    ),
    InvocationHttpParameters: t.Optional(
      t.Intersect([ConnectionHttpParametersSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains the additional parameters to use for the connection.' },
)

export const UpdateConnectionRequestSchema = t.Object(
  {
    Name: t.Intersect([ConnectionNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ConnectionDescriptionSchema, t.Unknown()])),
    AuthorizationType: t.Optional(t.Intersect([ConnectionAuthorizationTypeSchema, t.Unknown()])),
    AuthParameters: t.Optional(
      t.Intersect([UpdateConnectionAuthRequestParametersSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateConnectionRequest' },
)

export const UpdateEndpointResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([EndpointNameSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([EndpointArnSchema, t.Unknown()])),
  RoutingConfig: t.Optional(t.Intersect([RoutingConfigSchema, t.Unknown()])),
  ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
  EventBuses: t.Optional(t.Intersect([EndpointEventBusListSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  EndpointId: t.Optional(t.Intersect([EndpointIdSchema, t.Unknown()])),
  EndpointUrl: t.Optional(t.Intersect([EndpointUrlSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EndpointStateSchema, t.Unknown()])),
})

export const UpdateEndpointRequestSchema = t.Object(
  {
    Name: t.Intersect([EndpointNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([EndpointDescriptionSchema, t.Unknown()])),
    RoutingConfig: t.Optional(t.Intersect([RoutingConfigSchema, t.Unknown()])),
    ReplicationConfig: t.Optional(t.Intersect([ReplicationConfigSchema, t.Unknown()])),
    EventBuses: t.Optional(t.Intersect([EndpointEventBusListSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateEndpointRequest' },
)

export const InputTransformerPathKeySchema = t.String({
  pattern: '[A-Za-z0-9\\_\\-]+',
  minLength: 1,
  maxLength: 256,
})

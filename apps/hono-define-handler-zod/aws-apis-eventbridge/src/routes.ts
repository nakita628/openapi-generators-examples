import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventSourceNameSchema = z
  .string()
  .regex(/aws\.partner(\/[\.\-_A-Za-z0-9]+){2,}/)
  .min(1)
  .max(256)

export type EventSourceName = z.infer<typeof EventSourceNameSchema>

export const ActivateEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z.any().meta({ description: 'The name of the partner event source to activate.' }),
  ),
})

export type ActivateEventSourceRequest = z.infer<typeof ActivateEventSourceRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const InvalidStateExceptionSchema = z.any()

export type InvalidStateException = z.infer<typeof InvalidStateExceptionSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const OperationDisabledExceptionSchema = z.any()

export type OperationDisabledException = z.infer<typeof OperationDisabledExceptionSchema>

export const ReplayArnSchema = z
  .string()
  .regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/[\.\-_A-Za-z0-9]+$/)
  .min(1)
  .max(1600)

export type ReplayArn = z.infer<typeof ReplayArnSchema>

export const ReplayStateSchema = z.enum([
  'STARTING',
  'RUNNING',
  'CANCELLING',
  'COMPLETED',
  'CANCELLED',
  'FAILED',
])

export type ReplayState = z.infer<typeof ReplayStateSchema>

export const ReplayStateReasonSchema = z.string().regex(/.*/).max(512)

export type ReplayStateReason = z.infer<typeof ReplayStateReasonSchema>

export const CancelReplayResponseSchema = z.object({
  ReplayArn: z
    .intersection(
      ReplayArnSchema,
      z.any().meta({ description: 'The ARN of the replay to cancel.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      ReplayStateSchema,
      z.any().meta({ description: 'The current state of the replay.' }),
    )
    .exactOptional(),
  StateReason: z
    .intersection(
      ReplayStateReasonSchema,
      z.any().meta({ description: 'The reason that the replay is in the current state.' }),
    )
    .exactOptional(),
})

export type CancelReplayResponse = z.infer<typeof CancelReplayResponseSchema>

export const ReplayNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type ReplayName = z.infer<typeof ReplayNameSchema>

export const CancelReplayRequestSchema = z.object({
  ReplayName: z.intersection(
    ReplayNameSchema,
    z.any().meta({ description: 'The name of the replay to cancel.' }),
  ),
})

export type CancelReplayRequest = z.infer<typeof CancelReplayRequestSchema>

export const IllegalStatusExceptionSchema = z.any()

export type IllegalStatusException = z.infer<typeof IllegalStatusExceptionSchema>

export const ApiDestinationArnSchema = z
  .string()
  .regex(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:api-destination\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  )
  .min(1)
  .max(1600)

export type ApiDestinationArn = z.infer<typeof ApiDestinationArnSchema>

export const ApiDestinationStateSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type ApiDestinationState = z.infer<typeof ApiDestinationStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CreateApiDestinationResponseSchema = z.object({
  ApiDestinationArn: z
    .intersection(
      ApiDestinationArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the API destination that was created by the request.' }),
    )
    .exactOptional(),
  ApiDestinationState: z
    .intersection(
      ApiDestinationStateSchema,
      z
        .any()
        .meta({ description: 'The state of the API destination that was created by the request.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp indicating the time that the API destination was created.',
        }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A time stamp indicating the time that the API destination was last modified.',
        }),
    )
    .exactOptional(),
})

export type CreateApiDestinationResponse = z.infer<typeof CreateApiDestinationResponseSchema>

export const ApiDestinationNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type ApiDestinationName = z.infer<typeof ApiDestinationNameSchema>

export const ApiDestinationDescriptionSchema = z.string().regex(/.*/).max(512)

export type ApiDestinationDescription = z.infer<typeof ApiDestinationDescriptionSchema>

export const ConnectionArnSchema = z
  .string()
  .regex(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:connection\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  )
  .min(1)
  .max(1600)

export type ConnectionArn = z.infer<typeof ConnectionArnSchema>

export const HttpsEndpointSchema = z
  .string()
  .regex(/^((%[0-9A-Fa-f]{2}|[-()_.!~*';\/?:@\x26=+$,A-Za-z0-9])+)([).!';\/?:,])?$/)
  .min(1)
  .max(2048)

export type HttpsEndpoint = z.infer<typeof HttpsEndpointSchema>

export const ApiDestinationHttpMethodSchema = z.enum([
  'POST',
  'GET',
  'HEAD',
  'OPTIONS',
  'PUT',
  'PATCH',
  'DELETE',
])

export type ApiDestinationHttpMethod = z.infer<typeof ApiDestinationHttpMethodSchema>

export const ApiDestinationInvocationRateLimitPerSecondSchema = z.int().min(1)

export type ApiDestinationInvocationRateLimitPerSecond = z.infer<
  typeof ApiDestinationInvocationRateLimitPerSecondSchema
>

export const CreateApiDestinationRequestSchema = z.object({
  Name: z.intersection(
    ApiDestinationNameSchema,
    z.any().meta({ description: 'The name for the API destination to create.' }),
  ),
  Description: z
    .intersection(
      ApiDestinationDescriptionSchema,
      z.any().meta({ description: 'A description for the API destination to create.' }),
    )
    .exactOptional(),
  ConnectionArn: z.intersection(
    ConnectionArnSchema,
    z
      .any()
      .meta({
        description:
          'The ARN of the connection to use for the API destination. The destination endpoint must support the authorization type specified for the connection.',
      }),
  ),
  InvocationEndpoint: z.intersection(
    HttpsEndpointSchema,
    z
      .any()
      .meta({ description: 'The URL to the HTTP invocation endpoint for the API destination.' }),
  ),
  HttpMethod: z.intersection(
    ApiDestinationHttpMethodSchema,
    z
      .any()
      .meta({ description: 'The method to use for the request to the HTTP invocation endpoint.' }),
  ),
  InvocationRateLimitPerSecond: z
    .intersection(
      ApiDestinationInvocationRateLimitPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of requests per second to send to the HTTP invocation endpoint.',
        }),
    )
    .exactOptional(),
})

export type CreateApiDestinationRequest = z.infer<typeof CreateApiDestinationRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ArchiveArnSchema = z
  .string()
  .regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/.+$/)
  .min(1)
  .max(1600)

export type ArchiveArn = z.infer<typeof ArchiveArnSchema>

export const ArchiveStateSchema = z.enum([
  'ENABLED',
  'DISABLED',
  'CREATING',
  'UPDATING',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type ArchiveState = z.infer<typeof ArchiveStateSchema>

export const ArchiveStateReasonSchema = z.string().regex(/.*/).max(512)

export type ArchiveStateReason = z.infer<typeof ArchiveStateReasonSchema>

export const CreateArchiveResponseSchema = z.object({
  ArchiveArn: z
    .intersection(
      ArchiveArnSchema,
      z.any().meta({ description: 'The ARN of the archive that was created.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      ArchiveStateSchema,
      z.any().meta({ description: 'The state of the archive that was created.' }),
    )
    .exactOptional(),
  StateReason: z
    .intersection(
      ArchiveStateReasonSchema,
      z.any().meta({ description: 'The reason that the archive is in the state.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the archive was created.' }),
    )
    .exactOptional(),
})

export type CreateArchiveResponse = z.infer<typeof CreateArchiveResponseSchema>

export const ArchiveNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(48)

export type ArchiveName = z.infer<typeof ArchiveNameSchema>

export const ArnSchema = z.string().min(1).max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const ArchiveDescriptionSchema = z.string().regex(/.*/).max(512)

export type ArchiveDescription = z.infer<typeof ArchiveDescriptionSchema>

export const EventPatternSchema = z.string().max(4096)

export type EventPattern = z.infer<typeof EventPatternSchema>

export const RetentionDaysSchema = z.int().min(0)

export type RetentionDays = z.infer<typeof RetentionDaysSchema>

export const CreateArchiveRequestSchema = z.object({
  ArchiveName: z.intersection(
    ArchiveNameSchema,
    z.any().meta({ description: 'The name for the archive to create.' }),
  ),
  EventSourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the event bus that sends events to the archive.' }),
  ),
  Description: z
    .intersection(
      ArchiveDescriptionSchema,
      z.any().meta({ description: 'A description for the archive.' }),
    )
    .exactOptional(),
  EventPattern: z
    .intersection(
      EventPatternSchema,
      z
        .any()
        .meta({ description: 'An event pattern to use to filter events sent to the archive.' }),
    )
    .exactOptional(),
  RetentionDays: z
    .intersection(
      RetentionDaysSchema,
      z
        .any()
        .meta({
          description:
            'The number of days to retain events for. Default value is 0. If set to 0, events are retained indefinitely',
        }),
    )
    .exactOptional(),
})

export type CreateArchiveRequest = z.infer<typeof CreateArchiveRequestSchema>

export const InvalidEventPatternExceptionSchema = z.any()

export type InvalidEventPatternException = z.infer<typeof InvalidEventPatternExceptionSchema>

export const ConnectionStateSchema = z.enum([
  'CREATING',
  'UPDATING',
  'DELETING',
  'AUTHORIZED',
  'DEAUTHORIZED',
  'AUTHORIZING',
  'DEAUTHORIZING',
])

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const CreateConnectionResponseSchema = z.object({
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection that was created by the request.' }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection that was created by the request.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the connection was last updated.' }),
    )
    .exactOptional(),
})

export type CreateConnectionResponse = z.infer<typeof CreateConnectionResponseSchema>

export const ConnectionNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type ConnectionName = z.infer<typeof ConnectionNameSchema>

export const ConnectionDescriptionSchema = z.string().regex(/.*/).max(512)

export type ConnectionDescription = z.infer<typeof ConnectionDescriptionSchema>

export const ConnectionAuthorizationTypeSchema = z.enum([
  'BASIC',
  'OAUTH_CLIENT_CREDENTIALS',
  'API_KEY',
])

export type ConnectionAuthorizationType = z.infer<typeof ConnectionAuthorizationTypeSchema>

export const AuthHeaderParametersSchema = z
  .string()
  .regex(/^[ \t]*[^\x00-\x1F:\x7F]+([ \t]+[^\x00-\x1F:\x7F]+)*[ \t]*$/)
  .min(1)
  .max(512)

export type AuthHeaderParameters = z.infer<typeof AuthHeaderParametersSchema>

export const CreateConnectionBasicAuthRequestParametersSchema = z
  .object({
    Username: z.intersection(
      AuthHeaderParametersSchema,
      z.any().meta({ description: 'The user name to use for Basic authorization.' }),
    ),
    Password: z.intersection(
      AuthHeaderParametersSchema,
      z
        .any()
        .meta({
          description: 'The password associated with the user name to use for Basic authorization.',
        }),
    ),
  })
  .meta({ description: 'Contains the Basic authorization parameters to use for the connection.' })

export type CreateConnectionBasicAuthRequestParameters = z.infer<
  typeof CreateConnectionBasicAuthRequestParametersSchema
>

export const CreateConnectionOAuthClientRequestParametersSchema = z
  .object({
    ClientID: z.intersection(
      AuthHeaderParametersSchema,
      z
        .any()
        .meta({ description: 'The client ID to use for OAuth authorization for the connection.' }),
    ),
    ClientSecret: z.intersection(
      AuthHeaderParametersSchema,
      z
        .any()
        .meta({
          description:
            'The client secret associated with the client ID to use for OAuth authorization for the connection.',
        }),
    ),
  })
  .meta({ description: 'Contains the Basic authorization parameters to use for the connection.' })

export type CreateConnectionOAuthClientRequestParameters = z.infer<
  typeof CreateConnectionOAuthClientRequestParametersSchema
>

export const ConnectionOAuthHttpMethodSchema = z.enum(['GET', 'POST', 'PUT'])

export type ConnectionOAuthHttpMethod = z.infer<typeof ConnectionOAuthHttpMethodSchema>

export const HeaderKeySchema = z
  .string()
  .regex(/^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$/)
  .max(512)

export type HeaderKey = z.infer<typeof HeaderKeySchema>

export const HeaderValueSchema = z
  .string()
  .regex(/^[ \t]*[\x20-\x7E]+([ \t]+[\x20-\x7E]+)*[ \t]*$/)
  .max(512)

export type HeaderValue = z.infer<typeof HeaderValueSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ConnectionHeaderParameterSchema = z
  .object({
    Key: z
      .intersection(HeaderKeySchema, z.any().meta({ description: 'The key for the parameter.' }))
      .exactOptional(),
    Value: z
      .intersection(
        HeaderValueSchema,
        z.any().meta({ description: 'The value associated with the key.' }),
      )
      .exactOptional(),
    IsValueSecret: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specified whether the value is a secret.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Additional parameter included in the header. You can include up to 100 additional header parameters per request. An event payload cannot exceed 64 KB.',
  })

export type ConnectionHeaderParameter = z.infer<typeof ConnectionHeaderParameterSchema>

export const ConnectionHeaderParametersListSchema = z
  .array(ConnectionHeaderParameterSchema)
  .min(0)
  .max(100)

export type ConnectionHeaderParametersList = z.infer<typeof ConnectionHeaderParametersListSchema>

export const QueryStringKeySchema = z
  .string()
  .regex(/[^\x00-\x1F\x7F]+/)
  .max(512)

export type QueryStringKey = z.infer<typeof QueryStringKeySchema>

export const QueryStringValueSchema = z
  .string()
  .regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F]+/)
  .max(512)

export type QueryStringValue = z.infer<typeof QueryStringValueSchema>

export const ConnectionQueryStringParameterSchema = z
  .object({
    Key: z
      .intersection(
        QueryStringKeySchema,
        z.any().meta({ description: 'The key for a query string parameter.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        QueryStringValueSchema,
        z
          .any()
          .meta({
            description: 'The value associated with the key for the query string parameter.',
          }),
      )
      .exactOptional(),
    IsValueSecret: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the value is secret.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Additional query string parameter for the connection. You can include up to 100 additional query string parameters per request. Each additional parameter counts towards the event payload size, which cannot exceed 64 KB.',
  })

export type ConnectionQueryStringParameter = z.infer<typeof ConnectionQueryStringParameterSchema>

export const ConnectionQueryStringParametersListSchema = z
  .array(ConnectionQueryStringParameterSchema)
  .min(0)
  .max(100)

export type ConnectionQueryStringParametersList = z.infer<
  typeof ConnectionQueryStringParametersListSchema
>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ConnectionBodyParameterSchema = z
  .object({
    Key: z
      .intersection(StringSchema, z.any().meta({ description: 'The key for the parameter.' }))
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The value associated with the key.' }),
      )
      .exactOptional(),
    IsValueSecret: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specified whether the value is secret.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Additional parameter included in the body. You can include up to 100 additional body parameters per request. An event payload cannot exceed 64 KB.',
  })

export type ConnectionBodyParameter = z.infer<typeof ConnectionBodyParameterSchema>

export const ConnectionBodyParametersListSchema = z
  .array(ConnectionBodyParameterSchema)
  .min(0)
  .max(100)

export type ConnectionBodyParametersList = z.infer<typeof ConnectionBodyParametersListSchema>

export const ConnectionHttpParametersSchema = z
  .object({
    HeaderParameters: z
      .intersection(
        ConnectionHeaderParametersListSchema,
        z.any().meta({ description: 'Contains additional header parameters for the connection.' }),
      )
      .exactOptional(),
    QueryStringParameters: z
      .intersection(
        ConnectionQueryStringParametersListSchema,
        z
          .any()
          .meta({ description: 'Contains additional query string parameters for the connection.' }),
      )
      .exactOptional(),
    BodyParameters: z
      .intersection(
        ConnectionBodyParametersListSchema,
        z
          .any()
          .meta({ description: 'Contains additional body string parameters for the connection.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains additional parameters for the connection.' })

export type ConnectionHttpParameters = z.infer<typeof ConnectionHttpParametersSchema>

export const CreateConnectionOAuthRequestParametersSchema = z
  .object({
    ClientParameters: z.intersection(
      CreateConnectionOAuthClientRequestParametersSchema,
      z
        .any()
        .meta({
          description:
            'A <code>CreateConnectionOAuthClientRequestParameters</code> object that contains the client parameters for OAuth authorization.',
        }),
    ),
    AuthorizationEndpoint: z.intersection(
      HttpsEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
        }),
    ),
    HttpMethod: z.intersection(
      ConnectionOAuthHttpMethodSchema,
      z.any().meta({ description: 'The method to use for the authorization request.' }),
    ),
    OAuthHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ConnectionHttpParameters</code> object that contains details about the additional parameters to use for the connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the OAuth authorization parameters to use for the connection.' })

export type CreateConnectionOAuthRequestParameters = z.infer<
  typeof CreateConnectionOAuthRequestParametersSchema
>

export const CreateConnectionApiKeyAuthRequestParametersSchema = z
  .object({
    ApiKeyName: z.intersection(
      AuthHeaderParametersSchema,
      z.any().meta({ description: 'The name of the API key to use for authorization.' }),
    ),
    ApiKeyValue: z.intersection(
      AuthHeaderParametersSchema,
      z.any().meta({ description: 'The value for the API key to use for authorization.' }),
    ),
  })
  .meta({ description: 'Contains the API key authorization parameters for the connection.' })

export type CreateConnectionApiKeyAuthRequestParameters = z.infer<
  typeof CreateConnectionApiKeyAuthRequestParametersSchema
>

export const CreateConnectionAuthRequestParametersSchema = z
  .object({
    BasicAuthParameters: z
      .intersection(
        CreateConnectionBasicAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>CreateConnectionBasicAuthRequestParameters</code> object that contains the Basic authorization parameters to use for the connection.',
          }),
      )
      .exactOptional(),
    OAuthParameters: z
      .intersection(
        CreateConnectionOAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>CreateConnectionOAuthRequestParameters</code> object that contains the OAuth authorization parameters to use for the connection.',
          }),
      )
      .exactOptional(),
    ApiKeyAuthParameters: z
      .intersection(
        CreateConnectionApiKeyAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>CreateConnectionApiKeyAuthRequestParameters</code> object that contains the API key authorization parameters to use for the connection.',
          }),
      )
      .exactOptional(),
    InvocationHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ConnectionHttpParameters</code> object that contains the API key authorization parameters to use for the connection. Note that if you include additional parameters for the target of a rule via <code>HttpParameters</code>, including query strings, the parameters added for the connection take precedence.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the authorization parameters for the connection.' })

export type CreateConnectionAuthRequestParameters = z.infer<
  typeof CreateConnectionAuthRequestParametersSchema
>

export const CreateConnectionRequestSchema = z.object({
  Name: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name for the connection to create.' }),
  ),
  Description: z
    .intersection(
      ConnectionDescriptionSchema,
      z.any().meta({ description: 'A description for the connection to create.' }),
    )
    .exactOptional(),
  AuthorizationType: z.intersection(
    ConnectionAuthorizationTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of authorization to use for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
      }),
  ),
  AuthParameters: z.intersection(
    CreateConnectionAuthRequestParametersSchema,
    z
      .any()
      .meta({
        description:
          'A <code>CreateConnectionAuthRequestParameters</code> object that contains the authorization parameters to use to authorize with the endpoint. ',
      }),
  ),
})

export type CreateConnectionRequest = z.infer<typeof CreateConnectionRequestSchema>

export const EndpointNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type EndpointName = z.infer<typeof EndpointNameSchema>

export const EndpointArnSchema = z
  .string()
  .regex(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:endpoint\/[\/\.\-_A-Za-z0-9]+$/)
  .min(1)
  .max(1600)

export type EndpointArn = z.infer<typeof EndpointArnSchema>

export const HealthCheckSchema = z
  .string()
  .regex(/^arn:aws([a-z]|\-)*:route53:::healthcheck\/[\-a-z0-9]+$/)
  .min(1)
  .max(1600)

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const PrimarySchema = z
  .object({
    HealthCheck: z.intersection(
      HealthCheckSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the health check used by the endpoint to determine whether failover is triggered.',
        }),
    ),
  })
  .meta({ description: 'The primary Region of the endpoint.' })

export type Primary = z.infer<typeof PrimarySchema>

export const RouteSchema = z
  .string()
  .regex(/^[\-a-z0-9]+$/)
  .min(9)
  .max(20)

export type Route = z.infer<typeof RouteSchema>

export const SecondarySchema = z
  .object({
    Route: z.intersection(
      RouteSchema,
      z.any().meta({ description: 'Defines the secondary Region.' }),
    ),
  })
  .meta({
    description:
      'The secondary Region that processes events when failover is triggered or replication is enabled.',
  })

export type Secondary = z.infer<typeof SecondarySchema>

export const FailoverConfigSchema = z
  .object({
    Primary: z.intersection(
      PrimarySchema,
      z.any().meta({ description: 'The main Region of the endpoint.' }),
    ),
    Secondary: z.intersection(
      SecondarySchema,
      z
        .any()
        .meta({
          description:
            'The Region that events are routed to when failover is triggered or event replication is enabled.',
        }),
    ),
  })
  .meta({
    description:
      "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
  })

export type FailoverConfig = z.infer<typeof FailoverConfigSchema>

export const RoutingConfigSchema = z
  .object({
    FailoverConfig: z.intersection(
      FailoverConfigSchema,
      z
        .any()
        .meta({
          description:
            "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
        }),
    ),
  })
  .meta({ description: 'The routing configuration of the endpoint.' })

export type RoutingConfig = z.infer<typeof RoutingConfigSchema>

export const ReplicationStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type ReplicationState = z.infer<typeof ReplicationStateSchema>

export const ReplicationConfigSchema = z
  .object({
    State: z
      .intersection(
        ReplicationStateSchema,
        z.any().meta({ description: 'The state of event replication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Endpoints can replicate all events to the secondary Region.' })

export type ReplicationConfig = z.infer<typeof ReplicationConfigSchema>

export const NonPartnerEventBusArnSchema = z
  .string()
  .regex(/^arn:aws[a-z-]*:events:[a-z]{2}-[a-z-]+-\d+:\d{12}:event-bus\/[\w.-]+$/)
  .min(1)
  .max(512)

export type NonPartnerEventBusArn = z.infer<typeof NonPartnerEventBusArnSchema>

export const EndpointEventBusSchema = z
  .object({
    EventBusArn: z.intersection(
      NonPartnerEventBusArnSchema,
      z.any().meta({ description: 'The ARN of the event bus the endpoint is associated with.' }),
    ),
  })
  .meta({ description: 'The event buses the endpoint is associated with.' })

export type EndpointEventBus = z.infer<typeof EndpointEventBusSchema>

export const EndpointEventBusListSchema = z.array(EndpointEventBusSchema).length(2)

export type EndpointEventBusList = z.infer<typeof EndpointEventBusListSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn:aws[a-z-]*:iam::\d{12}:role\/[\w+=,.@\/-]+$/)
  .min(1)
  .max(256)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const EndpointStateSchema = z.enum([
  'ACTIVE',
  'CREATING',
  'UPDATING',
  'DELETING',
  'CREATE_FAILED',
  'UPDATE_FAILED',
  'DELETE_FAILED',
])

export type EndpointState = z.infer<typeof EndpointStateSchema>

export const CreateEndpointResponseSchema = z.object({
  Name: z
    .intersection(
      EndpointNameSchema,
      z.any().meta({ description: 'The name of the endpoint that was created by this request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      EndpointArnSchema,
      z.any().meta({ description: 'The ARN of the endpoint that was created by this request.' }),
    )
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      RoutingConfigSchema,
      z.any().meta({ description: 'The routing configuration defined by this request.' }),
    )
    .exactOptional(),
  ReplicationConfig: z
    .intersection(
      ReplicationConfigSchema,
      z
        .any()
        .meta({
          description: 'Whether event replication was enabled or disabled by this request.',
        }),
    )
    .exactOptional(),
  EventBuses: z
    .intersection(
      EndpointEventBusListSchema,
      z.any().meta({ description: 'The event buses used by this request.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the role used by event replication for this request.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EndpointStateSchema,
      z.any().meta({ description: 'The state of the endpoint that was created by this request.' }),
    )
    .exactOptional(),
})

export type CreateEndpointResponse = z.infer<typeof CreateEndpointResponseSchema>

export const EndpointDescriptionSchema = z.string().regex(/.*/).max(512)

export type EndpointDescription = z.infer<typeof EndpointDescriptionSchema>

export const CreateEndpointRequestSchema = z.object({
  Name: z.intersection(
    EndpointNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the global endpoint. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      }),
  ),
  Description: z
    .intersection(
      EndpointDescriptionSchema,
      z.any().meta({ description: 'A description of the global endpoint.' }),
    )
    .exactOptional(),
  RoutingConfig: z.intersection(
    RoutingConfigSchema,
    z
      .any()
      .meta({
        description:
          'Configure the routing policy, including the health check and secondary Region..',
      }),
  ),
  ReplicationConfig: z
    .intersection(
      ReplicationConfigSchema,
      z
        .any()
        .meta({
          description:
            "Enable or disable event replication. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
        }),
    )
    .exactOptional(),
  EventBuses: z.intersection(
    EndpointEventBusListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Define the event buses used. </p> <important> <p>The names of the event buses must be identical in each Region.</p> </important>',
      }),
  ),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z.any().meta({ description: 'The ARN of the role used for replication.' }),
    )
    .exactOptional(),
})

export type CreateEndpointRequest = z.infer<typeof CreateEndpointRequestSchema>

export const CreateEventBusResponseSchema = z.object({
  EventBusArn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the new event bus.' }))
    .exactOptional(),
})

export type CreateEventBusResponse = z.infer<typeof CreateEventBusResponseSchema>

export const EventBusNameSchema = z
  .string()
  .regex(/[\/\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(256)

export type EventBusName = z.infer<typeof EventBusNameSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value for the specified tag key.' }),
    ),
  })
  .meta({
    description:
      'A key-value pair associated with an Amazon Web Services resource. In EventBridge, rules and event buses support tagging.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateEventBusRequestSchema = z.object({
  Name: z.intersection(
    EventBusNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The name of the new event bus. </p> <p>Custom event bus names can't contain the <code>/</code> character, but you can use the <code>/</code> character in partner event bus names. In addition, for partner event buses, the name must exactly match the name of the partner event source that this event bus is matched to.</p> <p>You can't use the name <code>default</code> for a custom event bus, as this name is already used for your account's default event bus.</p>",
      }),
  ),
  EventSourceName: z
    .intersection(
      EventSourceNameSchema,
      z
        .any()
        .meta({
          description:
            'If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Tags to associate with the event bus.' }),
    )
    .exactOptional(),
})

export type CreateEventBusRequest = z.infer<typeof CreateEventBusRequestSchema>

export const CreatePartnerEventSourceResponseSchema = z.object({
  EventSourceArn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the partner event source.' }),
    )
    .exactOptional(),
})

export type CreatePartnerEventSourceResponse = z.infer<
  typeof CreatePartnerEventSourceResponseSchema
>

export const AccountIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const CreatePartnerEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the partner event source. This name must be unique and must be in the format <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code>. The Amazon Web Services account that wants to use this partner event source must create a partner event bus with a name that matches the name of the partner event source.',
      }),
  ),
  Account: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account ID that is permitted to create a matching partner event bus for this partner event source.',
      }),
  ),
})

export type CreatePartnerEventSourceRequest = z.infer<typeof CreatePartnerEventSourceRequestSchema>

export const DeactivateEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z.any().meta({ description: 'The name of the partner event source to deactivate.' }),
  ),
})

export type DeactivateEventSourceRequest = z.infer<typeof DeactivateEventSourceRequestSchema>

export const DeauthorizeConnectionResponseSchema = z.object({
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the connection that authorization was removed from.' }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the connection was last updated.' }),
    )
    .exactOptional(),
  LastAuthorizedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
    )
    .exactOptional(),
})

export type DeauthorizeConnectionResponse = z.infer<typeof DeauthorizeConnectionResponseSchema>

export const DeauthorizeConnectionRequestSchema = z.object({
  Name: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection to remove authorization from.' }),
  ),
})

export type DeauthorizeConnectionRequest = z.infer<typeof DeauthorizeConnectionRequestSchema>

export const DeleteApiDestinationResponseSchema = z.object({})

export type DeleteApiDestinationResponse = z.infer<typeof DeleteApiDestinationResponseSchema>

export const DeleteApiDestinationRequestSchema = z.object({
  Name: z.intersection(
    ApiDestinationNameSchema,
    z.any().meta({ description: 'The name of the destination to delete.' }),
  ),
})

export type DeleteApiDestinationRequest = z.infer<typeof DeleteApiDestinationRequestSchema>

export const DeleteArchiveResponseSchema = z.object({})

export type DeleteArchiveResponse = z.infer<typeof DeleteArchiveResponseSchema>

export const DeleteArchiveRequestSchema = z.object({
  ArchiveName: z.intersection(
    ArchiveNameSchema,
    z.any().meta({ description: 'The name of the archive to delete.' }),
  ),
})

export type DeleteArchiveRequest = z.infer<typeof DeleteArchiveRequestSchema>

export const DeleteConnectionResponseSchema = z.object({
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection that was deleted.' }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection before it was deleted.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A time stamp for the time that the connection was last modified before it was deleted.',
        }),
    )
    .exactOptional(),
  LastAuthorizedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'A time stamp for the time that the connection was last authorized before it wa deleted.',
        }),
    )
    .exactOptional(),
})

export type DeleteConnectionResponse = z.infer<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = z.object({
  Name: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection to delete.' }),
  ),
})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const DeleteEndpointResponseSchema = z.object({})

export type DeleteEndpointResponse = z.infer<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = z.object({
  Name: z.intersection(
    EndpointNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the endpoint you want to delete. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>..',
      }),
  ),
})

export type DeleteEndpointRequest = z.infer<typeof DeleteEndpointRequestSchema>

export const DeleteEventBusRequestSchema = z.object({
  Name: z.intersection(
    EventBusNameSchema,
    z.any().meta({ description: 'The name of the event bus to delete.' }),
  ),
})

export type DeleteEventBusRequest = z.infer<typeof DeleteEventBusRequestSchema>

export const DeletePartnerEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z.any().meta({ description: 'The name of the event source to delete.' }),
  ),
  Account: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services account ID of the Amazon Web Services customer that the event source was created for.',
      }),
  ),
})

export type DeletePartnerEventSourceRequest = z.infer<typeof DeletePartnerEventSourceRequestSchema>

export const RuleNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type RuleName = z.infer<typeof RuleNameSchema>

export const EventBusNameOrArnSchema = z
  .string()
  .regex(/(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\/\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(1600)

export type EventBusNameOrArn = z.infer<typeof EventBusNameOrArnSchema>

export const DeleteRuleRequestSchema = z.object({
  Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to delete the rule. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        }),
    )
    .exactOptional(),
})

export type DeleteRuleRequest = z.infer<typeof DeleteRuleRequestSchema>

export const ManagedRuleExceptionSchema = z.any()

export type ManagedRuleException = z.infer<typeof ManagedRuleExceptionSchema>

export const DescribeApiDestinationResponseSchema = z.object({
  ApiDestinationArn: z
    .intersection(
      ApiDestinationArnSchema,
      z.any().meta({ description: 'The ARN of the API destination retrieved.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ApiDestinationNameSchema,
      z.any().meta({ description: 'The name of the API destination retrieved.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ApiDestinationDescriptionSchema,
      z.any().meta({ description: 'The description for the API destination retrieved.' }),
    )
    .exactOptional(),
  ApiDestinationState: z
    .intersection(
      ApiDestinationStateSchema,
      z.any().meta({ description: 'The state of the API destination retrieved.' }),
    )
    .exactOptional(),
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the connection specified for the API destination retrieved.',
        }),
    )
    .exactOptional(),
  InvocationEndpoint: z
    .intersection(
      HttpsEndpointSchema,
      z.any().meta({ description: 'The URL to use to connect to the HTTP endpoint.' }),
    )
    .exactOptional(),
  HttpMethod: z
    .intersection(
      ApiDestinationHttpMethodSchema,
      z.any().meta({ description: 'The method to use to connect to the HTTP endpoint.' }),
    )
    .exactOptional(),
  InvocationRateLimitPerSecond: z
    .intersection(
      ApiDestinationInvocationRateLimitPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of invocations per second to specified for the API destination. Note that if you set the invocation rate maximum to a value lower the rate necessary to send all events received on to the destination HTTP endpoint, some events may not be delivered within the 24-hour retry window. If you plan to set the rate lower than the rate necessary to deliver all events, consider using a dead-letter queue to catch events that are not delivered within 24 hours.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the API destination was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp for the time that the API destination was last modified.',
        }),
    )
    .exactOptional(),
})

export type DescribeApiDestinationResponse = z.infer<typeof DescribeApiDestinationResponseSchema>

export const DescribeApiDestinationRequestSchema = z.object({
  Name: z.intersection(
    ApiDestinationNameSchema,
    z.any().meta({ description: 'The name of the API destination to retrieve.' }),
  ),
})

export type DescribeApiDestinationRequest = z.infer<typeof DescribeApiDestinationRequestSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DescribeArchiveResponseSchema = z.object({
  ArchiveArn: z
    .intersection(ArchiveArnSchema, z.any().meta({ description: 'The ARN of the archive.' }))
    .exactOptional(),
  ArchiveName: z
    .intersection(ArchiveNameSchema, z.any().meta({ description: 'The name of the archive.' }))
    .exactOptional(),
  EventSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the event source associated with the archive.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ArchiveDescriptionSchema,
      z.any().meta({ description: 'The description of the archive.' }),
    )
    .exactOptional(),
  EventPattern: z
    .intersection(
      EventPatternSchema,
      z.any().meta({ description: 'The event pattern used to filter events sent to the archive.' }),
    )
    .exactOptional(),
  State: z
    .intersection(ArchiveStateSchema, z.any().meta({ description: 'The state of the archive.' }))
    .exactOptional(),
  StateReason: z
    .intersection(
      ArchiveStateReasonSchema,
      z.any().meta({ description: 'The reason that the archive is in the state.' }),
    )
    .exactOptional(),
  RetentionDays: z
    .intersection(
      RetentionDaysSchema,
      z.any().meta({ description: 'The number of days to retain events for in the archive.' }),
    )
    .exactOptional(),
  SizeBytes: z
    .intersection(LongSchema, z.any().meta({ description: 'The size of the archive in bytes.' }))
    .exactOptional(),
  EventCount: z
    .intersection(LongSchema, z.any().meta({ description: 'The number of events in the archive.' }))
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the archive was created.' }),
    )
    .exactOptional(),
})

export type DescribeArchiveResponse = z.infer<typeof DescribeArchiveResponseSchema>

export const DescribeArchiveRequestSchema = z.object({
  ArchiveName: z.intersection(
    ArchiveNameSchema,
    z.any().meta({ description: 'The name of the archive to retrieve.' }),
  ),
})

export type DescribeArchiveRequest = z.infer<typeof DescribeArchiveRequestSchema>

export const ConnectionStateReasonSchema = z.string().regex(/.*/).max(512)

export type ConnectionStateReason = z.infer<typeof ConnectionStateReasonSchema>

export const SecretsManagerSecretArnSchema = z
  .string()
  .regex(
    /^arn:aws([a-z]|\-)*:secretsmanager:([a-z]|\d|\-)*:([0-9]{12})?:secret:[\/_+=\.@\-A-Za-z0-9]+$/,
  )
  .min(20)
  .max(2048)

export type SecretsManagerSecretArn = z.infer<typeof SecretsManagerSecretArnSchema>

export const ConnectionBasicAuthResponseParametersSchema = z
  .object({
    Username: z
      .intersection(
        AuthHeaderParametersSchema,
        z.any().meta({ description: 'The user name to use for Basic authorization.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the authorization parameters for the connection if Basic is specified as the authorization type.',
  })

export type ConnectionBasicAuthResponseParameters = z.infer<
  typeof ConnectionBasicAuthResponseParametersSchema
>

export const ConnectionOAuthClientResponseParametersSchema = z
  .object({
    ClientID: z
      .intersection(
        AuthHeaderParametersSchema,
        z
          .any()
          .meta({
            description: 'The client ID associated with the response to the connection request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the client response parameters for the connection when OAuth is specified as the authorization type.',
  })

export type ConnectionOAuthClientResponseParameters = z.infer<
  typeof ConnectionOAuthClientResponseParametersSchema
>

export const ConnectionOAuthResponseParametersSchema = z
  .object({
    ClientParameters: z
      .intersection(
        ConnectionOAuthClientResponseParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ConnectionOAuthClientResponseParameters</code> object that contains details about the client parameters returned when OAuth is specified as the authorization type.',
          }),
      )
      .exactOptional(),
    AuthorizationEndpoint: z
      .intersection(
        HttpsEndpointSchema,
        z.any().meta({ description: 'The URL to the HTTP endpoint that authorized the request.' }),
      )
      .exactOptional(),
    HttpMethod: z
      .intersection(
        ConnectionOAuthHttpMethodSchema,
        z.any().meta({ description: 'The method used to connect to the HTTP endpoint.' }),
      )
      .exactOptional(),
    OAuthHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description: 'The additional HTTP parameters used for the OAuth authorization request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the response parameters when OAuth is specified as the authorization type.',
  })

export type ConnectionOAuthResponseParameters = z.infer<
  typeof ConnectionOAuthResponseParametersSchema
>

export const ConnectionApiKeyAuthResponseParametersSchema = z
  .object({
    ApiKeyName: z
      .intersection(
        AuthHeaderParametersSchema,
        z
          .any()
          .meta({
            description:
              'The name of the header to use for the <code>APIKeyValue</code> used for authorization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the authorization parameters for the connection if API Key is specified as the authorization type.',
  })

export type ConnectionApiKeyAuthResponseParameters = z.infer<
  typeof ConnectionApiKeyAuthResponseParametersSchema
>

export const ConnectionAuthResponseParametersSchema = z
  .object({
    BasicAuthParameters: z
      .intersection(
        ConnectionBasicAuthResponseParametersSchema,
        z.any().meta({ description: 'The authorization parameters for Basic authorization.' }),
      )
      .exactOptional(),
    OAuthParameters: z
      .intersection(
        ConnectionOAuthResponseParametersSchema,
        z.any().meta({ description: 'The OAuth parameters to use for authorization.' }),
      )
      .exactOptional(),
    ApiKeyAuthParameters: z
      .intersection(
        ConnectionApiKeyAuthResponseParametersSchema,
        z.any().meta({ description: 'The API Key parameters to use for authorization.' }),
      )
      .exactOptional(),
    InvocationHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description:
              'Additional parameters for the connection that are passed through with every invocation to the HTTP endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the authorization parameters to use for the connection.' })

export type ConnectionAuthResponseParameters = z.infer<
  typeof ConnectionAuthResponseParametersSchema
>

export const DescribeConnectionResponseSchema = z.object({
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection retrieved.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      ConnectionNameSchema,
      z.any().meta({ description: 'The name of the connection retrieved.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      ConnectionDescriptionSchema,
      z.any().meta({ description: 'The description for the connection retrieved.' }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection retrieved.' }),
    )
    .exactOptional(),
  StateReason: z
    .intersection(
      ConnectionStateReasonSchema,
      z
        .any()
        .meta({
          description: 'The reason that the connection is in the current connection state.',
        }),
    )
    .exactOptional(),
  AuthorizationType: z
    .intersection(
      ConnectionAuthorizationTypeSchema,
      z.any().meta({ description: 'The type of authorization specified for the connection.' }),
    )
    .exactOptional(),
  SecretArn: z
    .intersection(
      SecretsManagerSecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the secret created from the authorization parameters specified for the connection.',
        }),
    )
    .exactOptional(),
  AuthParameters: z
    .intersection(
      ConnectionAuthResponseParametersSchema,
      z.any().meta({ description: 'The parameters to use for authorization for the connection.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the connection was last modified.' }),
    )
    .exactOptional(),
  LastAuthorizedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
    )
    .exactOptional(),
})

export type DescribeConnectionResponse = z.infer<typeof DescribeConnectionResponseSchema>

export const DescribeConnectionRequestSchema = z.object({
  Name: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection to retrieve.' }),
  ),
})

export type DescribeConnectionRequest = z.infer<typeof DescribeConnectionRequestSchema>

export const EndpointIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9\-]+[\.][A-Za-z0-9\-]+$/)
  .min(1)
  .max(50)

export type EndpointId = z.infer<typeof EndpointIdSchema>

export const EndpointUrlSchema = z
  .string()
  .regex(/^(https:\/\/)?[\.\-a-z0-9]+$/)
  .min(1)
  .max(256)

export type EndpointUrl = z.infer<typeof EndpointUrlSchema>

export const EndpointStateReasonSchema = z.string().regex(/.*/).min(1).max(512)

export type EndpointStateReason = z.infer<typeof EndpointStateReasonSchema>

export const DescribeEndpointResponseSchema = z.object({
  Name: z
    .intersection(
      EndpointNameSchema,
      z.any().meta({ description: 'The name of the endpoint you asked for information about.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      EndpointDescriptionSchema,
      z
        .any()
        .meta({ description: 'The description of the endpoint you asked for information about.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      EndpointArnSchema,
      z.any().meta({ description: 'The ARN of the endpoint you asked for information about.' }),
    )
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      RoutingConfigSchema,
      z
        .any()
        .meta({
          description: 'The routing configuration of the endpoint you asked for information about.',
        }),
    )
    .exactOptional(),
  ReplicationConfig: z
    .intersection(
      ReplicationConfigSchema,
      z
        .any()
        .meta({
          description:
            'Whether replication is enabled or disabled for the endpoint you asked for information about.',
        }),
    )
    .exactOptional(),
  EventBuses: z
    .intersection(
      EndpointEventBusListSchema,
      z
        .any()
        .meta({
          description:
            'The event buses being used by the endpoint you asked for information about.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the role used by the endpoint you asked for information about.',
        }),
    )
    .exactOptional(),
  EndpointId: z
    .intersection(
      EndpointIdSchema,
      z.any().meta({ description: 'The ID of the endpoint you asked for information about.' }),
    )
    .exactOptional(),
  EndpointUrl: z
    .intersection(
      EndpointUrlSchema,
      z.any().meta({ description: 'The URL of the endpoint you asked for information about.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EndpointStateSchema,
      z
        .any()
        .meta({
          description: 'The current state of the endpoint you asked for information about.',
        }),
    )
    .exactOptional(),
  StateReason: z
    .intersection(
      EndpointStateReasonSchema,
      z
        .any()
        .meta({
          description:
            'The reason the endpoint you asked for information about is in its current state.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time the endpoint you asked for information about was created.',
        }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The last time the endpoint you asked for information about was modified.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointResponse = z.infer<typeof DescribeEndpointResponseSchema>

export const HomeRegionSchema = z
  .string()
  .regex(/^[\-a-z0-9]+$/)
  .min(9)
  .max(20)

export type HomeRegion = z.infer<typeof HomeRegionSchema>

export const DescribeEndpointRequestSchema = z.object({
  Name: z.intersection(
    EndpointNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the endpoint you want to get information about. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      }),
  ),
  HomeRegion: z
    .intersection(
      HomeRegionSchema,
      z
        .any()
        .meta({
          description:
            'The primary Region of the endpoint you want to get information about. For example <code>"HomeRegion": "us-east-1"</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEndpointRequest = z.infer<typeof DescribeEndpointRequestSchema>

export const DescribeEventBusResponseSchema = z.object({
  Name: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The name of the event bus. Currently, this is always <code>default</code>.',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the account permitted to write events to the current account.',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The policy that enables the external account to send events to your account.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventBusResponse = z.infer<typeof DescribeEventBusResponseSchema>

export const DescribeEventBusRequestSchema = z.object({
  Name: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus to show details for. If you omit this, the default event bus is displayed.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventBusRequest = z.infer<typeof DescribeEventBusRequestSchema>

export const EventSourceStateSchema = z.enum(['PENDING', 'ACTIVE', 'DELETED'])

export type EventSourceState = z.infer<typeof EventSourceStateSchema>

export const DescribeEventSourceResponseSchema = z.object({
  Arn: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The ARN of the partner event source.' }),
    )
    .exactOptional(),
  CreatedBy: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the SaaS partner that created the event source.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time that the event source was created.' }),
    )
    .exactOptional(),
  ExpirationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the event source will expire if you do not create a matching event bus.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the partner event source.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EventSourceStateSchema,
      z
        .any()
        .meta({
          description:
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
        }),
    )
    .exactOptional(),
})

export type DescribeEventSourceResponse = z.infer<typeof DescribeEventSourceResponseSchema>

export const DescribeEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z
      .any()
      .meta({ description: 'The name of the partner event source to display the details of.' }),
  ),
})

export type DescribeEventSourceRequest = z.infer<typeof DescribeEventSourceRequestSchema>

export const DescribePartnerEventSourceResponseSchema = z.object({
  Arn: z
    .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event source.' }))
    .exactOptional(),
  Name: z
    .intersection(StringSchema, z.any().meta({ description: 'The name of the event source.' }))
    .exactOptional(),
})

export type DescribePartnerEventSourceResponse = z.infer<
  typeof DescribePartnerEventSourceResponseSchema
>

export const DescribePartnerEventSourceRequestSchema = z.object({
  Name: z.intersection(
    EventSourceNameSchema,
    z.any().meta({ description: 'The name of the event source to display.' }),
  ),
})

export type DescribePartnerEventSourceRequest = z.infer<
  typeof DescribePartnerEventSourceRequestSchema
>

export const ReplayDescriptionSchema = z.string().regex(/.*/).max(512)

export type ReplayDescription = z.infer<typeof ReplayDescriptionSchema>

export const ReplayDestinationFiltersSchema = z.array(ArnSchema)

export type ReplayDestinationFilters = z.infer<typeof ReplayDestinationFiltersSchema>

export const ReplayDestinationSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the event bus to replay event to. You can replay events only to the event bus specified to create the archive.',
        }),
    ),
    FilterArns: z
      .intersection(
        ReplayDestinationFiltersSchema,
        z.any().meta({ description: 'A list of ARNs for rules to replay events to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A <code>ReplayDestination</code> object that contains details about a replay.',
  })

export type ReplayDestination = z.infer<typeof ReplayDestinationSchema>

export const DescribeReplayResponseSchema = z.object({
  ReplayName: z
    .intersection(ReplayNameSchema, z.any().meta({ description: 'The name of the replay.' }))
    .exactOptional(),
  ReplayArn: z
    .intersection(ReplayArnSchema, z.any().meta({ description: 'The ARN of the replay.' }))
    .exactOptional(),
  Description: z
    .intersection(
      ReplayDescriptionSchema,
      z.any().meta({ description: 'The description of the replay.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      ReplayStateSchema,
      z.any().meta({ description: 'The current state of the replay.' }),
    )
    .exactOptional(),
  StateReason: z
    .intersection(
      ReplayStateReasonSchema,
      z.any().meta({ description: 'The reason that the replay is in the current state.' }),
    )
    .exactOptional(),
  EventSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the archive events were replayed from.' }),
    )
    .exactOptional(),
  Destination: z
    .intersection(
      ReplayDestinationSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ReplayDestination</code> object that contains details about the replay.',
        }),
    )
    .exactOptional(),
  EventStartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time stamp of the first event that was last replayed from the archive.',
        }),
    )
    .exactOptional(),
  EventEndTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time stamp for the last event that was replayed from the archive.',
        }),
    )
    .exactOptional(),
  EventLastReplayedTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that the event was last replayed.' }),
    )
    .exactOptional(),
  ReplayStartTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the replay started.' }),
    )
    .exactOptional(),
  ReplayEndTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the replay stopped.' }),
    )
    .exactOptional(),
})

export type DescribeReplayResponse = z.infer<typeof DescribeReplayResponseSchema>

export const DescribeReplayRequestSchema = z.object({
  ReplayName: z.intersection(
    ReplayNameSchema,
    z.any().meta({ description: 'The name of the replay to retrieve.' }),
  ),
})

export type DescribeReplayRequest = z.infer<typeof DescribeReplayRequestSchema>

export const RuleArnSchema = z.string().min(1).max(1600)

export type RuleArn = z.infer<typeof RuleArnSchema>

export const ScheduleExpressionSchema = z.string().max(256)

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const RuleStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type RuleState = z.infer<typeof RuleStateSchema>

export const RuleDescriptionSchema = z.string().max(512)

export type RuleDescription = z.infer<typeof RuleDescriptionSchema>

export const RoleArnSchema = z.string().min(1).max(1600)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ManagedBySchema = z.string().min(1).max(128)

export type ManagedBy = z.infer<typeof ManagedBySchema>

export const CreatedBySchema = z.string().min(1).max(128)

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DescribeRuleResponseSchema = z.object({
  Name: z
    .intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      RuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    )
    .exactOptional(),
  EventPattern: z
    .intersection(
      EventPatternSchema,
      z
        .any()
        .meta({
          description:
            'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        }),
    )
    .exactOptional(),
  ScheduleExpression: z
    .intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)".',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(
      RuleStateSchema,
      z.any().meta({ description: 'Specifies whether the rule is enabled or disabled.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      RuleDescriptionSchema,
      z.any().meta({ description: 'The description of the rule.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the IAM role associated with the rule.',
        }),
    )
    .exactOptional(),
  ManagedBy: z
    .intersection(
      ManagedBySchema,
      z
        .any()
        .meta({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, this field displays the principal name of the Amazon Web Services service that created the rule.',
        }),
    )
    .exactOptional(),
  EventBusName: z
    .intersection(
      EventBusNameSchema,
      z.any().meta({ description: 'The name of the event bus associated with the rule.' }),
    )
    .exactOptional(),
  CreatedBy: z
    .intersection(
      CreatedBySchema,
      z
        .any()
        .meta({
          description:
            'The account ID of the user that created the rule. If you use <code>PutRule</code> to put a rule on an event bus in another account, the other account is the owner of the rule, and the rule ARN includes the account ID for that account. However, the value for <code>CreatedBy</code> is the account ID as the account that created the rule in the other account.',
        }),
    )
    .exactOptional(),
})

export type DescribeRuleResponse = z.infer<typeof DescribeRuleResponseSchema>

export const DescribeRuleRequestSchema = z.object({
  Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
})

export type DescribeRuleRequest = z.infer<typeof DescribeRuleRequestSchema>

export const DisableRuleRequestSchema = z.object({
  Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
})

export type DisableRuleRequest = z.infer<typeof DisableRuleRequestSchema>

export const EnableRuleRequestSchema = z.object({
  Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
})

export type EnableRuleRequest = z.infer<typeof EnableRuleRequestSchema>

export const ApiDestinationSchema = z
  .object({
    ApiDestinationArn: z
      .intersection(
        ApiDestinationArnSchema,
        z.any().meta({ description: 'The ARN of the API destination.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ApiDestinationNameSchema,
        z.any().meta({ description: 'The name of the API destination.' }),
      )
      .exactOptional(),
    ApiDestinationState: z
      .intersection(
        ApiDestinationStateSchema,
        z.any().meta({ description: 'The state of the API destination.' }),
      )
      .exactOptional(),
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the connection specified for the API destination.' }),
      )
      .exactOptional(),
    InvocationEndpoint: z
      .intersection(
        HttpsEndpointSchema,
        z.any().meta({ description: 'The URL to the endpoint for the API destination.' }),
      )
      .exactOptional(),
    HttpMethod: z
      .intersection(
        ApiDestinationHttpMethodSchema,
        z.any().meta({ description: 'The method to use to connect to the HTTP endpoint.' }),
      )
      .exactOptional(),
    InvocationRateLimitPerSecond: z
      .intersection(
        ApiDestinationInvocationRateLimitPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of invocations per second to send to the HTTP endpoint.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A time stamp for the time that the API destination was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A time stamp for the time that the API destination was last modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains details about an API destination.' })

export type ApiDestination = z.infer<typeof ApiDestinationSchema>

export const ApiDestinationResponseListSchema = z.array(ApiDestinationSchema)

export type ApiDestinationResponseList = z.infer<typeof ApiDestinationResponseListSchema>

export const NextTokenSchema = z.string().min(1).max(2048)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApiDestinationsResponseSchema = z.object({
  ApiDestinations: z
    .intersection(
      ApiDestinationResponseListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>ApiDestination</code> objects that include information about an API destination.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent request to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListApiDestinationsResponse = z.infer<typeof ListApiDestinationsResponseSchema>

export const LimitMax100Schema = z.int().min(1).max(100)

export type LimitMax100 = z.infer<typeof LimitMax100Schema>

export const ListApiDestinationsRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      ApiDestinationNameSchema,
      z
        .any()
        .meta({
          description:
            'A name prefix to filter results returned. Only API destinations with a name that starts with the prefix are returned.',
        }),
    )
    .exactOptional(),
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection specified for the API destination.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z
        .any()
        .meta({
          description: 'The maximum number of API destinations to include in the response.',
        }),
    )
    .exactOptional(),
})

export type ListApiDestinationsRequest = z.infer<typeof ListApiDestinationsRequestSchema>

export const ArchiveSchema = z
  .object({
    ArchiveName: z
      .intersection(ArchiveNameSchema, z.any().meta({ description: 'The name of the archive.' }))
      .exactOptional(),
    EventSourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the event bus associated with the archive. Only events from this event bus are sent to the archive.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ArchiveStateSchema,
        z.any().meta({ description: 'The current state of the archive.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        ArchiveStateReasonSchema,
        z
          .any()
          .meta({
            description: 'A description for the reason that the archive is in the current state.',
          }),
      )
      .exactOptional(),
    RetentionDays: z
      .intersection(
        RetentionDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days to retain events in the archive before they are deleted.',
          }),
      )
      .exactOptional(),
    SizeBytes: z
      .intersection(LongSchema, z.any().meta({ description: 'The size of the archive, in bytes.' }))
      .exactOptional(),
    EventCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of events in the archive.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp for the time that the archive was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An <code>Archive</code> object that contains details about an archive.' })

export type Archive = z.infer<typeof ArchiveSchema>

export const ArchiveResponseListSchema = z.array(ArchiveSchema)

export type ArchiveResponseList = z.infer<typeof ArchiveResponseListSchema>

export const ListArchivesResponseSchema = z.object({
  Archives: z
    .intersection(
      ArchiveResponseListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Archive</code> objects that include details about an archive.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListArchivesResponse = z.infer<typeof ListArchivesResponseSchema>

export const ListArchivesRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      ArchiveNameSchema,
      z
        .any()
        .meta({
          description:
            'A name prefix to filter the archives returned. Only archives with name that match the prefix are returned.',
        }),
    )
    .exactOptional(),
  EventSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the event source associated with the archive.' }),
    )
    .exactOptional(),
  State: z
    .intersection(ArchiveStateSchema, z.any().meta({ description: 'The state of the archive.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListArchivesRequest = z.infer<typeof ListArchivesRequestSchema>

export const ConnectionSchema = z
  .object({
    ConnectionArn: z
      .intersection(
        ConnectionArnSchema,
        z.any().meta({ description: 'The ARN of the connection.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ConnectionNameSchema,
        z.any().meta({ description: 'The name of the connection.' }),
      )
      .exactOptional(),
    ConnectionState: z
      .intersection(
        ConnectionStateSchema,
        z.any().meta({ description: 'The state of the connection.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        ConnectionStateReasonSchema,
        z.any().meta({ description: 'The reason that the connection is in the connection state.' }),
      )
      .exactOptional(),
    AuthorizationType: z
      .intersection(
        ConnectionAuthorizationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The authorization type specified for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A time stamp for the time that the connection was last modified.',
          }),
      )
      .exactOptional(),
    LastAuthorizedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A time stamp for the time that the connection was last authorized.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a connection.' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionResponseListSchema = z.array(ConnectionSchema)

export type ConnectionResponseList = z.infer<typeof ConnectionResponseListSchema>

export const ListConnectionsResponseSchema = z.object({
  Connections: z
    .intersection(
      ConnectionResponseListSchema,
      z
        .any()
        .meta({
          description:
            'An array of connections objects that include details about the connections.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent request to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListConnectionsResponse = z.infer<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      ConnectionNameSchema,
      z
        .any()
        .meta({
          description:
            'A name prefix to filter results returned. Only connections with a name that starts with the prefix are returned.',
        }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of connections to return.' }),
    )
    .exactOptional(),
})

export type ListConnectionsRequest = z.infer<typeof ListConnectionsRequestSchema>

export const EndpointSchema = z
  .object({
    Name: z
      .intersection(EndpointNameSchema, z.any().meta({ description: 'The name of the endpoint.' }))
      .exactOptional(),
    Description: z
      .intersection(
        EndpointDescriptionSchema,
        z.any().meta({ description: 'A description for the endpoint.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(EndpointArnSchema, z.any().meta({ description: 'The ARN of the endpoint.' }))
      .exactOptional(),
    RoutingConfig: z
      .intersection(
        RoutingConfigSchema,
        z.any().meta({ description: 'The routing configuration of the endpoint.' }),
      )
      .exactOptional(),
    ReplicationConfig: z
      .intersection(
        ReplicationConfigSchema,
        z
          .any()
          .meta({
            description:
              "Whether event replication was enabled or disabled for this endpoint. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
          }),
      )
      .exactOptional(),
    EventBuses: z
      .intersection(
        EndpointEventBusListSchema,
        z.any().meta({ description: 'The event buses being used by the endpoint.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the role used by event replication for the endpoint.' }),
      )
      .exactOptional(),
    EndpointId: z
      .intersection(
        EndpointIdSchema,
        z
          .any()
          .meta({
            description:
              'The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.',
          }),
      )
      .exactOptional(),
    EndpointUrl: z
      .intersection(EndpointUrlSchema, z.any().meta({ description: 'The URL of the endpoint.' }))
      .exactOptional(),
    State: z
      .intersection(
        EndpointStateSchema,
        z.any().meta({ description: 'The current state of the endpoint.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        EndpointStateReasonSchema,
        z.any().meta({ description: 'The reason the endpoint is in its current state.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the endpoint was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the endpoint was modified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A global endpoint used to improve your application\'s availability by making it regional-fault tolerant. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const EndpointListSchema = z.array(EndpointSchema)

export type EndpointList = z.infer<typeof EndpointListSchema>

export const ListEndpointsResponseSchema = z.object({
  Endpoints: z
    .intersection(
      EndpointListSchema,
      z.any().meta({ description: 'The endpoints returned by the call.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        }),
    )
    .exactOptional(),
})

export type ListEndpointsResponse = z.infer<typeof ListEndpointsResponseSchema>

export const ListEndpointsRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      EndpointNameSchema,
      z
        .any()
        .meta({
          description:
            'A value that will return a subset of the endpoints associated with this account. For example, <code>"NamePrefix": "ABC"</code> will return all endpoints with "ABC" in the name.',
        }),
    )
    .exactOptional(),
  HomeRegion: z
    .intersection(
      HomeRegionSchema,
      z
        .any()
        .meta({
          description:
            'The primary Region of the endpoints associated with this account. For example <code>"HomeRegion": "us-east-1"</code>.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of results returned by the call.' }),
    )
    .exactOptional(),
})

export type ListEndpointsRequest = z.infer<typeof ListEndpointsRequestSchema>

export const EventBusSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the event bus.' }))
      .exactOptional(),
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event bus.' }))
      .exactOptional(),
    Policy: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The permissions policy of the event bus, describing which other Amazon Web Services accounts can write events to this event bus.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An event bus receives events from a source, uses rules to evaluate them, applies any configured input transformation, and routes them to the appropriate target(s). Your account's default event bus receives events from Amazon Web Services services. A custom event bus can receive events from your custom applications and services. A partner event bus receives events from an event source created by an SaaS partner. These events come from the partners services or applications.",
  })

export type EventBus = z.infer<typeof EventBusSchema>

export const EventBusListSchema = z.array(EventBusSchema)

export type EventBusList = z.infer<typeof EventBusListSchema>

export const ListEventBusesResponseSchema = z.object({
  EventBuses: z
    .intersection(EventBusListSchema, z.any().meta({ description: 'This list of event buses.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventBusesResponse = z.infer<typeof ListEventBusesResponseSchema>

export const ListEventBusesRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      EventBusNameSchema,
      z
        .any()
        .meta({
          description:
            'Specifying this limits the results to only those event buses with names that start with the specified prefix.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z
        .any()
        .meta({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventBusesRequest = z.infer<typeof ListEventBusesRequestSchema>

export const EventSourceSchema = z
  .object({
    Arn: z
      .intersection(StringSchema, z.any().meta({ description: 'The ARN of the event source.' }))
      .exactOptional(),
    CreatedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the partner that created the event source.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the event source was created.' }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the event source.' }))
      .exactOptional(),
    State: z
      .intersection(
        EventSourceStateSchema,
        z
          .any()
          .meta({
            description:
              "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  })

export type EventSource = z.infer<typeof EventSourceSchema>

export const EventSourceListSchema = z.array(EventSourceSchema)

export type EventSourceList = z.infer<typeof EventSourceListSchema>

export const ListEventSourcesResponseSchema = z.object({
  EventSources: z
    .intersection(
      EventSourceListSchema,
      z.any().meta({ description: 'The list of event sources.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventSourcesResponse = z.infer<typeof ListEventSourcesResponseSchema>

export const EventSourceNamePrefixSchema = z
  .string()
  .regex(/[\/\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(256)

export type EventSourceNamePrefix = z.infer<typeof EventSourceNamePrefixSchema>

export const ListEventSourcesRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      EventSourceNamePrefixSchema,
      z
        .any()
        .meta({
          description:
            'Specifying this limits the results to only those partner event sources with names that start with the specified prefix.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z
        .any()
        .meta({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListEventSourcesRequest = z.infer<typeof ListEventSourcesRequestSchema>

export const PartnerEventSourceAccountSchema = z
  .object({
    Account: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account ID that the partner event source was offered to.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the event source was created.' }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EventSourceStateSchema,
        z
          .any()
          .meta({
            description:
              "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Amazon Web Services account that a partner event source has been offered to.',
  })

export type PartnerEventSourceAccount = z.infer<typeof PartnerEventSourceAccountSchema>

export const PartnerEventSourceAccountListSchema = z.array(PartnerEventSourceAccountSchema)

export type PartnerEventSourceAccountList = z.infer<typeof PartnerEventSourceAccountListSchema>

export const ListPartnerEventSourceAccountsResponseSchema = z.object({
  PartnerEventSourceAccounts: z
    .intersection(
      PartnerEventSourceAccountListSchema,
      z.any().meta({ description: 'The list of partner event sources returned by the operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListPartnerEventSourceAccountsResponse = z.infer<
  typeof ListPartnerEventSourceAccountsResponseSchema
>

export const ListPartnerEventSourceAccountsRequestSchema = z.object({
  EventSourceName: z.intersection(
    EventSourceNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the partner event source to display account information about.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z
        .any()
        .meta({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListPartnerEventSourceAccountsRequest = z.infer<
  typeof ListPartnerEventSourceAccountsRequestSchema
>

export const PartnerEventSourceSchema = z
  .object({
    Arn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ARN of the partner event source.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the partner event source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  })

export type PartnerEventSource = z.infer<typeof PartnerEventSourceSchema>

export const PartnerEventSourceListSchema = z.array(PartnerEventSourceSchema)

export type PartnerEventSourceList = z.infer<typeof PartnerEventSourceListSchema>

export const ListPartnerEventSourcesResponseSchema = z.object({
  PartnerEventSources: z
    .intersection(
      PartnerEventSourceListSchema,
      z.any().meta({ description: 'The list of partner event sources returned by the operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListPartnerEventSourcesResponse = z.infer<typeof ListPartnerEventSourcesResponseSchema>

export const PartnerEventSourceNamePrefixSchema = z
  .string()
  .regex(/aws\.partner\/[\.\-_A-Za-z0-9]+\/[\/\.\-_A-Za-z0-9]*/)
  .min(1)
  .max(256)

export type PartnerEventSourceNamePrefix = z.infer<typeof PartnerEventSourceNamePrefixSchema>

export const ListPartnerEventSourcesRequestSchema = z.object({
  NamePrefix: z.intersection(
    PartnerEventSourceNamePrefixSchema,
    z
      .any()
      .meta({
        description:
          'If you specify this, the results are limited to only those partner event sources that start with the string you specify.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z
        .any()
        .meta({
          description:
            'pecifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListPartnerEventSourcesRequest = z.infer<typeof ListPartnerEventSourcesRequestSchema>

export const ReplaySchema = z
  .object({
    ReplayName: z
      .intersection(ReplayNameSchema, z.any().meta({ description: 'The name of the replay.' }))
      .exactOptional(),
    EventSourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the archive to replay event from.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ReplayStateSchema,
        z.any().meta({ description: 'The current state of the replay.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        ReplayStateReasonSchema,
        z.any().meta({ description: 'A description of why the replay is in the current state.' }),
      )
      .exactOptional(),
    EventStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp for the time to start replaying events. This is determined by the time in the event as described in <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html#eventbridge-Type-PutEventsRequestEntry-Time">Time</a>.',
          }),
      )
      .exactOptional(),
    EventEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp for the time to start replaying events. Any event with a creation time prior to the <code>EventEndTime</code> specified is replayed.',
          }),
      )
      .exactOptional(),
    EventLastReplayedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'A time stamp for the time that the last event was replayed.' }),
      )
      .exactOptional(),
    ReplayStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A time stamp for the time that the replay started.' }),
      )
      .exactOptional(),
    ReplayEndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A time stamp for the time that the replay completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A <code>Replay</code> object that contains details about a replay.' })

export type Replay = z.infer<typeof ReplaySchema>

export const ReplayListSchema = z.array(ReplaySchema)

export type ReplayList = z.infer<typeof ReplayListSchema>

export const ListReplaysResponseSchema = z.object({
  Replays: z
    .intersection(
      ReplayListSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Replay</code> objects that contain information about the replay.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListReplaysResponse = z.infer<typeof ListReplaysResponseSchema>

export const ListReplaysRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      ReplayNameSchema,
      z
        .any()
        .meta({
          description:
            'A name prefix to filter the replays returned. Only replays with name that match the prefix are returned.',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(ReplayStateSchema, z.any().meta({ description: 'The state of the replay.' }))
    .exactOptional(),
  EventSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the archive from which the events are replayed.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of replays to retrieve.' }),
    )
    .exactOptional(),
})

export type ListReplaysRequest = z.infer<typeof ListReplaysRequestSchema>

export const RuleNameListSchema = z.array(RuleNameSchema)

export type RuleNameList = z.infer<typeof RuleNameListSchema>

export const ListRuleNamesByTargetResponseSchema = z.object({
  RuleNames: z
    .intersection(
      RuleNameListSchema,
      z.any().meta({ description: 'The names of the rules that can invoke the given target.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
    )
    .exactOptional(),
})

export type ListRuleNamesByTargetResponse = z.infer<typeof ListRuleNamesByTargetResponseSchema>

export const TargetArnSchema = z.string().min(1).max(1600)

export type TargetArn = z.infer<typeof TargetArnSchema>

export const ListRuleNamesByTargetRequestSchema = z.object({
  TargetArn: z.intersection(
    TargetArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target resource.' }),
  ),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus to list rules for. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListRuleNamesByTargetRequest = z.infer<typeof ListRuleNamesByTargetRequestSchema>

export const RuleSchema = z
  .object({
    Name: z
      .intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        RuleArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      )
      .exactOptional(),
    EventPattern: z
      .intersection(
        EventPatternSchema,
        z
          .any()
          .meta({
            description:
              'The event pattern of the rule. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(RuleStateSchema, z.any().meta({ description: 'The state of the rule.' }))
      .exactOptional(),
    Description: z
      .intersection(
        RuleDescriptionSchema,
        z.any().meta({ description: 'The description of the rule.' }),
      )
      .exactOptional(),
    ScheduleExpression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html">Creating an Amazon EventBridge rule that runs on a schedule</a>.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the role that is used for target invocation.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
          }),
      )
      .exactOptional(),
    ManagedBy: z
      .intersection(
        ManagedBySchema,
        z
          .any()
          .meta({
            description:
              'If the rule was created on behalf of your account by an Amazon Web Services service, this field displays the principal name of the service that created the rule.',
          }),
      )
      .exactOptional(),
    EventBusName: z
      .intersection(
        EventBusNameSchema,
        z
          .any()
          .meta({
            description:
              'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a rule in Amazon EventBridge.' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleResponseListSchema = z.array(RuleSchema)

export type RuleResponseList = z.infer<typeof RuleResponseListSchema>

export const ListRulesResponseSchema = z.object({
  Rules: z
    .intersection(
      RuleResponseListSchema,
      z.any().meta({ description: 'The rules that match the specified criteria.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
    )
    .exactOptional(),
})

export type ListRulesResponse = z.infer<typeof ListRulesResponseSchema>

export const ListRulesRequestSchema = z.object({
  NamePrefix: z
    .intersection(
      RuleNameSchema,
      z.any().meta({ description: 'The prefix matching the rule name.' }),
    )
    .exactOptional(),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus to list the rules for. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListRulesRequest = z.infer<typeof ListRulesRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'The list of tag keys and values associated with the resource you specified',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the EventBridge resource for which you want to view tags.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TargetIdSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetInputSchema = z.string().max(8192)

export type TargetInput = z.infer<typeof TargetInputSchema>

export const TargetInputPathSchema = z.string().max(256)

export type TargetInputPath = z.infer<typeof TargetInputPathSchema>

export const TransformerPathsSchema = z.record(z.string(), TargetInputPathSchema)

export type TransformerPaths = z.infer<typeof TransformerPathsSchema>

export const TransformerInputSchema = z.string().min(1).max(8192)

export type TransformerInput = z.infer<typeof TransformerInputSchema>

export const InputTransformerSchema = z
  .object({
    InputPathsMap: z
      .intersection(
        TransformerPathsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Map of JSON paths to be extracted from the event. You can then insert these in the template in <code>InputTemplate</code> to produce the output you want to be sent to the target.</p> <p> <code>InputPathsMap</code> is an array key-value pairs, where each value is a valid JSON path. You can have as many as 100 key-value pairs. You must use JSON dot notation, not bracket notation.</p> <p>The keys cannot start with "Amazon Web Services." </p>',
          }),
      )
      .exactOptional(),
    InputTemplate: z.intersection(
      TransformerInputSchema,
      z
        .any()
        .meta({
          description:
            '<p>Input template where you specify placeholders that will be filled with the values of the keys from <code>InputPathsMap</code> to customize the data sent to the target. Enclose each <code>InputPathsMaps</code> value in brackets: &lt;<i>value</i>&gt; </p> <p>If <code>InputTemplate</code> is a JSON object (surrounded by curly braces), the following restrictions apply:</p> <ul> <li> <p>The placeholder cannot be used as an object key.</p> </li> </ul> <p>The following example shows the syntax for using <code>InputPathsMap</code> and <code>InputTemplate</code>.</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state &lt;status&gt;"</code> </p> <p> <code>}</code> </p> <p>To have the <code>InputTemplate</code> include quote marks within a JSON string, escape each quote marks with a slash, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""</code> </p> <p> <code>}</code> </p> <p>The <code>InputTemplate</code> can also be valid JSON with varibles in quotes or out, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": \'{"myInstance": &lt;instance&gt;,"myStatus": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""}\'</code> </p> <p> <code>}</code> </p>',
        }),
    ),
  })
  .meta({
    description:
      'Contains the parameters needed for you to provide custom input to a target based on one or more pieces of data extracted from the event.',
  })

export type InputTransformer = z.infer<typeof InputTransformerSchema>

export const TargetPartitionKeyPathSchema = z.string().max(256)

export type TargetPartitionKeyPath = z.infer<typeof TargetPartitionKeyPathSchema>

export const KinesisParametersSchema = z
  .object({
    PartitionKeyPath: z.intersection(
      TargetPartitionKeyPathSchema,
      z
        .any()
        .meta({
          description:
            'The JSON path to be extracted from the event and used as the partition key. For more information, see <a href="https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html#partition-key">Amazon Kinesis Streams Key Concepts</a> in the <i>Amazon Kinesis Streams Developer Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'This object enables you to specify a JSON path to extract from the event and use as the partition key for the Amazon Kinesis data stream, so that you can control the shard to which the event goes. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
  })

export type KinesisParameters = z.infer<typeof KinesisParametersSchema>

export const RunCommandTargetKeySchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .min(1)
  .max(128)

export type RunCommandTargetKey = z.infer<typeof RunCommandTargetKeySchema>

export const RunCommandTargetValueSchema = z.string().min(1).max(256)

export type RunCommandTargetValue = z.infer<typeof RunCommandTargetValueSchema>

export const RunCommandTargetValuesSchema = z.array(RunCommandTargetValueSchema).min(1).max(50)

export type RunCommandTargetValues = z.infer<typeof RunCommandTargetValuesSchema>

export const RunCommandTargetSchema = z
  .object({
    Key: z.intersection(
      RunCommandTargetKeySchema,
      z
        .any()
        .meta({
          description:
            'Can be either <code>tag:</code> <i>tag-key</i> or <code>InstanceIds</code>.',
        }),
    ),
    Values: z.intersection(
      RunCommandTargetValuesSchema,
      z
        .any()
        .meta({
          description:
            'If <code>Key</code> is <code>tag:</code> <i>tag-key</i>, <code>Values</code> is a list of tag values. If <code>Key</code> is <code>InstanceIds</code>, <code>Values</code> is a list of Amazon EC2 instance IDs.',
        }),
    ),
  })
  .meta({
    description:
      'Information about the EC2 instances that are to be sent the command, specified as key-value pairs. Each <code>RunCommandTarget</code> block can include only one key, but this key may specify multiple values.',
  })

export type RunCommandTarget = z.infer<typeof RunCommandTargetSchema>

export const RunCommandTargetsSchema = z.array(RunCommandTargetSchema).min(1).max(5)

export type RunCommandTargets = z.infer<typeof RunCommandTargetsSchema>

export const RunCommandParametersSchema = z
  .object({
    RunCommandTargets: z.intersection(
      RunCommandTargetsSchema,
      z
        .any()
        .meta({
          description:
            'Currently, we support including only one RunCommandTarget block, which specifies either an array of InstanceIds or a tag.',
        }),
    ),
  })
  .meta({
    description:
      'This parameter contains the criteria (either InstanceIds or a tag) used to specify which EC2 instances are to be sent the command. ',
  })

export type RunCommandParameters = z.infer<typeof RunCommandParametersSchema>

export const LimitMin1Schema = z.int().min(1)

export type LimitMin1 = z.infer<typeof LimitMin1Schema>

export const LaunchTypeSchema = z.enum(['EC2', 'FARGATE', 'EXTERNAL'])

export type LaunchType = z.infer<typeof LaunchTypeSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const AssignPublicIpSchema = z.enum(['ENABLED', 'DISABLED'])

export type AssignPublicIp = z.infer<typeof AssignPublicIpSchema>

export const AwsVpcConfigurationSchema = z
  .object({
    Subnets: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the subnets associated with the task. These subnets must all be in the same VPC. You can specify as many as 16 subnets.',
        }),
    ),
    SecurityGroups: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the security groups associated with the task. These security groups must all be in the same VPC. You can specify as many as five security groups. If you do not specify a security group, the default security group for the VPC is used.',
          }),
      )
      .exactOptional(),
    AssignPublicIp: z
      .intersection(
        AssignPublicIpSchema,
        z
          .any()
          .meta({
            description:
              "Specifies whether the task's elastic network interface receives a public IP address. You can specify <code>ENABLED</code> only when <code>LaunchType</code> in <code>EcsParameters</code> is set to <code>FARGATE</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
  })

export type AwsVpcConfiguration = z.infer<typeof AwsVpcConfigurationSchema>

export const NetworkConfigurationSchema = z
  .object({
    awsvpcConfiguration: z
      .intersection(
        AwsVpcConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Use this structure to specify the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'This structure specifies the network configuration for an ECS task.' })

export type NetworkConfiguration = z.infer<typeof NetworkConfigurationSchema>

export const CapacityProviderSchema = z.string().min(1).max(255)

export type CapacityProvider = z.infer<typeof CapacityProviderSchema>

export const CapacityProviderStrategyItemWeightSchema = z.int().min(0).max(1000)

export type CapacityProviderStrategyItemWeight = z.infer<
  typeof CapacityProviderStrategyItemWeightSchema
>

export const CapacityProviderStrategyItemBaseSchema = z.int().min(0).max(100000)

export type CapacityProviderStrategyItemBase = z.infer<
  typeof CapacityProviderStrategyItemBaseSchema
>

export const CapacityProviderStrategyItemSchema = z
  .object({
    capacityProvider: z.intersection(
      CapacityProviderSchema,
      z.any().meta({ description: 'The short name of the capacity provider.' }),
    ),
    weight: z
      .intersection(
        CapacityProviderStrategyItemWeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The weight value is taken into consideration after the base value, if defined, is satisfied.',
          }),
      )
      .exactOptional(),
    base: z
      .intersection(
        CapacityProviderStrategyItemBaseSchema,
        z
          .any()
          .meta({
            description:
              'The base value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a base defined. If no value is specified, the default value of 0 is used. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of a capacity provider strategy. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html">CapacityProviderStrategyItem</a> in the Amazon ECS API Reference.',
  })

export type CapacityProviderStrategyItem = z.infer<typeof CapacityProviderStrategyItemSchema>

export const CapacityProviderStrategySchema = z.array(CapacityProviderStrategyItemSchema).max(6)

export type CapacityProviderStrategy = z.infer<typeof CapacityProviderStrategySchema>

export const PlacementConstraintTypeSchema = z.enum(['distinctInstance', 'memberOf'])

export type PlacementConstraintType = z.infer<typeof PlacementConstraintTypeSchema>

export const PlacementConstraintExpressionSchema = z.string().max(2000)

export type PlacementConstraintExpression = z.infer<typeof PlacementConstraintExpressionSchema>

export const PlacementConstraintSchema = z
  .object({
    type: z
      .intersection(
        PlacementConstraintTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of constraint. Use distinctInstance to ensure that each task in a particular group is running on a different container instance. Use memberOf to restrict the selection to a group of valid candidates. ',
          }),
      )
      .exactOptional(),
    expression: z
      .intersection(
        PlacementConstraintExpressionSchema,
        z
          .any()
          .meta({
            description:
              'A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is <code>distinctInstance</code>. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the Amazon Elastic Container Service Developer Guide. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object representing a constraint on task placement. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task Placement Constraints</a> in the Amazon Elastic Container Service Developer Guide.',
  })

export type PlacementConstraint = z.infer<typeof PlacementConstraintSchema>

export const PlacementConstraintsSchema = z.array(PlacementConstraintSchema).max(10)

export type PlacementConstraints = z.infer<typeof PlacementConstraintsSchema>

export const PlacementStrategyTypeSchema = z.enum(['random', 'spread', 'binpack'])

export type PlacementStrategyType = z.infer<typeof PlacementStrategyTypeSchema>

export const PlacementStrategyFieldSchema = z.string().max(255)

export type PlacementStrategyField = z.infer<typeof PlacementStrategyFieldSchema>

export const PlacementStrategySchema = z
  .object({
    type: z
      .intersection(
        PlacementStrategyTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of placement strategy. The random placement strategy randomly places tasks on available candidates. The spread placement strategy spreads placement across available candidates evenly based on the field parameter. The binpack strategy places tasks on available candidates that have the least available amount of the resource that is specified with the field parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory (but still enough to run the task). ',
          }),
      )
      .exactOptional(),
    field: z
      .intersection(
        PlacementStrategyFieldSchema,
        z
          .any()
          .meta({
            description:
              'The field to apply the placement strategy against. For the spread placement strategy, valid values are instanceId (or host, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as attribute:ecs.availability-zone. For the binpack placement strategy, valid values are cpu and memory. For the random placement strategy, this field is not used. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The task placement strategy for a task or service. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task Placement Strategies</a> in the Amazon Elastic Container Service Service Developer Guide.',
  })

export type PlacementStrategy = z.infer<typeof PlacementStrategySchema>

export const PlacementStrategiesSchema = z.array(PlacementStrategySchema).max(5)

export type PlacementStrategies = z.infer<typeof PlacementStrategiesSchema>

export const PropagateTagsSchema = z.literal('TASK_DEFINITION')

export type PropagateTags = z.infer<typeof PropagateTagsSchema>

export const ReferenceIdSchema = z.string().max(1024)

export type ReferenceId = z.infer<typeof ReferenceIdSchema>

export const EcsParametersSchema = z
  .object({
    TaskDefinitionArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the task definition to use if the event target is an Amazon ECS task. ',
        }),
    ),
    TaskCount: z
      .intersection(
        LimitMin1Schema,
        z
          .any()
          .meta({
            description:
              'The number of tasks to create based on <code>TaskDefinition</code>. The default is 1.',
          }),
      )
      .exactOptional(),
    LaunchType: z
      .intersection(
        LaunchTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the launch type on which your task is running. The launch type that you specify here must match one of the launch type (compatibilities) of the target task. The <code>FARGATE</code> value is supported only in the Regions where Fargate with Amazon ECS is supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS-Fargate.html">Fargate on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    NetworkConfiguration: z
      .intersection(
        NetworkConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this structure if the Amazon ECS task uses the <code>awsvpc</code> network mode. This structure specifies the VPC subnets and security groups associated with the task, and whether a public IP address is to be used. This structure is required if <code>LaunchType</code> is <code>FARGATE</code> because the <code>awsvpc</code> mode is required for Fargate tasks.</p> <p>If you specify <code>NetworkConfiguration</code> when the target ECS task does not use the <code>awsvpc</code> network mode, the task fails.</p>',
          }),
      )
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as <code>1.1.0</code>.</p> <p>This structure is used only if <code>LaunchType</code> is <code>FARGATE</code>. For more information about valid platform versions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Group: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an ECS task group for the task. The maximum length is 255 characters.',
          }),
      )
      .exactOptional(),
    CapacityProviderStrategy: z
      .intersection(
        CapacityProviderStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or launchType is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used. </p>',
          }),
      )
      .exactOptional(),
    EnableECSManagedTags: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to enable Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the Amazon Elastic Container Service Developer Guide. ',
          }),
      )
      .exactOptional(),
    EnableExecuteCommand: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.',
          }),
      )
      .exactOptional(),
    PlacementConstraints: z
      .intersection(
        PlacementConstraintsSchema,
        z
          .any()
          .meta({
            description:
              'An array of placement constraint objects to use for the task. You can specify up to 10 constraints per task (including constraints in the task definition and those specified at runtime).',
          }),
      )
      .exactOptional(),
    PlacementStrategy: z
      .intersection(
        PlacementStrategiesSchema,
        z
          .any()
          .meta({
            description:
              'The placement strategy objects to use for the task. You can specify a maximum of five strategy rules per task. ',
          }),
      )
      .exactOptional(),
    PropagateTags: z
      .intersection(
        PropagateTagsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags are not propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the TagResource API action. ',
          }),
      )
      .exactOptional(),
    ReferenceId: z
      .intersection(
        ReferenceIdSchema,
        z.any().meta({ description: 'The reference ID to use for the task.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html#ECS-RunTask-request-tags">RunTask</a> in the Amazon ECS API Reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The custom parameters to be used when the target is an Amazon ECS task.' })

export type EcsParameters = z.infer<typeof EcsParametersSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BatchArrayPropertiesSchema = z
  .object({
    Size: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of the array, if this is an array batch job. Valid values are integers between 2 and 10,000.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
  })

export type BatchArrayProperties = z.infer<typeof BatchArrayPropertiesSchema>

export const BatchRetryStrategySchema = z
  .object({
    Attempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of times to attempt to retry, if the job fails. Valid values are 1–10.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The retry strategy to use for failed jobs, if the target is an Batch job. If you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
  })

export type BatchRetryStrategy = z.infer<typeof BatchRetryStrategySchema>

export const BatchParametersSchema = z
  .object({
    JobDefinition: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN or name of the job definition to use if the event target is an Batch job. This job definition must already exist.',
        }),
    ),
    JobName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name to use for this execution of the job, if the target is an Batch job.',
        }),
    ),
    ArrayProperties: z
      .intersection(
        BatchArrayPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
          }),
      )
      .exactOptional(),
    RetryStrategy: z
      .intersection(
        BatchRetryStrategySchema,
        z
          .any()
          .meta({
            description:
              'The retry strategy to use for failed jobs, if the target is an Batch job. The retry strategy is the number of times to retry the failed job execution. Valid values are 1–10. When you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The custom parameters to be used when the target is an Batch job.' })

export type BatchParameters = z.infer<typeof BatchParametersSchema>

export const MessageGroupIdSchema = z.string().max(100)

export type MessageGroupId = z.infer<typeof MessageGroupIdSchema>

export const SqsParametersSchema = z
  .object({
    MessageGroupId: z
      .intersection(
        MessageGroupIdSchema,
        z.any().meta({ description: 'The FIFO message group ID to use as the target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This structure includes the custom parameter to be used when the target is an SQS FIFO queue.',
  })

export type SqsParameters = z.infer<typeof SqsParametersSchema>

export const PathParameterSchema = z.string().regex(/^(?!\s*$).+/)

export type PathParameter = z.infer<typeof PathParameterSchema>

export const PathParameterListSchema = z.array(PathParameterSchema)

export type PathParameterList = z.infer<typeof PathParameterListSchema>

export const HeaderParametersMapSchema = z.record(z.string(), HeaderValueSchema)

export type HeaderParametersMap = z.infer<typeof HeaderParametersMapSchema>

export const QueryStringParametersMapSchema = z.record(z.string(), QueryStringValueSchema)

export type QueryStringParametersMap = z.infer<typeof QueryStringParametersMapSchema>

export const HttpParametersSchema = z
  .object({
    PathParameterValues: z
      .intersection(
        PathParameterListSchema,
        z
          .any()
          .meta({
            description:
              'The path parameter values to be used to populate API Gateway API or EventBridge ApiDestination path wildcards ("*").',
          }),
      )
      .exactOptional(),
    HeaderParameters: z
      .intersection(
        HeaderParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'The headers that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
          }),
      )
      .exactOptional(),
    QueryStringParameters: z
      .intersection(
        QueryStringParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'The query string keys/values that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These are custom parameter to be used when the target is an API Gateway APIs or EventBridge ApiDestinations. In the latter case, these are merged with any InvocationParameters specified on the Connection, with any values from the Connection taking precedence.',
  })

export type HttpParameters = z.infer<typeof HttpParametersSchema>

export const RedshiftSecretManagerArnSchema = z
  .string()
  .regex(/(^arn:aws([a-z]|\-)*:secretsmanager:[a-z0-9-.]+:.*)|(\$(\.[\w_-]+(\[(\d+|\*)\])*)*)/)
  .min(1)
  .max(1600)
  .meta({ description: 'Optional SecretManager ARN which stores the database credentials' })

export type RedshiftSecretManagerArn = z.infer<typeof RedshiftSecretManagerArnSchema>

export const DatabaseSchema = z.string().min(1).max(64).meta({ description: 'Redshift Database' })

export type Database = z.infer<typeof DatabaseSchema>

export const DbUserSchema = z.string().min(1).max(128).meta({ description: 'Database user name' })

export type DbUser = z.infer<typeof DbUserSchema>

export const SqlSchema = z
  .string()
  .min(1)
  .max(100000)
  .meta({ description: 'A single Redshift SQL' })

export type Sql = z.infer<typeof SqlSchema>

export const StatementNameSchema = z
  .string()
  .min(1)
  .max(500)
  .meta({
    description:
      'A name for Redshift DataAPI statement which can be used as filter of ListStatement.',
  })

export type StatementName = z.infer<typeof StatementNameSchema>

export const SqlsSchema = z.array(SqlSchema).min(0).max(40).meta({ description: 'A list of SQLs.' })

export type Sqls = z.infer<typeof SqlsSchema>

export const RedshiftDataParametersSchema = z
  .object({
    SecretManagerArn: z
      .intersection(
        RedshiftSecretManagerArnSchema,
        z
          .any()
          .meta({
            description:
              'The name or ARN of the secret that enables access to the database. Required when authenticating using Amazon Web Services Secrets Manager.',
          }),
      )
      .exactOptional(),
    Database: z.intersection(
      DatabaseSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database. Required when authenticating using temporary credentials.',
        }),
    ),
    DbUser: z
      .intersection(
        DbUserSchema,
        z
          .any()
          .meta({
            description:
              '<p>The database user name. Required when authenticating using temporary credentials.</p> <p>Do not provide this parameter when connecting to a Redshift Serverless workgroup.</p>',
          }),
      )
      .exactOptional(),
    Sql: z
      .intersection(SqlSchema, z.any().meta({ description: 'The SQL statement text to run.' }))
      .exactOptional(),
    StatementName: z
      .intersection(
        StatementNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the SQL statement. You can name the SQL statement when you create it to identify the query.',
          }),
      )
      .exactOptional(),
    WithEvent: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to send an event back to EventBridge after the SQL statement runs.',
          }),
      )
      .exactOptional(),
    Sqls: SqlsSchema.exactOptional(),
  })
  .meta({
    description:
      'These are custom parameters to be used when the target is a Amazon Redshift cluster or Redshift Serverless workgroup to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.',
  })

export type RedshiftDataParameters = z.infer<typeof RedshiftDataParametersSchema>

export const SageMakerPipelineParameterNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .min(1)
  .max(256)

export type SageMakerPipelineParameterName = z.infer<typeof SageMakerPipelineParameterNameSchema>

export const SageMakerPipelineParameterValueSchema = z.string().max(1024)

export type SageMakerPipelineParameterValue = z.infer<typeof SageMakerPipelineParameterValueSchema>

export const SageMakerPipelineParameterSchema = z
  .object({
    Name: z.intersection(
      SageMakerPipelineParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of parameter to start execution of a SageMaker Model Building Pipeline.',
        }),
    ),
    Value: z.intersection(
      SageMakerPipelineParameterValueSchema,
      z
        .any()
        .meta({
          description:
            'Value of parameter to start execution of a SageMaker Model Building Pipeline.',
        }),
    ),
  })
  .meta({
    description:
      'Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.',
  })

export type SageMakerPipelineParameter = z.infer<typeof SageMakerPipelineParameterSchema>

export const SageMakerPipelineParameterListSchema = z
  .array(SageMakerPipelineParameterSchema)
  .min(0)
  .max(200)

export type SageMakerPipelineParameterList = z.infer<typeof SageMakerPipelineParameterListSchema>

export const SageMakerPipelineParametersSchema = z
  .object({
    PipelineParameterList: z
      .intersection(
        SageMakerPipelineParameterListSchema,
        z
          .any()
          .meta({
            description:
              'List of Parameter names and values for SageMaker Model Building Pipeline execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on EventBridge events.',
  })

export type SageMakerPipelineParameters = z.infer<typeof SageMakerPipelineParametersSchema>

export const ResourceArnSchema = z.string().min(1).max(1600)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = z
  .object({
    Arn: z
      .intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the SQS queue specified as the target for the dead-letter queue.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>DeadLetterConfig</code> object that contains information about a dead-letter queue configuration.',
  })

export type DeadLetterConfig = z.infer<typeof DeadLetterConfigSchema>

export const MaximumRetryAttemptsSchema = z.int().min(0).max(185)

export type MaximumRetryAttempts = z.infer<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = z.int().min(60).max(86400)

export type MaximumEventAgeInSeconds = z.infer<typeof MaximumEventAgeInSecondsSchema>

export const RetryPolicySchema = z
  .object({
    MaximumRetryAttempts: z
      .intersection(
        MaximumRetryAttemptsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of retry attempts to make before the request fails. Retry attempts continue until either the maximum number of attempts is made or until the duration of the <code>MaximumEventAgeInSeconds</code> is met.',
          }),
      )
      .exactOptional(),
    MaximumEventAgeInSeconds: z
      .intersection(
        MaximumEventAgeInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time, in seconds, to continue to make retry attempts.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>RetryPolicy</code> object that includes information about the retry policy settings.',
  })

export type RetryPolicy = z.infer<typeof RetryPolicySchema>

export const TargetSchema = z
  .object({
    Id: z.intersection(
      TargetIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the target within the specified rule. Use this ID to reference the target when updating the rule. We recommend using a memorable and unique string.',
        }),
    ),
    Arn: z.intersection(
      TargetArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the target.' }),
    ),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be used for this target when the rule is triggered. If one rule triggers multiple targets, you can use a different IAM role for each target.',
          }),
      )
      .exactOptional(),
    Input: z
      .intersection(
        TargetInputSchema,
        z
          .any()
          .meta({
            description:
              'Valid JSON text passed to the target. In this case, nothing from the event itself is passed to the target. For more information, see <a href="http://www.rfc-editor.org/rfc/rfc7159.txt">The JavaScript Object Notation (JSON) Data Interchange Format</a>.',
          }),
      )
      .exactOptional(),
    InputPath: z
      .intersection(
        TargetInputPathSchema,
        z
          .any()
          .meta({
            description:
              'The value of the JSONPath that is used for extracting part of the matched event when passing it to the target. You may use JSON dot notation or bracket notation. For more information about JSON paths, see <a href="http://goessner.net/articles/JsonPath/">JSONPath</a>.',
          }),
      )
      .exactOptional(),
    InputTransformer: z
      .intersection(
        InputTransformerSchema,
        z
          .any()
          .meta({
            description:
              'Settings to enable you to provide custom input to a target based on certain event data. You can extract one or more key-value pairs from the event and then use that data to send customized input to the target.',
          }),
      )
      .exactOptional(),
    KinesisParameters: z
      .intersection(
        KinesisParametersSchema,
        z
          .any()
          .meta({
            description:
              'The custom parameter you can use to control the shard assignment, when the target is a Kinesis data stream. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
          }),
      )
      .exactOptional(),
    RunCommandParameters: z
      .intersection(
        RunCommandParametersSchema,
        z
          .any()
          .meta({
            description:
              'Parameters used when you are using the rule to invoke Amazon EC2 Run Command.',
          }),
      )
      .exactOptional(),
    EcsParameters: z
      .intersection(
        EcsParametersSchema,
        z
          .any()
          .meta({
            description:
              'Contains the Amazon ECS task definition and task count to be used, if the event target is an Amazon ECS task. For more information about Amazon ECS tasks, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Task Definitions </a> in the <i>Amazon EC2 Container Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    BatchParameters: z
      .intersection(
        BatchParametersSchema,
        z
          .any()
          .meta({
            description:
              'If the event target is an Batch job, this contains the job definition, job name, and other parameters. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/jobs.html">Jobs</a> in the <i>Batch User Guide</i>.',
          }),
      )
      .exactOptional(),
    SqsParameters: z
      .intersection(
        SqsParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the message group ID to use when the target is a FIFO queue.</p> <p>If you specify an SQS FIFO queue as a target, the queue must have content-based deduplication enabled.</p>',
          }),
      )
      .exactOptional(),
    HttpParameters: z
      .intersection(
        HttpParametersSchema,
        z
          .any()
          .meta({
            description:
              "<p>Contains the HTTP parameters to use when the target is a API Gateway endpoint or EventBridge ApiDestination.</p> <p>If you specify an API Gateway API or EventBridge ApiDestination as a target, you can use this parameter to specify headers, path parameters, and query string keys/values as part of your target invoking request. If you're using ApiDestinations, the corresponding Connection can also have these values configured. In case of any conflicting keys, values from the Connection take precedence.</p>",
          }),
      )
      .exactOptional(),
    RedshiftDataParameters: z
      .intersection(
        RedshiftDataParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the Amazon Redshift Data API parameters to use when the target is a Amazon Redshift cluster.</p> <p>If you specify a Amazon Redshift Cluster as a Target, you can use this to specify parameters to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.</p>',
          }),
      )
      .exactOptional(),
    SageMakerPipelineParameters: z
      .intersection(
        SageMakerPipelineParametersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the SageMaker Model Building Pipeline parameters to start execution of a SageMaker Model Building Pipeline.</p> <p>If you specify a SageMaker Model Building Pipeline as a target, you can use this to specify parameters to start a pipeline execution based on EventBridge events.</p>',
          }),
      )
      .exactOptional(),
    DeadLetterConfig: z
      .intersection(
        DeadLetterConfigSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DeadLetterConfig</code> that defines the target queue to send dead-letter queue events to.',
          }),
      )
      .exactOptional(),
    RetryPolicy: z
      .intersection(
        RetryPolicySchema,
        z
          .any()
          .meta({
            description:
              'The <code>RetryPolicy</code> object that contains the retry policy configuration to use for the dead-letter queue.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Targets are the resources to be invoked when a rule is triggered. For a complete list of services and resources that can be set as a target, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html">PutTargets</a>.</p> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p>',
  })

export type Target = z.infer<typeof TargetSchema>

export const TargetListSchema = z.array(TargetSchema).min(1).max(100)

export type TargetList = z.infer<typeof TargetListSchema>

export const ListTargetsByRuleResponseSchema = z.object({
  Targets: z
    .intersection(
      TargetListSchema,
      z.any().meta({ description: 'The targets assigned to the rule.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
    )
    .exactOptional(),
})

export type ListTargetsByRuleResponse = z.infer<typeof ListTargetsByRuleResponseSchema>

export const ListTargetsByRuleRequestSchema = z.object({
  Rule: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitMax100Schema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListTargetsByRuleRequest = z.infer<typeof ListTargetsByRuleRequestSchema>

export const EventIdSchema = z.string().max(64)

export type EventId = z.infer<typeof EventIdSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const PutEventsResultEntrySchema = z
  .object({
    EventId: z
      .intersection(EventIdSchema, z.any().meta({ description: 'The ID of the event.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({ description: 'The error code that indicates why the event submission failed.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'The error message that explains why the event submission failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an event that failed to be submitted. For information about the errors that are common to all actions, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/CommonErrors.html">Common Errors</a>.',
  })

export type PutEventsResultEntry = z.infer<typeof PutEventsResultEntrySchema>

export const PutEventsResultEntryListSchema = z.array(PutEventsResultEntrySchema)

export type PutEventsResultEntryList = z.infer<typeof PutEventsResultEntryListSchema>

export const PutEventsResponseSchema = z.object({
  FailedEntryCount: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The number of failed entries.' }))
    .exactOptional(),
  Entries: z
    .intersection(
      PutEventsResultEntryListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The successfully and unsuccessfully ingested events results. If the ingestion was successful, the entry has the event ID in it. Otherwise, you can use the error code and error message to identify the problem with the entry.</p> <p>For each record, the index of the response element is the same as the index in the request array.</p>',
        }),
    )
    .exactOptional(),
})

export type PutEventsResponse = z.infer<typeof PutEventsResponseSchema>

export const EventTimeSchema = z.iso.datetime({ offset: true })

export type EventTime = z.infer<typeof EventTimeSchema>

export const EventResourceSchema = z.string().max(2048)

export type EventResource = z.infer<typeof EventResourceSchema>

export const EventResourceListSchema = z.array(EventResourceSchema)

export type EventResourceList = z.infer<typeof EventResourceListSchema>

export const NonPartnerEventBusNameOrArnSchema = z
  .string()
  .regex(/(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(1600)

export type NonPartnerEventBusNameOrArn = z.infer<typeof NonPartnerEventBusNameOrArnSchema>

export const TraceHeaderSchema = z.string().min(1).max(500)

export type TraceHeader = z.infer<typeof TraceHeaderSchema>

export const PutEventsRequestEntrySchema = z
  .object({
    Time: z
      .intersection(
        EventTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time stamp of the event, per <a href="https://www.rfc-editor.org/rfc/rfc3339.txt">RFC3339</a>. If no time stamp is provided, the time stamp of the <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html">PutEvents</a> call is used.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(StringSchema, z.any().meta({ description: 'The source of the event.' }))
      .exactOptional(),
    Resources: z
      .intersection(
        EventResourceListSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
          }),
      )
      .exactOptional(),
    DetailType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
          }),
      )
      .exactOptional(),
    Detail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A valid JSON object. There is no other schema imposed. The JSON object may contain fields and nested subobjects.',
          }),
      )
      .exactOptional(),
    EventBusName: z
      .intersection(
        NonPartnerEventBusNameOrArnSchema,
        z
          .any()
          .meta({
            description:
              "<p>The name or ARN of the event bus to receive the event. Only the rules that are associated with this event bus are used to match the event. If you omit this, the default event bus is used.</p> <note> <p>If you're using a global endpoint with a custom bus, you must enter the name, not the ARN, of the event bus in either the primary or secondary Region here and the corresponding event bus in the other Region will be determined based on the endpoint referenced by the <code>EndpointId</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    TraceHeader: z
      .intersection(
        TraceHeaderSchema,
        z
          .any()
          .meta({
            description:
              '<p>An X-Ray trace header, which is an http header (X-Amzn-Trace-Id) that contains the trace-id associated with the event.</p> <p>To learn more about X-Ray trace headers, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader">Tracing header</a> in the X-Ray Developer Guide.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an event to be submitted.' })

export type PutEventsRequestEntry = z.infer<typeof PutEventsRequestEntrySchema>

export const PutEventsRequestEntryListSchema = z.array(PutEventsRequestEntrySchema).min(1).max(10)

export type PutEventsRequestEntryList = z.infer<typeof PutEventsRequestEntryListSchema>

export const PutEventsRequestSchema = z.object({
  Entries: z.intersection(
    PutEventsRequestEntryListSchema,
    z
      .any()
      .meta({
        description:
          'The entry that defines an event in your system. You can specify several parameters for the entry such as the source and type of the event, resources associated with the event, and so on.',
      }),
  ),
  EndpointId: z
    .intersection(
      EndpointIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.</p> <important> <p>When using Java, you must include <code>auth-crt</code> on the class path.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type PutEventsRequest = z.infer<typeof PutEventsRequestSchema>

export const PutPartnerEventsResultEntrySchema = z
  .object({
    EventId: z
      .intersection(EventIdSchema, z.any().meta({ description: 'The ID of the event.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({ description: 'The error code that indicates why the event submission failed.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'The error message that explains why the event submission failed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents an event that a partner tried to generate, but failed.' })

export type PutPartnerEventsResultEntry = z.infer<typeof PutPartnerEventsResultEntrySchema>

export const PutPartnerEventsResultEntryListSchema = z.array(PutPartnerEventsResultEntrySchema)

export type PutPartnerEventsResultEntryList = z.infer<typeof PutPartnerEventsResultEntryListSchema>

export const PutPartnerEventsResponseSchema = z.object({
  FailedEntryCount: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of events from this operation that could not be written to the partner event bus.',
        }),
    )
    .exactOptional(),
  Entries: z
    .intersection(
      PutPartnerEventsResultEntryListSchema,
      z
        .any()
        .meta({
          description:
            'The list of events from this operation that were successfully written to the partner event bus.',
        }),
    )
    .exactOptional(),
})

export type PutPartnerEventsResponse = z.infer<typeof PutPartnerEventsResponseSchema>

export const PutPartnerEventsRequestEntrySchema = z
  .object({
    Time: z
      .intersection(
        EventTimeSchema,
        z.any().meta({ description: 'The date and time of the event.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        EventSourceNameSchema,
        z.any().meta({ description: 'The event source that is generating the entry.' }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        EventResourceListSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
          }),
      )
      .exactOptional(),
    DetailType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
          }),
      )
      .exactOptional(),
    Detail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A valid JSON string. There is no other schema imposed. The JSON string may contain fields and nested subobjects.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details about an event generated by an SaaS partner.' })

export type PutPartnerEventsRequestEntry = z.infer<typeof PutPartnerEventsRequestEntrySchema>

export const PutPartnerEventsRequestEntryListSchema = z
  .array(PutPartnerEventsRequestEntrySchema)
  .min(1)
  .max(20)

export type PutPartnerEventsRequestEntryList = z.infer<
  typeof PutPartnerEventsRequestEntryListSchema
>

export const PutPartnerEventsRequestSchema = z.object({
  Entries: z.intersection(
    PutPartnerEventsRequestEntryListSchema,
    z.any().meta({ description: 'The list of events to write to the event bus.' }),
  ),
})

export type PutPartnerEventsRequest = z.infer<typeof PutPartnerEventsRequestSchema>

export const NonPartnerEventBusNameSchema = z
  .string()
  .regex(/[\.\-_A-Za-z0-9]+/)
  .min(1)
  .max(256)

export type NonPartnerEventBusName = z.infer<typeof NonPartnerEventBusNameSchema>

export const ActionSchema = z
  .string()
  .regex(/events:[a-zA-Z]+/)
  .min(1)
  .max(64)

export type Action = z.infer<typeof ActionSchema>

export const PrincipalSchema = z
  .string()
  .regex(/(\d{12}|\*)/)
  .min(1)
  .max(12)

export type Principal = z.infer<typeof PrincipalSchema>

export const StatementIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_]+/)
  .min(1)
  .max(64)

export type StatementId = z.infer<typeof StatementIdSchema>

export const ConditionSchema = z
  .object({
    Type: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of condition. Currently the only supported value is <code>StringEquals</code>.',
        }),
    ),
    Key: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the key for the condition. Currently the only supported key is <code>aws:PrincipalOrgID</code>.',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the value for the key. Currently, this must be the ID of the organization.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A JSON string which you can use to limit the event bus permissions you are granting to only accounts that fulfill the condition. Currently, the only supported condition is membership in a certain Amazon Web Services organization. The string must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields. The <code>Value</code> field specifies the ID of the Amazon Web Services organization. Following is an example value for <code>Condition</code>:</p> <p> <code>\'{"Type" : "StringEquals", "Key": "aws:PrincipalOrgID", "Value": "o-1234567890"}\'</code> </p>',
  })

export type Condition = z.infer<typeof ConditionSchema>

export const PutPermissionRequestSchema = z.object({
  EventBusName: z
    .intersection(
      NonPartnerEventBusNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  Action: z
    .intersection(
      ActionSchema,
      z
        .any()
        .meta({ description: 'The action that you are enabling the other account to perform.' }),
    )
    .exactOptional(),
  Principal: z
    .intersection(
      PrincipalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The 12-digit Amazon Web Services account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.</p> <p>If you specify "*" without specifying <code>Condition</code>, avoid creating rules that may match undesirable events. To create more secure rules, make sure that the event pattern for each rule contains an <code>account</code> field with a specific account ID from which to receive events. Rules with an account field do not match any events sent from other accounts.</p>',
        }),
    )
    .exactOptional(),
  StatementId: z
    .intersection(
      StatementIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>An identifier string for the external account that you are granting permissions to. If you later want to revoke the permission for this external account, specify this <code>StatementId</code> when you run <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemovePermission.html">RemovePermission</a>.</p> <note> <p>Each <code>StatementId</code> must be unique.</p> </note>',
        }),
    )
    .exactOptional(),
  Condition: z
    .intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This parameter enables you to limit the permission to accounts that fulfill a certain condition, such as being a member of a certain Amazon Web Services organization. For more information about Amazon Web Services Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What Is Amazon Web Services Organizations</a> in the <i>Amazon Web Services Organizations User Guide</i>.</p> <p>If you specify <code>Condition</code> with an Amazon Web Services organization ID, and specify "*" as the value for <code>Principal</code>, you grant permission to all the accounts in the named organization.</p> <p>The <code>Condition</code> is a JSON string which must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields.</p>',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A JSON string that describes the permission policy statement. You can include a <code>Policy</code> parameter in the request instead of using the <code>StatementId</code>, <code>Action</code>, <code>Principal</code>, or <code>Condition</code> parameters.',
        }),
    )
    .exactOptional(),
})

export type PutPermissionRequest = z.infer<typeof PutPermissionRequestSchema>

export const PolicyLengthExceededExceptionSchema = z.any()

export type PolicyLengthExceededException = z.infer<typeof PolicyLengthExceededExceptionSchema>

export const PutRuleResponseSchema = z.object({
  RuleArn: z
    .intersection(
      RuleArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
    )
    .exactOptional(),
})

export type PutRuleResponse = z.infer<typeof PutRuleResponseSchema>

export const PutRuleRequestSchema = z.object({
  Name: z.intersection(
    RuleNameSchema,
    z.any().meta({ description: 'The name of the rule that you are creating or updating.' }),
  ),
  ScheduleExpression: z
    .intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The scheduling expression. For example, "cron(0 20 * * ? *)" or "rate(5 minutes)".',
        }),
    )
    .exactOptional(),
  EventPattern: z
    .intersection(
      EventPatternSchema,
      z
        .any()
        .meta({
          description:
            'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html">Amazon EventBridge event patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        }),
    )
    .exactOptional(),
  State: z
    .intersection(
      RuleStateSchema,
      z.any().meta({ description: 'Indicates whether the rule is enabled or disabled.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      RuleDescriptionSchema,
      z.any().meta({ description: 'A description of the rule.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon Resource Name (ARN) of the IAM role associated with the rule.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of key-value pairs to associate with the rule.' }),
    )
    .exactOptional(),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus to associate with this rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
})

export type PutRuleRequest = z.infer<typeof PutRuleRequestSchema>

export const PutTargetsResultEntrySchema = z
  .object({
    TargetId: z
      .intersection(TargetIdSchema, z.any().meta({ description: 'The ID of the target.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that indicates why the target addition failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'The error message that explains why the target addition failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a target that failed to be added to a rule.' })

export type PutTargetsResultEntry = z.infer<typeof PutTargetsResultEntrySchema>

export const PutTargetsResultEntryListSchema = z.array(PutTargetsResultEntrySchema)

export type PutTargetsResultEntryList = z.infer<typeof PutTargetsResultEntryListSchema>

export const PutTargetsResponseSchema = z.object({
  FailedEntryCount: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The number of failed entries.' }))
    .exactOptional(),
  FailedEntries: z
    .intersection(
      PutTargetsResultEntryListSchema,
      z.any().meta({ description: 'The failed target entries.' }),
    )
    .exactOptional(),
})

export type PutTargetsResponse = z.infer<typeof PutTargetsResponseSchema>

export const PutTargetsRequestSchema = z.object({
  Rule: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  Targets: z.intersection(
    TargetListSchema,
    z.any().meta({ description: 'The targets to update or add to the rule.' }),
  ),
})

export type PutTargetsRequest = z.infer<typeof PutTargetsRequestSchema>

export const RemovePermissionRequestSchema = z.object({
  StatementId: z
    .intersection(
      StatementIdSchema,
      z
        .any()
        .meta({
          description:
            'The statement ID corresponding to the account that is no longer allowed to put events to the default event bus.',
        }),
    )
    .exactOptional(),
  RemoveAllPermissions: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Specifies whether to remove all permissions.' }),
    )
    .exactOptional(),
  EventBusName: z
    .intersection(
      NonPartnerEventBusNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the event bus to revoke permissions for. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
})

export type RemovePermissionRequest = z.infer<typeof RemovePermissionRequestSchema>

export const RemoveTargetsResultEntrySchema = z
  .object({
    TargetId: z
      .intersection(TargetIdSchema, z.any().meta({ description: 'The ID of the target.' }))
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code that indicates why the target removal failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'The error message that explains why the target removal failed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a target that failed to be removed from a rule.' })

export type RemoveTargetsResultEntry = z.infer<typeof RemoveTargetsResultEntrySchema>

export const RemoveTargetsResultEntryListSchema = z.array(RemoveTargetsResultEntrySchema)

export type RemoveTargetsResultEntryList = z.infer<typeof RemoveTargetsResultEntryListSchema>

export const RemoveTargetsResponseSchema = z.object({
  FailedEntryCount: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The number of failed entries.' }))
    .exactOptional(),
  FailedEntries: z
    .intersection(
      RemoveTargetsResultEntryListSchema,
      z.any().meta({ description: 'The failed target entries.' }),
    )
    .exactOptional(),
})

export type RemoveTargetsResponse = z.infer<typeof RemoveTargetsResponseSchema>

export const TargetIdListSchema = z.array(TargetIdSchema).min(1).max(100)

export type TargetIdList = z.infer<typeof TargetIdListSchema>

export const RemoveTargetsRequestSchema = z.object({
  Rule: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
  EventBusName: z
    .intersection(
      EventBusNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
    )
    .exactOptional(),
  Ids: z.intersection(
    TargetIdListSchema,
    z.any().meta({ description: 'The IDs of the targets to remove from the rule.' }),
  ),
  Force: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to remove targets. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        }),
    )
    .exactOptional(),
})

export type RemoveTargetsRequest = z.infer<typeof RemoveTargetsRequestSchema>

export const StartReplayResponseSchema = z.object({
  ReplayArn: z
    .intersection(ReplayArnSchema, z.any().meta({ description: 'The ARN of the replay.' }))
    .exactOptional(),
  State: z
    .intersection(ReplayStateSchema, z.any().meta({ description: 'The state of the replay.' }))
    .exactOptional(),
  StateReason: z
    .intersection(
      ReplayStateReasonSchema,
      z.any().meta({ description: 'The reason that the replay is in the state.' }),
    )
    .exactOptional(),
  ReplayStartTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the replay started.' }),
    )
    .exactOptional(),
})

export type StartReplayResponse = z.infer<typeof StartReplayResponseSchema>

export const StartReplayRequestSchema = z.object({
  ReplayName: z.intersection(
    ReplayNameSchema,
    z.any().meta({ description: 'The name of the replay to start.' }),
  ),
  Description: z
    .intersection(
      ReplayDescriptionSchema,
      z.any().meta({ description: 'A description for the replay to start.' }),
    )
    .exactOptional(),
  EventSourceArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The ARN of the archive to replay events from.' }),
  ),
  EventStartTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'A time stamp for the time to start replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      }),
  ),
  EventEndTime: z.intersection(
    TimestampSchema,
    z
      .any()
      .meta({
        description:
          'A time stamp for the time to stop replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      }),
  ),
  Destination: z.intersection(
    ReplayDestinationSchema,
    z
      .any()
      .meta({
        description:
          'A <code>ReplayDestination</code> object that includes details about the destination for the replay.',
      }),
  ),
})

export type StartReplayRequest = z.infer<typeof StartReplayRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({ description: "The ARN of the EventBridge resource that you're adding tags to." }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The list of key-value pairs to associate with the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestEventPatternResponseSchema = z.object({
  Result: z
    .intersection(
      BooleanSchema,
      z.any().meta({ description: 'Indicates whether the event matches the event pattern.' }),
    )
    .exactOptional(),
})

export type TestEventPatternResponse = z.infer<typeof TestEventPatternResponseSchema>

export const TestEventPatternRequestSchema = z.object({
  EventPattern: z.intersection(
    EventPatternSchema,
    z
      .any()
      .meta({
        description:
          'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
      }),
  ),
  Event: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The event, in JSON format, to test against the event pattern. The JSON must follow the format specified in <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/aws-events.html">Amazon Web Services Events</a>, and the following fields are mandatory:</p> <ul> <li> <p> <code>id</code> </p> </li> <li> <p> <code>account</code> </p> </li> <li> <p> <code>source</code> </p> </li> <li> <p> <code>time</code> </p> </li> <li> <p> <code>region</code> </p> </li> <li> <p> <code>resources</code> </p> </li> <li> <p> <code>detail-type</code> </p> </li> </ul>',
      }),
  ),
})

export type TestEventPatternRequest = z.infer<typeof TestEventPatternRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the EventBridge resource from which you are removing tags.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'The list of tag keys to remove from the resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApiDestinationResponseSchema = z.object({
  ApiDestinationArn: z
    .intersection(
      ApiDestinationArnSchema,
      z.any().meta({ description: 'The ARN of the API destination that was updated.' }),
    )
    .exactOptional(),
  ApiDestinationState: z
    .intersection(
      ApiDestinationStateSchema,
      z.any().meta({ description: 'The state of the API destination that was updated.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the API destination was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp for the time that the API destination was last modified.',
        }),
    )
    .exactOptional(),
})

export type UpdateApiDestinationResponse = z.infer<typeof UpdateApiDestinationResponseSchema>

export const UpdateApiDestinationRequestSchema = z.object({
  Name: z.intersection(
    ApiDestinationNameSchema,
    z.any().meta({ description: 'The name of the API destination to update.' }),
  ),
  Description: z
    .intersection(
      ApiDestinationDescriptionSchema,
      z.any().meta({ description: 'The name of the API destination to update.' }),
    )
    .exactOptional(),
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection to use for the API destination.' }),
    )
    .exactOptional(),
  InvocationEndpoint: z
    .intersection(
      HttpsEndpointSchema,
      z.any().meta({ description: 'The URL to the endpoint to use for the API destination.' }),
    )
    .exactOptional(),
  HttpMethod: z
    .intersection(
      ApiDestinationHttpMethodSchema,
      z.any().meta({ description: 'The method to use for the API destination.' }),
    )
    .exactOptional(),
  InvocationRateLimitPerSecond: z
    .intersection(
      ApiDestinationInvocationRateLimitPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of invocations per second to send to the API destination.',
        }),
    )
    .exactOptional(),
})

export type UpdateApiDestinationRequest = z.infer<typeof UpdateApiDestinationRequestSchema>

export const UpdateArchiveResponseSchema = z.object({
  ArchiveArn: z
    .intersection(ArchiveArnSchema, z.any().meta({ description: 'The ARN of the archive.' }))
    .exactOptional(),
  State: z
    .intersection(ArchiveStateSchema, z.any().meta({ description: 'The state of the archive.' }))
    .exactOptional(),
  StateReason: z
    .intersection(
      ArchiveStateReasonSchema,
      z.any().meta({ description: 'The reason that the archive is in the current state.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time at which the archive was updated.' }),
    )
    .exactOptional(),
})

export type UpdateArchiveResponse = z.infer<typeof UpdateArchiveResponseSchema>

export const UpdateArchiveRequestSchema = z.object({
  ArchiveName: z.intersection(
    ArchiveNameSchema,
    z.any().meta({ description: 'The name of the archive to update.' }),
  ),
  Description: z
    .intersection(
      ArchiveDescriptionSchema,
      z.any().meta({ description: 'The description for the archive.' }),
    )
    .exactOptional(),
  EventPattern: z
    .intersection(
      EventPatternSchema,
      z
        .any()
        .meta({ description: 'The event pattern to use to filter events sent to the archive.' }),
    )
    .exactOptional(),
  RetentionDays: z
    .intersection(
      RetentionDaysSchema,
      z.any().meta({ description: 'The number of days to retain events in the archive.' }),
    )
    .exactOptional(),
})

export type UpdateArchiveRequest = z.infer<typeof UpdateArchiveRequestSchema>

export const UpdateConnectionResponseSchema = z.object({
  ConnectionArn: z
    .intersection(
      ConnectionArnSchema,
      z.any().meta({ description: 'The ARN of the connection that was updated.' }),
    )
    .exactOptional(),
  ConnectionState: z
    .intersection(
      ConnectionStateSchema,
      z.any().meta({ description: 'The state of the connection that was updated.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'A time stamp for the time that the connection was created.' }),
    )
    .exactOptional(),
  LastModifiedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'A time stamp for the time that the connection was last modified.' }),
    )
    .exactOptional(),
  LastAuthorizedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
    )
    .exactOptional(),
})

export type UpdateConnectionResponse = z.infer<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionBasicAuthRequestParametersSchema = z
  .object({
    Username: z
      .intersection(
        AuthHeaderParametersSchema,
        z.any().meta({ description: 'The user name to use for Basic authorization.' }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        AuthHeaderParametersSchema,
        z
          .any()
          .meta({
            description:
              'The password associated with the user name to use for Basic authorization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the Basic authorization parameters for the connection.' })

export type UpdateConnectionBasicAuthRequestParameters = z.infer<
  typeof UpdateConnectionBasicAuthRequestParametersSchema
>

export const UpdateConnectionOAuthClientRequestParametersSchema = z
  .object({
    ClientID: z
      .intersection(
        AuthHeaderParametersSchema,
        z.any().meta({ description: 'The client ID to use for OAuth authorization.' }),
      )
      .exactOptional(),
    ClientSecret: z
      .intersection(
        AuthHeaderParametersSchema,
        z
          .any()
          .meta({
            description:
              'The client secret assciated with the client ID to use for OAuth authorization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the OAuth authorization parameters to use for the connection.' })

export type UpdateConnectionOAuthClientRequestParameters = z.infer<
  typeof UpdateConnectionOAuthClientRequestParametersSchema
>

export const UpdateConnectionOAuthRequestParametersSchema = z
  .object({
    ClientParameters: z
      .intersection(
        UpdateConnectionOAuthClientRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>UpdateConnectionOAuthClientRequestParameters</code> object that contains the client parameters to use for the connection when OAuth is specified as the authorization type.',
          }),
      )
      .exactOptional(),
    AuthorizationEndpoint: z
      .intersection(
        HttpsEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
          }),
      )
      .exactOptional(),
    HttpMethod: z
      .intersection(
        ConnectionOAuthHttpMethodSchema,
        z.any().meta({ description: 'The method used to connect to the HTTP endpoint.' }),
      )
      .exactOptional(),
    OAuthHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description: 'The additional HTTP parameters used for the OAuth authorization request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the OAuth request parameters to use for the connection.' })

export type UpdateConnectionOAuthRequestParameters = z.infer<
  typeof UpdateConnectionOAuthRequestParametersSchema
>

export const UpdateConnectionApiKeyAuthRequestParametersSchema = z
  .object({
    ApiKeyName: z
      .intersection(
        AuthHeaderParametersSchema,
        z.any().meta({ description: 'The name of the API key to use for authorization.' }),
      )
      .exactOptional(),
    ApiKeyValue: z
      .intersection(
        AuthHeaderParametersSchema,
        z
          .any()
          .meta({ description: 'The value associated with teh API key to use for authorization.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains the API key authorization parameters to use to update the connection.',
  })

export type UpdateConnectionApiKeyAuthRequestParameters = z.infer<
  typeof UpdateConnectionApiKeyAuthRequestParametersSchema
>

export const UpdateConnectionAuthRequestParametersSchema = z
  .object({
    BasicAuthParameters: z
      .intersection(
        UpdateConnectionBasicAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>UpdateConnectionBasicAuthRequestParameters</code> object that contains the authorization parameters for Basic authorization.',
          }),
      )
      .exactOptional(),
    OAuthParameters: z
      .intersection(
        UpdateConnectionOAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>UpdateConnectionOAuthRequestParameters</code> object that contains the authorization parameters for OAuth authorization.',
          }),
      )
      .exactOptional(),
    ApiKeyAuthParameters: z
      .intersection(
        UpdateConnectionApiKeyAuthRequestParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>UpdateConnectionApiKeyAuthRequestParameters</code> object that contains the authorization parameters for API key authorization.',
          }),
      )
      .exactOptional(),
    InvocationHttpParameters: z
      .intersection(
        ConnectionHttpParametersSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ConnectionHttpParameters</code> object that contains the additional parameters to use for the connection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the additional parameters to use for the connection.' })

export type UpdateConnectionAuthRequestParameters = z.infer<
  typeof UpdateConnectionAuthRequestParametersSchema
>

export const UpdateConnectionRequestSchema = z.object({
  Name: z.intersection(
    ConnectionNameSchema,
    z.any().meta({ description: 'The name of the connection to update.' }),
  ),
  Description: z
    .intersection(
      ConnectionDescriptionSchema,
      z.any().meta({ description: 'A description for the connection.' }),
    )
    .exactOptional(),
  AuthorizationType: z
    .intersection(
      ConnectionAuthorizationTypeSchema,
      z.any().meta({ description: 'The type of authorization to use for the connection.' }),
    )
    .exactOptional(),
  AuthParameters: z
    .intersection(
      UpdateConnectionAuthRequestParametersSchema,
      z.any().meta({ description: 'The authorization parameters to use for the connection.' }),
    )
    .exactOptional(),
})

export type UpdateConnectionRequest = z.infer<typeof UpdateConnectionRequestSchema>

export const UpdateEndpointResponseSchema = z.object({
  Name: z
    .intersection(
      EndpointNameSchema,
      z.any().meta({ description: 'The name of the endpoint you updated in this request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      EndpointArnSchema,
      z.any().meta({ description: 'The ARN of the endpoint you updated in this request.' }),
    )
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      RoutingConfigSchema,
      z.any().meta({ description: 'The routing configuration you updated in this request.' }),
    )
    .exactOptional(),
  ReplicationConfig: z
    .intersection(
      ReplicationConfigSchema,
      z
        .any()
        .meta({
          description:
            'Whether event replication was enabled or disabled for the endpoint you updated in this request.',
        }),
    )
    .exactOptional(),
  EventBuses: z
    .intersection(
      EndpointEventBusListSchema,
      z
        .any()
        .meta({
          description:
            'The event buses used for replication for the endpoint you updated in this request.',
        }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role used by event replication for the endpoint you updated in this request.',
        }),
    )
    .exactOptional(),
  EndpointId: z
    .intersection(
      EndpointIdSchema,
      z.any().meta({ description: 'The ID of the endpoint you updated in this request.' }),
    )
    .exactOptional(),
  EndpointUrl: z
    .intersection(
      EndpointUrlSchema,
      z.any().meta({ description: 'The URL of the endpoint you updated in this request.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      EndpointStateSchema,
      z.any().meta({ description: 'The state of the endpoint you updated in this request.' }),
    )
    .exactOptional(),
})

export type UpdateEndpointResponse = z.infer<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = z.object({
  Name: z.intersection(
    EndpointNameSchema,
    z.any().meta({ description: 'The name of the endpoint you want to update.' }),
  ),
  Description: z
    .intersection(
      EndpointDescriptionSchema,
      z.any().meta({ description: 'A description for the endpoint.' }),
    )
    .exactOptional(),
  RoutingConfig: z
    .intersection(
      RoutingConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configure the routing policy, including the health check and secondary Region.',
        }),
    )
    .exactOptional(),
  ReplicationConfig: z
    .intersection(
      ReplicationConfigSchema,
      z
        .any()
        .meta({
          description: 'Whether event replication was enabled or disabled by this request.',
        }),
    )
    .exactOptional(),
  EventBuses: z
    .intersection(
      EndpointEventBusListSchema,
      z.any().meta({ description: 'Define event buses used for replication.' }),
    )
    .exactOptional(),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({ description: 'The ARN of the role used by event replication for this request.' }),
    )
    .exactOptional(),
})

export type UpdateEndpointRequest = z.infer<typeof UpdateEndpointRequestSchema>

export const InputTransformerPathKeySchema = z
  .string()
  .regex(/[A-Za-z0-9\_\-]+/)
  .min(1)
  .max(256)

export type InputTransformerPathKey = z.infer<typeof InputTransformerPathKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSEventsActivateEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ActivateEventSource'),
  }),
  json: ActivateEventSourceRequestSchema,
})

export const postXAmzTargetAWSEventsCancelReplayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CancelReplay'),
  }),
  json: CancelReplayRequestSchema,
  response: CancelReplayResponseSchema,
})

export const postXAmzTargetAWSEventsCreateApiDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreateApiDestination'),
  }),
  json: CreateApiDestinationRequestSchema,
  response: CreateApiDestinationResponseSchema,
})

export const postXAmzTargetAWSEventsCreateArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreateArchive'),
  }),
  json: CreateArchiveRequestSchema,
  response: CreateArchiveResponseSchema,
})

export const postXAmzTargetAWSEventsCreateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreateConnection'),
  }),
  json: CreateConnectionRequestSchema,
  response: CreateConnectionResponseSchema,
})

export const postXAmzTargetAWSEventsCreateEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreateEndpoint'),
  }),
  json: CreateEndpointRequestSchema,
  response: CreateEndpointResponseSchema,
})

export const postXAmzTargetAWSEventsCreateEventBusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreateEventBus'),
  }),
  json: CreateEventBusRequestSchema,
  response: CreateEventBusResponseSchema,
})

export const postXAmzTargetAWSEventsCreatePartnerEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.CreatePartnerEventSource'),
  }),
  json: CreatePartnerEventSourceRequestSchema,
  response: CreatePartnerEventSourceResponseSchema,
})

export const postXAmzTargetAWSEventsDeactivateEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeactivateEventSource'),
  }),
  json: DeactivateEventSourceRequestSchema,
})

export const postXAmzTargetAWSEventsDeauthorizeConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeauthorizeConnection'),
  }),
  json: DeauthorizeConnectionRequestSchema,
  response: DeauthorizeConnectionResponseSchema,
})

export const postXAmzTargetAWSEventsDeleteApiDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteApiDestination'),
  }),
  json: DeleteApiDestinationRequestSchema,
  response: DeleteApiDestinationResponseSchema,
})

export const postXAmzTargetAWSEventsDeleteArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteArchive'),
  }),
  json: DeleteArchiveRequestSchema,
  response: DeleteArchiveResponseSchema,
})

export const postXAmzTargetAWSEventsDeleteConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteConnection'),
  }),
  json: DeleteConnectionRequestSchema,
  response: DeleteConnectionResponseSchema,
})

export const postXAmzTargetAWSEventsDeleteEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteEndpoint'),
  }),
  json: DeleteEndpointRequestSchema,
  response: DeleteEndpointResponseSchema,
})

export const postXAmzTargetAWSEventsDeleteEventBusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteEventBus'),
  }),
  json: DeleteEventBusRequestSchema,
})

export const postXAmzTargetAWSEventsDeletePartnerEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeletePartnerEventSource'),
  }),
  json: DeletePartnerEventSourceRequestSchema,
})

export const postXAmzTargetAWSEventsDeleteRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DeleteRule'),
  }),
  json: DeleteRuleRequestSchema,
})

export const postXAmzTargetAWSEventsDescribeApiDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeApiDestination'),
  }),
  json: DescribeApiDestinationRequestSchema,
  response: DescribeApiDestinationResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeArchive'),
  }),
  json: DescribeArchiveRequestSchema,
  response: DescribeArchiveResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeConnection'),
  }),
  json: DescribeConnectionRequestSchema,
  response: DescribeConnectionResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeEndpoint'),
  }),
  json: DescribeEndpointRequestSchema,
  response: DescribeEndpointResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeEventBusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeEventBus'),
  }),
  json: DescribeEventBusRequestSchema,
  response: DescribeEventBusResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeEventSource'),
  }),
  json: DescribeEventSourceRequestSchema,
  response: DescribeEventSourceResponseSchema,
})

export const postXAmzTargetAWSEventsDescribePartnerEventSourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribePartnerEventSource'),
  }),
  json: DescribePartnerEventSourceRequestSchema,
  response: DescribePartnerEventSourceResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeReplayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeReplay'),
  }),
  json: DescribeReplayRequestSchema,
  response: DescribeReplayResponseSchema,
})

export const postXAmzTargetAWSEventsDescribeRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DescribeRule'),
  }),
  json: DescribeRuleRequestSchema,
  response: DescribeRuleResponseSchema,
})

export const postXAmzTargetAWSEventsDisableRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.DisableRule'),
  }),
  json: DisableRuleRequestSchema,
})

export const postXAmzTargetAWSEventsEnableRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.EnableRule'),
  }),
  json: EnableRuleRequestSchema,
})

export const postXAmzTargetAWSEventsListApiDestinationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListApiDestinations'),
  }),
  json: ListApiDestinationsRequestSchema,
  response: ListApiDestinationsResponseSchema,
})

export const postXAmzTargetAWSEventsListArchivesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListArchives'),
  }),
  json: ListArchivesRequestSchema,
  response: ListArchivesResponseSchema,
})

export const postXAmzTargetAWSEventsListConnectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListConnections'),
  }),
  json: ListConnectionsRequestSchema,
  response: ListConnectionsResponseSchema,
})

export const postXAmzTargetAWSEventsListEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListEndpoints'),
  }),
  json: ListEndpointsRequestSchema,
  response: ListEndpointsResponseSchema,
})

export const postXAmzTargetAWSEventsListEventBusesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListEventBuses'),
  }),
  json: ListEventBusesRequestSchema,
  response: ListEventBusesResponseSchema,
})

export const postXAmzTargetAWSEventsListEventSourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListEventSources'),
  }),
  json: ListEventSourcesRequestSchema,
  response: ListEventSourcesResponseSchema,
})

export const postXAmzTargetAWSEventsListPartnerEventSourceAccountsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListPartnerEventSourceAccounts'),
  }),
  json: ListPartnerEventSourceAccountsRequestSchema,
  response: ListPartnerEventSourceAccountsResponseSchema,
})

export const postXAmzTargetAWSEventsListPartnerEventSourcesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListPartnerEventSources'),
  }),
  json: ListPartnerEventSourcesRequestSchema,
  response: ListPartnerEventSourcesResponseSchema,
})

export const postXAmzTargetAWSEventsListReplaysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListReplays'),
  }),
  json: ListReplaysRequestSchema,
  response: ListReplaysResponseSchema,
})

export const postXAmzTargetAWSEventsListRuleNamesByTargetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListRuleNamesByTarget'),
  }),
  json: ListRuleNamesByTargetRequestSchema,
  response: ListRuleNamesByTargetResponseSchema,
})

export const postXAmzTargetAWSEventsListRulesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListRules'),
  }),
  json: ListRulesRequestSchema,
  response: ListRulesResponseSchema,
})

export const postXAmzTargetAWSEventsListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSEventsListTargetsByRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.ListTargetsByRule'),
  }),
  json: ListTargetsByRuleRequestSchema,
  response: ListTargetsByRuleResponseSchema,
})

export const postXAmzTargetAWSEventsPutEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.PutEvents'),
  }),
  json: PutEventsRequestSchema,
  response: PutEventsResponseSchema,
})

export const postXAmzTargetAWSEventsPutPartnerEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.PutPartnerEvents'),
  }),
  json: PutPartnerEventsRequestSchema,
  response: PutPartnerEventsResponseSchema,
})

export const postXAmzTargetAWSEventsPutPermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.PutPermission'),
  }),
  json: PutPermissionRequestSchema,
})

export const postXAmzTargetAWSEventsPutRuleHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.PutRule'),
  }),
  json: PutRuleRequestSchema,
  response: PutRuleResponseSchema,
})

export const postXAmzTargetAWSEventsPutTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.PutTargets'),
  }),
  json: PutTargetsRequestSchema,
  response: PutTargetsResponseSchema,
})

export const postXAmzTargetAWSEventsRemovePermissionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.RemovePermission'),
  }),
  json: RemovePermissionRequestSchema,
})

export const postXAmzTargetAWSEventsRemoveTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.RemoveTargets'),
  }),
  json: RemoveTargetsRequestSchema,
  response: RemoveTargetsResponseSchema,
})

export const postXAmzTargetAWSEventsStartReplayHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.StartReplay'),
  }),
  json: StartReplayRequestSchema,
  response: StartReplayResponseSchema,
})

export const postXAmzTargetAWSEventsTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSEventsTestEventPatternHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.TestEventPattern'),
  }),
  json: TestEventPatternRequestSchema,
  response: TestEventPatternResponseSchema,
})

export const postXAmzTargetAWSEventsUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSEventsUpdateApiDestinationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.UpdateApiDestination'),
  }),
  json: UpdateApiDestinationRequestSchema,
  response: UpdateApiDestinationResponseSchema,
})

export const postXAmzTargetAWSEventsUpdateArchiveHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.UpdateArchive'),
  }),
  json: UpdateArchiveRequestSchema,
  response: UpdateArchiveResponseSchema,
})

export const postXAmzTargetAWSEventsUpdateConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.UpdateConnection'),
  }),
  json: UpdateConnectionRequestSchema,
  response: UpdateConnectionResponseSchema,
})

export const postXAmzTargetAWSEventsUpdateEndpointHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSEvents.UpdateEndpoint'),
  }),
  json: UpdateEndpointRequestSchema,
  response: UpdateEndpointResponseSchema,
})

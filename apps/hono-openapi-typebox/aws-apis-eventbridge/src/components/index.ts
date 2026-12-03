import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EventSourceNameSchema = Type.String({
  ref: 'EventSourceName',
  pattern: 'aws\\.partner(/[\\.\\-_A-Za-z0-9]+){2,}',
  minLength: 1,
  maxLength: 256,
})

export type EventSourceName = Static<typeof EventSourceNameSchema>

export const ActivateEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the partner event source to activate.' }),
    ]),
  },
  { ref: 'ActivateEventSourceRequest' },
)

export type ActivateEventSourceRequest = Static<typeof ActivateEventSourceRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const InvalidStateExceptionSchema = Type.Any({ ref: 'InvalidStateException' })

export type InvalidStateException = Static<typeof InvalidStateExceptionSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const OperationDisabledExceptionSchema = Type.Any({ ref: 'OperationDisabledException' })

export type OperationDisabledException = Static<typeof OperationDisabledExceptionSchema>

export const ReplayArnSchema = Type.String({
  ref: 'ReplayArn',
  pattern: '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export type ReplayArn = Static<typeof ReplayArnSchema>

export const ReplayStateSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('CANCELLING'),
    Type.Literal('COMPLETED'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ReplayState' },
)

export type ReplayState = Static<typeof ReplayStateSchema>

export const ReplayStateReasonSchema = Type.String({
  ref: 'ReplayStateReason',
  pattern: '.*',
  maxLength: 512,
})

export type ReplayStateReason = Static<typeof ReplayStateReasonSchema>

export const CancelReplayResponseSchema = Type.Object(
  {
    ReplayArn: Type.Optional(
      Type.Intersect([
        ReplayArnSchema,
        Type.Any({ description: 'The ARN of the replay to cancel.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReplayStateSchema,
        Type.Any({ description: 'The current state of the replay.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ReplayStateReasonSchema,
        Type.Any({ description: 'The reason that the replay is in the current state.' }),
      ]),
    ),
  },
  { ref: 'CancelReplayResponse' },
)

export type CancelReplayResponse = Static<typeof CancelReplayResponseSchema>

export const ReplayNameSchema = Type.String({
  ref: 'ReplayName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type ReplayName = Static<typeof ReplayNameSchema>

export const CancelReplayRequestSchema = Type.Object(
  {
    ReplayName: Type.Intersect([
      ReplayNameSchema,
      Type.Any({ description: 'The name of the replay to cancel.' }),
    ]),
  },
  { ref: 'CancelReplayRequest' },
)

export type CancelReplayRequest = Static<typeof CancelReplayRequestSchema>

export const IllegalStatusExceptionSchema = Type.Any({ ref: 'IllegalStatusException' })

export type IllegalStatusException = Static<typeof IllegalStatusExceptionSchema>

export const ApiDestinationArnSchema = Type.String({
  ref: 'ApiDestinationArn',
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export type ApiDestinationArn = Static<typeof ApiDestinationArnSchema>

export const ApiDestinationStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'ApiDestinationState' },
)

export type ApiDestinationState = Static<typeof ApiDestinationStateSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CreateApiDestinationResponseSchema = Type.Object(
  {
    ApiDestinationArn: Type.Optional(
      Type.Intersect([
        ApiDestinationArnSchema,
        Type.Any({
          description: 'The ARN of the API destination that was created by the request.',
        }),
      ]),
    ),
    ApiDestinationState: Type.Optional(
      Type.Intersect([
        ApiDestinationStateSchema,
        Type.Any({
          description: 'The state of the API destination that was created by the request.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp indicating the time that the API destination was created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating the time that the API destination was last modified.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApiDestinationResponse' },
)

export type CreateApiDestinationResponse = Static<typeof CreateApiDestinationResponseSchema>

export const ApiDestinationNameSchema = Type.String({
  ref: 'ApiDestinationName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type ApiDestinationName = Static<typeof ApiDestinationNameSchema>

export const ApiDestinationDescriptionSchema = Type.String({
  ref: 'ApiDestinationDescription',
  pattern: '.*',
  maxLength: 512,
})

export type ApiDestinationDescription = Static<typeof ApiDestinationDescriptionSchema>

export const ConnectionArnSchema = Type.String({
  ref: 'ConnectionArn',
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export type ConnectionArn = Static<typeof ConnectionArnSchema>

export const HttpsEndpointSchema = Type.String({
  ref: 'HttpsEndpoint',
  pattern: "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
  minLength: 1,
  maxLength: 2048,
})

export type HttpsEndpoint = Static<typeof HttpsEndpointSchema>

export const ApiDestinationHttpMethodSchema = Type.Union(
  [
    Type.Literal('POST'),
    Type.Literal('GET'),
    Type.Literal('HEAD'),
    Type.Literal('OPTIONS'),
    Type.Literal('PUT'),
    Type.Literal('PATCH'),
    Type.Literal('DELETE'),
  ],
  { ref: 'ApiDestinationHttpMethod' },
)

export type ApiDestinationHttpMethod = Static<typeof ApiDestinationHttpMethodSchema>

export const ApiDestinationInvocationRateLimitPerSecondSchema = Type.Integer({
  ref: 'ApiDestinationInvocationRateLimitPerSecond',
  minimum: 1,
})

export type ApiDestinationInvocationRateLimitPerSecond = Static<
  typeof ApiDestinationInvocationRateLimitPerSecondSchema
>

export const CreateApiDestinationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ApiDestinationNameSchema,
      Type.Any({ description: 'The name for the API destination to create.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ApiDestinationDescriptionSchema,
        Type.Any({ description: 'A description for the API destination to create.' }),
      ]),
    ),
    ConnectionArn: Type.Intersect([
      ConnectionArnSchema,
      Type.Any({
        description:
          'The ARN of the connection to use for the API destination. The destination endpoint must support the authorization type specified for the connection.',
      }),
    ]),
    InvocationEndpoint: Type.Intersect([
      HttpsEndpointSchema,
      Type.Any({ description: 'The URL to the HTTP invocation endpoint for the API destination.' }),
    ]),
    HttpMethod: Type.Intersect([
      ApiDestinationHttpMethodSchema,
      Type.Any({
        description: 'The method to use for the request to the HTTP invocation endpoint.',
      }),
    ]),
    InvocationRateLimitPerSecond: Type.Optional(
      Type.Intersect([
        ApiDestinationInvocationRateLimitPerSecondSchema,
        Type.Any({
          description:
            'The maximum number of requests per second to send to the HTTP invocation endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApiDestinationRequest' },
)

export type CreateApiDestinationRequest = Static<typeof CreateApiDestinationRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ArchiveArnSchema = Type.String({
  ref: 'ArchiveArn',
  pattern: '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:.+\\/.+$',
  minLength: 1,
  maxLength: 1600,
})

export type ArchiveArn = Static<typeof ArchiveArnSchema>

export const ArchiveStateSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('DISABLED'),
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'ArchiveState' },
)

export type ArchiveState = Static<typeof ArchiveStateSchema>

export const ArchiveStateReasonSchema = Type.String({
  ref: 'ArchiveStateReason',
  pattern: '.*',
  maxLength: 512,
})

export type ArchiveStateReason = Static<typeof ArchiveStateReasonSchema>

export const CreateArchiveResponseSchema = Type.Object(
  {
    ArchiveArn: Type.Optional(
      Type.Intersect([
        ArchiveArnSchema,
        Type.Any({ description: 'The ARN of the archive that was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ArchiveStateSchema,
        Type.Any({ description: 'The state of the archive that was created.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ArchiveStateReasonSchema,
        Type.Any({ description: 'The reason that the archive is in the state.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the archive was created.' }),
      ]),
    ),
  },
  { ref: 'CreateArchiveResponse' },
)

export type CreateArchiveResponse = Static<typeof CreateArchiveResponseSchema>

export const ArchiveNameSchema = Type.String({
  ref: 'ArchiveName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 48,
})

export type ArchiveName = Static<typeof ArchiveNameSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 1600 })

export type Arn = Static<typeof ArnSchema>

export const ArchiveDescriptionSchema = Type.String({
  ref: 'ArchiveDescription',
  pattern: '.*',
  maxLength: 512,
})

export type ArchiveDescription = Static<typeof ArchiveDescriptionSchema>

export const EventPatternSchema = Type.String({ ref: 'EventPattern', maxLength: 4096 })

export type EventPattern = Static<typeof EventPatternSchema>

export const RetentionDaysSchema = Type.Integer({ ref: 'RetentionDays', minimum: 0 })

export type RetentionDays = Static<typeof RetentionDaysSchema>

export const CreateArchiveRequestSchema = Type.Object(
  {
    ArchiveName: Type.Intersect([
      ArchiveNameSchema,
      Type.Any({ description: 'The name for the archive to create.' }),
    ]),
    EventSourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the event bus that sends events to the archive.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ArchiveDescriptionSchema,
        Type.Any({ description: 'A description for the archive.' }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({ description: 'An event pattern to use to filter events sent to the archive.' }),
      ]),
    ),
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({
          description:
            'The number of days to retain events for. Default value is 0. If set to 0, events are retained indefinitely',
        }),
      ]),
    ),
  },
  { ref: 'CreateArchiveRequest' },
)

export type CreateArchiveRequest = Static<typeof CreateArchiveRequestSchema>

export const InvalidEventPatternExceptionSchema = Type.Any({ ref: 'InvalidEventPatternException' })

export type InvalidEventPatternException = Static<typeof InvalidEventPatternExceptionSchema>

export const ConnectionStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('AUTHORIZED'),
    Type.Literal('DEAUTHORIZED'),
    Type.Literal('AUTHORIZING'),
    Type.Literal('DEAUTHORIZING'),
  ],
  { ref: 'ConnectionState' },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const CreateConnectionResponseSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection that was created by the request.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection that was created by the request.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConnectionResponse' },
)

export type CreateConnectionResponse = Static<typeof CreateConnectionResponseSchema>

export const ConnectionNameSchema = Type.String({
  ref: 'ConnectionName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type ConnectionName = Static<typeof ConnectionNameSchema>

export const ConnectionDescriptionSchema = Type.String({
  ref: 'ConnectionDescription',
  pattern: '.*',
  maxLength: 512,
})

export type ConnectionDescription = Static<typeof ConnectionDescriptionSchema>

export const ConnectionAuthorizationTypeSchema = Type.Union(
  [Type.Literal('BASIC'), Type.Literal('OAUTH_CLIENT_CREDENTIALS'), Type.Literal('API_KEY')],
  { ref: 'ConnectionAuthorizationType' },
)

export type ConnectionAuthorizationType = Static<typeof ConnectionAuthorizationTypeSchema>

export const AuthHeaderParametersSchema = Type.String({
  ref: 'AuthHeaderParameters',
  pattern: '^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$',
  minLength: 1,
  maxLength: 512,
})

export type AuthHeaderParameters = Static<typeof AuthHeaderParametersSchema>

export const CreateConnectionBasicAuthRequestParametersSchema = Type.Object(
  {
    Username: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({ description: 'The user name to use for Basic authorization.' }),
    ]),
    Password: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({
        description: 'The password associated with the user name to use for Basic authorization.',
      }),
    ]),
  },
  {
    ref: 'CreateConnectionBasicAuthRequestParameters',
    description: 'Contains the Basic authorization parameters to use for the connection.',
  },
)

export type CreateConnectionBasicAuthRequestParameters = Static<
  typeof CreateConnectionBasicAuthRequestParametersSchema
>

export const CreateConnectionOAuthClientRequestParametersSchema = Type.Object(
  {
    ClientID: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({ description: 'The client ID to use for OAuth authorization for the connection.' }),
    ]),
    ClientSecret: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({
        description:
          'The client secret associated with the client ID to use for OAuth authorization for the connection.',
      }),
    ]),
  },
  {
    ref: 'CreateConnectionOAuthClientRequestParameters',
    description: 'Contains the Basic authorization parameters to use for the connection.',
  },
)

export type CreateConnectionOAuthClientRequestParameters = Static<
  typeof CreateConnectionOAuthClientRequestParametersSchema
>

export const ConnectionOAuthHttpMethodSchema = Type.Union(
  [Type.Literal('GET'), Type.Literal('POST'), Type.Literal('PUT')],
  { ref: 'ConnectionOAuthHttpMethod' },
)

export type ConnectionOAuthHttpMethod = Static<typeof ConnectionOAuthHttpMethodSchema>

export const HeaderKeySchema = Type.String({
  ref: 'HeaderKey',
  pattern: "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$",
  maxLength: 512,
})

export type HeaderKey = Static<typeof HeaderKeySchema>

export const HeaderValueSchema = Type.String({
  ref: 'HeaderValue',
  pattern: '^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$',
  maxLength: 512,
})

export type HeaderValue = Static<typeof HeaderValueSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ConnectionHeaderParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([HeaderKeySchema, Type.Any({ description: 'The key for the parameter.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        HeaderValueSchema,
        Type.Any({ description: 'The value associated with the key.' }),
      ]),
    ),
    IsValueSecret: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specified whether the value is a secret.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionHeaderParameter',
    description:
      'Additional parameter included in the header. You can include up to 100 additional header parameters per request. An event payload cannot exceed 64 KB.',
  },
)

export type ConnectionHeaderParameter = Static<typeof ConnectionHeaderParameterSchema>

export const ConnectionHeaderParametersListSchema = Type.Array(ConnectionHeaderParameterSchema, {
  ref: 'ConnectionHeaderParametersList',
  minItems: 0,
  maxItems: 100,
})

export type ConnectionHeaderParametersList = Static<typeof ConnectionHeaderParametersListSchema>

export const QueryStringKeySchema = Type.String({
  ref: 'QueryStringKey',
  pattern: '[^\\x00-\\x1F\\x7F]+',
  maxLength: 512,
})

export type QueryStringKey = Static<typeof QueryStringKeySchema>

export const QueryStringValueSchema = Type.String({
  ref: 'QueryStringValue',
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+',
  maxLength: 512,
})

export type QueryStringValue = Static<typeof QueryStringValueSchema>

export const ConnectionQueryStringParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        QueryStringKeySchema,
        Type.Any({ description: 'The key for a query string parameter.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        QueryStringValueSchema,
        Type.Any({
          description: 'The value associated with the key for the query string parameter.',
        }),
      ]),
    ),
    IsValueSecret: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the value is secret.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionQueryStringParameter',
    description:
      'Additional query string parameter for the connection. You can include up to 100 additional query string parameters per request. Each additional parameter counts towards the event payload size, which cannot exceed 64 KB.',
  },
)

export type ConnectionQueryStringParameter = Static<typeof ConnectionQueryStringParameterSchema>

export const ConnectionQueryStringParametersListSchema = Type.Array(
  ConnectionQueryStringParameterSchema,
  { ref: 'ConnectionQueryStringParametersList', minItems: 0, maxItems: 100 },
)

export type ConnectionQueryStringParametersList = Static<
  typeof ConnectionQueryStringParametersListSchema
>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ConnectionBodyParameterSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The key for the parameter.' })]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The value associated with the key.' }),
      ]),
    ),
    IsValueSecret: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specified whether the value is secret.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionBodyParameter',
    description:
      'Additional parameter included in the body. You can include up to 100 additional body parameters per request. An event payload cannot exceed 64 KB.',
  },
)

export type ConnectionBodyParameter = Static<typeof ConnectionBodyParameterSchema>

export const ConnectionBodyParametersListSchema = Type.Array(ConnectionBodyParameterSchema, {
  ref: 'ConnectionBodyParametersList',
  minItems: 0,
  maxItems: 100,
})

export type ConnectionBodyParametersList = Static<typeof ConnectionBodyParametersListSchema>

export const ConnectionHttpParametersSchema = Type.Object(
  {
    HeaderParameters: Type.Optional(
      Type.Intersect([
        ConnectionHeaderParametersListSchema,
        Type.Any({ description: 'Contains additional header parameters for the connection.' }),
      ]),
    ),
    QueryStringParameters: Type.Optional(
      Type.Intersect([
        ConnectionQueryStringParametersListSchema,
        Type.Any({
          description: 'Contains additional query string parameters for the connection.',
        }),
      ]),
    ),
    BodyParameters: Type.Optional(
      Type.Intersect([
        ConnectionBodyParametersListSchema,
        Type.Any({ description: 'Contains additional body string parameters for the connection.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionHttpParameters',
    description: 'Contains additional parameters for the connection.',
  },
)

export type ConnectionHttpParameters = Static<typeof ConnectionHttpParametersSchema>

export const CreateConnectionOAuthRequestParametersSchema = Type.Object(
  {
    ClientParameters: Type.Intersect([
      CreateConnectionOAuthClientRequestParametersSchema,
      Type.Any({
        description:
          'A <code>CreateConnectionOAuthClientRequestParameters</code> object that contains the client parameters for OAuth authorization.',
      }),
    ]),
    AuthorizationEndpoint: Type.Intersect([
      HttpsEndpointSchema,
      Type.Any({
        description:
          'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
      }),
    ]),
    HttpMethod: Type.Intersect([
      ConnectionOAuthHttpMethodSchema,
      Type.Any({ description: 'The method to use for the authorization request.' }),
    ]),
    OAuthHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description:
            'A <code>ConnectionHttpParameters</code> object that contains details about the additional parameters to use for the connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateConnectionOAuthRequestParameters',
    description: 'Contains the OAuth authorization parameters to use for the connection.',
  },
)

export type CreateConnectionOAuthRequestParameters = Static<
  typeof CreateConnectionOAuthRequestParametersSchema
>

export const CreateConnectionApiKeyAuthRequestParametersSchema = Type.Object(
  {
    ApiKeyName: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({ description: 'The name of the API key to use for authorization.' }),
    ]),
    ApiKeyValue: Type.Intersect([
      AuthHeaderParametersSchema,
      Type.Any({ description: 'The value for the API key to use for authorization.' }),
    ]),
  },
  {
    ref: 'CreateConnectionApiKeyAuthRequestParameters',
    description: 'Contains the API key authorization parameters for the connection.',
  },
)

export type CreateConnectionApiKeyAuthRequestParameters = Static<
  typeof CreateConnectionApiKeyAuthRequestParametersSchema
>

export const CreateConnectionAuthRequestParametersSchema = Type.Object(
  {
    BasicAuthParameters: Type.Optional(
      Type.Intersect([
        CreateConnectionBasicAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>CreateConnectionBasicAuthRequestParameters</code> object that contains the Basic authorization parameters to use for the connection.',
        }),
      ]),
    ),
    OAuthParameters: Type.Optional(
      Type.Intersect([
        CreateConnectionOAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>CreateConnectionOAuthRequestParameters</code> object that contains the OAuth authorization parameters to use for the connection.',
        }),
      ]),
    ),
    ApiKeyAuthParameters: Type.Optional(
      Type.Intersect([
        CreateConnectionApiKeyAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>CreateConnectionApiKeyAuthRequestParameters</code> object that contains the API key authorization parameters to use for the connection.',
        }),
      ]),
    ),
    InvocationHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description:
            'A <code>ConnectionHttpParameters</code> object that contains the API key authorization parameters to use for the connection. Note that if you include additional parameters for the target of a rule via <code>HttpParameters</code>, including query strings, the parameters added for the connection take precedence.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateConnectionAuthRequestParameters',
    description: 'Contains the authorization parameters for the connection.',
  },
)

export type CreateConnectionAuthRequestParameters = Static<
  typeof CreateConnectionAuthRequestParametersSchema
>

export const CreateConnectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name for the connection to create.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ConnectionDescriptionSchema,
        Type.Any({ description: 'A description for the connection to create.' }),
      ]),
    ),
    AuthorizationType: Type.Intersect([
      ConnectionAuthorizationTypeSchema,
      Type.Any({
        description:
          '<p>The type of authorization to use for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
      }),
    ]),
    AuthParameters: Type.Intersect([
      CreateConnectionAuthRequestParametersSchema,
      Type.Any({
        description:
          'A <code>CreateConnectionAuthRequestParameters</code> object that contains the authorization parameters to use to authorize with the endpoint. ',
      }),
    ]),
  },
  { ref: 'CreateConnectionRequest' },
)

export type CreateConnectionRequest = Static<typeof CreateConnectionRequestSchema>

export const EndpointNameSchema = Type.String({
  ref: 'EndpointName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type EndpointName = Static<typeof EndpointNameSchema>

export const EndpointArnSchema = Type.String({
  ref: 'EndpointArn',
  pattern:
    '^arn:aws([a-z]|\\-)*:events:([a-z]|\\d|\\-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export type EndpointArn = Static<typeof EndpointArnSchema>

export const HealthCheckSchema = Type.String({
  ref: 'HealthCheck',
  pattern: '^arn:aws([a-z]|\\-)*:route53:::healthcheck/[\\-a-z0-9]+$',
  minLength: 1,
  maxLength: 1600,
})

export type HealthCheck = Static<typeof HealthCheckSchema>

export const PrimarySchema = Type.Object(
  {
    HealthCheck: Type.Intersect([
      HealthCheckSchema,
      Type.Any({
        description:
          'The ARN of the health check used by the endpoint to determine whether failover is triggered.',
      }),
    ]),
  },
  { ref: 'Primary', description: 'The primary Region of the endpoint.' },
)

export type Primary = Static<typeof PrimarySchema>

export const RouteSchema = Type.String({
  ref: 'Route',
  pattern: '^[\\-a-z0-9]+$',
  minLength: 9,
  maxLength: 20,
})

export type Route = Static<typeof RouteSchema>

export const SecondarySchema = Type.Object(
  {
    Route: Type.Intersect([
      RouteSchema,
      Type.Any({ description: 'Defines the secondary Region.' }),
    ]),
  },
  {
    ref: 'Secondary',
    description:
      'The secondary Region that processes events when failover is triggered or replication is enabled.',
  },
)

export type Secondary = Static<typeof SecondarySchema>

export const FailoverConfigSchema = Type.Object(
  {
    Primary: Type.Intersect([
      PrimarySchema,
      Type.Any({ description: 'The main Region of the endpoint.' }),
    ]),
    Secondary: Type.Intersect([
      SecondarySchema,
      Type.Any({
        description:
          'The Region that events are routed to when failover is triggered or event replication is enabled.',
      }),
    ]),
  },
  {
    ref: 'FailoverConfig',
    description:
      "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
  },
)

export type FailoverConfig = Static<typeof FailoverConfigSchema>

export const RoutingConfigSchema = Type.Object(
  {
    FailoverConfig: Type.Intersect([
      FailoverConfigSchema,
      Type.Any({
        description:
          "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
      }),
    ]),
  },
  { ref: 'RoutingConfig', description: 'The routing configuration of the endpoint.' },
)

export type RoutingConfig = Static<typeof RoutingConfigSchema>

export const ReplicationStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ReplicationState' },
)

export type ReplicationState = Static<typeof ReplicationStateSchema>

export const ReplicationConfigSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        ReplicationStateSchema,
        Type.Any({ description: 'The state of event replication.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationConfig',
    description: 'Endpoints can replicate all events to the secondary Region.',
  },
)

export type ReplicationConfig = Static<typeof ReplicationConfigSchema>

export const NonPartnerEventBusArnSchema = Type.String({
  ref: 'NonPartnerEventBusArn',
  pattern: '^arn:aws[a-z-]*:events:[a-z]{2}-[a-z-]+-\\d+:\\d{12}:event-bus/[\\w.-]+$',
  minLength: 1,
  maxLength: 512,
})

export type NonPartnerEventBusArn = Static<typeof NonPartnerEventBusArnSchema>

export const EndpointEventBusSchema = Type.Object(
  {
    EventBusArn: Type.Intersect([
      NonPartnerEventBusArnSchema,
      Type.Any({ description: 'The ARN of the event bus the endpoint is associated with.' }),
    ]),
  },
  { ref: 'EndpointEventBus', description: 'The event buses the endpoint is associated with.' },
)

export type EndpointEventBus = Static<typeof EndpointEventBusSchema>

export const EndpointEventBusListSchema = Type.Array(EndpointEventBusSchema, {
  ref: 'EndpointEventBusList',
  minItems: 2,
  maxItems: 2,
})

export type EndpointEventBusList = Static<typeof EndpointEventBusListSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: '^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$',
  minLength: 1,
  maxLength: 256,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const EndpointStateSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'EndpointState' },
)

export type EndpointState = Static<typeof EndpointStateSchema>

export const CreateEndpointResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EndpointNameSchema,
        Type.Any({ description: 'The name of the endpoint that was created by this request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        EndpointArnSchema,
        Type.Any({ description: 'The ARN of the endpoint that was created by this request.' }),
      ]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        RoutingConfigSchema,
        Type.Any({ description: 'The routing configuration defined by this request.' }),
      ]),
    ),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description: 'Whether event replication was enabled or disabled by this request.',
        }),
      ]),
    ),
    EventBuses: Type.Optional(
      Type.Intersect([
        EndpointEventBusListSchema,
        Type.Any({ description: 'The event buses used by this request.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The ARN of the role used by event replication for this request.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EndpointStateSchema,
        Type.Any({ description: 'The state of the endpoint that was created by this request.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointResponse' },
)

export type CreateEndpointResponse = Static<typeof CreateEndpointResponseSchema>

export const EndpointDescriptionSchema = Type.String({
  ref: 'EndpointDescription',
  pattern: '.*',
  maxLength: 512,
})

export type EndpointDescription = Static<typeof EndpointDescriptionSchema>

export const CreateEndpointRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EndpointNameSchema,
      Type.Any({
        description:
          'The name of the global endpoint. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EndpointDescriptionSchema,
        Type.Any({ description: 'A description of the global endpoint.' }),
      ]),
    ),
    RoutingConfig: Type.Intersect([
      RoutingConfigSchema,
      Type.Any({
        description:
          'Configure the routing policy, including the health check and secondary Region..',
      }),
    ]),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description:
            "Enable or disable event replication. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
        }),
      ]),
    ),
    EventBuses: Type.Intersect([
      EndpointEventBusListSchema,
      Type.Any({
        description:
          '<p>Define the event buses used. </p> <important> <p>The names of the event buses must be identical in each Region.</p> </important>',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({ description: 'The ARN of the role used for replication.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointRequest' },
)

export type CreateEndpointRequest = Static<typeof CreateEndpointRequestSchema>

export const CreateEventBusResponseSchema = Type.Object(
  {
    EventBusArn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the new event bus.' })]),
    ),
  },
  { ref: 'CreateEventBusResponse' },
)

export type CreateEventBusResponse = Static<typeof CreateEventBusResponseSchema>

export const EventBusNameSchema = Type.String({
  ref: 'EventBusName',
  pattern: '[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export type EventBusName = Static<typeof EventBusNameSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value for the specified tag key.' }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair associated with an Amazon Web Services resource. In EventBridge, rules and event buses support tagging.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateEventBusRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventBusNameSchema,
      Type.Any({
        description:
          "<p>The name of the new event bus. </p> <p>Custom event bus names can't contain the <code>/</code> character, but you can use the <code>/</code> character in partner event bus names. In addition, for partner event buses, the name must exactly match the name of the partner event source that this event bus is matched to.</p> <p>You can't use the name <code>default</code> for a custom event bus, as this name is already used for your account's default event bus.</p>",
      }),
    ]),
    EventSourceName: Type.Optional(
      Type.Intersect([
        EventSourceNameSchema,
        Type.Any({
          description:
            'If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags to associate with the event bus.' }),
      ]),
    ),
  },
  { ref: 'CreateEventBusRequest' },
)

export type CreateEventBusRequest = Static<typeof CreateEventBusRequestSchema>

export const CreatePartnerEventSourceResponseSchema = Type.Object(
  {
    EventSourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the partner event source.' }),
      ]),
    ),
  },
  { ref: 'CreatePartnerEventSourceResponse' },
)

export type CreatePartnerEventSourceResponse = Static<typeof CreatePartnerEventSourceResponseSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const CreatePartnerEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({
        description:
          'The name of the partner event source. This name must be unique and must be in the format <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code>. The Amazon Web Services account that wants to use this partner event source must create a partner event bus with a name that matches the name of the partner event source.',
      }),
    ]),
    Account: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID that is permitted to create a matching partner event bus for this partner event source.',
      }),
    ]),
  },
  { ref: 'CreatePartnerEventSourceRequest' },
)

export type CreatePartnerEventSourceRequest = Static<typeof CreatePartnerEventSourceRequestSchema>

export const DeactivateEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the partner event source to deactivate.' }),
    ]),
  },
  { ref: 'DeactivateEventSourceRequest' },
)

export type DeactivateEventSourceRequest = Static<typeof DeactivateEventSourceRequestSchema>

export const DeauthorizeConnectionResponseSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection that authorization was removed from.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last updated.',
        }),
      ]),
    ),
    LastAuthorizedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
      ]),
    ),
  },
  { ref: 'DeauthorizeConnectionResponse' },
)

export type DeauthorizeConnectionResponse = Static<typeof DeauthorizeConnectionResponseSchema>

export const DeauthorizeConnectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the connection to remove authorization from.' }),
    ]),
  },
  { ref: 'DeauthorizeConnectionRequest' },
)

export type DeauthorizeConnectionRequest = Static<typeof DeauthorizeConnectionRequestSchema>

export const DeleteApiDestinationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApiDestinationResponse' },
)

export type DeleteApiDestinationResponse = Static<typeof DeleteApiDestinationResponseSchema>

export const DeleteApiDestinationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ApiDestinationNameSchema,
      Type.Any({ description: 'The name of the destination to delete.' }),
    ]),
  },
  { ref: 'DeleteApiDestinationRequest' },
)

export type DeleteApiDestinationRequest = Static<typeof DeleteApiDestinationRequestSchema>

export const DeleteArchiveResponseSchema = Type.Object({}, { ref: 'DeleteArchiveResponse' })

export type DeleteArchiveResponse = Static<typeof DeleteArchiveResponseSchema>

export const DeleteArchiveRequestSchema = Type.Object(
  {
    ArchiveName: Type.Intersect([
      ArchiveNameSchema,
      Type.Any({ description: 'The name of the archive to delete.' }),
    ]),
  },
  { ref: 'DeleteArchiveRequest' },
)

export type DeleteArchiveRequest = Static<typeof DeleteArchiveRequestSchema>

export const DeleteConnectionResponseSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection that was deleted.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection before it was deleted.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp for the time that the connection was last modified before it was deleted.',
        }),
      ]),
    ),
    LastAuthorizedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp for the time that the connection was last authorized before it wa deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteConnectionResponse' },
)

export type DeleteConnectionResponse = Static<typeof DeleteConnectionResponseSchema>

export const DeleteConnectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the connection to delete.' }),
    ]),
  },
  { ref: 'DeleteConnectionRequest' },
)

export type DeleteConnectionRequest = Static<typeof DeleteConnectionRequestSchema>

export const DeleteEndpointResponseSchema = Type.Object({}, { ref: 'DeleteEndpointResponse' })

export type DeleteEndpointResponse = Static<typeof DeleteEndpointResponseSchema>

export const DeleteEndpointRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EndpointNameSchema,
      Type.Any({
        description:
          'The name of the endpoint you want to delete. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>..',
      }),
    ]),
  },
  { ref: 'DeleteEndpointRequest' },
)

export type DeleteEndpointRequest = Static<typeof DeleteEndpointRequestSchema>

export const DeleteEventBusRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventBusNameSchema,
      Type.Any({ description: 'The name of the event bus to delete.' }),
    ]),
  },
  { ref: 'DeleteEventBusRequest' },
)

export type DeleteEventBusRequest = Static<typeof DeleteEventBusRequestSchema>

export const DeletePartnerEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the event source to delete.' }),
    ]),
    Account: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The Amazon Web Services account ID of the Amazon Web Services customer that the event source was created for.',
      }),
    ]),
  },
  { ref: 'DeletePartnerEventSourceRequest' },
)

export type DeletePartnerEventSourceRequest = Static<typeof DeletePartnerEventSourceRequestSchema>

export const RuleNameSchema = Type.String({
  ref: 'RuleName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type RuleName = Static<typeof RuleNameSchema>

export const EventBusNameOrArnSchema = Type.String({
  ref: 'EventBusNameOrArn',
  pattern:
    '(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 1600,
})

export type EventBusNameOrArn = Static<typeof EventBusNameOrArnSchema>

export const DeleteRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to delete the rule. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRuleRequest' },
)

export type DeleteRuleRequest = Static<typeof DeleteRuleRequestSchema>

export const ManagedRuleExceptionSchema = Type.Any({ ref: 'ManagedRuleException' })

export type ManagedRuleException = Static<typeof ManagedRuleExceptionSchema>

export const DescribeApiDestinationResponseSchema = Type.Object(
  {
    ApiDestinationArn: Type.Optional(
      Type.Intersect([
        ApiDestinationArnSchema,
        Type.Any({ description: 'The ARN of the API destination retrieved.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ApiDestinationNameSchema,
        Type.Any({ description: 'The name of the API destination retrieved.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ApiDestinationDescriptionSchema,
        Type.Any({ description: 'The description for the API destination retrieved.' }),
      ]),
    ),
    ApiDestinationState: Type.Optional(
      Type.Intersect([
        ApiDestinationStateSchema,
        Type.Any({ description: 'The state of the API destination retrieved.' }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({
          description: 'The ARN of the connection specified for the API destination retrieved.',
        }),
      ]),
    ),
    InvocationEndpoint: Type.Optional(
      Type.Intersect([
        HttpsEndpointSchema,
        Type.Any({ description: 'The URL to use to connect to the HTTP endpoint.' }),
      ]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([
        ApiDestinationHttpMethodSchema,
        Type.Any({ description: 'The method to use to connect to the HTTP endpoint.' }),
      ]),
    ),
    InvocationRateLimitPerSecond: Type.Optional(
      Type.Intersect([
        ApiDestinationInvocationRateLimitPerSecondSchema,
        Type.Any({
          description:
            'The maximum number of invocations per second to specified for the API destination. Note that if you set the invocation rate maximum to a value lower the rate necessary to send all events received on to the destination HTTP endpoint, some events may not be delivered within the 24-hour retry window. If you plan to set the rate lower than the rate necessary to deliver all events, consider using a dead-letter queue to catch events that are not delivered within 24 hours.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was last modified.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeApiDestinationResponse' },
)

export type DescribeApiDestinationResponse = Static<typeof DescribeApiDestinationResponseSchema>

export const DescribeApiDestinationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ApiDestinationNameSchema,
      Type.Any({ description: 'The name of the API destination to retrieve.' }),
    ]),
  },
  { ref: 'DescribeApiDestinationRequest' },
)

export type DescribeApiDestinationRequest = Static<typeof DescribeApiDestinationRequestSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const DescribeArchiveResponseSchema = Type.Object(
  {
    ArchiveArn: Type.Optional(
      Type.Intersect([ArchiveArnSchema, Type.Any({ description: 'The ARN of the archive.' })]),
    ),
    ArchiveName: Type.Optional(
      Type.Intersect([ArchiveNameSchema, Type.Any({ description: 'The name of the archive.' })]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the event source associated with the archive.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ArchiveDescriptionSchema,
        Type.Any({ description: 'The description of the archive.' }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({ description: 'The event pattern used to filter events sent to the archive.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([ArchiveStateSchema, Type.Any({ description: 'The state of the archive.' })]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ArchiveStateReasonSchema,
        Type.Any({ description: 'The reason that the archive is in the state.' }),
      ]),
    ),
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({ description: 'The number of days to retain events for in the archive.' }),
      ]),
    ),
    SizeBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size of the archive in bytes.' })]),
    ),
    EventCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of events in the archive.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the archive was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeArchiveResponse' },
)

export type DescribeArchiveResponse = Static<typeof DescribeArchiveResponseSchema>

export const DescribeArchiveRequestSchema = Type.Object(
  {
    ArchiveName: Type.Intersect([
      ArchiveNameSchema,
      Type.Any({ description: 'The name of the archive to retrieve.' }),
    ]),
  },
  { ref: 'DescribeArchiveRequest' },
)

export type DescribeArchiveRequest = Static<typeof DescribeArchiveRequestSchema>

export const ConnectionStateReasonSchema = Type.String({
  ref: 'ConnectionStateReason',
  pattern: '.*',
  maxLength: 512,
})

export type ConnectionStateReason = Static<typeof ConnectionStateReasonSchema>

export const SecretsManagerSecretArnSchema = Type.String({
  ref: 'SecretsManagerSecretArn',
  pattern:
    '^arn:aws([a-z]|\\-)*:secretsmanager:([a-z]|\\d|\\-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$',
  minLength: 20,
  maxLength: 2048,
})

export type SecretsManagerSecretArn = Static<typeof SecretsManagerSecretArnSchema>

export const ConnectionBasicAuthResponseParametersSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({ description: 'The user name to use for Basic authorization.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectionBasicAuthResponseParameters',
    description:
      'Contains the authorization parameters for the connection if Basic is specified as the authorization type.',
  },
)

export type ConnectionBasicAuthResponseParameters = Static<
  typeof ConnectionBasicAuthResponseParametersSchema
>

export const ConnectionOAuthClientResponseParametersSchema = Type.Object(
  {
    ClientID: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({
          description: 'The client ID associated with the response to the connection request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionOAuthClientResponseParameters',
    description:
      'Contains the client response parameters for the connection when OAuth is specified as the authorization type.',
  },
)

export type ConnectionOAuthClientResponseParameters = Static<
  typeof ConnectionOAuthClientResponseParametersSchema
>

export const ConnectionOAuthResponseParametersSchema = Type.Object(
  {
    ClientParameters: Type.Optional(
      Type.Intersect([
        ConnectionOAuthClientResponseParametersSchema,
        Type.Any({
          description:
            'A <code>ConnectionOAuthClientResponseParameters</code> object that contains details about the client parameters returned when OAuth is specified as the authorization type.',
        }),
      ]),
    ),
    AuthorizationEndpoint: Type.Optional(
      Type.Intersect([
        HttpsEndpointSchema,
        Type.Any({ description: 'The URL to the HTTP endpoint that authorized the request.' }),
      ]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([
        ConnectionOAuthHttpMethodSchema,
        Type.Any({ description: 'The method used to connect to the HTTP endpoint.' }),
      ]),
    ),
    OAuthHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description: 'The additional HTTP parameters used for the OAuth authorization request.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionOAuthResponseParameters',
    description:
      'Contains the response parameters when OAuth is specified as the authorization type.',
  },
)

export type ConnectionOAuthResponseParameters = Static<
  typeof ConnectionOAuthResponseParametersSchema
>

export const ConnectionApiKeyAuthResponseParametersSchema = Type.Object(
  {
    ApiKeyName: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({
          description:
            'The name of the header to use for the <code>APIKeyValue</code> used for authorization.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionApiKeyAuthResponseParameters',
    description:
      'Contains the authorization parameters for the connection if API Key is specified as the authorization type.',
  },
)

export type ConnectionApiKeyAuthResponseParameters = Static<
  typeof ConnectionApiKeyAuthResponseParametersSchema
>

export const ConnectionAuthResponseParametersSchema = Type.Object(
  {
    BasicAuthParameters: Type.Optional(
      Type.Intersect([
        ConnectionBasicAuthResponseParametersSchema,
        Type.Any({ description: 'The authorization parameters for Basic authorization.' }),
      ]),
    ),
    OAuthParameters: Type.Optional(
      Type.Intersect([
        ConnectionOAuthResponseParametersSchema,
        Type.Any({ description: 'The OAuth parameters to use for authorization.' }),
      ]),
    ),
    ApiKeyAuthParameters: Type.Optional(
      Type.Intersect([
        ConnectionApiKeyAuthResponseParametersSchema,
        Type.Any({ description: 'The API Key parameters to use for authorization.' }),
      ]),
    ),
    InvocationHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description:
            'Additional parameters for the connection that are passed through with every invocation to the HTTP endpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConnectionAuthResponseParameters',
    description: 'Contains the authorization parameters to use for the connection.',
  },
)

export type ConnectionAuthResponseParameters = Static<typeof ConnectionAuthResponseParametersSchema>

export const DescribeConnectionResponseSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection retrieved.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The name of the connection retrieved.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ConnectionDescriptionSchema,
        Type.Any({ description: 'The description for the connection retrieved.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection retrieved.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ConnectionStateReasonSchema,
        Type.Any({
          description: 'The reason that the connection is in the current connection state.',
        }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        ConnectionAuthorizationTypeSchema,
        Type.Any({ description: 'The type of authorization specified for the connection.' }),
      ]),
    ),
    SecretArn: Type.Optional(
      Type.Intersect([
        SecretsManagerSecretArnSchema,
        Type.Any({
          description:
            'The ARN of the secret created from the authorization parameters specified for the connection.',
        }),
      ]),
    ),
    AuthParameters: Type.Optional(
      Type.Intersect([
        ConnectionAuthResponseParametersSchema,
        Type.Any({ description: 'The parameters to use for authorization for the connection.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last modified.',
        }),
      ]),
    ),
    LastAuthorizedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeConnectionResponse' },
)

export type DescribeConnectionResponse = Static<typeof DescribeConnectionResponseSchema>

export const DescribeConnectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the connection to retrieve.' }),
    ]),
  },
  { ref: 'DescribeConnectionRequest' },
)

export type DescribeConnectionRequest = Static<typeof DescribeConnectionRequestSchema>

export const EndpointIdSchema = Type.String({
  ref: 'EndpointId',
  pattern: '^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$',
  minLength: 1,
  maxLength: 50,
})

export type EndpointId = Static<typeof EndpointIdSchema>

export const EndpointUrlSchema = Type.String({
  ref: 'EndpointUrl',
  pattern: '^(https://)?[\\.\\-a-z0-9]+$',
  minLength: 1,
  maxLength: 256,
})

export type EndpointUrl = Static<typeof EndpointUrlSchema>

export const EndpointStateReasonSchema = Type.String({
  ref: 'EndpointStateReason',
  pattern: '.*',
  minLength: 1,
  maxLength: 512,
})

export type EndpointStateReason = Static<typeof EndpointStateReasonSchema>

export const DescribeEndpointResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EndpointNameSchema,
        Type.Any({ description: 'The name of the endpoint you asked for information about.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EndpointDescriptionSchema,
        Type.Any({
          description: 'The description of the endpoint you asked for information about.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        EndpointArnSchema,
        Type.Any({ description: 'The ARN of the endpoint you asked for information about.' }),
      ]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        RoutingConfigSchema,
        Type.Any({
          description: 'The routing configuration of the endpoint you asked for information about.',
        }),
      ]),
    ),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description:
            'Whether replication is enabled or disabled for the endpoint you asked for information about.',
        }),
      ]),
    ),
    EventBuses: Type.Optional(
      Type.Intersect([
        EndpointEventBusListSchema,
        Type.Any({
          description:
            'The event buses being used by the endpoint you asked for information about.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The ARN of the role used by the endpoint you asked for information about.',
        }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        EndpointIdSchema,
        Type.Any({ description: 'The ID of the endpoint you asked for information about.' }),
      ]),
    ),
    EndpointUrl: Type.Optional(
      Type.Intersect([
        EndpointUrlSchema,
        Type.Any({ description: 'The URL of the endpoint you asked for information about.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EndpointStateSchema,
        Type.Any({
          description: 'The current state of the endpoint you asked for information about.',
        }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        EndpointStateReasonSchema,
        Type.Any({
          description:
            'The reason the endpoint you asked for information about is in its current state.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the endpoint you asked for information about was created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The last time the endpoint you asked for information about was modified.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointResponse' },
)

export type DescribeEndpointResponse = Static<typeof DescribeEndpointResponseSchema>

export const HomeRegionSchema = Type.String({
  ref: 'HomeRegion',
  pattern: '^[\\-a-z0-9]+$',
  minLength: 9,
  maxLength: 20,
})

export type HomeRegion = Static<typeof HomeRegionSchema>

export const DescribeEndpointRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EndpointNameSchema,
      Type.Any({
        description:
          'The name of the endpoint you want to get information about. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
      }),
    ]),
    HomeRegion: Type.Optional(
      Type.Intersect([
        HomeRegionSchema,
        Type.Any({
          description:
            'The primary Region of the endpoint you want to get information about. For example <code>"HomeRegion": "us-east-1"</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointRequest' },
)

export type DescribeEndpointRequest = Static<typeof DescribeEndpointRequestSchema>

export const DescribeEventBusResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The name of the event bus. Currently, this is always <code>default</code>.',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the account permitted to write events to the current account.',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The policy that enables the external account to send events to your account.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventBusResponse' },
)

export type DescribeEventBusResponse = Static<typeof DescribeEventBusResponseSchema>

export const DescribeEventBusRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus to show details for. If you omit this, the default event bus is displayed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventBusRequest' },
)

export type DescribeEventBusRequest = Static<typeof DescribeEventBusRequestSchema>

export const EventSourceStateSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('ACTIVE'), Type.Literal('DELETED')],
  { ref: 'EventSourceState' },
)

export type EventSourceState = Static<typeof EventSourceStateSchema>

export const DescribeEventSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the partner event source.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the SaaS partner that created the event source.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event source was created.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the event source will expire if you do not create a matching event bus.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the partner event source.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EventSourceStateSchema,
        Type.Any({
          description:
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventSourceResponse' },
)

export type DescribeEventSourceResponse = Static<typeof DescribeEventSourceResponseSchema>

export const DescribeEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the partner event source to display the details of.' }),
    ]),
  },
  { ref: 'DescribeEventSourceRequest' },
)

export type DescribeEventSourceRequest = Static<typeof DescribeEventSourceRequestSchema>

export const DescribePartnerEventSourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event source.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event source.' })]),
    ),
  },
  { ref: 'DescribePartnerEventSourceResponse' },
)

export type DescribePartnerEventSourceResponse = Static<
  typeof DescribePartnerEventSourceResponseSchema
>

export const DescribePartnerEventSourceRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({ description: 'The name of the event source to display.' }),
    ]),
  },
  { ref: 'DescribePartnerEventSourceRequest' },
)

export type DescribePartnerEventSourceRequest = Static<
  typeof DescribePartnerEventSourceRequestSchema
>

export const ReplayDescriptionSchema = Type.String({
  ref: 'ReplayDescription',
  pattern: '.*',
  maxLength: 512,
})

export type ReplayDescription = Static<typeof ReplayDescriptionSchema>

export const ReplayDestinationFiltersSchema = Type.Array(ArnSchema, {
  ref: 'ReplayDestinationFilters',
})

export type ReplayDestinationFilters = Static<typeof ReplayDestinationFiltersSchema>

export const ReplayDestinationSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the event bus to replay event to. You can replay events only to the event bus specified to create the archive.',
      }),
    ]),
    FilterArns: Type.Optional(
      Type.Intersect([
        ReplayDestinationFiltersSchema,
        Type.Any({ description: 'A list of ARNs for rules to replay events to.' }),
      ]),
    ),
  },
  {
    ref: 'ReplayDestination',
    description: 'A <code>ReplayDestination</code> object that contains details about a replay.',
  },
)

export type ReplayDestination = Static<typeof ReplayDestinationSchema>

export const DescribeReplayResponseSchema = Type.Object(
  {
    ReplayName: Type.Optional(
      Type.Intersect([ReplayNameSchema, Type.Any({ description: 'The name of the replay.' })]),
    ),
    ReplayArn: Type.Optional(
      Type.Intersect([ReplayArnSchema, Type.Any({ description: 'The ARN of the replay.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ReplayDescriptionSchema,
        Type.Any({ description: 'The description of the replay.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReplayStateSchema,
        Type.Any({ description: 'The current state of the replay.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ReplayStateReasonSchema,
        Type.Any({ description: 'The reason that the replay is in the current state.' }),
      ]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the archive events were replayed from.' }),
      ]),
    ),
    Destination: Type.Optional(
      Type.Intersect([
        ReplayDestinationSchema,
        Type.Any({
          description:
            'A <code>ReplayDestination</code> object that contains details about the replay.',
        }),
      ]),
    ),
    EventStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time stamp of the first event that was last replayed from the archive.',
        }),
      ]),
    ),
    EventEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time stamp for the last event that was replayed from the archive.',
        }),
      ]),
    ),
    EventLastReplayedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the event was last replayed.' }),
      ]),
    ),
    ReplayStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the replay started.' }),
      ]),
    ),
    ReplayEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the replay stopped.' }),
      ]),
    ),
  },
  { ref: 'DescribeReplayResponse' },
)

export type DescribeReplayResponse = Static<typeof DescribeReplayResponseSchema>

export const DescribeReplayRequestSchema = Type.Object(
  {
    ReplayName: Type.Intersect([
      ReplayNameSchema,
      Type.Any({ description: 'The name of the replay to retrieve.' }),
    ]),
  },
  { ref: 'DescribeReplayRequest' },
)

export type DescribeReplayRequest = Static<typeof DescribeReplayRequestSchema>

export const RuleArnSchema = Type.String({ ref: 'RuleArn', minLength: 1, maxLength: 1600 })

export type RuleArn = Static<typeof RuleArnSchema>

export const ScheduleExpressionSchema = Type.String({ ref: 'ScheduleExpression', maxLength: 256 })

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const RuleStateSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'RuleState',
})

export type RuleState = Static<typeof RuleStateSchema>

export const RuleDescriptionSchema = Type.String({ ref: 'RuleDescription', maxLength: 512 })

export type RuleDescription = Static<typeof RuleDescriptionSchema>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 1, maxLength: 1600 })

export type RoleArn = Static<typeof RoleArnSchema>

export const ManagedBySchema = Type.String({ ref: 'ManagedBy', minLength: 1, maxLength: 128 })

export type ManagedBy = Static<typeof ManagedBySchema>

export const CreatedBySchema = Type.String({ ref: 'CreatedBy', minLength: 1, maxLength: 128 })

export type CreatedBy = Static<typeof CreatedBySchema>

export const DescribeRuleResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        RuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({
          description:
            'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)".',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RuleStateSchema,
        Type.Any({ description: 'Specifies whether the rule is enabled or disabled.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RuleDescriptionSchema,
        Type.Any({ description: 'The description of the rule.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the IAM role associated with the rule.',
        }),
      ]),
    ),
    ManagedBy: Type.Optional(
      Type.Intersect([
        ManagedBySchema,
        Type.Any({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, this field displays the principal name of the Amazon Web Services service that created the rule.',
        }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameSchema,
        Type.Any({ description: 'The name of the event bus associated with the rule.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description:
            'The account ID of the user that created the rule. If you use <code>PutRule</code> to put a rule on an event bus in another account, the other account is the owner of the rule, and the rule ARN includes the account ID for that account. However, the value for <code>CreatedBy</code> is the account ID as the account that created the rule in the other account.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuleResponse' },
)

export type DescribeRuleResponse = Static<typeof DescribeRuleResponseSchema>

export const DescribeRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuleRequest' },
)

export type DescribeRuleRequest = Static<typeof DescribeRuleRequestSchema>

export const DisableRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'DisableRuleRequest' },
)

export type DisableRuleRequest = Static<typeof DisableRuleRequestSchema>

export const EnableRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'EnableRuleRequest' },
)

export type EnableRuleRequest = Static<typeof EnableRuleRequestSchema>

export const ApiDestinationSchema = Type.Object(
  {
    ApiDestinationArn: Type.Optional(
      Type.Intersect([
        ApiDestinationArnSchema,
        Type.Any({ description: 'The ARN of the API destination.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ApiDestinationNameSchema,
        Type.Any({ description: 'The name of the API destination.' }),
      ]),
    ),
    ApiDestinationState: Type.Optional(
      Type.Intersect([
        ApiDestinationStateSchema,
        Type.Any({ description: 'The state of the API destination.' }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection specified for the API destination.' }),
      ]),
    ),
    InvocationEndpoint: Type.Optional(
      Type.Intersect([
        HttpsEndpointSchema,
        Type.Any({ description: 'The URL to the endpoint for the API destination.' }),
      ]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([
        ApiDestinationHttpMethodSchema,
        Type.Any({ description: 'The method to use to connect to the HTTP endpoint.' }),
      ]),
    ),
    InvocationRateLimitPerSecond: Type.Optional(
      Type.Intersect([
        ApiDestinationInvocationRateLimitPerSecondSchema,
        Type.Any({
          description: 'The maximum number of invocations per second to send to the HTTP endpoint.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was last modified.',
        }),
      ]),
    ),
  },
  { ref: 'ApiDestination', description: 'Contains details about an API destination.' },
)

export type ApiDestination = Static<typeof ApiDestinationSchema>

export const ApiDestinationResponseListSchema = Type.Array(ApiDestinationSchema, {
  ref: 'ApiDestinationResponseList',
})

export type ApiDestinationResponseList = Static<typeof ApiDestinationResponseListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 2048 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListApiDestinationsResponseSchema = Type.Object(
  {
    ApiDestinations: Type.Optional(
      Type.Intersect([
        ApiDestinationResponseListSchema,
        Type.Any({
          description:
            'An array of <code>ApiDestination</code> objects that include information about an API destination.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListApiDestinationsResponse' },
)

export type ListApiDestinationsResponse = Static<typeof ListApiDestinationsResponseSchema>

export const LimitMax100Schema = Type.Integer({ ref: 'LimitMax100', minimum: 1, maximum: 100 })

export type LimitMax100 = Static<typeof LimitMax100Schema>

export const ListApiDestinationsRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        ApiDestinationNameSchema,
        Type.Any({
          description:
            'A name prefix to filter results returned. Only API destinations with a name that starts with the prefix are returned.',
        }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection specified for the API destination.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({
          description: 'The maximum number of API destinations to include in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListApiDestinationsRequest' },
)

export type ListApiDestinationsRequest = Static<typeof ListApiDestinationsRequestSchema>

export const ArchiveSchema = Type.Object(
  {
    ArchiveName: Type.Optional(
      Type.Intersect([ArchiveNameSchema, Type.Any({ description: 'The name of the archive.' })]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the event bus associated with the archive. Only events from this event bus are sent to the archive.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ArchiveStateSchema,
        Type.Any({ description: 'The current state of the archive.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ArchiveStateReasonSchema,
        Type.Any({
          description: 'A description for the reason that the archive is in the current state.',
        }),
      ]),
    ),
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({
          description:
            'The number of days to retain events in the archive before they are deleted.',
        }),
      ]),
    ),
    SizeBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size of the archive, in bytes.' })]),
    ),
    EventCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of events in the archive.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp for the time that the archive was created.' }),
      ]),
    ),
  },
  {
    ref: 'Archive',
    description: 'An <code>Archive</code> object that contains details about an archive.',
  },
)

export type Archive = Static<typeof ArchiveSchema>

export const ArchiveResponseListSchema = Type.Array(ArchiveSchema, { ref: 'ArchiveResponseList' })

export type ArchiveResponseList = Static<typeof ArchiveResponseListSchema>

export const ListArchivesResponseSchema = Type.Object(
  {
    Archives: Type.Optional(
      Type.Intersect([
        ArchiveResponseListSchema,
        Type.Any({
          description:
            'An array of <code>Archive</code> objects that include details about an archive.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListArchivesResponse' },
)

export type ListArchivesResponse = Static<typeof ListArchivesResponseSchema>

export const ListArchivesRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        ArchiveNameSchema,
        Type.Any({
          description:
            'A name prefix to filter the archives returned. Only archives with name that match the prefix are returned.',
        }),
      ]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the event source associated with the archive.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([ArchiveStateSchema, Type.Any({ description: 'The state of the archive.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListArchivesRequest' },
)

export type ListArchivesRequest = Static<typeof ListArchivesRequestSchema>

export const ConnectionSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({ description: 'The name of the connection.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ConnectionStateReasonSchema,
        Type.Any({ description: 'The reason that the connection is in the connection state.' }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        ConnectionAuthorizationTypeSchema,
        Type.Any({
          description:
            '<p>The authorization type specified for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last modified.',
        }),
      ]),
    ),
    LastAuthorizedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
      ]),
    ),
  },
  { ref: 'Connection', description: 'Contains information about a connection.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionResponseListSchema = Type.Array(ConnectionSchema, {
  ref: 'ConnectionResponseList',
})

export type ConnectionResponseList = Static<typeof ConnectionResponseListSchema>

export const ListConnectionsResponseSchema = Type.Object(
  {
    Connections: Type.Optional(
      Type.Intersect([
        ConnectionResponseListSchema,
        Type.Any({
          description:
            'An array of connections objects that include details about the connections.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectionsResponse' },
)

export type ListConnectionsResponse = Static<typeof ListConnectionsResponseSchema>

export const ListConnectionsRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        ConnectionNameSchema,
        Type.Any({
          description:
            'A name prefix to filter results returned. Only connections with a name that starts with the prefix are returned.',
        }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of connections to return.' }),
      ]),
    ),
  },
  { ref: 'ListConnectionsRequest' },
)

export type ListConnectionsRequest = Static<typeof ListConnectionsRequestSchema>

export const EndpointSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([EndpointNameSchema, Type.Any({ description: 'The name of the endpoint.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        EndpointDescriptionSchema,
        Type.Any({ description: 'A description for the endpoint.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([EndpointArnSchema, Type.Any({ description: 'The ARN of the endpoint.' })]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        RoutingConfigSchema,
        Type.Any({ description: 'The routing configuration of the endpoint.' }),
      ]),
    ),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description:
            "Whether event replication was enabled or disabled for this endpoint. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
        }),
      ]),
    ),
    EventBuses: Type.Optional(
      Type.Intersect([
        EndpointEventBusListSchema,
        Type.Any({ description: 'The event buses being used by the endpoint.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The ARN of the role used by event replication for the endpoint.',
        }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        EndpointIdSchema,
        Type.Any({
          description:
            'The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.',
        }),
      ]),
    ),
    EndpointUrl: Type.Optional(
      Type.Intersect([EndpointUrlSchema, Type.Any({ description: 'The URL of the endpoint.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EndpointStateSchema,
        Type.Any({ description: 'The current state of the endpoint.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        EndpointStateReasonSchema,
        Type.Any({ description: 'The reason the endpoint is in its current state.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the endpoint was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the endpoint was modified.' }),
      ]),
    ),
  },
  {
    ref: 'Endpoint',
    description:
      'A global endpoint used to improve your application\'s availability by making it regional-fault tolerant. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
  },
)

export type Endpoint = Static<typeof EndpointSchema>

export const EndpointListSchema = Type.Array(EndpointSchema, { ref: 'EndpointList' })

export type EndpointList = Static<typeof EndpointListSchema>

export const ListEndpointsResponseSchema = Type.Object(
  {
    Endpoints: Type.Optional(
      Type.Intersect([
        EndpointListSchema,
        Type.Any({ description: 'The endpoints returned by the call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        }),
      ]),
    ),
  },
  { ref: 'ListEndpointsResponse' },
)

export type ListEndpointsResponse = Static<typeof ListEndpointsResponseSchema>

export const ListEndpointsRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        EndpointNameSchema,
        Type.Any({
          description:
            'A value that will return a subset of the endpoints associated with this account. For example, <code>"NamePrefix": "ABC"</code> will return all endpoints with "ABC" in the name.',
        }),
      ]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        HomeRegionSchema,
        Type.Any({
          description:
            'The primary Region of the endpoints associated with this account. For example <code>"HomeRegion": "us-east-1"</code>.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of results returned by the call.' }),
      ]),
    ),
  },
  { ref: 'ListEndpointsRequest' },
)

export type ListEndpointsRequest = Static<typeof ListEndpointsRequestSchema>

export const EventBusSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event bus.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event bus.' })]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The permissions policy of the event bus, describing which other Amazon Web Services accounts can write events to this event bus.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventBus',
    description:
      "An event bus receives events from a source, uses rules to evaluate them, applies any configured input transformation, and routes them to the appropriate target(s). Your account's default event bus receives events from Amazon Web Services services. A custom event bus can receive events from your custom applications and services. A partner event bus receives events from an event source created by an SaaS partner. These events come from the partners services or applications.",
  },
)

export type EventBus = Static<typeof EventBusSchema>

export const EventBusListSchema = Type.Array(EventBusSchema, { ref: 'EventBusList' })

export type EventBusList = Static<typeof EventBusListSchema>

export const ListEventBusesResponseSchema = Type.Object(
  {
    EventBuses: Type.Optional(
      Type.Intersect([EventBusListSchema, Type.Any({ description: 'This list of event buses.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventBusesResponse' },
)

export type ListEventBusesResponse = Static<typeof ListEventBusesResponseSchema>

export const ListEventBusesRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        EventBusNameSchema,
        Type.Any({
          description:
            'Specifying this limits the results to only those event buses with names that start with the specified prefix.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventBusesRequest' },
)

export type ListEventBusesRequest = Static<typeof ListEventBusesRequestSchema>

export const EventSourceSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ARN of the event source.' })]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the partner that created the event source.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the event source was created.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the event source.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EventSourceStateSchema,
        Type.Any({
          description:
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventSource',
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  },
)

export type EventSource = Static<typeof EventSourceSchema>

export const EventSourceListSchema = Type.Array(EventSourceSchema, { ref: 'EventSourceList' })

export type EventSourceList = Static<typeof EventSourceListSchema>

export const ListEventSourcesResponseSchema = Type.Object(
  {
    EventSources: Type.Optional(
      Type.Intersect([
        EventSourceListSchema,
        Type.Any({ description: 'The list of event sources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventSourcesResponse' },
)

export type ListEventSourcesResponse = Static<typeof ListEventSourcesResponseSchema>

export const EventSourceNamePrefixSchema = Type.String({
  ref: 'EventSourceNamePrefix',
  pattern: '[/\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export type EventSourceNamePrefix = Static<typeof EventSourceNamePrefixSchema>

export const ListEventSourcesRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        EventSourceNamePrefixSchema,
        Type.Any({
          description:
            'Specifying this limits the results to only those partner event sources with names that start with the specified prefix.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEventSourcesRequest' },
)

export type ListEventSourcesRequest = Static<typeof ListEventSourcesRequestSchema>

export const PartnerEventSourceAccountSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The Amazon Web Services account ID that the partner event source was offered to.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the event source was created.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EventSourceStateSchema,
        Type.Any({
          description:
            "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
        }),
      ]),
    ),
  },
  {
    ref: 'PartnerEventSourceAccount',
    description: 'The Amazon Web Services account that a partner event source has been offered to.',
  },
)

export type PartnerEventSourceAccount = Static<typeof PartnerEventSourceAccountSchema>

export const PartnerEventSourceAccountListSchema = Type.Array(PartnerEventSourceAccountSchema, {
  ref: 'PartnerEventSourceAccountList',
})

export type PartnerEventSourceAccountList = Static<typeof PartnerEventSourceAccountListSchema>

export const ListPartnerEventSourceAccountsResponseSchema = Type.Object(
  {
    PartnerEventSourceAccounts: Type.Optional(
      Type.Intersect([
        PartnerEventSourceAccountListSchema,
        Type.Any({ description: 'The list of partner event sources returned by the operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPartnerEventSourceAccountsResponse' },
)

export type ListPartnerEventSourceAccountsResponse = Static<
  typeof ListPartnerEventSourceAccountsResponseSchema
>

export const ListPartnerEventSourceAccountsRequestSchema = Type.Object(
  {
    EventSourceName: Type.Intersect([
      EventSourceNameSchema,
      Type.Any({
        description: 'The name of the partner event source to display account information about.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({
          description:
            'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPartnerEventSourceAccountsRequest' },
)

export type ListPartnerEventSourceAccountsRequest = Static<
  typeof ListPartnerEventSourceAccountsRequestSchema
>

export const PartnerEventSourceSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ARN of the partner event source.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the partner event source.' }),
      ]),
    ),
  },
  {
    ref: 'PartnerEventSource',
    description:
      "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  },
)

export type PartnerEventSource = Static<typeof PartnerEventSourceSchema>

export const PartnerEventSourceListSchema = Type.Array(PartnerEventSourceSchema, {
  ref: 'PartnerEventSourceList',
})

export type PartnerEventSourceList = Static<typeof PartnerEventSourceListSchema>

export const ListPartnerEventSourcesResponseSchema = Type.Object(
  {
    PartnerEventSources: Type.Optional(
      Type.Intersect([
        PartnerEventSourceListSchema,
        Type.Any({ description: 'The list of partner event sources returned by the operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPartnerEventSourcesResponse' },
)

export type ListPartnerEventSourcesResponse = Static<typeof ListPartnerEventSourcesResponseSchema>

export const PartnerEventSourceNamePrefixSchema = Type.String({
  ref: 'PartnerEventSourceNamePrefix',
  pattern: 'aws\\.partner/[\\.\\-_A-Za-z0-9]+/[/\\.\\-_A-Za-z0-9]*',
  minLength: 1,
  maxLength: 256,
})

export type PartnerEventSourceNamePrefix = Static<typeof PartnerEventSourceNamePrefixSchema>

export const ListPartnerEventSourcesRequestSchema = Type.Object(
  {
    NamePrefix: Type.Intersect([
      PartnerEventSourceNamePrefixSchema,
      Type.Any({
        description:
          'If you specify this, the results are limited to only those partner event sources that start with the string you specify.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({
          description:
            'pecifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPartnerEventSourcesRequest' },
)

export type ListPartnerEventSourcesRequest = Static<typeof ListPartnerEventSourcesRequestSchema>

export const ReplaySchema = Type.Object(
  {
    ReplayName: Type.Optional(
      Type.Intersect([ReplayNameSchema, Type.Any({ description: 'The name of the replay.' })]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the archive to replay event from.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ReplayStateSchema,
        Type.Any({ description: 'The current state of the replay.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ReplayStateReasonSchema,
        Type.Any({ description: 'A description of why the replay is in the current state.' }),
      ]),
    ),
    EventStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp for the time to start replaying events. This is determined by the time in the event as described in <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html#eventbridge-Type-PutEventsRequestEntry-Time">Time</a>.',
        }),
      ]),
    ),
    EventEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp for the time to start replaying events. Any event with a creation time prior to the <code>EventEndTime</code> specified is replayed.',
        }),
      ]),
    ),
    EventLastReplayedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the last event was replayed.' }),
      ]),
    ),
    ReplayStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the replay started.' }),
      ]),
    ),
    ReplayEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the replay completed.' }),
      ]),
    ),
  },
  {
    ref: 'Replay',
    description: 'A <code>Replay</code> object that contains details about a replay.',
  },
)

export type Replay = Static<typeof ReplaySchema>

export const ReplayListSchema = Type.Array(ReplaySchema, { ref: 'ReplayList' })

export type ReplayList = Static<typeof ReplayListSchema>

export const ListReplaysResponseSchema = Type.Object(
  {
    Replays: Type.Optional(
      Type.Intersect([
        ReplayListSchema,
        Type.Any({
          description:
            'An array of <code>Replay</code> objects that contain information about the replay.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListReplaysResponse' },
)

export type ListReplaysResponse = Static<typeof ListReplaysResponseSchema>

export const ListReplaysRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        ReplayNameSchema,
        Type.Any({
          description:
            'A name prefix to filter the replays returned. Only replays with name that match the prefix are returned.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([ReplayStateSchema, Type.Any({ description: 'The state of the replay.' })]),
    ),
    EventSourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the archive from which the events are replayed.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of replays to retrieve.' }),
      ]),
    ),
  },
  { ref: 'ListReplaysRequest' },
)

export type ListReplaysRequest = Static<typeof ListReplaysRequestSchema>

export const RuleNameListSchema = Type.Array(RuleNameSchema, { ref: 'RuleNameList' })

export type RuleNameList = Static<typeof RuleNameListSchema>

export const ListRuleNamesByTargetResponseSchema = Type.Object(
  {
    RuleNames: Type.Optional(
      Type.Intersect([
        RuleNameListSchema,
        Type.Any({ description: 'The names of the rules that can invoke the given target.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListRuleNamesByTargetResponse' },
)

export type ListRuleNamesByTargetResponse = Static<typeof ListRuleNamesByTargetResponseSchema>

export const TargetArnSchema = Type.String({ ref: 'TargetArn', minLength: 1, maxLength: 1600 })

export type TargetArn = Static<typeof TargetArnSchema>

export const ListRuleNamesByTargetRequestSchema = Type.Object(
  {
    TargetArn: Type.Intersect([
      TargetArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target resource.' }),
    ]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus to list rules for. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListRuleNamesByTargetRequest' },
)

export type ListRuleNamesByTargetRequest = Static<typeof ListRuleNamesByTargetRequestSchema>

export const RuleSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        RuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({
          description:
            'The event pattern of the rule. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([RuleStateSchema, Type.Any({ description: 'The state of the rule.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RuleDescriptionSchema,
        Type.Any({ description: 'The description of the rule.' }),
      ]),
    ),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html">Creating an Amazon EventBridge rule that runs on a schedule</a>.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the role that is used for target invocation.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
        }),
      ]),
    ),
    ManagedBy: Type.Optional(
      Type.Intersect([
        ManagedBySchema,
        Type.Any({
          description:
            'If the rule was created on behalf of your account by an Amazon Web Services service, this field displays the principal name of the service that created the rule.',
        }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'Rule', description: 'Contains information about a rule in Amazon EventBridge.' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleResponseListSchema = Type.Array(RuleSchema, { ref: 'RuleResponseList' })

export type RuleResponseList = Static<typeof RuleResponseListSchema>

export const ListRulesResponseSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        RuleResponseListSchema,
        Type.Any({ description: 'The rules that match the specified criteria.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListRulesResponse' },
)

export type ListRulesResponse = Static<typeof ListRulesResponseSchema>

export const ListRulesRequestSchema = Type.Object(
  {
    NamePrefix: Type.Optional(
      Type.Intersect([
        RuleNameSchema,
        Type.Any({ description: 'The prefix matching the rule name.' }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus to list the rules for. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListRulesRequest' },
)

export type ListRulesRequest = Static<typeof ListRulesRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The list of tag keys and values associated with the resource you specified',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the EventBridge resource for which you want to view tags.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TargetIdSchema = Type.String({
  ref: 'TargetId',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type TargetId = Static<typeof TargetIdSchema>

export const TargetInputSchema = Type.String({ ref: 'TargetInput', maxLength: 8192 })

export type TargetInput = Static<typeof TargetInputSchema>

export const TargetInputPathSchema = Type.String({ ref: 'TargetInputPath', maxLength: 256 })

export type TargetInputPath = Static<typeof TargetInputPathSchema>

export const TransformerPathsSchema = Type.Record(Type.String(), TargetInputPathSchema, {
  ref: 'TransformerPaths',
  maxProperties: 100,
})

export type TransformerPaths = Static<typeof TransformerPathsSchema>

export const TransformerInputSchema = Type.String({
  ref: 'TransformerInput',
  minLength: 1,
  maxLength: 8192,
})

export type TransformerInput = Static<typeof TransformerInputSchema>

export const InputTransformerSchema = Type.Object(
  {
    InputPathsMap: Type.Optional(
      Type.Intersect([
        TransformerPathsSchema,
        Type.Any({
          description:
            '<p>Map of JSON paths to be extracted from the event. You can then insert these in the template in <code>InputTemplate</code> to produce the output you want to be sent to the target.</p> <p> <code>InputPathsMap</code> is an array key-value pairs, where each value is a valid JSON path. You can have as many as 100 key-value pairs. You must use JSON dot notation, not bracket notation.</p> <p>The keys cannot start with "Amazon Web Services." </p>',
        }),
      ]),
    ),
    InputTemplate: Type.Intersect([
      TransformerInputSchema,
      Type.Any({
        description:
          '<p>Input template where you specify placeholders that will be filled with the values of the keys from <code>InputPathsMap</code> to customize the data sent to the target. Enclose each <code>InputPathsMaps</code> value in brackets: &lt;<i>value</i>&gt; </p> <p>If <code>InputTemplate</code> is a JSON object (surrounded by curly braces), the following restrictions apply:</p> <ul> <li> <p>The placeholder cannot be used as an object key.</p> </li> </ul> <p>The following example shows the syntax for using <code>InputPathsMap</code> and <code>InputTemplate</code>.</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state &lt;status&gt;"</code> </p> <p> <code>}</code> </p> <p>To have the <code>InputTemplate</code> include quote marks within a JSON string, escape each quote marks with a slash, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""</code> </p> <p> <code>}</code> </p> <p>The <code>InputTemplate</code> can also be valid JSON with varibles in quotes or out, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": \'{"myInstance": &lt;instance&gt;,"myStatus": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""}\'</code> </p> <p> <code>}</code> </p>',
      }),
    ]),
  },
  {
    ref: 'InputTransformer',
    description:
      'Contains the parameters needed for you to provide custom input to a target based on one or more pieces of data extracted from the event.',
  },
)

export type InputTransformer = Static<typeof InputTransformerSchema>

export const TargetPartitionKeyPathSchema = Type.String({
  ref: 'TargetPartitionKeyPath',
  maxLength: 256,
})

export type TargetPartitionKeyPath = Static<typeof TargetPartitionKeyPathSchema>

export const KinesisParametersSchema = Type.Object(
  {
    PartitionKeyPath: Type.Intersect([
      TargetPartitionKeyPathSchema,
      Type.Any({
        description:
          'The JSON path to be extracted from the event and used as the partition key. For more information, see <a href="https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html#partition-key">Amazon Kinesis Streams Key Concepts</a> in the <i>Amazon Kinesis Streams Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'KinesisParameters',
    description:
      'This object enables you to specify a JSON path to extract from the event and use as the partition key for the Amazon Kinesis data stream, so that you can control the shard to which the event goes. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
  },
)

export type KinesisParameters = Static<typeof KinesisParametersSchema>

export const RunCommandTargetKeySchema = Type.String({
  ref: 'RunCommandTargetKey',
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$',
  minLength: 1,
  maxLength: 128,
})

export type RunCommandTargetKey = Static<typeof RunCommandTargetKeySchema>

export const RunCommandTargetValueSchema = Type.String({
  ref: 'RunCommandTargetValue',
  minLength: 1,
  maxLength: 256,
})

export type RunCommandTargetValue = Static<typeof RunCommandTargetValueSchema>

export const RunCommandTargetValuesSchema = Type.Array(RunCommandTargetValueSchema, {
  ref: 'RunCommandTargetValues',
  minItems: 1,
  maxItems: 50,
})

export type RunCommandTargetValues = Static<typeof RunCommandTargetValuesSchema>

export const RunCommandTargetSchema = Type.Object(
  {
    Key: Type.Intersect([
      RunCommandTargetKeySchema,
      Type.Any({
        description: 'Can be either <code>tag:</code> <i>tag-key</i> or <code>InstanceIds</code>.',
      }),
    ]),
    Values: Type.Intersect([
      RunCommandTargetValuesSchema,
      Type.Any({
        description:
          'If <code>Key</code> is <code>tag:</code> <i>tag-key</i>, <code>Values</code> is a list of tag values. If <code>Key</code> is <code>InstanceIds</code>, <code>Values</code> is a list of Amazon EC2 instance IDs.',
      }),
    ]),
  },
  {
    ref: 'RunCommandTarget',
    description:
      'Information about the EC2 instances that are to be sent the command, specified as key-value pairs. Each <code>RunCommandTarget</code> block can include only one key, but this key may specify multiple values.',
  },
)

export type RunCommandTarget = Static<typeof RunCommandTargetSchema>

export const RunCommandTargetsSchema = Type.Array(RunCommandTargetSchema, {
  ref: 'RunCommandTargets',
  minItems: 1,
  maxItems: 5,
})

export type RunCommandTargets = Static<typeof RunCommandTargetsSchema>

export const RunCommandParametersSchema = Type.Object(
  {
    RunCommandTargets: Type.Intersect([
      RunCommandTargetsSchema,
      Type.Any({
        description:
          'Currently, we support including only one RunCommandTarget block, which specifies either an array of InstanceIds or a tag.',
      }),
    ]),
  },
  {
    ref: 'RunCommandParameters',
    description:
      'This parameter contains the criteria (either InstanceIds or a tag) used to specify which EC2 instances are to be sent the command. ',
  },
)

export type RunCommandParameters = Static<typeof RunCommandParametersSchema>

export const LimitMin1Schema = Type.Integer({ ref: 'LimitMin1', minimum: 1 })

export type LimitMin1 = Static<typeof LimitMin1Schema>

export const LaunchTypeSchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('FARGATE'), Type.Literal('EXTERNAL')],
  { ref: 'LaunchType' },
)

export type LaunchType = Static<typeof LaunchTypeSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const AssignPublicIpSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'AssignPublicIp' },
)

export type AssignPublicIp = Static<typeof AssignPublicIpSchema>

export const AwsVpcConfigurationSchema = Type.Object(
  {
    Subnets: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'Specifies the subnets associated with the task. These subnets must all be in the same VPC. You can specify as many as 16 subnets.',
      }),
    ]),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'Specifies the security groups associated with the task. These security groups must all be in the same VPC. You can specify as many as five security groups. If you do not specify a security group, the default security group for the VPC is used.',
        }),
      ]),
    ),
    AssignPublicIp: Type.Optional(
      Type.Intersect([
        AssignPublicIpSchema,
        Type.Any({
          description:
            "Specifies whether the task's elastic network interface receives a public IP address. You can specify <code>ENABLED</code> only when <code>LaunchType</code> in <code>EcsParameters</code> is set to <code>FARGATE</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'AwsVpcConfiguration',
    description:
      'This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
  },
)

export type AwsVpcConfiguration = Static<typeof AwsVpcConfigurationSchema>

export const NetworkConfigurationSchema = Type.Object(
  {
    awsvpcConfiguration: Type.Optional(
      Type.Intersect([
        AwsVpcConfigurationSchema,
        Type.Any({
          description:
            'Use this structure to specify the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'NetworkConfiguration',
    description: 'This structure specifies the network configuration for an ECS task.',
  },
)

export type NetworkConfiguration = Static<typeof NetworkConfigurationSchema>

export const CapacityProviderSchema = Type.String({
  ref: 'CapacityProvider',
  minLength: 1,
  maxLength: 255,
})

export type CapacityProvider = Static<typeof CapacityProviderSchema>

export const CapacityProviderStrategyItemWeightSchema = Type.Integer({
  ref: 'CapacityProviderStrategyItemWeight',
  minimum: 0,
  maximum: 1000,
})

export type CapacityProviderStrategyItemWeight = Static<
  typeof CapacityProviderStrategyItemWeightSchema
>

export const CapacityProviderStrategyItemBaseSchema = Type.Integer({
  ref: 'CapacityProviderStrategyItemBase',
  minimum: 0,
  maximum: 100000,
})

export type CapacityProviderStrategyItemBase = Static<typeof CapacityProviderStrategyItemBaseSchema>

export const CapacityProviderStrategyItemSchema = Type.Object(
  {
    capacityProvider: Type.Intersect([
      CapacityProviderSchema,
      Type.Any({ description: 'The short name of the capacity provider.' }),
    ]),
    weight: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategyItemWeightSchema,
        Type.Any({
          description:
            'The weight value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The weight value is taken into consideration after the base value, if defined, is satisfied.',
        }),
      ]),
    ),
    base: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategyItemBaseSchema,
        Type.Any({
          description:
            'The base value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a base defined. If no value is specified, the default value of 0 is used. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CapacityProviderStrategyItem',
    description:
      'The details of a capacity provider strategy. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html">CapacityProviderStrategyItem</a> in the Amazon ECS API Reference.',
  },
)

export type CapacityProviderStrategyItem = Static<typeof CapacityProviderStrategyItemSchema>

export const CapacityProviderStrategySchema = Type.Array(CapacityProviderStrategyItemSchema, {
  ref: 'CapacityProviderStrategy',
  maxItems: 6,
})

export type CapacityProviderStrategy = Static<typeof CapacityProviderStrategySchema>

export const PlacementConstraintTypeSchema = Type.Union(
  [Type.Literal('distinctInstance'), Type.Literal('memberOf')],
  { ref: 'PlacementConstraintType' },
)

export type PlacementConstraintType = Static<typeof PlacementConstraintTypeSchema>

export const PlacementConstraintExpressionSchema = Type.String({
  ref: 'PlacementConstraintExpression',
  maxLength: 2000,
})

export type PlacementConstraintExpression = Static<typeof PlacementConstraintExpressionSchema>

export const PlacementConstraintSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        PlacementConstraintTypeSchema,
        Type.Any({
          description:
            'The type of constraint. Use distinctInstance to ensure that each task in a particular group is running on a different container instance. Use memberOf to restrict the selection to a group of valid candidates. ',
        }),
      ]),
    ),
    expression: Type.Optional(
      Type.Intersect([
        PlacementConstraintExpressionSchema,
        Type.Any({
          description:
            'A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is <code>distinctInstance</code>. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the Amazon Elastic Container Service Developer Guide. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementConstraint',
    description:
      'An object representing a constraint on task placement. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task Placement Constraints</a> in the Amazon Elastic Container Service Developer Guide.',
  },
)

export type PlacementConstraint = Static<typeof PlacementConstraintSchema>

export const PlacementConstraintsSchema = Type.Array(PlacementConstraintSchema, {
  ref: 'PlacementConstraints',
  maxItems: 10,
})

export type PlacementConstraints = Static<typeof PlacementConstraintsSchema>

export const PlacementStrategyTypeSchema = Type.Union(
  [Type.Literal('random'), Type.Literal('spread'), Type.Literal('binpack')],
  { ref: 'PlacementStrategyType' },
)

export type PlacementStrategyType = Static<typeof PlacementStrategyTypeSchema>

export const PlacementStrategyFieldSchema = Type.String({
  ref: 'PlacementStrategyField',
  maxLength: 255,
})

export type PlacementStrategyField = Static<typeof PlacementStrategyFieldSchema>

export const PlacementStrategySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Intersect([
        PlacementStrategyTypeSchema,
        Type.Any({
          description:
            'The type of placement strategy. The random placement strategy randomly places tasks on available candidates. The spread placement strategy spreads placement across available candidates evenly based on the field parameter. The binpack strategy places tasks on available candidates that have the least available amount of the resource that is specified with the field parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory (but still enough to run the task). ',
        }),
      ]),
    ),
    field: Type.Optional(
      Type.Intersect([
        PlacementStrategyFieldSchema,
        Type.Any({
          description:
            'The field to apply the placement strategy against. For the spread placement strategy, valid values are instanceId (or host, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as attribute:ecs.availability-zone. For the binpack placement strategy, valid values are cpu and memory. For the random placement strategy, this field is not used. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PlacementStrategy',
    description:
      'The task placement strategy for a task or service. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task Placement Strategies</a> in the Amazon Elastic Container Service Service Developer Guide.',
  },
)

export type PlacementStrategy = Static<typeof PlacementStrategySchema>

export const PlacementStrategiesSchema = Type.Array(PlacementStrategySchema, {
  ref: 'PlacementStrategies',
  maxItems: 5,
})

export type PlacementStrategies = Static<typeof PlacementStrategiesSchema>

export const PropagateTagsSchema = Type.Literal('TASK_DEFINITION', { ref: 'PropagateTags' })

export type PropagateTags = Static<typeof PropagateTagsSchema>

export const ReferenceIdSchema = Type.String({ ref: 'ReferenceId', maxLength: 1024 })

export type ReferenceId = Static<typeof ReferenceIdSchema>

export const EcsParametersSchema = Type.Object(
  {
    TaskDefinitionArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The ARN of the task definition to use if the event target is an Amazon ECS task. ',
      }),
    ]),
    TaskCount: Type.Optional(
      Type.Intersect([
        LimitMin1Schema,
        Type.Any({
          description:
            'The number of tasks to create based on <code>TaskDefinition</code>. The default is 1.',
        }),
      ]),
    ),
    LaunchType: Type.Optional(
      Type.Intersect([
        LaunchTypeSchema,
        Type.Any({
          description:
            'Specifies the launch type on which your task is running. The launch type that you specify here must match one of the launch type (compatibilities) of the target task. The <code>FARGATE</code> value is supported only in the Regions where Fargate with Amazon ECS is supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS-Fargate.html">Fargate on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    NetworkConfiguration: Type.Optional(
      Type.Intersect([
        NetworkConfigurationSchema,
        Type.Any({
          description:
            '<p>Use this structure if the Amazon ECS task uses the <code>awsvpc</code> network mode. This structure specifies the VPC subnets and security groups associated with the task, and whether a public IP address is to be used. This structure is required if <code>LaunchType</code> is <code>FARGATE</code> because the <code>awsvpc</code> mode is required for Fargate tasks.</p> <p>If you specify <code>NetworkConfiguration</code> when the target ECS task does not use the <code>awsvpc</code> network mode, the task fails.</p>',
        }),
      ]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as <code>1.1.0</code>.</p> <p>This structure is used only if <code>LaunchType</code> is <code>FARGATE</code>. For more information about valid platform versions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Group: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Specifies an ECS task group for the task. The maximum length is 255 characters.',
        }),
      ]),
    ),
    CapacityProviderStrategy: Type.Optional(
      Type.Intersect([
        CapacityProviderStrategySchema,
        Type.Any({
          description:
            '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or launchType is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used. </p>',
        }),
      ]),
    ),
    EnableECSManagedTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether to enable Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the Amazon Elastic Container Service Developer Guide. ',
        }),
      ]),
    ),
    EnableExecuteCommand: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.',
        }),
      ]),
    ),
    PlacementConstraints: Type.Optional(
      Type.Intersect([
        PlacementConstraintsSchema,
        Type.Any({
          description:
            'An array of placement constraint objects to use for the task. You can specify up to 10 constraints per task (including constraints in the task definition and those specified at runtime).',
        }),
      ]),
    ),
    PlacementStrategy: Type.Optional(
      Type.Intersect([
        PlacementStrategiesSchema,
        Type.Any({
          description:
            'The placement strategy objects to use for the task. You can specify a maximum of five strategy rules per task. ',
        }),
      ]),
    ),
    PropagateTags: Type.Optional(
      Type.Intersect([
        PropagateTagsSchema,
        Type.Any({
          description:
            'Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags are not propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the TagResource API action. ',
        }),
      ]),
    ),
    ReferenceId: Type.Optional(
      Type.Intersect([
        ReferenceIdSchema,
        Type.Any({ description: 'The reference ID to use for the task.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html#ECS-RunTask-request-tags">RunTask</a> in the Amazon ECS API Reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'EcsParameters',
    description: 'The custom parameters to be used when the target is an Amazon ECS task.',
  },
)

export type EcsParameters = Static<typeof EcsParametersSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const BatchArrayPropertiesSchema = Type.Object(
  {
    Size: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The size of the array, if this is an array batch job. Valid values are integers between 2 and 10,000.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchArrayProperties',
    description:
      'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
  },
)

export type BatchArrayProperties = Static<typeof BatchArrayPropertiesSchema>

export const BatchRetryStrategySchema = Type.Object(
  {
    Attempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of times to attempt to retry, if the job fails. Valid values are 1–10.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchRetryStrategy',
    description:
      'The retry strategy to use for failed jobs, if the target is an Batch job. If you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
  },
)

export type BatchRetryStrategy = Static<typeof BatchRetryStrategySchema>

export const BatchParametersSchema = Type.Object(
  {
    JobDefinition: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN or name of the job definition to use if the event target is an Batch job. This job definition must already exist.',
      }),
    ]),
    JobName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name to use for this execution of the job, if the target is an Batch job.',
      }),
    ]),
    ArrayProperties: Type.Optional(
      Type.Intersect([
        BatchArrayPropertiesSchema,
        Type.Any({
          description:
            'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
        }),
      ]),
    ),
    RetryStrategy: Type.Optional(
      Type.Intersect([
        BatchRetryStrategySchema,
        Type.Any({
          description:
            'The retry strategy to use for failed jobs, if the target is an Batch job. The retry strategy is the number of times to retry the failed job execution. Valid values are 1–10. When you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
        }),
      ]),
    ),
  },
  {
    ref: 'BatchParameters',
    description: 'The custom parameters to be used when the target is an Batch job.',
  },
)

export type BatchParameters = Static<typeof BatchParametersSchema>

export const MessageGroupIdSchema = Type.String({ ref: 'MessageGroupId', maxLength: 100 })

export type MessageGroupId = Static<typeof MessageGroupIdSchema>

export const SqsParametersSchema = Type.Object(
  {
    MessageGroupId: Type.Optional(
      Type.Intersect([
        MessageGroupIdSchema,
        Type.Any({ description: 'The FIFO message group ID to use as the target.' }),
      ]),
    ),
  },
  {
    ref: 'SqsParameters',
    description:
      'This structure includes the custom parameter to be used when the target is an SQS FIFO queue.',
  },
)

export type SqsParameters = Static<typeof SqsParametersSchema>

export const PathParameterSchema = Type.String({ ref: 'PathParameter', pattern: '^(?!\\s*$).+' })

export type PathParameter = Static<typeof PathParameterSchema>

export const PathParameterListSchema = Type.Array(PathParameterSchema, { ref: 'PathParameterList' })

export type PathParameterList = Static<typeof PathParameterListSchema>

export const HeaderParametersMapSchema = Type.Record(Type.String(), HeaderValueSchema, {
  ref: 'HeaderParametersMap',
})

export type HeaderParametersMap = Static<typeof HeaderParametersMapSchema>

export const QueryStringParametersMapSchema = Type.Record(Type.String(), QueryStringValueSchema, {
  ref: 'QueryStringParametersMap',
})

export type QueryStringParametersMap = Static<typeof QueryStringParametersMapSchema>

export const HttpParametersSchema = Type.Object(
  {
    PathParameterValues: Type.Optional(
      Type.Intersect([
        PathParameterListSchema,
        Type.Any({
          description:
            'The path parameter values to be used to populate API Gateway API or EventBridge ApiDestination path wildcards ("*").',
        }),
      ]),
    ),
    HeaderParameters: Type.Optional(
      Type.Intersect([
        HeaderParametersMapSchema,
        Type.Any({
          description:
            'The headers that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
        }),
      ]),
    ),
    QueryStringParameters: Type.Optional(
      Type.Intersect([
        QueryStringParametersMapSchema,
        Type.Any({
          description:
            'The query string keys/values that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpParameters',
    description:
      'These are custom parameter to be used when the target is an API Gateway APIs or EventBridge ApiDestinations. In the latter case, these are merged with any InvocationParameters specified on the Connection, with any values from the Connection taking precedence.',
  },
)

export type HttpParameters = Static<typeof HttpParametersSchema>

export const RedshiftSecretManagerArnSchema = Type.String({
  ref: 'RedshiftSecretManagerArn',
  pattern:
    '(^arn:aws([a-z]|\\-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)',
  minLength: 1,
  maxLength: 1600,
  description: 'Optional SecretManager ARN which stores the database credentials',
})

export type RedshiftSecretManagerArn = Static<typeof RedshiftSecretManagerArnSchema>

export const DatabaseSchema = Type.String({
  ref: 'Database',
  minLength: 1,
  maxLength: 64,
  description: 'Redshift Database',
})

export type Database = Static<typeof DatabaseSchema>

export const DbUserSchema = Type.String({
  ref: 'DbUser',
  minLength: 1,
  maxLength: 128,
  description: 'Database user name',
})

export type DbUser = Static<typeof DbUserSchema>

export const SqlSchema = Type.String({
  ref: 'Sql',
  minLength: 1,
  maxLength: 100000,
  description: 'A single Redshift SQL',
})

export type Sql = Static<typeof SqlSchema>

export const StatementNameSchema = Type.String({
  ref: 'StatementName',
  minLength: 1,
  maxLength: 500,
  description:
    'A name for Redshift DataAPI statement which can be used as filter of ListStatement.',
})

export type StatementName = Static<typeof StatementNameSchema>

export const SqlsSchema = Type.Array(SqlSchema, {
  ref: 'Sqls',
  minItems: 0,
  maxItems: 40,
  description: 'A list of SQLs.',
})

export type Sqls = Static<typeof SqlsSchema>

export const RedshiftDataParametersSchema = Type.Object(
  {
    SecretManagerArn: Type.Optional(
      Type.Intersect([
        RedshiftSecretManagerArnSchema,
        Type.Any({
          description:
            'The name or ARN of the secret that enables access to the database. Required when authenticating using Amazon Web Services Secrets Manager.',
        }),
      ]),
    ),
    Database: Type.Intersect([
      DatabaseSchema,
      Type.Any({
        description:
          'The name of the database. Required when authenticating using temporary credentials.',
      }),
    ]),
    DbUser: Type.Optional(
      Type.Intersect([
        DbUserSchema,
        Type.Any({
          description:
            '<p>The database user name. Required when authenticating using temporary credentials.</p> <p>Do not provide this parameter when connecting to a Redshift Serverless workgroup.</p>',
        }),
      ]),
    ),
    Sql: Type.Optional(
      Type.Intersect([SqlSchema, Type.Any({ description: 'The SQL statement text to run.' })]),
    ),
    StatementName: Type.Optional(
      Type.Intersect([
        StatementNameSchema,
        Type.Any({
          description:
            'The name of the SQL statement. You can name the SQL statement when you create it to identify the query.',
        }),
      ]),
    ),
    WithEvent: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether to send an event back to EventBridge after the SQL statement runs.',
        }),
      ]),
    ),
    Sqls: Type.Optional(SqlsSchema),
  },
  {
    ref: 'RedshiftDataParameters',
    description:
      'These are custom parameters to be used when the target is a Amazon Redshift cluster or Redshift Serverless workgroup to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.',
  },
)

export type RedshiftDataParameters = Static<typeof RedshiftDataParametersSchema>

export const SageMakerPipelineParameterNameSchema = Type.String({
  ref: 'SageMakerPipelineParameterName',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9])*$',
  minLength: 1,
  maxLength: 256,
})

export type SageMakerPipelineParameterName = Static<typeof SageMakerPipelineParameterNameSchema>

export const SageMakerPipelineParameterValueSchema = Type.String({
  ref: 'SageMakerPipelineParameterValue',
  maxLength: 1024,
})

export type SageMakerPipelineParameterValue = Static<typeof SageMakerPipelineParameterValueSchema>

export const SageMakerPipelineParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      SageMakerPipelineParameterNameSchema,
      Type.Any({
        description: 'Name of parameter to start execution of a SageMaker Model Building Pipeline.',
      }),
    ]),
    Value: Type.Intersect([
      SageMakerPipelineParameterValueSchema,
      Type.Any({
        description:
          'Value of parameter to start execution of a SageMaker Model Building Pipeline.',
      }),
    ]),
  },
  {
    ref: 'SageMakerPipelineParameter',
    description:
      'Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.',
  },
)

export type SageMakerPipelineParameter = Static<typeof SageMakerPipelineParameterSchema>

export const SageMakerPipelineParameterListSchema = Type.Array(SageMakerPipelineParameterSchema, {
  ref: 'SageMakerPipelineParameterList',
  minItems: 0,
  maxItems: 200,
})

export type SageMakerPipelineParameterList = Static<typeof SageMakerPipelineParameterListSchema>

export const SageMakerPipelineParametersSchema = Type.Object(
  {
    PipelineParameterList: Type.Optional(
      Type.Intersect([
        SageMakerPipelineParameterListSchema,
        Type.Any({
          description:
            'List of Parameter names and values for SageMaker Model Building Pipeline execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'SageMakerPipelineParameters',
    description:
      'These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on EventBridge events.',
  },
)

export type SageMakerPipelineParameters = Static<typeof SageMakerPipelineParametersSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 1, maxLength: 1600 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const DeadLetterConfigSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            'The ARN of the SQS queue specified as the target for the dead-letter queue.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeadLetterConfig',
    description:
      'A <code>DeadLetterConfig</code> object that contains information about a dead-letter queue configuration.',
  },
)

export type DeadLetterConfig = Static<typeof DeadLetterConfigSchema>

export const MaximumRetryAttemptsSchema = Type.Integer({
  ref: 'MaximumRetryAttempts',
  minimum: 0,
  maximum: 185,
})

export type MaximumRetryAttempts = Static<typeof MaximumRetryAttemptsSchema>

export const MaximumEventAgeInSecondsSchema = Type.Integer({
  ref: 'MaximumEventAgeInSeconds',
  minimum: 60,
  maximum: 86400,
})

export type MaximumEventAgeInSeconds = Static<typeof MaximumEventAgeInSecondsSchema>

export const RetryPolicySchema = Type.Object(
  {
    MaximumRetryAttempts: Type.Optional(
      Type.Intersect([
        MaximumRetryAttemptsSchema,
        Type.Any({
          description:
            'The maximum number of retry attempts to make before the request fails. Retry attempts continue until either the maximum number of attempts is made or until the duration of the <code>MaximumEventAgeInSeconds</code> is met.',
        }),
      ]),
    ),
    MaximumEventAgeInSeconds: Type.Optional(
      Type.Intersect([
        MaximumEventAgeInSecondsSchema,
        Type.Any({
          description:
            'The maximum amount of time, in seconds, to continue to make retry attempts.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetryPolicy',
    description:
      'A <code>RetryPolicy</code> object that includes information about the retry policy settings.',
  },
)

export type RetryPolicy = Static<typeof RetryPolicySchema>

export const TargetSchema = Type.Object(
  {
    Id: Type.Intersect([
      TargetIdSchema,
      Type.Any({
        description:
          'The ID of the target within the specified rule. Use this ID to reference the target when updating the rule. We recommend using a memorable and unique string.',
      }),
    ]),
    Arn: Type.Intersect([
      TargetArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the target.' }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be used for this target when the rule is triggered. If one rule triggers multiple targets, you can use a different IAM role for each target.',
        }),
      ]),
    ),
    Input: Type.Optional(
      Type.Intersect([
        TargetInputSchema,
        Type.Any({
          description:
            'Valid JSON text passed to the target. In this case, nothing from the event itself is passed to the target. For more information, see <a href="http://www.rfc-editor.org/rfc/rfc7159.txt">The JavaScript Object Notation (JSON) Data Interchange Format</a>.',
        }),
      ]),
    ),
    InputPath: Type.Optional(
      Type.Intersect([
        TargetInputPathSchema,
        Type.Any({
          description:
            'The value of the JSONPath that is used for extracting part of the matched event when passing it to the target. You may use JSON dot notation or bracket notation. For more information about JSON paths, see <a href="http://goessner.net/articles/JsonPath/">JSONPath</a>.',
        }),
      ]),
    ),
    InputTransformer: Type.Optional(
      Type.Intersect([
        InputTransformerSchema,
        Type.Any({
          description:
            'Settings to enable you to provide custom input to a target based on certain event data. You can extract one or more key-value pairs from the event and then use that data to send customized input to the target.',
        }),
      ]),
    ),
    KinesisParameters: Type.Optional(
      Type.Intersect([
        KinesisParametersSchema,
        Type.Any({
          description:
            'The custom parameter you can use to control the shard assignment, when the target is a Kinesis data stream. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
        }),
      ]),
    ),
    RunCommandParameters: Type.Optional(
      Type.Intersect([
        RunCommandParametersSchema,
        Type.Any({
          description:
            'Parameters used when you are using the rule to invoke Amazon EC2 Run Command.',
        }),
      ]),
    ),
    EcsParameters: Type.Optional(
      Type.Intersect([
        EcsParametersSchema,
        Type.Any({
          description:
            'Contains the Amazon ECS task definition and task count to be used, if the event target is an Amazon ECS task. For more information about Amazon ECS tasks, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Task Definitions </a> in the <i>Amazon EC2 Container Service Developer Guide</i>.',
        }),
      ]),
    ),
    BatchParameters: Type.Optional(
      Type.Intersect([
        BatchParametersSchema,
        Type.Any({
          description:
            'If the event target is an Batch job, this contains the job definition, job name, and other parameters. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/jobs.html">Jobs</a> in the <i>Batch User Guide</i>.',
        }),
      ]),
    ),
    SqsParameters: Type.Optional(
      Type.Intersect([
        SqsParametersSchema,
        Type.Any({
          description:
            '<p>Contains the message group ID to use when the target is a FIFO queue.</p> <p>If you specify an SQS FIFO queue as a target, the queue must have content-based deduplication enabled.</p>',
        }),
      ]),
    ),
    HttpParameters: Type.Optional(
      Type.Intersect([
        HttpParametersSchema,
        Type.Any({
          description:
            "<p>Contains the HTTP parameters to use when the target is a API Gateway endpoint or EventBridge ApiDestination.</p> <p>If you specify an API Gateway API or EventBridge ApiDestination as a target, you can use this parameter to specify headers, path parameters, and query string keys/values as part of your target invoking request. If you're using ApiDestinations, the corresponding Connection can also have these values configured. In case of any conflicting keys, values from the Connection take precedence.</p>",
        }),
      ]),
    ),
    RedshiftDataParameters: Type.Optional(
      Type.Intersect([
        RedshiftDataParametersSchema,
        Type.Any({
          description:
            '<p>Contains the Amazon Redshift Data API parameters to use when the target is a Amazon Redshift cluster.</p> <p>If you specify a Amazon Redshift Cluster as a Target, you can use this to specify parameters to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.</p>',
        }),
      ]),
    ),
    SageMakerPipelineParameters: Type.Optional(
      Type.Intersect([
        SageMakerPipelineParametersSchema,
        Type.Any({
          description:
            '<p>Contains the SageMaker Model Building Pipeline parameters to start execution of a SageMaker Model Building Pipeline.</p> <p>If you specify a SageMaker Model Building Pipeline as a target, you can use this to specify parameters to start a pipeline execution based on EventBridge events.</p>',
        }),
      ]),
    ),
    DeadLetterConfig: Type.Optional(
      Type.Intersect([
        DeadLetterConfigSchema,
        Type.Any({
          description:
            'The <code>DeadLetterConfig</code> that defines the target queue to send dead-letter queue events to.',
        }),
      ]),
    ),
    RetryPolicy: Type.Optional(
      Type.Intersect([
        RetryPolicySchema,
        Type.Any({
          description:
            'The <code>RetryPolicy</code> object that contains the retry policy configuration to use for the dead-letter queue.',
        }),
      ]),
    ),
  },
  {
    ref: 'Target',
    description:
      '<p>Targets are the resources to be invoked when a rule is triggered. For a complete list of services and resources that can be set as a target, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html">PutTargets</a>.</p> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p>',
  },
)

export type Target = Static<typeof TargetSchema>

export const TargetListSchema = Type.Array(TargetSchema, {
  ref: 'TargetList',
  minItems: 1,
  maxItems: 100,
})

export type TargetList = Static<typeof TargetListSchema>

export const ListTargetsByRuleResponseSchema = Type.Object(
  {
    Targets: Type.Optional(
      Type.Intersect([
        TargetListSchema,
        Type.Any({ description: 'The targets assigned to the rule.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetsByRuleResponse' },
)

export type ListTargetsByRuleResponse = Static<typeof ListTargetsByRuleResponseSchema>

export const ListTargetsByRuleRequestSchema = Type.Object(
  {
    Rule: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'The token returned by a previous call to retrieve the next set of results.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitMax100Schema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTargetsByRuleRequest' },
)

export type ListTargetsByRuleRequest = Static<typeof ListTargetsByRuleRequestSchema>

export const EventIdSchema = Type.String({ ref: 'EventId', maxLength: 64 })

export type EventId = Static<typeof EventIdSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const PutEventsResultEntrySchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([EventIdSchema, Type.Any({ description: 'The ID of the event.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code that indicates why the event submission failed.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'The error message that explains why the event submission failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutEventsResultEntry',
    description:
      'Represents an event that failed to be submitted. For information about the errors that are common to all actions, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/CommonErrors.html">Common Errors</a>.',
  },
)

export type PutEventsResultEntry = Static<typeof PutEventsResultEntrySchema>

export const PutEventsResultEntryListSchema = Type.Array(PutEventsResultEntrySchema, {
  ref: 'PutEventsResultEntryList',
})

export type PutEventsResultEntryList = Static<typeof PutEventsResultEntryListSchema>

export const PutEventsResponseSchema = Type.Object(
  {
    FailedEntryCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of failed entries.' })]),
    ),
    Entries: Type.Optional(
      Type.Intersect([
        PutEventsResultEntryListSchema,
        Type.Any({
          description:
            '<p>The successfully and unsuccessfully ingested events results. If the ingestion was successful, the entry has the event ID in it. Otherwise, you can use the error code and error message to identify the problem with the entry.</p> <p>For each record, the index of the response element is the same as the index in the request array.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutEventsResponse' },
)

export type PutEventsResponse = Static<typeof PutEventsResponseSchema>

export const EventTimeSchema = Type.String({ ref: 'EventTime', format: 'date-time' })

export type EventTime = Static<typeof EventTimeSchema>

export const EventResourceSchema = Type.String({ ref: 'EventResource', maxLength: 2048 })

export type EventResource = Static<typeof EventResourceSchema>

export const EventResourceListSchema = Type.Array(EventResourceSchema, { ref: 'EventResourceList' })

export type EventResourceList = Static<typeof EventResourceListSchema>

export const NonPartnerEventBusNameOrArnSchema = Type.String({
  ref: 'NonPartnerEventBusNameOrArn',
  pattern:
    '(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 1600,
})

export type NonPartnerEventBusNameOrArn = Static<typeof NonPartnerEventBusNameOrArnSchema>

export const TraceHeaderSchema = Type.String({ ref: 'TraceHeader', minLength: 1, maxLength: 500 })

export type TraceHeader = Static<typeof TraceHeaderSchema>

export const PutEventsRequestEntrySchema = Type.Object(
  {
    Time: Type.Optional(
      Type.Intersect([
        EventTimeSchema,
        Type.Any({
          description:
            'The time stamp of the event, per <a href="https://www.rfc-editor.org/rfc/rfc3339.txt">RFC3339</a>. If no time stamp is provided, the time stamp of the <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html">PutEvents</a> call is used.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The source of the event.' })]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        EventResourceListSchema,
        Type.Any({
          description:
            'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
        }),
      ]),
    ),
    DetailType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
        }),
      ]),
    ),
    Detail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A valid JSON object. There is no other schema imposed. The JSON object may contain fields and nested subobjects.',
        }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        NonPartnerEventBusNameOrArnSchema,
        Type.Any({
          description:
            "<p>The name or ARN of the event bus to receive the event. Only the rules that are associated with this event bus are used to match the event. If you omit this, the default event bus is used.</p> <note> <p>If you're using a global endpoint with a custom bus, you must enter the name, not the ARN, of the event bus in either the primary or secondary Region here and the corresponding event bus in the other Region will be determined based on the endpoint referenced by the <code>EndpointId</code>.</p> </note>",
        }),
      ]),
    ),
    TraceHeader: Type.Optional(
      Type.Intersect([
        TraceHeaderSchema,
        Type.Any({
          description:
            '<p>An X-Ray trace header, which is an http header (X-Amzn-Trace-Id) that contains the trace-id associated with the event.</p> <p>To learn more about X-Ray trace headers, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader">Tracing header</a> in the X-Ray Developer Guide.</p>',
        }),
      ]),
    ),
  },
  { ref: 'PutEventsRequestEntry', description: 'Represents an event to be submitted.' },
)

export type PutEventsRequestEntry = Static<typeof PutEventsRequestEntrySchema>

export const PutEventsRequestEntryListSchema = Type.Array(PutEventsRequestEntrySchema, {
  ref: 'PutEventsRequestEntryList',
  minItems: 1,
  maxItems: 10,
})

export type PutEventsRequestEntryList = Static<typeof PutEventsRequestEntryListSchema>

export const PutEventsRequestSchema = Type.Object(
  {
    Entries: Type.Intersect([
      PutEventsRequestEntryListSchema,
      Type.Any({
        description:
          'The entry that defines an event in your system. You can specify several parameters for the entry such as the source and type of the event, resources associated with the event, and so on.',
      }),
    ]),
    EndpointId: Type.Optional(
      Type.Intersect([
        EndpointIdSchema,
        Type.Any({
          description:
            '<p>The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.</p> <important> <p>When using Java, you must include <code>auth-crt</code> on the class path.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'PutEventsRequest' },
)

export type PutEventsRequest = Static<typeof PutEventsRequestSchema>

export const PutPartnerEventsResultEntrySchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([EventIdSchema, Type.Any({ description: 'The ID of the event.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code that indicates why the event submission failed.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'The error message that explains why the event submission failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutPartnerEventsResultEntry',
    description: 'Represents an event that a partner tried to generate, but failed.',
  },
)

export type PutPartnerEventsResultEntry = Static<typeof PutPartnerEventsResultEntrySchema>

export const PutPartnerEventsResultEntryListSchema = Type.Array(PutPartnerEventsResultEntrySchema, {
  ref: 'PutPartnerEventsResultEntryList',
})

export type PutPartnerEventsResultEntryList = Static<typeof PutPartnerEventsResultEntryListSchema>

export const PutPartnerEventsResponseSchema = Type.Object(
  {
    FailedEntryCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of events from this operation that could not be written to the partner event bus.',
        }),
      ]),
    ),
    Entries: Type.Optional(
      Type.Intersect([
        PutPartnerEventsResultEntryListSchema,
        Type.Any({
          description:
            'The list of events from this operation that were successfully written to the partner event bus.',
        }),
      ]),
    ),
  },
  { ref: 'PutPartnerEventsResponse' },
)

export type PutPartnerEventsResponse = Static<typeof PutPartnerEventsResponseSchema>

export const PutPartnerEventsRequestEntrySchema = Type.Object(
  {
    Time: Type.Optional(
      Type.Intersect([
        EventTimeSchema,
        Type.Any({ description: 'The date and time of the event.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        EventSourceNameSchema,
        Type.Any({ description: 'The event source that is generating the entry.' }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        EventResourceListSchema,
        Type.Any({
          description:
            'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
        }),
      ]),
    ),
    DetailType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
        }),
      ]),
    ),
    Detail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A valid JSON string. There is no other schema imposed. The JSON string may contain fields and nested subobjects.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutPartnerEventsRequestEntry',
    description: 'The details about an event generated by an SaaS partner.',
  },
)

export type PutPartnerEventsRequestEntry = Static<typeof PutPartnerEventsRequestEntrySchema>

export const PutPartnerEventsRequestEntryListSchema = Type.Array(
  PutPartnerEventsRequestEntrySchema,
  { ref: 'PutPartnerEventsRequestEntryList', minItems: 1, maxItems: 20 },
)

export type PutPartnerEventsRequestEntryList = Static<typeof PutPartnerEventsRequestEntryListSchema>

export const PutPartnerEventsRequestSchema = Type.Object(
  {
    Entries: Type.Intersect([
      PutPartnerEventsRequestEntryListSchema,
      Type.Any({ description: 'The list of events to write to the event bus.' }),
    ]),
  },
  { ref: 'PutPartnerEventsRequest' },
)

export type PutPartnerEventsRequest = Static<typeof PutPartnerEventsRequestSchema>

export const NonPartnerEventBusNameSchema = Type.String({
  ref: 'NonPartnerEventBusName',
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 256,
})

export type NonPartnerEventBusName = Static<typeof NonPartnerEventBusNameSchema>

export const ActionSchema = Type.String({
  ref: 'Action',
  pattern: 'events:[a-zA-Z]+',
  minLength: 1,
  maxLength: 64,
})

export type Action = Static<typeof ActionSchema>

export const PrincipalSchema = Type.String({
  ref: 'Principal',
  pattern: '(\\d{12}|\\*)',
  minLength: 1,
  maxLength: 12,
})

export type Principal = Static<typeof PrincipalSchema>

export const StatementIdSchema = Type.String({
  ref: 'StatementId',
  pattern: '[a-zA-Z0-9-_]+',
  minLength: 1,
  maxLength: 64,
})

export type StatementId = Static<typeof StatementIdSchema>

export const ConditionSchema = Type.Object(
  {
    Type: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the type of condition. Currently the only supported value is <code>StringEquals</code>.',
      }),
    ]),
    Key: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the key for the condition. Currently the only supported key is <code>aws:PrincipalOrgID</code>.',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Specifies the value for the key. Currently, this must be the ID of the organization.',
      }),
    ]),
  },
  {
    ref: 'Condition',
    description:
      '<p>A JSON string which you can use to limit the event bus permissions you are granting to only accounts that fulfill the condition. Currently, the only supported condition is membership in a certain Amazon Web Services organization. The string must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields. The <code>Value</code> field specifies the ID of the Amazon Web Services organization. Following is an example value for <code>Condition</code>:</p> <p> <code>\'{"Type" : "StringEquals", "Key": "aws:PrincipalOrgID", "Value": "o-1234567890"}\'</code> </p>',
  },
)

export type Condition = Static<typeof ConditionSchema>

export const PutPermissionRequestSchema = Type.Object(
  {
    EventBusName: Type.Optional(
      Type.Intersect([
        NonPartnerEventBusNameSchema,
        Type.Any({
          description:
            'The name of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'The action that you are enabling the other account to perform.' }),
      ]),
    ),
    Principal: Type.Optional(
      Type.Intersect([
        PrincipalSchema,
        Type.Any({
          description:
            '<p>The 12-digit Amazon Web Services account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.</p> <p>If you specify "*" without specifying <code>Condition</code>, avoid creating rules that may match undesirable events. To create more secure rules, make sure that the event pattern for each rule contains an <code>account</code> field with a specific account ID from which to receive events. Rules with an account field do not match any events sent from other accounts.</p>',
        }),
      ]),
    ),
    StatementId: Type.Optional(
      Type.Intersect([
        StatementIdSchema,
        Type.Any({
          description:
            '<p>An identifier string for the external account that you are granting permissions to. If you later want to revoke the permission for this external account, specify this <code>StatementId</code> when you run <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemovePermission.html">RemovePermission</a>.</p> <note> <p>Each <code>StatementId</code> must be unique.</p> </note>',
        }),
      ]),
    ),
    Condition: Type.Optional(
      Type.Intersect([
        ConditionSchema,
        Type.Any({
          description:
            '<p>This parameter enables you to limit the permission to accounts that fulfill a certain condition, such as being a member of a certain Amazon Web Services organization. For more information about Amazon Web Services Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What Is Amazon Web Services Organizations</a> in the <i>Amazon Web Services Organizations User Guide</i>.</p> <p>If you specify <code>Condition</code> with an Amazon Web Services organization ID, and specify "*" as the value for <code>Principal</code>, you grant permission to all the accounts in the named organization.</p> <p>The <code>Condition</code> is a JSON string which must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields.</p>',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A JSON string that describes the permission policy statement. You can include a <code>Policy</code> parameter in the request instead of using the <code>StatementId</code>, <code>Action</code>, <code>Principal</code>, or <code>Condition</code> parameters.',
        }),
      ]),
    ),
  },
  { ref: 'PutPermissionRequest' },
)

export type PutPermissionRequest = Static<typeof PutPermissionRequestSchema>

export const PolicyLengthExceededExceptionSchema = Type.Any({
  ref: 'PolicyLengthExceededException',
})

export type PolicyLengthExceededException = Static<typeof PolicyLengthExceededExceptionSchema>

export const PutRuleResponseSchema = Type.Object(
  {
    RuleArn: Type.Optional(
      Type.Intersect([
        RuleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the rule.' }),
      ]),
    ),
  },
  { ref: 'PutRuleResponse' },
)

export type PutRuleResponse = Static<typeof PutRuleResponseSchema>

export const PutRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      RuleNameSchema,
      Type.Any({ description: 'The name of the rule that you are creating or updating.' }),
    ]),
    ScheduleExpression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The scheduling expression. For example, "cron(0 20 * * ? *)" or "rate(5 minutes)".',
        }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({
          description:
            'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html">Amazon EventBridge event patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        RuleStateSchema,
        Type.Any({ description: 'Indicates whether the rule is enabled or disabled.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RuleDescriptionSchema,
        Type.Any({ description: 'A description of the rule.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the IAM role associated with the rule.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of key-value pairs to associate with the rule.' }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus to associate with this rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'PutRuleRequest' },
)

export type PutRuleRequest = Static<typeof PutRuleRequestSchema>

export const PutTargetsResultEntrySchema = Type.Object(
  {
    TargetId: Type.Optional(
      Type.Intersect([TargetIdSchema, Type.Any({ description: 'The ID of the target.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code that indicates why the target addition failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'The error message that explains why the target addition failed.',
        }),
      ]),
    ),
  },
  {
    ref: 'PutTargetsResultEntry',
    description: 'Represents a target that failed to be added to a rule.',
  },
)

export type PutTargetsResultEntry = Static<typeof PutTargetsResultEntrySchema>

export const PutTargetsResultEntryListSchema = Type.Array(PutTargetsResultEntrySchema, {
  ref: 'PutTargetsResultEntryList',
})

export type PutTargetsResultEntryList = Static<typeof PutTargetsResultEntryListSchema>

export const PutTargetsResponseSchema = Type.Object(
  {
    FailedEntryCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of failed entries.' })]),
    ),
    FailedEntries: Type.Optional(
      Type.Intersect([
        PutTargetsResultEntryListSchema,
        Type.Any({ description: 'The failed target entries.' }),
      ]),
    ),
  },
  { ref: 'PutTargetsResponse' },
)

export type PutTargetsResponse = Static<typeof PutTargetsResponseSchema>

export const PutTargetsRequestSchema = Type.Object(
  {
    Rule: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    Targets: Type.Intersect([
      TargetListSchema,
      Type.Any({ description: 'The targets to update or add to the rule.' }),
    ]),
  },
  { ref: 'PutTargetsRequest' },
)

export type PutTargetsRequest = Static<typeof PutTargetsRequestSchema>

export const RemovePermissionRequestSchema = Type.Object(
  {
    StatementId: Type.Optional(
      Type.Intersect([
        StatementIdSchema,
        Type.Any({
          description:
            'The statement ID corresponding to the account that is no longer allowed to put events to the default event bus.',
        }),
      ]),
    ),
    RemoveAllPermissions: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether to remove all permissions.' }),
      ]),
    ),
    EventBusName: Type.Optional(
      Type.Intersect([
        NonPartnerEventBusNameSchema,
        Type.Any({
          description:
            'The name of the event bus to revoke permissions for. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
  },
  { ref: 'RemovePermissionRequest' },
)

export type RemovePermissionRequest = Static<typeof RemovePermissionRequestSchema>

export const RemoveTargetsResultEntrySchema = Type.Object(
  {
    TargetId: Type.Optional(
      Type.Intersect([TargetIdSchema, Type.Any({ description: 'The ID of the target.' })]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code that indicates why the target removal failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message that explains why the target removal failed.' }),
      ]),
    ),
  },
  {
    ref: 'RemoveTargetsResultEntry',
    description: 'Represents a target that failed to be removed from a rule.',
  },
)

export type RemoveTargetsResultEntry = Static<typeof RemoveTargetsResultEntrySchema>

export const RemoveTargetsResultEntryListSchema = Type.Array(RemoveTargetsResultEntrySchema, {
  ref: 'RemoveTargetsResultEntryList',
})

export type RemoveTargetsResultEntryList = Static<typeof RemoveTargetsResultEntryListSchema>

export const RemoveTargetsResponseSchema = Type.Object(
  {
    FailedEntryCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of failed entries.' })]),
    ),
    FailedEntries: Type.Optional(
      Type.Intersect([
        RemoveTargetsResultEntryListSchema,
        Type.Any({ description: 'The failed target entries.' }),
      ]),
    ),
  },
  { ref: 'RemoveTargetsResponse' },
)

export type RemoveTargetsResponse = Static<typeof RemoveTargetsResponseSchema>

export const TargetIdListSchema = Type.Array(TargetIdSchema, {
  ref: 'TargetIdList',
  minItems: 1,
  maxItems: 100,
})

export type TargetIdList = Static<typeof TargetIdListSchema>

export const RemoveTargetsRequestSchema = Type.Object(
  {
    Rule: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    EventBusName: Type.Optional(
      Type.Intersect([
        EventBusNameOrArnSchema,
        Type.Any({
          description:
            'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
        }),
      ]),
    ),
    Ids: Type.Intersect([
      TargetIdListSchema,
      Type.Any({ description: 'The IDs of the targets to remove from the rule.' }),
    ]),
    Force: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to remove targets. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
        }),
      ]),
    ),
  },
  { ref: 'RemoveTargetsRequest' },
)

export type RemoveTargetsRequest = Static<typeof RemoveTargetsRequestSchema>

export const StartReplayResponseSchema = Type.Object(
  {
    ReplayArn: Type.Optional(
      Type.Intersect([ReplayArnSchema, Type.Any({ description: 'The ARN of the replay.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([ReplayStateSchema, Type.Any({ description: 'The state of the replay.' })]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ReplayStateReasonSchema,
        Type.Any({ description: 'The reason that the replay is in the state.' }),
      ]),
    ),
    ReplayStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the replay started.' }),
      ]),
    ),
  },
  { ref: 'StartReplayResponse' },
)

export type StartReplayResponse = Static<typeof StartReplayResponseSchema>

export const StartReplayRequestSchema = Type.Object(
  {
    ReplayName: Type.Intersect([
      ReplayNameSchema,
      Type.Any({ description: 'The name of the replay to start.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ReplayDescriptionSchema,
        Type.Any({ description: 'A description for the replay to start.' }),
      ]),
    ),
    EventSourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the archive to replay events from.' }),
    ]),
    EventStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'A time stamp for the time to start replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      }),
    ]),
    EventEndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'A time stamp for the time to stop replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
      }),
    ]),
    Destination: Type.Intersect([
      ReplayDestinationSchema,
      Type.Any({
        description:
          'A <code>ReplayDestination</code> object that includes details about the destination for the replay.',
      }),
    ]),
  },
  { ref: 'StartReplayRequest' },
)

export type StartReplayRequest = Static<typeof StartReplayRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ArnSchema,
      Type.Any({ description: "The ARN of the EventBridge resource that you're adding tags to." }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The list of key-value pairs to associate with the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestEventPatternResponseSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the event matches the event pattern.' }),
      ]),
    ),
  },
  { ref: 'TestEventPatternResponse' },
)

export type TestEventPatternResponse = Static<typeof TestEventPatternResponseSchema>

export const TestEventPatternRequestSchema = Type.Object(
  {
    EventPattern: Type.Intersect([
      EventPatternSchema,
      Type.Any({
        description:
          'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
      }),
    ]),
    Event: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The event, in JSON format, to test against the event pattern. The JSON must follow the format specified in <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/aws-events.html">Amazon Web Services Events</a>, and the following fields are mandatory:</p> <ul> <li> <p> <code>id</code> </p> </li> <li> <p> <code>account</code> </p> </li> <li> <p> <code>source</code> </p> </li> <li> <p> <code>time</code> </p> </li> <li> <p> <code>region</code> </p> </li> <li> <p> <code>resources</code> </p> </li> <li> <p> <code>detail-type</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'TestEventPatternRequest' },
)

export type TestEventPatternRequest = Static<typeof TestEventPatternRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of the EventBridge resource from which you are removing tags.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'The list of tag keys to remove from the resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApiDestinationResponseSchema = Type.Object(
  {
    ApiDestinationArn: Type.Optional(
      Type.Intersect([
        ApiDestinationArnSchema,
        Type.Any({ description: 'The ARN of the API destination that was updated.' }),
      ]),
    ),
    ApiDestinationState: Type.Optional(
      Type.Intersect([
        ApiDestinationStateSchema,
        Type.Any({ description: 'The state of the API destination that was updated.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was created.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the API destination was last modified.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApiDestinationResponse' },
)

export type UpdateApiDestinationResponse = Static<typeof UpdateApiDestinationResponseSchema>

export const UpdateApiDestinationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ApiDestinationNameSchema,
      Type.Any({ description: 'The name of the API destination to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ApiDestinationDescriptionSchema,
        Type.Any({ description: 'The name of the API destination to update.' }),
      ]),
    ),
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection to use for the API destination.' }),
      ]),
    ),
    InvocationEndpoint: Type.Optional(
      Type.Intersect([
        HttpsEndpointSchema,
        Type.Any({ description: 'The URL to the endpoint to use for the API destination.' }),
      ]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([
        ApiDestinationHttpMethodSchema,
        Type.Any({ description: 'The method to use for the API destination.' }),
      ]),
    ),
    InvocationRateLimitPerSecond: Type.Optional(
      Type.Intersect([
        ApiDestinationInvocationRateLimitPerSecondSchema,
        Type.Any({
          description:
            'The maximum number of invocations per second to send to the API destination.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApiDestinationRequest' },
)

export type UpdateApiDestinationRequest = Static<typeof UpdateApiDestinationRequestSchema>

export const UpdateArchiveResponseSchema = Type.Object(
  {
    ArchiveArn: Type.Optional(
      Type.Intersect([ArchiveArnSchema, Type.Any({ description: 'The ARN of the archive.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([ArchiveStateSchema, Type.Any({ description: 'The state of the archive.' })]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        ArchiveStateReasonSchema,
        Type.Any({ description: 'The reason that the archive is in the current state.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the archive was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateArchiveResponse' },
)

export type UpdateArchiveResponse = Static<typeof UpdateArchiveResponseSchema>

export const UpdateArchiveRequestSchema = Type.Object(
  {
    ArchiveName: Type.Intersect([
      ArchiveNameSchema,
      Type.Any({ description: 'The name of the archive to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ArchiveDescriptionSchema,
        Type.Any({ description: 'The description for the archive.' }),
      ]),
    ),
    EventPattern: Type.Optional(
      Type.Intersect([
        EventPatternSchema,
        Type.Any({ description: 'The event pattern to use to filter events sent to the archive.' }),
      ]),
    ),
    RetentionDays: Type.Optional(
      Type.Intersect([
        RetentionDaysSchema,
        Type.Any({ description: 'The number of days to retain events in the archive.' }),
      ]),
    ),
  },
  { ref: 'UpdateArchiveRequest' },
)

export type UpdateArchiveRequest = Static<typeof UpdateArchiveRequestSchema>

export const UpdateConnectionResponseSchema = Type.Object(
  {
    ConnectionArn: Type.Optional(
      Type.Intersect([
        ConnectionArnSchema,
        Type.Any({ description: 'The ARN of the connection that was updated.' }),
      ]),
    ),
    ConnectionState: Type.Optional(
      Type.Intersect([
        ConnectionStateSchema,
        Type.Any({ description: 'The state of the connection that was updated.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp for the time that the connection was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last modified.',
        }),
      ]),
    ),
    LastAuthorizedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A time stamp for the time that the connection was last authorized.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectionResponse' },
)

export type UpdateConnectionResponse = Static<typeof UpdateConnectionResponseSchema>

export const UpdateConnectionBasicAuthRequestParametersSchema = Type.Object(
  {
    Username: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({ description: 'The user name to use for Basic authorization.' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({
          description: 'The password associated with the user name to use for Basic authorization.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConnectionBasicAuthRequestParameters',
    description: 'Contains the Basic authorization parameters for the connection.',
  },
)

export type UpdateConnectionBasicAuthRequestParameters = Static<
  typeof UpdateConnectionBasicAuthRequestParametersSchema
>

export const UpdateConnectionOAuthClientRequestParametersSchema = Type.Object(
  {
    ClientID: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({ description: 'The client ID to use for OAuth authorization.' }),
      ]),
    ),
    ClientSecret: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({
          description:
            'The client secret assciated with the client ID to use for OAuth authorization.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConnectionOAuthClientRequestParameters',
    description: 'Contains the OAuth authorization parameters to use for the connection.',
  },
)

export type UpdateConnectionOAuthClientRequestParameters = Static<
  typeof UpdateConnectionOAuthClientRequestParametersSchema
>

export const UpdateConnectionOAuthRequestParametersSchema = Type.Object(
  {
    ClientParameters: Type.Optional(
      Type.Intersect([
        UpdateConnectionOAuthClientRequestParametersSchema,
        Type.Any({
          description:
            'A <code>UpdateConnectionOAuthClientRequestParameters</code> object that contains the client parameters to use for the connection when OAuth is specified as the authorization type.',
        }),
      ]),
    ),
    AuthorizationEndpoint: Type.Optional(
      Type.Intersect([
        HttpsEndpointSchema,
        Type.Any({
          description:
            'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
        }),
      ]),
    ),
    HttpMethod: Type.Optional(
      Type.Intersect([
        ConnectionOAuthHttpMethodSchema,
        Type.Any({ description: 'The method used to connect to the HTTP endpoint.' }),
      ]),
    ),
    OAuthHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description: 'The additional HTTP parameters used for the OAuth authorization request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConnectionOAuthRequestParameters',
    description: 'Contains the OAuth request parameters to use for the connection.',
  },
)

export type UpdateConnectionOAuthRequestParameters = Static<
  typeof UpdateConnectionOAuthRequestParametersSchema
>

export const UpdateConnectionApiKeyAuthRequestParametersSchema = Type.Object(
  {
    ApiKeyName: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({ description: 'The name of the API key to use for authorization.' }),
      ]),
    ),
    ApiKeyValue: Type.Optional(
      Type.Intersect([
        AuthHeaderParametersSchema,
        Type.Any({
          description: 'The value associated with teh API key to use for authorization.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConnectionApiKeyAuthRequestParameters',
    description: 'Contains the API key authorization parameters to use to update the connection.',
  },
)

export type UpdateConnectionApiKeyAuthRequestParameters = Static<
  typeof UpdateConnectionApiKeyAuthRequestParametersSchema
>

export const UpdateConnectionAuthRequestParametersSchema = Type.Object(
  {
    BasicAuthParameters: Type.Optional(
      Type.Intersect([
        UpdateConnectionBasicAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>UpdateConnectionBasicAuthRequestParameters</code> object that contains the authorization parameters for Basic authorization.',
        }),
      ]),
    ),
    OAuthParameters: Type.Optional(
      Type.Intersect([
        UpdateConnectionOAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>UpdateConnectionOAuthRequestParameters</code> object that contains the authorization parameters for OAuth authorization.',
        }),
      ]),
    ),
    ApiKeyAuthParameters: Type.Optional(
      Type.Intersect([
        UpdateConnectionApiKeyAuthRequestParametersSchema,
        Type.Any({
          description:
            'A <code>UpdateConnectionApiKeyAuthRequestParameters</code> object that contains the authorization parameters for API key authorization.',
        }),
      ]),
    ),
    InvocationHttpParameters: Type.Optional(
      Type.Intersect([
        ConnectionHttpParametersSchema,
        Type.Any({
          description:
            'A <code>ConnectionHttpParameters</code> object that contains the additional parameters to use for the connection.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateConnectionAuthRequestParameters',
    description: 'Contains the additional parameters to use for the connection.',
  },
)

export type UpdateConnectionAuthRequestParameters = Static<
  typeof UpdateConnectionAuthRequestParametersSchema
>

export const UpdateConnectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ConnectionNameSchema,
      Type.Any({ description: 'The name of the connection to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ConnectionDescriptionSchema,
        Type.Any({ description: 'A description for the connection.' }),
      ]),
    ),
    AuthorizationType: Type.Optional(
      Type.Intersect([
        ConnectionAuthorizationTypeSchema,
        Type.Any({ description: 'The type of authorization to use for the connection.' }),
      ]),
    ),
    AuthParameters: Type.Optional(
      Type.Intersect([
        UpdateConnectionAuthRequestParametersSchema,
        Type.Any({ description: 'The authorization parameters to use for the connection.' }),
      ]),
    ),
  },
  { ref: 'UpdateConnectionRequest' },
)

export type UpdateConnectionRequest = Static<typeof UpdateConnectionRequestSchema>

export const UpdateEndpointResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        EndpointNameSchema,
        Type.Any({ description: 'The name of the endpoint you updated in this request.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        EndpointArnSchema,
        Type.Any({ description: 'The ARN of the endpoint you updated in this request.' }),
      ]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        RoutingConfigSchema,
        Type.Any({ description: 'The routing configuration you updated in this request.' }),
      ]),
    ),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description:
            'Whether event replication was enabled or disabled for the endpoint you updated in this request.',
        }),
      ]),
    ),
    EventBuses: Type.Optional(
      Type.Intersect([
        EndpointEventBusListSchema,
        Type.Any({
          description:
            'The event buses used for replication for the endpoint you updated in this request.',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role used by event replication for the endpoint you updated in this request.',
        }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        EndpointIdSchema,
        Type.Any({ description: 'The ID of the endpoint you updated in this request.' }),
      ]),
    ),
    EndpointUrl: Type.Optional(
      Type.Intersect([
        EndpointUrlSchema,
        Type.Any({ description: 'The URL of the endpoint you updated in this request.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EndpointStateSchema,
        Type.Any({ description: 'The state of the endpoint you updated in this request.' }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointResponse' },
)

export type UpdateEndpointResponse = Static<typeof UpdateEndpointResponseSchema>

export const UpdateEndpointRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      EndpointNameSchema,
      Type.Any({ description: 'The name of the endpoint you want to update.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        EndpointDescriptionSchema,
        Type.Any({ description: 'A description for the endpoint.' }),
      ]),
    ),
    RoutingConfig: Type.Optional(
      Type.Intersect([
        RoutingConfigSchema,
        Type.Any({
          description:
            'Configure the routing policy, including the health check and secondary Region.',
        }),
      ]),
    ),
    ReplicationConfig: Type.Optional(
      Type.Intersect([
        ReplicationConfigSchema,
        Type.Any({
          description: 'Whether event replication was enabled or disabled by this request.',
        }),
      ]),
    ),
    EventBuses: Type.Optional(
      Type.Intersect([
        EndpointEventBusListSchema,
        Type.Any({ description: 'Define event buses used for replication.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description: 'The ARN of the role used by event replication for this request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointRequest' },
)

export type UpdateEndpointRequest = Static<typeof UpdateEndpointRequestSchema>

export const InputTransformerPathKeySchema = Type.String({
  ref: 'InputTransformerPathKey',
  pattern: '[A-Za-z0-9\\_\\-]+',
  minLength: 1,
  maxLength: 256,
})

export type InputTransformerPathKey = Static<typeof InputTransformerPathKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const EventSourceNameSchema = type('string')
  .and(/aws\.partner(\/[\.\-_A-Za-z0-9]+){2,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EventSourceName' })

export type EventSourceName = typeof EventSourceNameSchema.infer

export const ActivateEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the partner event source to activate.'),
  ),
}).configure({ ref: 'ActivateEventSourceRequest' })

export type ActivateEventSourceRequest = typeof ActivateEventSourceRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown').configure({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const InvalidStateExceptionSchema = type('unknown').configure({
  ref: 'InvalidStateException',
})

export type InvalidStateException = typeof InvalidStateExceptionSchema.infer

export const InternalExceptionSchema = type('unknown').configure({ ref: 'InternalException' })

export type InternalException = typeof InternalExceptionSchema.infer

export const OperationDisabledExceptionSchema = type('unknown').configure({
  ref: 'OperationDisabledException',
})

export type OperationDisabledException = typeof OperationDisabledExceptionSchema.infer

export const ReplayArnSchema = type('string')
  .and(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/[\.\-_A-Za-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ReplayArn' })

export type ReplayArn = typeof ReplayArnSchema.infer

export const ReplayStateSchema = type(
  "'STARTING' | 'RUNNING' | 'CANCELLING' | 'COMPLETED' | 'CANCELLED' | 'FAILED'",
).configure({ ref: 'ReplayState' })

export type ReplayState = typeof ReplayStateSchema.infer

export const ReplayStateReasonSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ReplayStateReason' })

export type ReplayStateReason = typeof ReplayStateReasonSchema.infer

export const CancelReplayResponseSchema = type({
  'ReplayArn?': type(ReplayArnSchema).and(
    type('unknown').describe('The ARN of the replay to cancel.'),
  ),
  'State?': type(ReplayStateSchema).and(
    type('unknown').describe('The current state of the replay.'),
  ),
  'StateReason?': type(ReplayStateReasonSchema).and(
    type('unknown').describe('The reason that the replay is in the current state.'),
  ),
}).configure({ ref: 'CancelReplayResponse' })

export type CancelReplayResponse = typeof CancelReplayResponseSchema.infer

export const ReplayNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ReplayName' })

export type ReplayName = typeof ReplayNameSchema.infer

export const CancelReplayRequestSchema = type({
  ReplayName: type(ReplayNameSchema).and(
    type('unknown').describe('The name of the replay to cancel.'),
  ),
}).configure({ ref: 'CancelReplayRequest' })

export type CancelReplayRequest = typeof CancelReplayRequestSchema.infer

export const IllegalStatusExceptionSchema = type('unknown').configure({
  ref: 'IllegalStatusException',
})

export type IllegalStatusException = typeof IllegalStatusExceptionSchema.infer

export const ApiDestinationArnSchema = type('string')
  .and(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:api-destination\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ApiDestinationArn' })

export type ApiDestinationArn = typeof ApiDestinationArnSchema.infer

export const ApiDestinationStateSchema = type("'ACTIVE' | 'INACTIVE'").configure({
  ref: 'ApiDestinationState',
})

export type ApiDestinationState = typeof ApiDestinationStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const CreateApiDestinationResponseSchema = type({
  'ApiDestinationArn?': type(ApiDestinationArnSchema).and(
    type('unknown').describe('The ARN of the API destination that was created by the request.'),
  ),
  'ApiDestinationState?': type(ApiDestinationStateSchema).and(
    type('unknown').describe('The state of the API destination that was created by the request.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating the time that the API destination was created.',
    ),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating the time that the API destination was last modified.',
    ),
  ),
}).configure({ ref: 'CreateApiDestinationResponse' })

export type CreateApiDestinationResponse = typeof CreateApiDestinationResponseSchema.infer

export const ApiDestinationNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ApiDestinationName' })

export type ApiDestinationName = typeof ApiDestinationNameSchema.infer

export const ApiDestinationDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ApiDestinationDescription' })

export type ApiDestinationDescription = typeof ApiDestinationDescriptionSchema.infer

export const ConnectionArnSchema = type('string')
  .and(
    /^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:connection\/[\.\-_A-Za-z0-9]+\/[\-A-Za-z0-9]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ConnectionArn' })

export type ConnectionArn = typeof ConnectionArnSchema.infer

export const HttpsEndpointSchema = type('string')
  .and(/^((%[0-9A-Fa-f]{2}|[-()_.!~*';\/?:@\x26=+$,A-Za-z0-9])+)([).!';\/?:,])?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'HttpsEndpoint' })

export type HttpsEndpoint = typeof HttpsEndpointSchema.infer

export const ApiDestinationHttpMethodSchema = type(
  "'POST' | 'GET' | 'HEAD' | 'OPTIONS' | 'PUT' | 'PATCH' | 'DELETE'",
).configure({ ref: 'ApiDestinationHttpMethod' })

export type ApiDestinationHttpMethod = typeof ApiDestinationHttpMethodSchema.infer

export const ApiDestinationInvocationRateLimitPerSecondSchema = type(
  'number.integer >= 1',
).configure({ ref: 'ApiDestinationInvocationRateLimitPerSecond' })

export type ApiDestinationInvocationRateLimitPerSecond =
  typeof ApiDestinationInvocationRateLimitPerSecondSchema.infer

export const CreateApiDestinationRequestSchema = type({
  Name: type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name for the API destination to create.'),
  ),
  'Description?': type(ApiDestinationDescriptionSchema).and(
    type('unknown').describe('A description for the API destination to create.'),
  ),
  ConnectionArn: type(ConnectionArnSchema).and(
    type('unknown').describe(
      'The ARN of the connection to use for the API destination. The destination endpoint must support the authorization type specified for the connection.',
    ),
  ),
  InvocationEndpoint: type(HttpsEndpointSchema).and(
    type('unknown').describe('The URL to the HTTP invocation endpoint for the API destination.'),
  ),
  HttpMethod: type(ApiDestinationHttpMethodSchema).and(
    type('unknown').describe('The method to use for the request to the HTTP invocation endpoint.'),
  ),
  'InvocationRateLimitPerSecond?': type(ApiDestinationInvocationRateLimitPerSecondSchema).and(
    type('unknown').describe(
      'The maximum number of requests per second to send to the HTTP invocation endpoint.',
    ),
  ),
}).configure({ ref: 'CreateApiDestinationRequest' })

export type CreateApiDestinationRequest = typeof CreateApiDestinationRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ArchiveArnSchema = type('string')
  .and(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:.+\/.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ArchiveArn' })

export type ArchiveArn = typeof ArchiveArnSchema.infer

export const ArchiveStateSchema = type(
  "'ENABLED' | 'DISABLED' | 'CREATING' | 'UPDATING' | 'CREATE_FAILED' | 'UPDATE_FAILED'",
).configure({ ref: 'ArchiveState' })

export type ArchiveState = typeof ArchiveStateSchema.infer

export const ArchiveStateReasonSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ArchiveStateReason' })

export type ArchiveStateReason = typeof ArchiveStateReasonSchema.infer

export const CreateArchiveResponseSchema = type({
  'ArchiveArn?': type(ArchiveArnSchema).and(
    type('unknown').describe('The ARN of the archive that was created.'),
  ),
  'State?': type(ArchiveStateSchema).and(
    type('unknown').describe('The state of the archive that was created.'),
  ),
  'StateReason?': type(ArchiveStateReasonSchema).and(
    type('unknown').describe('The reason that the archive is in the state.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the archive was created.'),
  ),
}).configure({ ref: 'CreateArchiveResponse' })

export type CreateArchiveResponse = typeof CreateArchiveResponseSchema.infer

export const ArchiveNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
  .configure({ ref: 'ArchiveName' })

export type ArchiveName = typeof ArchiveNameSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const ArchiveDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ArchiveDescription' })

export type ArchiveDescription = typeof ArchiveDescriptionSchema.infer

export const EventPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'EventPattern' })

export type EventPattern = typeof EventPatternSchema.infer

export const RetentionDaysSchema = type('number.integer >= 0').configure({ ref: 'RetentionDays' })

export type RetentionDays = typeof RetentionDaysSchema.infer

export const CreateArchiveRequestSchema = type({
  ArchiveName: type(ArchiveNameSchema).and(
    type('unknown').describe('The name for the archive to create.'),
  ),
  EventSourceArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the event bus that sends events to the archive.'),
  ),
  'Description?': type(ArchiveDescriptionSchema).and(
    type('unknown').describe('A description for the archive.'),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe('An event pattern to use to filter events sent to the archive.'),
  ),
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe(
      'The number of days to retain events for. Default value is 0. If set to 0, events are retained indefinitely',
    ),
  ),
}).configure({ ref: 'CreateArchiveRequest' })

export type CreateArchiveRequest = typeof CreateArchiveRequestSchema.infer

export const InvalidEventPatternExceptionSchema = type('unknown').configure({
  ref: 'InvalidEventPatternException',
})

export type InvalidEventPatternException = typeof InvalidEventPatternExceptionSchema.infer

export const ConnectionStateSchema = type(
  "'CREATING' | 'UPDATING' | 'DELETING' | 'AUTHORIZED' | 'DEAUTHORIZED' | 'AUTHORIZING' | 'DEAUTHORIZING'",
).configure({ ref: 'ConnectionState' })

export type ConnectionState = typeof ConnectionStateSchema.infer

export const CreateConnectionResponseSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection that was created by the request.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection that was created by the request.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last updated.'),
  ),
}).configure({ ref: 'CreateConnectionResponse' })

export type CreateConnectionResponse = typeof CreateConnectionResponseSchema.infer

export const ConnectionNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ConnectionName' })

export type ConnectionName = typeof ConnectionNameSchema.infer

export const ConnectionDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ConnectionDescription' })

export type ConnectionDescription = typeof ConnectionDescriptionSchema.infer

export const ConnectionAuthorizationTypeSchema = type(
  "'BASIC' | 'OAUTH_CLIENT_CREDENTIALS' | 'API_KEY'",
).configure({ ref: 'ConnectionAuthorizationType' })

export type ConnectionAuthorizationType = typeof ConnectionAuthorizationTypeSchema.infer

export const AuthHeaderParametersSchema = type('string')
  .and(/^[ \t]*[^\x00-\x1F:\x7F]+([ \t]+[^\x00-\x1F:\x7F]+)*[ \t]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'AuthHeaderParameters' })

export type AuthHeaderParameters = typeof AuthHeaderParametersSchema.infer

export const CreateConnectionBasicAuthRequestParametersSchema = type({
  Username: type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The user name to use for Basic authorization.'),
  ),
  Password: type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The password associated with the user name to use for Basic authorization.',
    ),
  ),
})
  .describe('Contains the Basic authorization parameters to use for the connection.')
  .configure({ ref: 'CreateConnectionBasicAuthRequestParameters' })

export type CreateConnectionBasicAuthRequestParameters =
  typeof CreateConnectionBasicAuthRequestParametersSchema.infer

export const CreateConnectionOAuthClientRequestParametersSchema = type({
  ClientID: type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The client ID to use for OAuth authorization for the connection.'),
  ),
  ClientSecret: type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The client secret associated with the client ID to use for OAuth authorization for the connection.',
    ),
  ),
})
  .describe('Contains the Basic authorization parameters to use for the connection.')
  .configure({ ref: 'CreateConnectionOAuthClientRequestParameters' })

export type CreateConnectionOAuthClientRequestParameters =
  typeof CreateConnectionOAuthClientRequestParametersSchema.infer

export const ConnectionOAuthHttpMethodSchema = type("'GET' | 'POST' | 'PUT'").configure({
  ref: 'ConnectionOAuthHttpMethod',
})

export type ConnectionOAuthHttpMethod = typeof ConnectionOAuthHttpMethodSchema.infer

export const HeaderKeySchema = type('string')
  .and(/^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'HeaderKey' })

export type HeaderKey = typeof HeaderKeySchema.infer

export const HeaderValueSchema = type('string')
  .and(/^[ \t]*[\x20-\x7E]+([ \t]+[\x20-\x7E]+)*[ \t]*$/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'HeaderValue' })

export type HeaderValue = typeof HeaderValueSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const ConnectionHeaderParameterSchema = type({
  'Key?': type(HeaderKeySchema).and(type('unknown').describe('The key for the parameter.')),
  'Value?': type(HeaderValueSchema).and(
    type('unknown').describe('The value associated with the key.'),
  ),
  'IsValueSecret?': type(BooleanSchema).and(
    type('unknown').describe('Specified whether the value is a secret.'),
  ),
})
  .describe(
    'Additional parameter included in the header. You can include up to 100 additional header parameters per request. An event payload cannot exceed 64 KB.',
  )
  .configure({ ref: 'ConnectionHeaderParameter' })

export type ConnectionHeaderParameter = typeof ConnectionHeaderParameterSchema.infer

export const ConnectionHeaderParametersListSchema = type(
  type(ConnectionHeaderParameterSchema).array(),
)
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ConnectionHeaderParametersList' })

export type ConnectionHeaderParametersList = typeof ConnectionHeaderParametersListSchema.infer

export const QueryStringKeySchema = type('string')
  .and(/[^\x00-\x1F\x7F]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'QueryStringKey' })

export type QueryStringKey = typeof QueryStringKeySchema.infer

export const QueryStringValueSchema = type('string')
  .and(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F]+/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'QueryStringValue' })

export type QueryStringValue = typeof QueryStringValueSchema.infer

export const ConnectionQueryStringParameterSchema = type({
  'Key?': type(QueryStringKeySchema).and(
    type('unknown').describe('The key for a query string parameter.'),
  ),
  'Value?': type(QueryStringValueSchema).and(
    type('unknown').describe('The value associated with the key for the query string parameter.'),
  ),
  'IsValueSecret?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the value is secret.'),
  ),
})
  .describe(
    'Additional query string parameter for the connection. You can include up to 100 additional query string parameters per request. Each additional parameter counts towards the event payload size, which cannot exceed 64 KB.',
  )
  .configure({ ref: 'ConnectionQueryStringParameter' })

export type ConnectionQueryStringParameter = typeof ConnectionQueryStringParameterSchema.infer

export const ConnectionQueryStringParametersListSchema = type(
  type(ConnectionQueryStringParameterSchema).array(),
)
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ConnectionQueryStringParametersList' })

export type ConnectionQueryStringParametersList =
  typeof ConnectionQueryStringParametersListSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const ConnectionBodyParameterSchema = type({
  'Key?': type(StringSchema).and(type('unknown').describe('The key for the parameter.')),
  'Value?': type(StringSchema).and(type('unknown').describe('The value associated with the key.')),
  'IsValueSecret?': type(BooleanSchema).and(
    type('unknown').describe('Specified whether the value is secret.'),
  ),
})
  .describe(
    'Additional parameter included in the body. You can include up to 100 additional body parameters per request. An event payload cannot exceed 64 KB.',
  )
  .configure({ ref: 'ConnectionBodyParameter' })

export type ConnectionBodyParameter = typeof ConnectionBodyParameterSchema.infer

export const ConnectionBodyParametersListSchema = type(type(ConnectionBodyParameterSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'ConnectionBodyParametersList' })

export type ConnectionBodyParametersList = typeof ConnectionBodyParametersListSchema.infer

export const ConnectionHttpParametersSchema = type({
  'HeaderParameters?': type(ConnectionHeaderParametersListSchema).and(
    type('unknown').describe('Contains additional header parameters for the connection.'),
  ),
  'QueryStringParameters?': type(ConnectionQueryStringParametersListSchema).and(
    type('unknown').describe('Contains additional query string parameters for the connection.'),
  ),
  'BodyParameters?': type(ConnectionBodyParametersListSchema).and(
    type('unknown').describe('Contains additional body string parameters for the connection.'),
  ),
})
  .describe('Contains additional parameters for the connection.')
  .configure({ ref: 'ConnectionHttpParameters' })

export type ConnectionHttpParameters = typeof ConnectionHttpParametersSchema.infer

export const CreateConnectionOAuthRequestParametersSchema = type({
  ClientParameters: type(CreateConnectionOAuthClientRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>CreateConnectionOAuthClientRequestParameters</code> object that contains the client parameters for OAuth authorization.',
    ),
  ),
  AuthorizationEndpoint: type(HttpsEndpointSchema).and(
    type('unknown').describe(
      'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
    ),
  ),
  HttpMethod: type(ConnectionOAuthHttpMethodSchema).and(
    type('unknown').describe('The method to use for the authorization request.'),
  ),
  'OAuthHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'A <code>ConnectionHttpParameters</code> object that contains details about the additional parameters to use for the connection.',
    ),
  ),
})
  .describe('Contains the OAuth authorization parameters to use for the connection.')
  .configure({ ref: 'CreateConnectionOAuthRequestParameters' })

export type CreateConnectionOAuthRequestParameters =
  typeof CreateConnectionOAuthRequestParametersSchema.infer

export const CreateConnectionApiKeyAuthRequestParametersSchema = type({
  ApiKeyName: type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The name of the API key to use for authorization.'),
  ),
  ApiKeyValue: type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The value for the API key to use for authorization.'),
  ),
})
  .describe('Contains the API key authorization parameters for the connection.')
  .configure({ ref: 'CreateConnectionApiKeyAuthRequestParameters' })

export type CreateConnectionApiKeyAuthRequestParameters =
  typeof CreateConnectionApiKeyAuthRequestParametersSchema.infer

export const CreateConnectionAuthRequestParametersSchema = type({
  'BasicAuthParameters?': type(CreateConnectionBasicAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>CreateConnectionBasicAuthRequestParameters</code> object that contains the Basic authorization parameters to use for the connection.',
    ),
  ),
  'OAuthParameters?': type(CreateConnectionOAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>CreateConnectionOAuthRequestParameters</code> object that contains the OAuth authorization parameters to use for the connection.',
    ),
  ),
  'ApiKeyAuthParameters?': type(CreateConnectionApiKeyAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>CreateConnectionApiKeyAuthRequestParameters</code> object that contains the API key authorization parameters to use for the connection.',
    ),
  ),
  'InvocationHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'A <code>ConnectionHttpParameters</code> object that contains the API key authorization parameters to use for the connection. Note that if you include additional parameters for the target of a rule via <code>HttpParameters</code>, including query strings, the parameters added for the connection take precedence.',
    ),
  ),
})
  .describe('Contains the authorization parameters for the connection.')
  .configure({ ref: 'CreateConnectionAuthRequestParameters' })

export type CreateConnectionAuthRequestParameters =
  typeof CreateConnectionAuthRequestParametersSchema.infer

export const CreateConnectionRequestSchema = type({
  Name: type(ConnectionNameSchema).and(
    type('unknown').describe('The name for the connection to create.'),
  ),
  'Description?': type(ConnectionDescriptionSchema).and(
    type('unknown').describe('A description for the connection to create.'),
  ),
  AuthorizationType: type(ConnectionAuthorizationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of authorization to use for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
    ),
  ),
  AuthParameters: type(CreateConnectionAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>CreateConnectionAuthRequestParameters</code> object that contains the authorization parameters to use to authorize with the endpoint. ',
    ),
  ),
}).configure({ ref: 'CreateConnectionRequest' })

export type CreateConnectionRequest = typeof CreateConnectionRequestSchema.infer

export const EndpointNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'EndpointName' })

export type EndpointName = typeof EndpointNameSchema.infer

export const EndpointArnSchema = type('string')
  .and(/^arn:aws([a-z]|\-)*:events:([a-z]|\d|\-)*:([0-9]{12})?:endpoint\/[\/\.\-_A-Za-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'EndpointArn' })

export type EndpointArn = typeof EndpointArnSchema.infer

export const HealthCheckSchema = type('string')
  .and(/^arn:aws([a-z]|\-)*:route53:::healthcheck\/[\-a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'HealthCheck' })

export type HealthCheck = typeof HealthCheckSchema.infer

export const PrimarySchema = type({
  HealthCheck: type(HealthCheckSchema).and(
    type('unknown').describe(
      'The ARN of the health check used by the endpoint to determine whether failover is triggered.',
    ),
  ),
})
  .describe('The primary Region of the endpoint.')
  .configure({ ref: 'Primary' })

export type Primary = typeof PrimarySchema.infer

export const RouteSchema = type('string')
  .and(/^[\-a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'Route' })

export type Route = typeof RouteSchema.infer

export const SecondarySchema = type({
  Route: type(RouteSchema).and(type('unknown').describe('Defines the secondary Region.')),
})
  .describe(
    'The secondary Region that processes events when failover is triggered or replication is enabled.',
  )
  .configure({ ref: 'Secondary' })

export type Secondary = typeof SecondarySchema.infer

export const FailoverConfigSchema = type({
  Primary: type(PrimarySchema).and(type('unknown').describe('The main Region of the endpoint.')),
  Secondary: type(SecondarySchema).and(
    type('unknown').describe(
      'The Region that events are routed to when failover is triggered or event replication is enabled.',
    ),
  ),
})
  .describe(
    "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
  )
  .configure({ ref: 'FailoverConfig' })

export type FailoverConfig = typeof FailoverConfigSchema.infer

export const RoutingConfigSchema = type({
  FailoverConfig: type(FailoverConfigSchema).and(
    type('unknown').describe(
      "The failover configuration for an endpoint. This includes what triggers failover and what happens when it's triggered.",
    ),
  ),
})
  .describe('The routing configuration of the endpoint.')
  .configure({ ref: 'RoutingConfig' })

export type RoutingConfig = typeof RoutingConfigSchema.infer

export const ReplicationStateSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'ReplicationState',
})

export type ReplicationState = typeof ReplicationStateSchema.infer

export const ReplicationConfigSchema = type({
  'State?': type(ReplicationStateSchema).and(
    type('unknown').describe('The state of event replication.'),
  ),
})
  .describe('Endpoints can replicate all events to the secondary Region.')
  .configure({ ref: 'ReplicationConfig' })

export type ReplicationConfig = typeof ReplicationConfigSchema.infer

export const NonPartnerEventBusArnSchema = type('string')
  .and(/^arn:aws[a-z-]*:events:[a-z]{2}-[a-z-]+-\d+:\d{12}:event-bus\/[\w.-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'NonPartnerEventBusArn' })

export type NonPartnerEventBusArn = typeof NonPartnerEventBusArnSchema.infer

export const EndpointEventBusSchema = type({
  EventBusArn: type(NonPartnerEventBusArnSchema).and(
    type('unknown').describe('The ARN of the event bus the endpoint is associated with.'),
  ),
})
  .describe('The event buses the endpoint is associated with.')
  .configure({ ref: 'EndpointEventBus' })

export type EndpointEventBus = typeof EndpointEventBusSchema.infer

export const EndpointEventBusListSchema = type(type(EndpointEventBusSchema).array())
  .and(type('unknown[] == 2'))
  .configure({ ref: 'EndpointEventBusList' })

export type EndpointEventBusList = typeof EndpointEventBusListSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn:aws[a-z-]*:iam::\d{12}:role\/[\w+=,.@\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'IamRoleArn' })

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const EndpointStateSchema = type(
  "'ACTIVE' | 'CREATING' | 'UPDATING' | 'DELETING' | 'CREATE_FAILED' | 'UPDATE_FAILED' | 'DELETE_FAILED'",
).configure({ ref: 'EndpointState' })

export type EndpointState = typeof EndpointStateSchema.infer

export const CreateEndpointResponseSchema = type({
  'Name?': type(EndpointNameSchema).and(
    type('unknown').describe('The name of the endpoint that was created by this request.'),
  ),
  'Arn?': type(EndpointArnSchema).and(
    type('unknown').describe('The ARN of the endpoint that was created by this request.'),
  ),
  'RoutingConfig?': type(RoutingConfigSchema).and(
    type('unknown').describe('The routing configuration defined by this request.'),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe('Whether event replication was enabled or disabled by this request.'),
  ),
  'EventBuses?': type(EndpointEventBusListSchema).and(
    type('unknown').describe('The event buses used by this request.'),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the role used by event replication for this request.'),
  ),
  'State?': type(EndpointStateSchema).and(
    type('unknown').describe('The state of the endpoint that was created by this request.'),
  ),
}).configure({ ref: 'CreateEndpointResponse' })

export type CreateEndpointResponse = typeof CreateEndpointResponseSchema.infer

export const EndpointDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'EndpointDescription' })

export type EndpointDescription = typeof EndpointDescriptionSchema.infer

export const CreateEndpointRequestSchema = type({
  Name: type(EndpointNameSchema).and(
    type('unknown').describe(
      'The name of the global endpoint. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
    ),
  ),
  'Description?': type(EndpointDescriptionSchema).and(
    type('unknown').describe('A description of the global endpoint.'),
  ),
  RoutingConfig: type(RoutingConfigSchema).and(
    type('unknown').describe(
      'Configure the routing policy, including the health check and secondary Region..',
    ),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe(
      "Enable or disable event replication. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
    ),
  ),
  EventBuses: type(EndpointEventBusListSchema).and(
    type('unknown').describe(
      '<p>Define the event buses used. </p> <important> <p>The names of the event buses must be identical in each Region.</p> </important>',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the role used for replication.'),
  ),
}).configure({ ref: 'CreateEndpointRequest' })

export type CreateEndpointRequest = typeof CreateEndpointRequestSchema.infer

export const CreateEventBusResponseSchema = type({
  'EventBusArn?': type(StringSchema).and(type('unknown').describe('The ARN of the new event bus.')),
}).configure({ ref: 'CreateEventBusResponse' })

export type CreateEventBusResponse = typeof CreateEventBusResponseSchema.infer

export const EventBusNameSchema = type('string')
  .and(/[\/\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EventBusName' })

export type EventBusName = typeof EventBusNameSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.',
    ),
  ),
  Value: type(TagValueSchema).and(type('unknown').describe('The value for the specified tag key.')),
})
  .describe(
    'A key-value pair associated with an Amazon Web Services resource. In EventBridge, rules and event buses support tagging.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const CreateEventBusRequestSchema = type({
  Name: type(EventBusNameSchema).and(
    type('unknown').describe(
      "<p>The name of the new event bus. </p> <p>Custom event bus names can't contain the <code>/</code> character, but you can use the <code>/</code> character in partner event bus names. In addition, for partner event buses, the name must exactly match the name of the partner event source that this event bus is matched to.</p> <p>You can't use the name <code>default</code> for a custom event bus, as this name is already used for your account's default event bus.</p>",
    ),
  ),
  'EventSourceName?': type(EventSourceNameSchema).and(
    type('unknown').describe(
      'If you are creating a partner event bus, this specifies the partner event source that the new event bus will be matched with.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags to associate with the event bus.'),
  ),
}).configure({ ref: 'CreateEventBusRequest' })

export type CreateEventBusRequest = typeof CreateEventBusRequestSchema.infer

export const CreatePartnerEventSourceResponseSchema = type({
  'EventSourceArn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the partner event source.'),
  ),
}).configure({ ref: 'CreatePartnerEventSourceResponse' })

export type CreatePartnerEventSourceResponse = typeof CreatePartnerEventSourceResponseSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const CreatePartnerEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe(
      'The name of the partner event source. This name must be unique and must be in the format <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code>. The Amazon Web Services account that wants to use this partner event source must create a partner event bus with a name that matches the name of the partner event source.',
    ),
  ),
  Account: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that is permitted to create a matching partner event bus for this partner event source.',
    ),
  ),
}).configure({ ref: 'CreatePartnerEventSourceRequest' })

export type CreatePartnerEventSourceRequest = typeof CreatePartnerEventSourceRequestSchema.infer

export const DeactivateEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the partner event source to deactivate.'),
  ),
}).configure({ ref: 'DeactivateEventSourceRequest' })

export type DeactivateEventSourceRequest = typeof DeactivateEventSourceRequestSchema.infer

export const DeauthorizeConnectionResponseSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection that authorization was removed from.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last updated.'),
  ),
  'LastAuthorizedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last authorized.'),
  ),
}).configure({ ref: 'DeauthorizeConnectionResponse' })

export type DeauthorizeConnectionResponse = typeof DeauthorizeConnectionResponseSchema.infer

export const DeauthorizeConnectionRequestSchema = type({
  Name: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to remove authorization from.'),
  ),
}).configure({ ref: 'DeauthorizeConnectionRequest' })

export type DeauthorizeConnectionRequest = typeof DeauthorizeConnectionRequestSchema.infer

export const DeleteApiDestinationResponseSchema = type({}).configure({
  ref: 'DeleteApiDestinationResponse',
})

export type DeleteApiDestinationResponse = typeof DeleteApiDestinationResponseSchema.infer

export const DeleteApiDestinationRequestSchema = type({
  Name: type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name of the destination to delete.'),
  ),
}).configure({ ref: 'DeleteApiDestinationRequest' })

export type DeleteApiDestinationRequest = typeof DeleteApiDestinationRequestSchema.infer

export const DeleteArchiveResponseSchema = type({}).configure({ ref: 'DeleteArchiveResponse' })

export type DeleteArchiveResponse = typeof DeleteArchiveResponseSchema.infer

export const DeleteArchiveRequestSchema = type({
  ArchiveName: type(ArchiveNameSchema).and(
    type('unknown').describe('The name of the archive to delete.'),
  ),
}).configure({ ref: 'DeleteArchiveRequest' })

export type DeleteArchiveRequest = typeof DeleteArchiveRequestSchema.infer

export const DeleteConnectionResponseSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection that was deleted.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection before it was deleted.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time that the connection was last modified before it was deleted.',
    ),
  ),
  'LastAuthorizedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time that the connection was last authorized before it wa deleted.',
    ),
  ),
}).configure({ ref: 'DeleteConnectionResponse' })

export type DeleteConnectionResponse = typeof DeleteConnectionResponseSchema.infer

export const DeleteConnectionRequestSchema = type({
  Name: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to delete.'),
  ),
}).configure({ ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = typeof DeleteConnectionRequestSchema.infer

export const DeleteEndpointResponseSchema = type({}).configure({ ref: 'DeleteEndpointResponse' })

export type DeleteEndpointResponse = typeof DeleteEndpointResponseSchema.infer

export const DeleteEndpointRequestSchema = type({
  Name: type(EndpointNameSchema).and(
    type('unknown').describe(
      'The name of the endpoint you want to delete. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>..',
    ),
  ),
}).configure({ ref: 'DeleteEndpointRequest' })

export type DeleteEndpointRequest = typeof DeleteEndpointRequestSchema.infer

export const DeleteEventBusRequestSchema = type({
  Name: type(EventBusNameSchema).and(
    type('unknown').describe('The name of the event bus to delete.'),
  ),
}).configure({ ref: 'DeleteEventBusRequest' })

export type DeleteEventBusRequest = typeof DeleteEventBusRequestSchema.infer

export const DeletePartnerEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the event source to delete.'),
  ),
  Account: type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID of the Amazon Web Services customer that the event source was created for.',
    ),
  ),
}).configure({ ref: 'DeletePartnerEventSourceRequest' })

export type DeletePartnerEventSourceRequest = typeof DeletePartnerEventSourceRequestSchema.infer

export const RuleNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RuleName' })

export type RuleName = typeof RuleNameSchema.infer

export const EventBusNameOrArnSchema = type('string')
  .and(/(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\/\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'EventBusNameOrArn' })

export type EventBusNameOrArn = typeof EventBusNameOrArnSchema.infer

export const DeleteRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to delete the rule. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
    ),
  ),
}).configure({ ref: 'DeleteRuleRequest' })

export type DeleteRuleRequest = typeof DeleteRuleRequestSchema.infer

export const ManagedRuleExceptionSchema = type('unknown').configure({ ref: 'ManagedRuleException' })

export type ManagedRuleException = typeof ManagedRuleExceptionSchema.infer

export const DescribeApiDestinationResponseSchema = type({
  'ApiDestinationArn?': type(ApiDestinationArnSchema).and(
    type('unknown').describe('The ARN of the API destination retrieved.'),
  ),
  'Name?': type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name of the API destination retrieved.'),
  ),
  'Description?': type(ApiDestinationDescriptionSchema).and(
    type('unknown').describe('The description for the API destination retrieved.'),
  ),
  'ApiDestinationState?': type(ApiDestinationStateSchema).and(
    type('unknown').describe('The state of the API destination retrieved.'),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe(
      'The ARN of the connection specified for the API destination retrieved.',
    ),
  ),
  'InvocationEndpoint?': type(HttpsEndpointSchema).and(
    type('unknown').describe('The URL to use to connect to the HTTP endpoint.'),
  ),
  'HttpMethod?': type(ApiDestinationHttpMethodSchema).and(
    type('unknown').describe('The method to use to connect to the HTTP endpoint.'),
  ),
  'InvocationRateLimitPerSecond?': type(ApiDestinationInvocationRateLimitPerSecondSchema).and(
    type('unknown').describe(
      'The maximum number of invocations per second to specified for the API destination. Note that if you set the invocation rate maximum to a value lower the rate necessary to send all events received on to the destination HTTP endpoint, some events may not be delivered within the 24-hour retry window. If you plan to set the rate lower than the rate necessary to deliver all events, consider using a dead-letter queue to catch events that are not delivered within 24 hours.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the API destination was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time that the API destination was last modified.',
    ),
  ),
}).configure({ ref: 'DescribeApiDestinationResponse' })

export type DescribeApiDestinationResponse = typeof DescribeApiDestinationResponseSchema.infer

export const DescribeApiDestinationRequestSchema = type({
  Name: type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name of the API destination to retrieve.'),
  ),
}).configure({ ref: 'DescribeApiDestinationRequest' })

export type DescribeApiDestinationRequest = typeof DescribeApiDestinationRequestSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const DescribeArchiveResponseSchema = type({
  'ArchiveArn?': type(ArchiveArnSchema).and(type('unknown').describe('The ARN of the archive.')),
  'ArchiveName?': type(ArchiveNameSchema).and(type('unknown').describe('The name of the archive.')),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the event source associated with the archive.'),
  ),
  'Description?': type(ArchiveDescriptionSchema).and(
    type('unknown').describe('The description of the archive.'),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe('The event pattern used to filter events sent to the archive.'),
  ),
  'State?': type(ArchiveStateSchema).and(type('unknown').describe('The state of the archive.')),
  'StateReason?': type(ArchiveStateReasonSchema).and(
    type('unknown').describe('The reason that the archive is in the state.'),
  ),
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days to retain events for in the archive.'),
  ),
  'SizeBytes?': type(LongSchema).and(type('unknown').describe('The size of the archive in bytes.')),
  'EventCount?': type(LongSchema).and(
    type('unknown').describe('The number of events in the archive.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the archive was created.'),
  ),
}).configure({ ref: 'DescribeArchiveResponse' })

export type DescribeArchiveResponse = typeof DescribeArchiveResponseSchema.infer

export const DescribeArchiveRequestSchema = type({
  ArchiveName: type(ArchiveNameSchema).and(
    type('unknown').describe('The name of the archive to retrieve.'),
  ),
}).configure({ ref: 'DescribeArchiveRequest' })

export type DescribeArchiveRequest = typeof DescribeArchiveRequestSchema.infer

export const ConnectionStateReasonSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ConnectionStateReason' })

export type ConnectionStateReason = typeof ConnectionStateReasonSchema.infer

export const SecretsManagerSecretArnSchema = type('string')
  .and(
    /^arn:aws([a-z]|\-)*:secretsmanager:([a-z]|\d|\-)*:([0-9]{12})?:secret:[\/_+=\.@\-A-Za-z0-9]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'SecretsManagerSecretArn' })

export type SecretsManagerSecretArn = typeof SecretsManagerSecretArnSchema.infer

export const ConnectionBasicAuthResponseParametersSchema = type({
  'Username?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The user name to use for Basic authorization.'),
  ),
})
  .describe(
    'Contains the authorization parameters for the connection if Basic is specified as the authorization type.',
  )
  .configure({ ref: 'ConnectionBasicAuthResponseParameters' })

export type ConnectionBasicAuthResponseParameters =
  typeof ConnectionBasicAuthResponseParametersSchema.infer

export const ConnectionOAuthClientResponseParametersSchema = type({
  'ClientID?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The client ID associated with the response to the connection request.',
    ),
  ),
})
  .describe(
    'Contains the client response parameters for the connection when OAuth is specified as the authorization type.',
  )
  .configure({ ref: 'ConnectionOAuthClientResponseParameters' })

export type ConnectionOAuthClientResponseParameters =
  typeof ConnectionOAuthClientResponseParametersSchema.infer

export const ConnectionOAuthResponseParametersSchema = type({
  'ClientParameters?': type(ConnectionOAuthClientResponseParametersSchema).and(
    type('unknown').describe(
      'A <code>ConnectionOAuthClientResponseParameters</code> object that contains details about the client parameters returned when OAuth is specified as the authorization type.',
    ),
  ),
  'AuthorizationEndpoint?': type(HttpsEndpointSchema).and(
    type('unknown').describe('The URL to the HTTP endpoint that authorized the request.'),
  ),
  'HttpMethod?': type(ConnectionOAuthHttpMethodSchema).and(
    type('unknown').describe('The method used to connect to the HTTP endpoint.'),
  ),
  'OAuthHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'The additional HTTP parameters used for the OAuth authorization request.',
    ),
  ),
})
  .describe('Contains the response parameters when OAuth is specified as the authorization type.')
  .configure({ ref: 'ConnectionOAuthResponseParameters' })

export type ConnectionOAuthResponseParameters = typeof ConnectionOAuthResponseParametersSchema.infer

export const ConnectionApiKeyAuthResponseParametersSchema = type({
  'ApiKeyName?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The name of the header to use for the <code>APIKeyValue</code> used for authorization.',
    ),
  ),
})
  .describe(
    'Contains the authorization parameters for the connection if API Key is specified as the authorization type.',
  )
  .configure({ ref: 'ConnectionApiKeyAuthResponseParameters' })

export type ConnectionApiKeyAuthResponseParameters =
  typeof ConnectionApiKeyAuthResponseParametersSchema.infer

export const ConnectionAuthResponseParametersSchema = type({
  'BasicAuthParameters?': type(ConnectionBasicAuthResponseParametersSchema).and(
    type('unknown').describe('The authorization parameters for Basic authorization.'),
  ),
  'OAuthParameters?': type(ConnectionOAuthResponseParametersSchema).and(
    type('unknown').describe('The OAuth parameters to use for authorization.'),
  ),
  'ApiKeyAuthParameters?': type(ConnectionApiKeyAuthResponseParametersSchema).and(
    type('unknown').describe('The API Key parameters to use for authorization.'),
  ),
  'InvocationHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'Additional parameters for the connection that are passed through with every invocation to the HTTP endpoint.',
    ),
  ),
})
  .describe('Contains the authorization parameters to use for the connection.')
  .configure({ ref: 'ConnectionAuthResponseParameters' })

export type ConnectionAuthResponseParameters = typeof ConnectionAuthResponseParametersSchema.infer

export const DescribeConnectionResponseSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection retrieved.'),
  ),
  'Name?': type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection retrieved.'),
  ),
  'Description?': type(ConnectionDescriptionSchema).and(
    type('unknown').describe('The description for the connection retrieved.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection retrieved.'),
  ),
  'StateReason?': type(ConnectionStateReasonSchema).and(
    type('unknown').describe('The reason that the connection is in the current connection state.'),
  ),
  'AuthorizationType?': type(ConnectionAuthorizationTypeSchema).and(
    type('unknown').describe('The type of authorization specified for the connection.'),
  ),
  'SecretArn?': type(SecretsManagerSecretArnSchema).and(
    type('unknown').describe(
      'The ARN of the secret created from the authorization parameters specified for the connection.',
    ),
  ),
  'AuthParameters?': type(ConnectionAuthResponseParametersSchema).and(
    type('unknown').describe('The parameters to use for authorization for the connection.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last modified.'),
  ),
  'LastAuthorizedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last authorized.'),
  ),
}).configure({ ref: 'DescribeConnectionResponse' })

export type DescribeConnectionResponse = typeof DescribeConnectionResponseSchema.infer

export const DescribeConnectionRequestSchema = type({
  Name: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to retrieve.'),
  ),
}).configure({ ref: 'DescribeConnectionRequest' })

export type DescribeConnectionRequest = typeof DescribeConnectionRequestSchema.infer

export const EndpointIdSchema = type('string')
  .and(/^[A-Za-z0-9\-]+[\.][A-Za-z0-9\-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'EndpointId' })

export type EndpointId = typeof EndpointIdSchema.infer

export const EndpointUrlSchema = type('string')
  .and(/^(https:\/\/)?[\.\-a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EndpointUrl' })

export type EndpointUrl = typeof EndpointUrlSchema.infer

export const EndpointStateReasonSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'EndpointStateReason' })

export type EndpointStateReason = typeof EndpointStateReasonSchema.infer

export const DescribeEndpointResponseSchema = type({
  'Name?': type(EndpointNameSchema).and(
    type('unknown').describe('The name of the endpoint you asked for information about.'),
  ),
  'Description?': type(EndpointDescriptionSchema).and(
    type('unknown').describe('The description of the endpoint you asked for information about.'),
  ),
  'Arn?': type(EndpointArnSchema).and(
    type('unknown').describe('The ARN of the endpoint you asked for information about.'),
  ),
  'RoutingConfig?': type(RoutingConfigSchema).and(
    type('unknown').describe(
      'The routing configuration of the endpoint you asked for information about.',
    ),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe(
      'Whether replication is enabled or disabled for the endpoint you asked for information about.',
    ),
  ),
  'EventBuses?': type(EndpointEventBusListSchema).and(
    type('unknown').describe(
      'The event buses being used by the endpoint you asked for information about.',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role used by the endpoint you asked for information about.',
    ),
  ),
  'EndpointId?': type(EndpointIdSchema).and(
    type('unknown').describe('The ID of the endpoint you asked for information about.'),
  ),
  'EndpointUrl?': type(EndpointUrlSchema).and(
    type('unknown').describe('The URL of the endpoint you asked for information about.'),
  ),
  'State?': type(EndpointStateSchema).and(
    type('unknown').describe('The current state of the endpoint you asked for information about.'),
  ),
  'StateReason?': type(EndpointStateReasonSchema).and(
    type('unknown').describe(
      'The reason the endpoint you asked for information about is in its current state.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the endpoint you asked for information about was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last time the endpoint you asked for information about was modified.',
    ),
  ),
}).configure({ ref: 'DescribeEndpointResponse' })

export type DescribeEndpointResponse = typeof DescribeEndpointResponseSchema.infer

export const HomeRegionSchema = type('string')
  .and(/^[\-a-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .configure({ ref: 'HomeRegion' })

export type HomeRegion = typeof HomeRegionSchema.infer

export const DescribeEndpointRequestSchema = type({
  Name: type(EndpointNameSchema).and(
    type('unknown').describe(
      'The name of the endpoint you want to get information about. For example, <code>"Name":"us-east-2-custom_bus_A-endpoint"</code>.',
    ),
  ),
  'HomeRegion?': type(HomeRegionSchema).and(
    type('unknown').describe(
      'The primary Region of the endpoint you want to get information about. For example <code>"HomeRegion": "us-east-1"</code>.',
    ),
  ),
}).configure({ ref: 'DescribeEndpointRequest' })

export type DescribeEndpointRequest = typeof DescribeEndpointRequestSchema.infer

export const DescribeEventBusResponseSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the event bus. Currently, this is always <code>default</code>.',
    ),
  ),
  'Arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the account permitted to write events to the current account.',
    ),
  ),
  'Policy?': type(StringSchema).and(
    type('unknown').describe(
      'The policy that enables the external account to send events to your account.',
    ),
  ),
}).configure({ ref: 'DescribeEventBusResponse' })

export type DescribeEventBusResponse = typeof DescribeEventBusResponseSchema.infer

export const DescribeEventBusRequestSchema = type({
  'Name?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus to show details for. If you omit this, the default event bus is displayed.',
    ),
  ),
}).configure({ ref: 'DescribeEventBusRequest' })

export type DescribeEventBusRequest = typeof DescribeEventBusRequestSchema.infer

export const EventSourceStateSchema = type("'PENDING' | 'ACTIVE' | 'DELETED'").configure({
  ref: 'EventSourceState',
})

export type EventSourceState = typeof EventSourceStateSchema.infer

export const DescribeEventSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the partner event source.')),
  'CreatedBy?': type(StringSchema).and(
    type('unknown').describe('The name of the SaaS partner that created the event source.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event source was created.'),
  ),
  'ExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the event source will expire if you do not create a matching event bus.',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the partner event source.'),
  ),
  'State?': type(EventSourceStateSchema).and(
    type('unknown').describe(
      "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
    ),
  ),
}).configure({ ref: 'DescribeEventSourceResponse' })

export type DescribeEventSourceResponse = typeof DescribeEventSourceResponseSchema.infer

export const DescribeEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the partner event source to display the details of.'),
  ),
}).configure({ ref: 'DescribeEventSourceRequest' })

export type DescribeEventSourceRequest = typeof DescribeEventSourceRequestSchema.infer

export const DescribePartnerEventSourceResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the event source.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the event source.')),
}).configure({ ref: 'DescribePartnerEventSourceResponse' })

export type DescribePartnerEventSourceResponse =
  typeof DescribePartnerEventSourceResponseSchema.infer

export const DescribePartnerEventSourceRequestSchema = type({
  Name: type(EventSourceNameSchema).and(
    type('unknown').describe('The name of the event source to display.'),
  ),
}).configure({ ref: 'DescribePartnerEventSourceRequest' })

export type DescribePartnerEventSourceRequest = typeof DescribePartnerEventSourceRequestSchema.infer

export const ReplayDescriptionSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'ReplayDescription' })

export type ReplayDescription = typeof ReplayDescriptionSchema.infer

export const ReplayDestinationFiltersSchema = type(ArnSchema)
  .array()
  .configure({ ref: 'ReplayDestinationFilters' })

export type ReplayDestinationFilters = typeof ReplayDestinationFiltersSchema.infer

export const ReplayDestinationSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the event bus to replay event to. You can replay events only to the event bus specified to create the archive.',
    ),
  ),
  'FilterArns?': type(ReplayDestinationFiltersSchema).and(
    type('unknown').describe('A list of ARNs for rules to replay events to.'),
  ),
})
  .describe('A <code>ReplayDestination</code> object that contains details about a replay.')
  .configure({ ref: 'ReplayDestination' })

export type ReplayDestination = typeof ReplayDestinationSchema.infer

export const DescribeReplayResponseSchema = type({
  'ReplayName?': type(ReplayNameSchema).and(type('unknown').describe('The name of the replay.')),
  'ReplayArn?': type(ReplayArnSchema).and(type('unknown').describe('The ARN of the replay.')),
  'Description?': type(ReplayDescriptionSchema).and(
    type('unknown').describe('The description of the replay.'),
  ),
  'State?': type(ReplayStateSchema).and(
    type('unknown').describe('The current state of the replay.'),
  ),
  'StateReason?': type(ReplayStateReasonSchema).and(
    type('unknown').describe('The reason that the replay is in the current state.'),
  ),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the archive events were replayed from.'),
  ),
  'Destination?': type(ReplayDestinationSchema).and(
    type('unknown').describe(
      'A <code>ReplayDestination</code> object that contains details about the replay.',
    ),
  ),
  'EventStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time stamp of the first event that was last replayed from the archive.',
    ),
  ),
  'EventEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time stamp for the last event that was replayed from the archive.',
    ),
  ),
  'EventLastReplayedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the event was last replayed.'),
  ),
  'ReplayStartTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the replay started.'),
  ),
  'ReplayEndTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the replay stopped.'),
  ),
}).configure({ ref: 'DescribeReplayResponse' })

export type DescribeReplayResponse = typeof DescribeReplayResponseSchema.infer

export const DescribeReplayRequestSchema = type({
  ReplayName: type(ReplayNameSchema).and(
    type('unknown').describe('The name of the replay to retrieve.'),
  ),
}).configure({ ref: 'DescribeReplayRequest' })

export type DescribeReplayRequest = typeof DescribeReplayRequestSchema.infer

export const RuleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'RuleArn' })

export type RuleArn = typeof RuleArnSchema.infer

export const ScheduleExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ScheduleExpression' })

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const RuleStateSchema = type("'ENABLED' | 'DISABLED'").configure({ ref: 'RuleState' })

export type RuleState = typeof RuleStateSchema.infer

export const RuleDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'RuleDescription' })

export type RuleDescription = typeof RuleDescriptionSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const ManagedBySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ManagedBy' })

export type ManagedBy = typeof ManagedBySchema.infer

export const CreatedBySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const DescribeRuleResponseSchema = type({
  'Name?': type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'Arn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe(
      'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
    ),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)".',
    ),
  ),
  'State?': type(RuleStateSchema).and(
    type('unknown').describe('Specifies whether the rule is enabled or disabled.'),
  ),
  'Description?': type(RuleDescriptionSchema).and(
    type('unknown').describe('The description of the rule.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role associated with the rule.',
    ),
  ),
  'ManagedBy?': type(ManagedBySchema).and(
    type('unknown').describe(
      'If this is a managed rule, created by an Amazon Web Services service on your behalf, this field displays the principal name of the Amazon Web Services service that created the rule.',
    ),
  ),
  'EventBusName?': type(EventBusNameSchema).and(
    type('unknown').describe('The name of the event bus associated with the rule.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe(
      'The account ID of the user that created the rule. If you use <code>PutRule</code> to put a rule on an event bus in another account, the other account is the owner of the rule, and the rule ARN includes the account ID for that account. However, the value for <code>CreatedBy</code> is the account ID as the account that created the rule in the other account.',
    ),
  ),
}).configure({ ref: 'DescribeRuleResponse' })

export type DescribeRuleResponse = typeof DescribeRuleResponseSchema.infer

export const DescribeRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
}).configure({ ref: 'DescribeRuleRequest' })

export type DescribeRuleRequest = typeof DescribeRuleRequestSchema.infer

export const DisableRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
}).configure({ ref: 'DisableRuleRequest' })

export type DisableRuleRequest = typeof DisableRuleRequestSchema.infer

export const EnableRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
}).configure({ ref: 'EnableRuleRequest' })

export type EnableRuleRequest = typeof EnableRuleRequestSchema.infer

export const ApiDestinationSchema = type({
  'ApiDestinationArn?': type(ApiDestinationArnSchema).and(
    type('unknown').describe('The ARN of the API destination.'),
  ),
  'Name?': type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name of the API destination.'),
  ),
  'ApiDestinationState?': type(ApiDestinationStateSchema).and(
    type('unknown').describe('The state of the API destination.'),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection specified for the API destination.'),
  ),
  'InvocationEndpoint?': type(HttpsEndpointSchema).and(
    type('unknown').describe('The URL to the endpoint for the API destination.'),
  ),
  'HttpMethod?': type(ApiDestinationHttpMethodSchema).and(
    type('unknown').describe('The method to use to connect to the HTTP endpoint.'),
  ),
  'InvocationRateLimitPerSecond?': type(ApiDestinationInvocationRateLimitPerSecondSchema).and(
    type('unknown').describe(
      'The maximum number of invocations per second to send to the HTTP endpoint.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the API destination was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time that the API destination was last modified.',
    ),
  ),
})
  .describe('Contains details about an API destination.')
  .configure({ ref: 'ApiDestination' })

export type ApiDestination = typeof ApiDestinationSchema.infer

export const ApiDestinationResponseListSchema = type(ApiDestinationSchema)
  .array()
  .configure({ ref: 'ApiDestinationResponseList' })

export type ApiDestinationResponseList = typeof ApiDestinationResponseListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListApiDestinationsResponseSchema = type({
  'ApiDestinations?': type(ApiDestinationResponseListSchema).and(
    type('unknown').describe(
      'An array of <code>ApiDestination</code> objects that include information about an API destination.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent request to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListApiDestinationsResponse' })

export type ListApiDestinationsResponse = typeof ListApiDestinationsResponseSchema.infer

export const LimitMax100Schema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'LimitMax100',
})

export type LimitMax100 = typeof LimitMax100Schema.infer

export const ListApiDestinationsRequestSchema = type({
  'NamePrefix?': type(ApiDestinationNameSchema).and(
    type('unknown').describe(
      'A name prefix to filter results returned. Only API destinations with a name that starts with the prefix are returned.',
    ),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection specified for the API destination.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of API destinations to include in the response.'),
  ),
}).configure({ ref: 'ListApiDestinationsRequest' })

export type ListApiDestinationsRequest = typeof ListApiDestinationsRequestSchema.infer

export const ArchiveSchema = type({
  'ArchiveName?': type(ArchiveNameSchema).and(type('unknown').describe('The name of the archive.')),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the event bus associated with the archive. Only events from this event bus are sent to the archive.',
    ),
  ),
  'State?': type(ArchiveStateSchema).and(
    type('unknown').describe('The current state of the archive.'),
  ),
  'StateReason?': type(ArchiveStateReasonSchema).and(
    type('unknown').describe(
      'A description for the reason that the archive is in the current state.',
    ),
  ),
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe(
      'The number of days to retain events in the archive before they are deleted.',
    ),
  ),
  'SizeBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the archive, in bytes.'),
  ),
  'EventCount?': type(LongSchema).and(
    type('unknown').describe('The number of events in the archive.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time stamp for the time that the archive was created.'),
  ),
})
  .describe('An <code>Archive</code> object that contains details about an archive.')
  .configure({ ref: 'Archive' })

export type Archive = typeof ArchiveSchema.infer

export const ArchiveResponseListSchema = type(ArchiveSchema)
  .array()
  .configure({ ref: 'ArchiveResponseList' })

export type ArchiveResponseList = typeof ArchiveResponseListSchema.infer

export const ListArchivesResponseSchema = type({
  'Archives?': type(ArchiveResponseListSchema).and(
    type('unknown').describe(
      'An array of <code>Archive</code> objects that include details about an archive.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListArchivesResponse' })

export type ListArchivesResponse = typeof ListArchivesResponseSchema.infer

export const ListArchivesRequestSchema = type({
  'NamePrefix?': type(ArchiveNameSchema).and(
    type('unknown').describe(
      'A name prefix to filter the archives returned. Only archives with name that match the prefix are returned.',
    ),
  ),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the event source associated with the archive.'),
  ),
  'State?': type(ArchiveStateSchema).and(type('unknown').describe('The state of the archive.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
}).configure({ ref: 'ListArchivesRequest' })

export type ListArchivesRequest = typeof ListArchivesRequestSchema.infer

export const ConnectionSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection.'),
  ),
  'Name?': type(ConnectionNameSchema).and(type('unknown').describe('The name of the connection.')),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection.'),
  ),
  'StateReason?': type(ConnectionStateReasonSchema).and(
    type('unknown').describe('The reason that the connection is in the connection state.'),
  ),
  'AuthorizationType?': type(ConnectionAuthorizationTypeSchema).and(
    type('unknown').describe(
      '<p>The authorization type specified for the connection.</p> <note> <p>OAUTH tokens are refreshed when a 401 or 407 response is returned.</p> </note>',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last modified.'),
  ),
  'LastAuthorizedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last authorized.'),
  ),
})
  .describe('Contains information about a connection.')
  .configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const ConnectionResponseListSchema = type(ConnectionSchema)
  .array()
  .configure({ ref: 'ConnectionResponseList' })

export type ConnectionResponseList = typeof ConnectionResponseListSchema.infer

export const ListConnectionsResponseSchema = type({
  'Connections?': type(ConnectionResponseListSchema).and(
    type('unknown').describe(
      'An array of connections objects that include details about the connections.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent request to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListConnectionsResponse' })

export type ListConnectionsResponse = typeof ListConnectionsResponseSchema.infer

export const ListConnectionsRequestSchema = type({
  'NamePrefix?': type(ConnectionNameSchema).and(
    type('unknown').describe(
      'A name prefix to filter results returned. Only connections with a name that starts with the prefix are returned.',
    ),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of connections to return.'),
  ),
}).configure({ ref: 'ListConnectionsRequest' })

export type ListConnectionsRequest = typeof ListConnectionsRequestSchema.infer

export const EndpointSchema = type({
  'Name?': type(EndpointNameSchema).and(type('unknown').describe('The name of the endpoint.')),
  'Description?': type(EndpointDescriptionSchema).and(
    type('unknown').describe('A description for the endpoint.'),
  ),
  'Arn?': type(EndpointArnSchema).and(type('unknown').describe('The ARN of the endpoint.')),
  'RoutingConfig?': type(RoutingConfigSchema).and(
    type('unknown').describe('The routing configuration of the endpoint.'),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe(
      "Whether event replication was enabled or disabled for this endpoint. The default state is <code>ENABLED</code> which means you must supply a <code>RoleArn</code>. If you don't have a <code>RoleArn</code> or you don't want event replication enabled, set the state to <code>DISABLED</code>.",
    ),
  ),
  'EventBuses?': type(EndpointEventBusListSchema).and(
    type('unknown').describe('The event buses being used by the endpoint.'),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the role used by event replication for the endpoint.'),
  ),
  'EndpointId?': type(EndpointIdSchema).and(
    type('unknown').describe(
      'The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.',
    ),
  ),
  'EndpointUrl?': type(EndpointUrlSchema).and(type('unknown').describe('The URL of the endpoint.')),
  'State?': type(EndpointStateSchema).and(
    type('unknown').describe('The current state of the endpoint.'),
  ),
  'StateReason?': type(EndpointStateReasonSchema).and(
    type('unknown').describe('The reason the endpoint is in its current state.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the endpoint was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the endpoint was modified.'),
  ),
})
  .describe(
    'A global endpoint used to improve your application\'s availability by making it regional-fault tolerant. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
  )
  .configure({ ref: 'Endpoint' })

export type Endpoint = typeof EndpointSchema.infer

export const EndpointListSchema = type(EndpointSchema).array().configure({ ref: 'EndpointList' })

export type EndpointList = typeof EndpointListSchema.infer

export const ListEndpointsResponseSchema = type({
  'Endpoints?': type(EndpointListSchema).and(
    type('unknown').describe('The endpoints returned by the call.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
    ),
  ),
}).configure({ ref: 'ListEndpointsResponse' })

export type ListEndpointsResponse = typeof ListEndpointsResponseSchema.infer

export const ListEndpointsRequestSchema = type({
  'NamePrefix?': type(EndpointNameSchema).and(
    type('unknown').describe(
      'A value that will return a subset of the endpoints associated with this account. For example, <code>"NamePrefix": "ABC"</code> will return all endpoints with "ABC" in the name.',
    ),
  ),
  'HomeRegion?': type(HomeRegionSchema).and(
    type('unknown').describe(
      'The primary Region of the endpoints associated with this account. For example <code>"HomeRegion": "us-east-1"</code>.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If <code>nextToken</code> is returned, there are more results available. The value of <code>nextToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours. Using an expired pagination token will return an HTTP 400 InvalidToken error.',
    ),
  ),
  'MaxResults?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of results returned by the call.'),
  ),
}).configure({ ref: 'ListEndpointsRequest' })

export type ListEndpointsRequest = typeof ListEndpointsRequestSchema.infer

export const EventBusSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the event bus.')),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the event bus.')),
  'Policy?': type(StringSchema).and(
    type('unknown').describe(
      'The permissions policy of the event bus, describing which other Amazon Web Services accounts can write events to this event bus.',
    ),
  ),
})
  .describe(
    "An event bus receives events from a source, uses rules to evaluate them, applies any configured input transformation, and routes them to the appropriate target(s). Your account's default event bus receives events from Amazon Web Services services. A custom event bus can receive events from your custom applications and services. A partner event bus receives events from an event source created by an SaaS partner. These events come from the partners services or applications.",
  )
  .configure({ ref: 'EventBus' })

export type EventBus = typeof EventBusSchema.infer

export const EventBusListSchema = type(EventBusSchema).array().configure({ ref: 'EventBusList' })

export type EventBusList = typeof EventBusListSchema.infer

export const ListEventBusesResponseSchema = type({
  'EventBuses?': type(EventBusListSchema).and(
    type('unknown').describe('This list of event buses.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventBusesResponse' })

export type ListEventBusesResponse = typeof ListEventBusesResponseSchema.infer

export const ListEventBusesRequestSchema = type({
  'NamePrefix?': type(EventBusNameSchema).and(
    type('unknown').describe(
      'Specifying this limits the results to only those event buses with names that start with the specified prefix.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe(
      'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventBusesRequest' })

export type ListEventBusesRequest = typeof ListEventBusesRequestSchema.infer

export const EventSourceSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the event source.')),
  'CreatedBy?': type(StringSchema).and(
    type('unknown').describe('The name of the partner that created the event source.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the event source was created.'),
  ),
  'ExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
    ),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the event source.')),
  'State?': type(EventSourceStateSchema).and(
    type('unknown').describe(
      "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
    ),
  ),
})
  .describe(
    "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  )
  .configure({ ref: 'EventSource' })

export type EventSource = typeof EventSourceSchema.infer

export const EventSourceListSchema = type(EventSourceSchema)
  .array()
  .configure({ ref: 'EventSourceList' })

export type EventSourceList = typeof EventSourceListSchema.infer

export const ListEventSourcesResponseSchema = type({
  'EventSources?': type(EventSourceListSchema).and(
    type('unknown').describe('The list of event sources.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventSourcesResponse' })

export type ListEventSourcesResponse = typeof ListEventSourcesResponseSchema.infer

export const EventSourceNamePrefixSchema = type('string')
  .and(/[\/\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'EventSourceNamePrefix' })

export type EventSourceNamePrefix = typeof EventSourceNamePrefixSchema.infer

export const ListEventSourcesRequestSchema = type({
  'NamePrefix?': type(EventSourceNamePrefixSchema).and(
    type('unknown').describe(
      'Specifying this limits the results to only those partner event sources with names that start with the specified prefix.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe(
      'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListEventSourcesRequest' })

export type ListEventSourcesRequest = typeof ListEventSourcesRequestSchema.infer

export const PartnerEventSourceAccountSchema = type({
  'Account?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID that the partner event source was offered to.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the event source was created.'),
  ),
  'ExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      "The date and time that the event source will expire, if the Amazon Web Services account doesn't create a matching event bus for it.",
    ),
  ),
  'State?': type(EventSourceStateSchema).and(
    type('unknown').describe(
      "The state of the event source. If it is ACTIVE, you have already created a matching event bus for this event source, and that event bus is active. If it is PENDING, either you haven't yet created a matching event bus, or that event bus is deactivated. If it is DELETED, you have created a matching event bus, but the event source has since been deleted.",
    ),
  ),
})
  .describe('The Amazon Web Services account that a partner event source has been offered to.')
  .configure({ ref: 'PartnerEventSourceAccount' })

export type PartnerEventSourceAccount = typeof PartnerEventSourceAccountSchema.infer

export const PartnerEventSourceAccountListSchema = type(PartnerEventSourceAccountSchema)
  .array()
  .configure({ ref: 'PartnerEventSourceAccountList' })

export type PartnerEventSourceAccountList = typeof PartnerEventSourceAccountListSchema.infer

export const ListPartnerEventSourceAccountsResponseSchema = type({
  'PartnerEventSourceAccounts?': type(PartnerEventSourceAccountListSchema).and(
    type('unknown').describe('The list of partner event sources returned by the operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListPartnerEventSourceAccountsResponse' })

export type ListPartnerEventSourceAccountsResponse =
  typeof ListPartnerEventSourceAccountsResponseSchema.infer

export const ListPartnerEventSourceAccountsRequestSchema = type({
  EventSourceName: type(EventSourceNameSchema).and(
    type('unknown').describe(
      'The name of the partner event source to display account information about.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe(
      'Specifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListPartnerEventSourceAccountsRequest' })

export type ListPartnerEventSourceAccountsRequest =
  typeof ListPartnerEventSourceAccountsRequestSchema.infer

export const PartnerEventSourceSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the partner event source.')),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the partner event source.'),
  ),
})
  .describe(
    "A partner event source is created by an SaaS partner. If a customer creates a partner event bus that matches this event source, that Amazon Web Services account can receive events from the partner's applications or services.",
  )
  .configure({ ref: 'PartnerEventSource' })

export type PartnerEventSource = typeof PartnerEventSourceSchema.infer

export const PartnerEventSourceListSchema = type(PartnerEventSourceSchema)
  .array()
  .configure({ ref: 'PartnerEventSourceList' })

export type PartnerEventSourceList = typeof PartnerEventSourceListSchema.infer

export const ListPartnerEventSourcesResponseSchema = type({
  'PartnerEventSources?': type(PartnerEventSourceListSchema).and(
    type('unknown').describe('The list of partner event sources returned by the operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListPartnerEventSourcesResponse' })

export type ListPartnerEventSourcesResponse = typeof ListPartnerEventSourcesResponseSchema.infer

export const PartnerEventSourceNamePrefixSchema = type('string')
  .and(/aws\.partner\/[\.\-_A-Za-z0-9]+\/[\/\.\-_A-Za-z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'PartnerEventSourceNamePrefix' })

export type PartnerEventSourceNamePrefix = typeof PartnerEventSourceNamePrefixSchema.infer

export const ListPartnerEventSourcesRequestSchema = type({
  NamePrefix: type(PartnerEventSourceNamePrefixSchema).and(
    type('unknown').describe(
      'If you specify this, the results are limited to only those partner event sources that start with the string you specify.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to this operation. Specifying this retrieves the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe(
      'pecifying this limits the number of results returned by this operation. The operation also returns a NextToken which you can use in a subsequent operation to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListPartnerEventSourcesRequest' })

export type ListPartnerEventSourcesRequest = typeof ListPartnerEventSourcesRequestSchema.infer

export const ReplaySchema = type({
  'ReplayName?': type(ReplayNameSchema).and(type('unknown').describe('The name of the replay.')),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the archive to replay event from.'),
  ),
  'State?': type(ReplayStateSchema).and(
    type('unknown').describe('The current state of the replay.'),
  ),
  'StateReason?': type(ReplayStateReasonSchema).and(
    type('unknown').describe('A description of why the replay is in the current state.'),
  ),
  'EventStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time to start replaying events. This is determined by the time in the event as described in <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEventsRequestEntry.html#eventbridge-Type-PutEventsRequestEntry-Time">Time</a>.',
    ),
  ),
  'EventEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time to start replaying events. Any event with a creation time prior to the <code>EventEndTime</code> specified is replayed.',
    ),
  ),
  'EventLastReplayedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the last event was replayed.'),
  ),
  'ReplayStartTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the replay started.'),
  ),
  'ReplayEndTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the replay completed.'),
  ),
})
  .describe('A <code>Replay</code> object that contains details about a replay.')
  .configure({ ref: 'Replay' })

export type Replay = typeof ReplaySchema.infer

export const ReplayListSchema = type(ReplaySchema).array().configure({ ref: 'ReplayList' })

export type ReplayList = typeof ReplayListSchema.infer

export const ListReplaysResponseSchema = type({
  'Replays?': type(ReplayListSchema).and(
    type('unknown').describe(
      'An array of <code>Replay</code> objects that contain information about the replay.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListReplaysResponse' })

export type ListReplaysResponse = typeof ListReplaysResponseSchema.infer

export const ListReplaysRequestSchema = type({
  'NamePrefix?': type(ReplayNameSchema).and(
    type('unknown').describe(
      'A name prefix to filter the replays returned. Only replays with name that match the prefix are returned.',
    ),
  ),
  'State?': type(ReplayStateSchema).and(type('unknown').describe('The state of the replay.')),
  'EventSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the archive from which the events are replayed.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of replays to retrieve.'),
  ),
}).configure({ ref: 'ListReplaysRequest' })

export type ListReplaysRequest = typeof ListReplaysRequestSchema.infer

export const RuleNameListSchema = type(RuleNameSchema).array().configure({ ref: 'RuleNameList' })

export type RuleNameList = typeof RuleNameListSchema.infer

export const ListRuleNamesByTargetResponseSchema = type({
  'RuleNames?': type(RuleNameListSchema).and(
    type('unknown').describe('The names of the rules that can invoke the given target.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
    ),
  ),
}).configure({ ref: 'ListRuleNamesByTargetResponse' })

export type ListRuleNamesByTargetResponse = typeof ListRuleNamesByTargetResponseSchema.infer

export const TargetArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'TargetArn' })

export type TargetArn = typeof TargetArnSchema.infer

export const ListRuleNamesByTargetRequestSchema = type({
  TargetArn: type(TargetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target resource.'),
  ),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus to list rules for. If you omit this, the default event bus is used.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
}).configure({ ref: 'ListRuleNamesByTargetRequest' })

export type ListRuleNamesByTargetRequest = typeof ListRuleNamesByTargetRequestSchema.infer

export const RuleSchema = type({
  'Name?': type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'Arn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe(
      'The event pattern of the rule. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
    ),
  ),
  'State?': type(RuleStateSchema).and(type('unknown').describe('The state of the rule.')),
  'Description?': type(RuleDescriptionSchema).and(
    type('unknown').describe('The description of the rule.'),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The scheduling expression. For example, "cron(0 20 * * ? *)", "rate(5 minutes)". For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-create-rule-schedule.html">Creating an Amazon EventBridge rule that runs on a schedule</a>.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the role that is used for target invocation.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
    ),
  ),
  'ManagedBy?': type(ManagedBySchema).and(
    type('unknown').describe(
      'If the rule was created on behalf of your account by an Amazon Web Services service, this field displays the principal name of the service that created the rule.',
    ),
  ),
  'EventBusName?': type(EventBusNameSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
})
  .describe('Contains information about a rule in Amazon EventBridge.')
  .configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const RuleResponseListSchema = type(RuleSchema)
  .array()
  .configure({ ref: 'RuleResponseList' })

export type RuleResponseList = typeof RuleResponseListSchema.infer

export const ListRulesResponseSchema = type({
  'Rules?': type(RuleResponseListSchema).and(
    type('unknown').describe('The rules that match the specified criteria.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
    ),
  ),
}).configure({ ref: 'ListRulesResponse' })

export type ListRulesResponse = typeof ListRulesResponseSchema.infer

export const ListRulesRequestSchema = type({
  'NamePrefix?': type(RuleNameSchema).and(
    type('unknown').describe('The prefix matching the rule name.'),
  ),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus to list the rules for. If you omit this, the default event bus is used.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
}).configure({ ref: 'ListRulesRequest' })

export type ListRulesRequest = typeof ListRulesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tag keys and values associated with the resource you specified',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the EventBridge resource for which you want to view tags.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TargetIdSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'TargetId' })

export type TargetId = typeof TargetIdSchema.infer

export const TargetInputSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'TargetInput' })

export type TargetInput = typeof TargetInputSchema.infer

export const TargetInputPathSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TargetInputPath' })

export type TargetInputPath = typeof TargetInputPathSchema.infer

export const TransformerPathsSchema = type({ '[string]': TargetInputPathSchema }).configure({
  ref: 'TransformerPaths',
})

export type TransformerPaths = typeof TransformerPathsSchema.infer

export const TransformerInputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
  .configure({ ref: 'TransformerInput' })

export type TransformerInput = typeof TransformerInputSchema.infer

export const InputTransformerSchema = type({
  'InputPathsMap?': type(TransformerPathsSchema).and(
    type('unknown').describe(
      '<p>Map of JSON paths to be extracted from the event. You can then insert these in the template in <code>InputTemplate</code> to produce the output you want to be sent to the target.</p> <p> <code>InputPathsMap</code> is an array key-value pairs, where each value is a valid JSON path. You can have as many as 100 key-value pairs. You must use JSON dot notation, not bracket notation.</p> <p>The keys cannot start with "Amazon Web Services." </p>',
    ),
  ),
  InputTemplate: type(TransformerInputSchema).and(
    type('unknown').describe(
      '<p>Input template where you specify placeholders that will be filled with the values of the keys from <code>InputPathsMap</code> to customize the data sent to the target. Enclose each <code>InputPathsMaps</code> value in brackets: &lt;<i>value</i>&gt; </p> <p>If <code>InputTemplate</code> is a JSON object (surrounded by curly braces), the following restrictions apply:</p> <ul> <li> <p>The placeholder cannot be used as an object key.</p> </li> </ul> <p>The following example shows the syntax for using <code>InputPathsMap</code> and <code>InputTemplate</code>.</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state &lt;status&gt;"</code> </p> <p> <code>}</code> </p> <p>To have the <code>InputTemplate</code> include quote marks within a JSON string, escape each quote marks with a slash, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""</code> </p> <p> <code>}</code> </p> <p>The <code>InputTemplate</code> can also be valid JSON with varibles in quotes or out, as in the following example:</p> <p> <code> "InputTransformer":</code> </p> <p> <code>{</code> </p> <p> <code>"InputPathsMap": {"instance": "$.detail.instance","status": "$.detail.status"},</code> </p> <p> <code>"InputTemplate": \'{"myInstance": &lt;instance&gt;,"myStatus": "&lt;instance&gt; is in state \\"&lt;status&gt;\\""}\'</code> </p> <p> <code>}</code> </p>',
    ),
  ),
})
  .describe(
    'Contains the parameters needed for you to provide custom input to a target based on one or more pieces of data extracted from the event.',
  )
  .configure({ ref: 'InputTransformer' })

export type InputTransformer = typeof InputTransformerSchema.infer

export const TargetPartitionKeyPathSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TargetPartitionKeyPath' })

export type TargetPartitionKeyPath = typeof TargetPartitionKeyPathSchema.infer

export const KinesisParametersSchema = type({
  PartitionKeyPath: type(TargetPartitionKeyPathSchema).and(
    type('unknown').describe(
      'The JSON path to be extracted from the event and used as the partition key. For more information, see <a href="https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html#partition-key">Amazon Kinesis Streams Key Concepts</a> in the <i>Amazon Kinesis Streams Developer Guide</i>.',
    ),
  ),
})
  .describe(
    'This object enables you to specify a JSON path to extract from the event and use as the partition key for the Amazon Kinesis data stream, so that you can control the shard to which the event goes. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
  )
  .configure({ ref: 'KinesisParameters' })

export type KinesisParameters = typeof KinesisParametersSchema.infer

export const RunCommandTargetKeySchema = type('string')
  .and(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@]*$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RunCommandTargetKey' })

export type RunCommandTargetKey = typeof RunCommandTargetKeySchema.infer

export const RunCommandTargetValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'RunCommandTargetValue' })

export type RunCommandTargetValue = typeof RunCommandTargetValueSchema.infer

export const RunCommandTargetValuesSchema = type(type(RunCommandTargetValueSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'RunCommandTargetValues' })

export type RunCommandTargetValues = typeof RunCommandTargetValuesSchema.infer

export const RunCommandTargetSchema = type({
  Key: type(RunCommandTargetKeySchema).and(
    type('unknown').describe(
      'Can be either <code>tag:</code> <i>tag-key</i> or <code>InstanceIds</code>.',
    ),
  ),
  Values: type(RunCommandTargetValuesSchema).and(
    type('unknown').describe(
      'If <code>Key</code> is <code>tag:</code> <i>tag-key</i>, <code>Values</code> is a list of tag values. If <code>Key</code> is <code>InstanceIds</code>, <code>Values</code> is a list of Amazon EC2 instance IDs.',
    ),
  ),
})
  .describe(
    'Information about the EC2 instances that are to be sent the command, specified as key-value pairs. Each <code>RunCommandTarget</code> block can include only one key, but this key may specify multiple values.',
  )
  .configure({ ref: 'RunCommandTarget' })

export type RunCommandTarget = typeof RunCommandTargetSchema.infer

export const RunCommandTargetsSchema = type(type(RunCommandTargetSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'RunCommandTargets' })

export type RunCommandTargets = typeof RunCommandTargetsSchema.infer

export const RunCommandParametersSchema = type({
  RunCommandTargets: type(RunCommandTargetsSchema).and(
    type('unknown').describe(
      'Currently, we support including only one RunCommandTarget block, which specifies either an array of InstanceIds or a tag.',
    ),
  ),
})
  .describe(
    'This parameter contains the criteria (either InstanceIds or a tag) used to specify which EC2 instances are to be sent the command. ',
  )
  .configure({ ref: 'RunCommandParameters' })

export type RunCommandParameters = typeof RunCommandParametersSchema.infer

export const LimitMin1Schema = type('number.integer >= 1').configure({ ref: 'LimitMin1' })

export type LimitMin1 = typeof LimitMin1Schema.infer

export const LaunchTypeSchema = type("'EC2' | 'FARGATE' | 'EXTERNAL'").configure({
  ref: 'LaunchType',
})

export type LaunchType = typeof LaunchTypeSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const AssignPublicIpSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'AssignPublicIp',
})

export type AssignPublicIp = typeof AssignPublicIpSchema.infer

export const AwsVpcConfigurationSchema = type({
  Subnets: type(StringListSchema).and(
    type('unknown').describe(
      'Specifies the subnets associated with the task. These subnets must all be in the same VPC. You can specify as many as 16 subnets.',
    ),
  ),
  'SecurityGroups?': type(StringListSchema).and(
    type('unknown').describe(
      'Specifies the security groups associated with the task. These security groups must all be in the same VPC. You can specify as many as five security groups. If you do not specify a security group, the default security group for the VPC is used.',
    ),
  ),
  'AssignPublicIp?': type(AssignPublicIpSchema).and(
    type('unknown').describe(
      "Specifies whether the task's elastic network interface receives a public IP address. You can specify <code>ENABLED</code> only when <code>LaunchType</code> in <code>EcsParameters</code> is set to <code>FARGATE</code>.",
    ),
  ),
})
  .describe(
    'This structure specifies the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
  )
  .configure({ ref: 'AwsVpcConfiguration' })

export type AwsVpcConfiguration = typeof AwsVpcConfigurationSchema.infer

export const NetworkConfigurationSchema = type({
  'awsvpcConfiguration?': type(AwsVpcConfigurationSchema).and(
    type('unknown').describe(
      'Use this structure to specify the VPC subnets and security groups for the task, and whether a public IP address is to be used. This structure is relevant only for ECS tasks that use the <code>awsvpc</code> network mode.',
    ),
  ),
})
  .describe('This structure specifies the network configuration for an ECS task.')
  .configure({ ref: 'NetworkConfiguration' })

export type NetworkConfiguration = typeof NetworkConfigurationSchema.infer

export const CapacityProviderSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'CapacityProvider' })

export type CapacityProvider = typeof CapacityProviderSchema.infer

export const CapacityProviderStrategyItemWeightSchema = type(
  'number.integer >= 0 & number.integer <= 1000',
).configure({ ref: 'CapacityProviderStrategyItemWeight' })

export type CapacityProviderStrategyItemWeight =
  typeof CapacityProviderStrategyItemWeightSchema.infer

export const CapacityProviderStrategyItemBaseSchema = type(
  'number.integer >= 0 & number.integer <= 100000',
).configure({ ref: 'CapacityProviderStrategyItemBase' })

export type CapacityProviderStrategyItemBase = typeof CapacityProviderStrategyItemBaseSchema.infer

export const CapacityProviderStrategyItemSchema = type({
  capacityProvider: type(CapacityProviderSchema).and(
    type('unknown').describe('The short name of the capacity provider.'),
  ),
  'weight?': type(CapacityProviderStrategyItemWeightSchema).and(
    type('unknown').describe(
      'The weight value designates the relative percentage of the total number of tasks launched that should use the specified capacity provider. The weight value is taken into consideration after the base value, if defined, is satisfied.',
    ),
  ),
  'base?': type(CapacityProviderStrategyItemBaseSchema).and(
    type('unknown').describe(
      'The base value designates how many tasks, at a minimum, to run on the specified capacity provider. Only one capacity provider in a capacity provider strategy can have a base defined. If no value is specified, the default value of 0 is used. ',
    ),
  ),
})
  .describe(
    'The details of a capacity provider strategy. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_CapacityProviderStrategyItem.html">CapacityProviderStrategyItem</a> in the Amazon ECS API Reference.',
  )
  .configure({ ref: 'CapacityProviderStrategyItem' })

export type CapacityProviderStrategyItem = typeof CapacityProviderStrategyItemSchema.infer

export const CapacityProviderStrategySchema = type(type(CapacityProviderStrategyItemSchema).array())
  .and(type('unknown[] <= 6'))
  .configure({ ref: 'CapacityProviderStrategy' })

export type CapacityProviderStrategy = typeof CapacityProviderStrategySchema.infer

export const PlacementConstraintTypeSchema = type("'distinctInstance' | 'memberOf'").configure({
  ref: 'PlacementConstraintType',
})

export type PlacementConstraintType = typeof PlacementConstraintTypeSchema.infer

export const PlacementConstraintExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'PlacementConstraintExpression' })

export type PlacementConstraintExpression = typeof PlacementConstraintExpressionSchema.infer

export const PlacementConstraintSchema = type({
  'type?': type(PlacementConstraintTypeSchema).and(
    type('unknown').describe(
      'The type of constraint. Use distinctInstance to ensure that each task in a particular group is running on a different container instance. Use memberOf to restrict the selection to a group of valid candidates. ',
    ),
  ),
  'expression?': type(PlacementConstraintExpressionSchema).and(
    type('unknown').describe(
      'A cluster query language expression to apply to the constraint. You cannot specify an expression if the constraint type is <code>distinctInstance</code>. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the Amazon Elastic Container Service Developer Guide. ',
    ),
  ),
})
  .describe(
    'An object representing a constraint on task placement. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-constraints.html">Task Placement Constraints</a> in the Amazon Elastic Container Service Developer Guide.',
  )
  .configure({ ref: 'PlacementConstraint' })

export type PlacementConstraint = typeof PlacementConstraintSchema.infer

export const PlacementConstraintsSchema = type(type(PlacementConstraintSchema).array())
  .and(type('unknown[] <= 10'))
  .configure({ ref: 'PlacementConstraints' })

export type PlacementConstraints = typeof PlacementConstraintsSchema.infer

export const PlacementStrategyTypeSchema = type("'random' | 'spread' | 'binpack'").configure({
  ref: 'PlacementStrategyType',
})

export type PlacementStrategyType = typeof PlacementStrategyTypeSchema.infer

export const PlacementStrategyFieldSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'PlacementStrategyField' })

export type PlacementStrategyField = typeof PlacementStrategyFieldSchema.infer

export const PlacementStrategySchema = type({
  'type?': type(PlacementStrategyTypeSchema).and(
    type('unknown').describe(
      'The type of placement strategy. The random placement strategy randomly places tasks on available candidates. The spread placement strategy spreads placement across available candidates evenly based on the field parameter. The binpack strategy places tasks on available candidates that have the least available amount of the resource that is specified with the field parameter. For example, if you binpack on memory, a task is placed on the instance with the least amount of remaining memory (but still enough to run the task). ',
    ),
  ),
  'field?': type(PlacementStrategyFieldSchema).and(
    type('unknown').describe(
      'The field to apply the placement strategy against. For the spread placement strategy, valid values are instanceId (or host, which has the same effect), or any platform or custom attribute that is applied to a container instance, such as attribute:ecs.availability-zone. For the binpack placement strategy, valid values are cpu and memory. For the random placement strategy, this field is not used. ',
    ),
  ),
})
  .describe(
    'The task placement strategy for a task or service. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-placement-strategies.html">Task Placement Strategies</a> in the Amazon Elastic Container Service Service Developer Guide.',
  )
  .configure({ ref: 'PlacementStrategy' })

export type PlacementStrategy = typeof PlacementStrategySchema.infer

export const PlacementStrategiesSchema = type(type(PlacementStrategySchema).array())
  .and(type('unknown[] <= 5'))
  .configure({ ref: 'PlacementStrategies' })

export type PlacementStrategies = typeof PlacementStrategiesSchema.infer

export const PropagateTagsSchema = type("'TASK_DEFINITION'").configure({ ref: 'PropagateTags' })

export type PropagateTags = typeof PropagateTagsSchema.infer

export const ReferenceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ReferenceId' })

export type ReferenceId = typeof ReferenceIdSchema.infer

export const EcsParametersSchema = type({
  TaskDefinitionArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the task definition to use if the event target is an Amazon ECS task. ',
    ),
  ),
  'TaskCount?': type(LimitMin1Schema).and(
    type('unknown').describe(
      'The number of tasks to create based on <code>TaskDefinition</code>. The default is 1.',
    ),
  ),
  'LaunchType?': type(LaunchTypeSchema).and(
    type('unknown').describe(
      'Specifies the launch type on which your task is running. The launch type that you specify here must match one of the launch type (compatibilities) of the target task. The <code>FARGATE</code> value is supported only in the Regions where Fargate with Amazon ECS is supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS-Fargate.html">Fargate on Amazon ECS</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    ),
  ),
  'NetworkConfiguration?': type(NetworkConfigurationSchema).and(
    type('unknown').describe(
      '<p>Use this structure if the Amazon ECS task uses the <code>awsvpc</code> network mode. This structure specifies the VPC subnets and security groups associated with the task, and whether a public IP address is to be used. This structure is required if <code>LaunchType</code> is <code>FARGATE</code> because the <code>awsvpc</code> mode is required for Fargate tasks.</p> <p>If you specify <code>NetworkConfiguration</code> when the target ECS task does not use the <code>awsvpc</code> network mode, the task fails.</p>',
    ),
  ),
  'PlatformVersion?': type(StringSchema).and(
    type('unknown').describe(
      '<p>Specifies the platform version for the task. Specify only the numeric portion of the platform version, such as <code>1.1.0</code>.</p> <p>This structure is used only if <code>LaunchType</code> is <code>FARGATE</code>. For more information about valid platform versions, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/platform_versions.html">Fargate Platform Versions</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
    ),
  ),
  'Group?': type(StringSchema).and(
    type('unknown').describe(
      'Specifies an ECS task group for the task. The maximum length is 255 characters.',
    ),
  ),
  'CapacityProviderStrategy?': type(CapacityProviderStrategySchema).and(
    type('unknown').describe(
      '<p>The capacity provider strategy to use for the task.</p> <p>If a <code>capacityProviderStrategy</code> is specified, the <code>launchType</code> parameter must be omitted. If no <code>capacityProviderStrategy</code> or launchType is specified, the <code>defaultCapacityProviderStrategy</code> for the cluster is used. </p>',
    ),
  ),
  'EnableECSManagedTags?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether to enable Amazon ECS managed tags for the task. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-using-tags.html">Tagging Your Amazon ECS Resources</a> in the Amazon Elastic Container Service Developer Guide. ',
    ),
  ),
  'EnableExecuteCommand?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether or not to enable the execute command functionality for the containers in this task. If true, this enables execute command functionality on all containers in the task.',
    ),
  ),
  'PlacementConstraints?': type(PlacementConstraintsSchema).and(
    type('unknown').describe(
      'An array of placement constraint objects to use for the task. You can specify up to 10 constraints per task (including constraints in the task definition and those specified at runtime).',
    ),
  ),
  'PlacementStrategy?': type(PlacementStrategiesSchema).and(
    type('unknown').describe(
      'The placement strategy objects to use for the task. You can specify a maximum of five strategy rules per task. ',
    ),
  ),
  'PropagateTags?': type(PropagateTagsSchema).and(
    type('unknown').describe(
      'Specifies whether to propagate the tags from the task definition to the task. If no value is specified, the tags are not propagated. Tags can only be propagated to the task during task creation. To add tags to a task after task creation, use the TagResource API action. ',
    ),
  ),
  'ReferenceId?': type(ReferenceIdSchema).and(
    type('unknown').describe('The reference ID to use for the task.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'The metadata that you apply to the task to help you categorize and organize them. Each tag consists of a key and an optional value, both of which you define. To learn more, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/APIReference/API_RunTask.html#ECS-RunTask-request-tags">RunTask</a> in the Amazon ECS API Reference.',
    ),
  ),
})
  .describe('The custom parameters to be used when the target is an Amazon ECS task.')
  .configure({ ref: 'EcsParameters' })

export type EcsParameters = typeof EcsParametersSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const BatchArrayPropertiesSchema = type({
  'Size?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of the array, if this is an array batch job. Valid values are integers between 2 and 10,000.',
    ),
  ),
})
  .describe(
    'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
  )
  .configure({ ref: 'BatchArrayProperties' })

export type BatchArrayProperties = typeof BatchArrayPropertiesSchema.infer

export const BatchRetryStrategySchema = type({
  'Attempts?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of times to attempt to retry, if the job fails. Valid values are 1–10.',
    ),
  ),
})
  .describe(
    'The retry strategy to use for failed jobs, if the target is an Batch job. If you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
  )
  .configure({ ref: 'BatchRetryStrategy' })

export type BatchRetryStrategy = typeof BatchRetryStrategySchema.infer

export const BatchParametersSchema = type({
  JobDefinition: type(StringSchema).and(
    type('unknown').describe(
      'The ARN or name of the job definition to use if the event target is an Batch job. This job definition must already exist.',
    ),
  ),
  JobName: type(StringSchema).and(
    type('unknown').describe(
      'The name to use for this execution of the job, if the target is an Batch job.',
    ),
  ),
  'ArrayProperties?': type(BatchArrayPropertiesSchema).and(
    type('unknown').describe(
      'The array properties for the submitted job, such as the size of the array. The array size can be between 2 and 10,000. If you specify array properties for a job, it becomes an array job. This parameter is used only if the target is an Batch job.',
    ),
  ),
  'RetryStrategy?': type(BatchRetryStrategySchema).and(
    type('unknown').describe(
      'The retry strategy to use for failed jobs, if the target is an Batch job. The retry strategy is the number of times to retry the failed job execution. Valid values are 1–10. When you specify a retry strategy here, it overrides the retry strategy defined in the job definition.',
    ),
  ),
})
  .describe('The custom parameters to be used when the target is an Batch job.')
  .configure({ ref: 'BatchParameters' })

export type BatchParameters = typeof BatchParametersSchema.infer

export const MessageGroupIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'MessageGroupId' })

export type MessageGroupId = typeof MessageGroupIdSchema.infer

export const SqsParametersSchema = type({
  'MessageGroupId?': type(MessageGroupIdSchema).and(
    type('unknown').describe('The FIFO message group ID to use as the target.'),
  ),
})
  .describe(
    'This structure includes the custom parameter to be used when the target is an SQS FIFO queue.',
  )
  .configure({ ref: 'SqsParameters' })

export type SqsParameters = typeof SqsParametersSchema.infer

export const PathParameterSchema = type('string')
  .and(/^(?!\s*$).+/)
  .configure({ ref: 'PathParameter' })

export type PathParameter = typeof PathParameterSchema.infer

export const PathParameterListSchema = type(PathParameterSchema)
  .array()
  .configure({ ref: 'PathParameterList' })

export type PathParameterList = typeof PathParameterListSchema.infer

export const HeaderParametersMapSchema = type({ '[string]': HeaderValueSchema }).configure({
  ref: 'HeaderParametersMap',
})

export type HeaderParametersMap = typeof HeaderParametersMapSchema.infer

export const QueryStringParametersMapSchema = type({
  '[string]': QueryStringValueSchema,
}).configure({ ref: 'QueryStringParametersMap' })

export type QueryStringParametersMap = typeof QueryStringParametersMapSchema.infer

export const HttpParametersSchema = type({
  'PathParameterValues?': type(PathParameterListSchema).and(
    type('unknown').describe(
      'The path parameter values to be used to populate API Gateway API or EventBridge ApiDestination path wildcards ("*").',
    ),
  ),
  'HeaderParameters?': type(HeaderParametersMapSchema).and(
    type('unknown').describe(
      'The headers that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
    ),
  ),
  'QueryStringParameters?': type(QueryStringParametersMapSchema).and(
    type('unknown').describe(
      'The query string keys/values that need to be sent as part of request invoking the API Gateway API or EventBridge ApiDestination.',
    ),
  ),
})
  .describe(
    'These are custom parameter to be used when the target is an API Gateway APIs or EventBridge ApiDestinations. In the latter case, these are merged with any InvocationParameters specified on the Connection, with any values from the Connection taking precedence.',
  )
  .configure({ ref: 'HttpParameters' })

export type HttpParameters = typeof HttpParametersSchema.infer

export const RedshiftSecretManagerArnSchema = type('string')
  .and(/(^arn:aws([a-z]|\-)*:secretsmanager:[a-z0-9-.]+:.*)|(\$(\.[\w_-]+(\[(\d+|\*)\])*)*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .describe('Optional SecretManager ARN which stores the database credentials')
  .configure({ ref: 'RedshiftSecretManagerArn' })

export type RedshiftSecretManagerArn = typeof RedshiftSecretManagerArnSchema.infer

export const DatabaseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('Redshift Database')
  .configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const DbUserSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Database user name')
  .configure({ ref: 'DbUser' })

export type DbUser = typeof DbUserSchema.infer

export const SqlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
  .describe('A single Redshift SQL')
  .configure({ ref: 'Sql' })

export type Sql = typeof SqlSchema.infer

export const StatementNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .describe('A name for Redshift DataAPI statement which can be used as filter of ListStatement.')
  .configure({ ref: 'StatementName' })

export type StatementName = typeof StatementNameSchema.infer

export const SqlsSchema = type(type(SqlSchema).array())
  .and(type('0 <= unknown[] <= 40'))
  .describe('A list of SQLs.')
  .configure({ ref: 'Sqls' })

export type Sqls = typeof SqlsSchema.infer

export const RedshiftDataParametersSchema = type({
  'SecretManagerArn?': type(RedshiftSecretManagerArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the secret that enables access to the database. Required when authenticating using Amazon Web Services Secrets Manager.',
    ),
  ),
  Database: type(DatabaseSchema).and(
    type('unknown').describe(
      'The name of the database. Required when authenticating using temporary credentials.',
    ),
  ),
  'DbUser?': type(DbUserSchema).and(
    type('unknown').describe(
      '<p>The database user name. Required when authenticating using temporary credentials.</p> <p>Do not provide this parameter when connecting to a Redshift Serverless workgroup.</p>',
    ),
  ),
  'Sql?': type(SqlSchema).and(type('unknown').describe('The SQL statement text to run.')),
  'StatementName?': type(StatementNameSchema).and(
    type('unknown').describe(
      'The name of the SQL statement. You can name the SQL statement when you create it to identify the query.',
    ),
  ),
  'WithEvent?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to send an event back to EventBridge after the SQL statement runs.',
    ),
  ),
  'Sqls?': SqlsSchema,
})
  .describe(
    'These are custom parameters to be used when the target is a Amazon Redshift cluster or Redshift Serverless workgroup to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.',
  )
  .configure({ ref: 'RedshiftDataParameters' })

export type RedshiftDataParameters = typeof RedshiftDataParametersSchema.infer

export const SageMakerPipelineParameterNameSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SageMakerPipelineParameterName' })

export type SageMakerPipelineParameterName = typeof SageMakerPipelineParameterNameSchema.infer

export const SageMakerPipelineParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'SageMakerPipelineParameterValue' })

export type SageMakerPipelineParameterValue = typeof SageMakerPipelineParameterValueSchema.infer

export const SageMakerPipelineParameterSchema = type({
  Name: type(SageMakerPipelineParameterNameSchema).and(
    type('unknown').describe(
      'Name of parameter to start execution of a SageMaker Model Building Pipeline.',
    ),
  ),
  Value: type(SageMakerPipelineParameterValueSchema).and(
    type('unknown').describe(
      'Value of parameter to start execution of a SageMaker Model Building Pipeline.',
    ),
  ),
})
  .describe(
    'Name/Value pair of a parameter to start execution of a SageMaker Model Building Pipeline.',
  )
  .configure({ ref: 'SageMakerPipelineParameter' })

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameterSchema.infer

export const SageMakerPipelineParameterListSchema = type(
  type(SageMakerPipelineParameterSchema).array(),
)
  .and(type('0 <= unknown[] <= 200'))
  .configure({ ref: 'SageMakerPipelineParameterList' })

export type SageMakerPipelineParameterList = typeof SageMakerPipelineParameterListSchema.infer

export const SageMakerPipelineParametersSchema = type({
  'PipelineParameterList?': type(SageMakerPipelineParameterListSchema).and(
    type('unknown').describe(
      'List of Parameter names and values for SageMaker Model Building Pipeline execution.',
    ),
  ),
})
  .describe(
    'These are custom parameters to use when the target is a SageMaker Model Building Pipeline that starts based on EventBridge events.',
  )
  .configure({ ref: 'SageMakerPipelineParameters' })

export type SageMakerPipelineParameters = typeof SageMakerPipelineParametersSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const DeadLetterConfigSchema = type({
  'Arn?': type(ResourceArnSchema).and(
    type('unknown').describe(
      'The ARN of the SQS queue specified as the target for the dead-letter queue.',
    ),
  ),
})
  .describe(
    'A <code>DeadLetterConfig</code> object that contains information about a dead-letter queue configuration.',
  )
  .configure({ ref: 'DeadLetterConfig' })

export type DeadLetterConfig = typeof DeadLetterConfigSchema.infer

export const MaximumRetryAttemptsSchema = type(
  'number.integer >= 0 & number.integer <= 185',
).configure({ ref: 'MaximumRetryAttempts' })

export type MaximumRetryAttempts = typeof MaximumRetryAttemptsSchema.infer

export const MaximumEventAgeInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 86400',
).configure({ ref: 'MaximumEventAgeInSeconds' })

export type MaximumEventAgeInSeconds = typeof MaximumEventAgeInSecondsSchema.infer

export const RetryPolicySchema = type({
  'MaximumRetryAttempts?': type(MaximumRetryAttemptsSchema).and(
    type('unknown').describe(
      'The maximum number of retry attempts to make before the request fails. Retry attempts continue until either the maximum number of attempts is made or until the duration of the <code>MaximumEventAgeInSeconds</code> is met.',
    ),
  ),
  'MaximumEventAgeInSeconds?': type(MaximumEventAgeInSecondsSchema).and(
    type('unknown').describe(
      'The maximum amount of time, in seconds, to continue to make retry attempts.',
    ),
  ),
})
  .describe(
    'A <code>RetryPolicy</code> object that includes information about the retry policy settings.',
  )
  .configure({ ref: 'RetryPolicy' })

export type RetryPolicy = typeof RetryPolicySchema.infer

export const TargetSchema = type({
  Id: type(TargetIdSchema).and(
    type('unknown').describe(
      'The ID of the target within the specified rule. Use this ID to reference the target when updating the rule. We recommend using a memorable and unique string.',
    ),
  ),
  Arn: type(TargetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the target.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be used for this target when the rule is triggered. If one rule triggers multiple targets, you can use a different IAM role for each target.',
    ),
  ),
  'Input?': type(TargetInputSchema).and(
    type('unknown').describe(
      'Valid JSON text passed to the target. In this case, nothing from the event itself is passed to the target. For more information, see <a href="http://www.rfc-editor.org/rfc/rfc7159.txt">The JavaScript Object Notation (JSON) Data Interchange Format</a>.',
    ),
  ),
  'InputPath?': type(TargetInputPathSchema).and(
    type('unknown').describe(
      'The value of the JSONPath that is used for extracting part of the matched event when passing it to the target. You may use JSON dot notation or bracket notation. For more information about JSON paths, see <a href="http://goessner.net/articles/JsonPath/">JSONPath</a>.',
    ),
  ),
  'InputTransformer?': type(InputTransformerSchema).and(
    type('unknown').describe(
      'Settings to enable you to provide custom input to a target based on certain event data. You can extract one or more key-value pairs from the event and then use that data to send customized input to the target.',
    ),
  ),
  'KinesisParameters?': type(KinesisParametersSchema).and(
    type('unknown').describe(
      'The custom parameter you can use to control the shard assignment, when the target is a Kinesis data stream. If you do not include this parameter, the default is to use the <code>eventId</code> as the partition key.',
    ),
  ),
  'RunCommandParameters?': type(RunCommandParametersSchema).and(
    type('unknown').describe(
      'Parameters used when you are using the rule to invoke Amazon EC2 Run Command.',
    ),
  ),
  'EcsParameters?': type(EcsParametersSchema).and(
    type('unknown').describe(
      'Contains the Amazon ECS task definition and task count to be used, if the event target is an Amazon ECS task. For more information about Amazon ECS tasks, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_defintions.html">Task Definitions </a> in the <i>Amazon EC2 Container Service Developer Guide</i>.',
    ),
  ),
  'BatchParameters?': type(BatchParametersSchema).and(
    type('unknown').describe(
      'If the event target is an Batch job, this contains the job definition, job name, and other parameters. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/jobs.html">Jobs</a> in the <i>Batch User Guide</i>.',
    ),
  ),
  'SqsParameters?': type(SqsParametersSchema).and(
    type('unknown').describe(
      '<p>Contains the message group ID to use when the target is a FIFO queue.</p> <p>If you specify an SQS FIFO queue as a target, the queue must have content-based deduplication enabled.</p>',
    ),
  ),
  'HttpParameters?': type(HttpParametersSchema).and(
    type('unknown').describe(
      "<p>Contains the HTTP parameters to use when the target is a API Gateway endpoint or EventBridge ApiDestination.</p> <p>If you specify an API Gateway API or EventBridge ApiDestination as a target, you can use this parameter to specify headers, path parameters, and query string keys/values as part of your target invoking request. If you're using ApiDestinations, the corresponding Connection can also have these values configured. In case of any conflicting keys, values from the Connection take precedence.</p>",
    ),
  ),
  'RedshiftDataParameters?': type(RedshiftDataParametersSchema).and(
    type('unknown').describe(
      '<p>Contains the Amazon Redshift Data API parameters to use when the target is a Amazon Redshift cluster.</p> <p>If you specify a Amazon Redshift Cluster as a Target, you can use this to specify parameters to invoke the Amazon Redshift Data API ExecuteStatement based on EventBridge events.</p>',
    ),
  ),
  'SageMakerPipelineParameters?': type(SageMakerPipelineParametersSchema).and(
    type('unknown').describe(
      '<p>Contains the SageMaker Model Building Pipeline parameters to start execution of a SageMaker Model Building Pipeline.</p> <p>If you specify a SageMaker Model Building Pipeline as a target, you can use this to specify parameters to start a pipeline execution based on EventBridge events.</p>',
    ),
  ),
  'DeadLetterConfig?': type(DeadLetterConfigSchema).and(
    type('unknown').describe(
      'The <code>DeadLetterConfig</code> that defines the target queue to send dead-letter queue events to.',
    ),
  ),
  'RetryPolicy?': type(RetryPolicySchema).and(
    type('unknown').describe(
      'The <code>RetryPolicy</code> object that contains the retry policy configuration to use for the dead-letter queue.',
    ),
  ),
})
  .describe(
    '<p>Targets are the resources to be invoked when a rule is triggered. For a complete list of services and resources that can be set as a target, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutTargets.html">PutTargets</a>.</p> <p>If you are setting the event bus of another account as the target, and that account granted permission to your account through an organization instead of directly by the account ID, then you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-cross-account-event-delivery.html">Sending and Receiving Events Between Amazon Web Services Accounts</a> in the <i>Amazon EventBridge User Guide</i>.</p>',
  )
  .configure({ ref: 'Target' })

export type Target = typeof TargetSchema.infer

export const TargetListSchema = type(type(TargetSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'TargetList' })

export type TargetList = typeof TargetListSchema.infer

export const ListTargetsByRuleResponseSchema = type({
  'Targets?': type(TargetListSchema).and(
    type('unknown').describe('The targets assigned to the rule.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Indicates whether there are additional results to retrieve. If there are no more results, the value is null.',
    ),
  ),
}).configure({ ref: 'ListTargetsByRuleResponse' })

export type ListTargetsByRuleResponse = typeof ListTargetsByRuleResponseSchema.infer

export const ListTargetsByRuleRequestSchema = type({
  Rule: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token returned by a previous call to retrieve the next set of results.',
    ),
  ),
  'Limit?': type(LimitMax100Schema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
}).configure({ ref: 'ListTargetsByRuleRequest' })

export type ListTargetsByRuleRequest = typeof ListTargetsByRuleRequestSchema.infer

export const EventIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'EventId' })

export type EventId = typeof EventIdSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const PutEventsResultEntrySchema = type({
  'EventId?': type(EventIdSchema).and(type('unknown').describe('The ID of the event.')),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code that indicates why the event submission failed.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message that explains why the event submission failed.'),
  ),
})
  .describe(
    'Represents an event that failed to be submitted. For information about the errors that are common to all actions, see <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/CommonErrors.html">Common Errors</a>.',
  )
  .configure({ ref: 'PutEventsResultEntry' })

export type PutEventsResultEntry = typeof PutEventsResultEntrySchema.infer

export const PutEventsResultEntryListSchema = type(PutEventsResultEntrySchema)
  .array()
  .configure({ ref: 'PutEventsResultEntryList' })

export type PutEventsResultEntryList = typeof PutEventsResultEntryListSchema.infer

export const PutEventsResponseSchema = type({
  'FailedEntryCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of failed entries.'),
  ),
  'Entries?': type(PutEventsResultEntryListSchema).and(
    type('unknown').describe(
      '<p>The successfully and unsuccessfully ingested events results. If the ingestion was successful, the entry has the event ID in it. Otherwise, you can use the error code and error message to identify the problem with the entry.</p> <p>For each record, the index of the response element is the same as the index in the request array.</p>',
    ),
  ),
}).configure({ ref: 'PutEventsResponse' })

export type PutEventsResponse = typeof PutEventsResponseSchema.infer

export const EventTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'EventTime' })

export type EventTime = typeof EventTimeSchema.infer

export const EventResourceSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'EventResource' })

export type EventResource = typeof EventResourceSchema.infer

export const EventResourceListSchema = type(EventResourceSchema)
  .array()
  .configure({ ref: 'EventResourceList' })

export type EventResourceList = typeof EventResourceListSchema.infer

export const NonPartnerEventBusNameOrArnSchema = type('string')
  .and(/(arn:aws[\w-]*:events:[a-z]{2}-[a-z]+-[\w-]+:[0-9]{12}:event-bus\/)?[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
  .configure({ ref: 'NonPartnerEventBusNameOrArn' })

export type NonPartnerEventBusNameOrArn = typeof NonPartnerEventBusNameOrArnSchema.infer

export const TraceHeaderSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
  .configure({ ref: 'TraceHeader' })

export type TraceHeader = typeof TraceHeaderSchema.infer

export const PutEventsRequestEntrySchema = type({
  'Time?': type(EventTimeSchema).and(
    type('unknown').describe(
      'The time stamp of the event, per <a href="https://www.rfc-editor.org/rfc/rfc3339.txt">RFC3339</a>. If no time stamp is provided, the time stamp of the <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_PutEvents.html">PutEvents</a> call is used.',
    ),
  ),
  'Source?': type(StringSchema).and(type('unknown').describe('The source of the event.')),
  'Resources?': type(EventResourceListSchema).and(
    type('unknown').describe(
      'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
    ),
  ),
  'DetailType?': type(StringSchema).and(
    type('unknown').describe(
      'Free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
    ),
  ),
  'Detail?': type(StringSchema).and(
    type('unknown').describe(
      'A valid JSON object. There is no other schema imposed. The JSON object may contain fields and nested subobjects.',
    ),
  ),
  'EventBusName?': type(NonPartnerEventBusNameOrArnSchema).and(
    type('unknown').describe(
      "<p>The name or ARN of the event bus to receive the event. Only the rules that are associated with this event bus are used to match the event. If you omit this, the default event bus is used.</p> <note> <p>If you're using a global endpoint with a custom bus, you must enter the name, not the ARN, of the event bus in either the primary or secondary Region here and the corresponding event bus in the other Region will be determined based on the endpoint referenced by the <code>EndpointId</code>.</p> </note>",
    ),
  ),
  'TraceHeader?': type(TraceHeaderSchema).and(
    type('unknown').describe(
      '<p>An X-Ray trace header, which is an http header (X-Amzn-Trace-Id) that contains the trace-id associated with the event.</p> <p>To learn more about X-Ray trace headers, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html#xray-concepts-tracingheader">Tracing header</a> in the X-Ray Developer Guide.</p>',
    ),
  ),
})
  .describe('Represents an event to be submitted.')
  .configure({ ref: 'PutEventsRequestEntry' })

export type PutEventsRequestEntry = typeof PutEventsRequestEntrySchema.infer

export const PutEventsRequestEntryListSchema = type(type(PutEventsRequestEntrySchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'PutEventsRequestEntryList' })

export type PutEventsRequestEntryList = typeof PutEventsRequestEntryListSchema.infer

export const PutEventsRequestSchema = type({
  Entries: type(PutEventsRequestEntryListSchema).and(
    type('unknown').describe(
      'The entry that defines an event in your system. You can specify several parameters for the entry such as the source and type of the event, resources associated with the event, and so on.',
    ),
  ),
  'EndpointId?': type(EndpointIdSchema).and(
    type('unknown').describe(
      '<p>The URL subdomain of the endpoint. For example, if the URL for Endpoint is https://abcde.veo.endpoints.event.amazonaws.com, then the EndpointId is <code>abcde.veo</code>.</p> <important> <p>When using Java, you must include <code>auth-crt</code> on the class path.</p> </important>',
    ),
  ),
}).configure({ ref: 'PutEventsRequest' })

export type PutEventsRequest = typeof PutEventsRequestSchema.infer

export const PutPartnerEventsResultEntrySchema = type({
  'EventId?': type(EventIdSchema).and(type('unknown').describe('The ID of the event.')),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code that indicates why the event submission failed.'),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message that explains why the event submission failed.'),
  ),
})
  .describe('Represents an event that a partner tried to generate, but failed.')
  .configure({ ref: 'PutPartnerEventsResultEntry' })

export type PutPartnerEventsResultEntry = typeof PutPartnerEventsResultEntrySchema.infer

export const PutPartnerEventsResultEntryListSchema = type(PutPartnerEventsResultEntrySchema)
  .array()
  .configure({ ref: 'PutPartnerEventsResultEntryList' })

export type PutPartnerEventsResultEntryList = typeof PutPartnerEventsResultEntryListSchema.infer

export const PutPartnerEventsResponseSchema = type({
  'FailedEntryCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of events from this operation that could not be written to the partner event bus.',
    ),
  ),
  'Entries?': type(PutPartnerEventsResultEntryListSchema).and(
    type('unknown').describe(
      'The list of events from this operation that were successfully written to the partner event bus.',
    ),
  ),
}).configure({ ref: 'PutPartnerEventsResponse' })

export type PutPartnerEventsResponse = typeof PutPartnerEventsResponseSchema.infer

export const PutPartnerEventsRequestEntrySchema = type({
  'Time?': type(EventTimeSchema).and(type('unknown').describe('The date and time of the event.')),
  'Source?': type(EventSourceNameSchema).and(
    type('unknown').describe('The event source that is generating the entry.'),
  ),
  'Resources?': type(EventResourceListSchema).and(
    type('unknown').describe(
      'Amazon Web Services resources, identified by Amazon Resource Name (ARN), which the event primarily concerns. Any number, including zero, may be present.',
    ),
  ),
  'DetailType?': type(StringSchema).and(
    type('unknown').describe(
      'A free-form string, with a maximum of 128 characters, used to decide what fields to expect in the event detail.',
    ),
  ),
  'Detail?': type(StringSchema).and(
    type('unknown').describe(
      'A valid JSON string. There is no other schema imposed. The JSON string may contain fields and nested subobjects.',
    ),
  ),
})
  .describe('The details about an event generated by an SaaS partner.')
  .configure({ ref: 'PutPartnerEventsRequestEntry' })

export type PutPartnerEventsRequestEntry = typeof PutPartnerEventsRequestEntrySchema.infer

export const PutPartnerEventsRequestEntryListSchema = type(
  type(PutPartnerEventsRequestEntrySchema).array(),
)
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'PutPartnerEventsRequestEntryList' })

export type PutPartnerEventsRequestEntryList = typeof PutPartnerEventsRequestEntryListSchema.infer

export const PutPartnerEventsRequestSchema = type({
  Entries: type(PutPartnerEventsRequestEntryListSchema).and(
    type('unknown').describe('The list of events to write to the event bus.'),
  ),
}).configure({ ref: 'PutPartnerEventsRequest' })

export type PutPartnerEventsRequest = typeof PutPartnerEventsRequestSchema.infer

export const NonPartnerEventBusNameSchema = type('string')
  .and(/[\.\-_A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'NonPartnerEventBusName' })

export type NonPartnerEventBusName = typeof NonPartnerEventBusNameSchema.infer

export const ActionSchema = type('string')
  .and(/events:[a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const PrincipalSchema = type('string')
  .and(/(\d{12}|\*)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
  .configure({ ref: 'Principal' })

export type Principal = typeof PrincipalSchema.infer

export const StatementIdSchema = type('string')
  .and(/[a-zA-Z0-9-_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StatementId' })

export type StatementId = typeof StatementIdSchema.infer

export const ConditionSchema = type({
  Type: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the type of condition. Currently the only supported value is <code>StringEquals</code>.',
    ),
  ),
  Key: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the key for the condition. Currently the only supported key is <code>aws:PrincipalOrgID</code>.',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'Specifies the value for the key. Currently, this must be the ID of the organization.',
    ),
  ),
})
  .describe(
    '<p>A JSON string which you can use to limit the event bus permissions you are granting to only accounts that fulfill the condition. Currently, the only supported condition is membership in a certain Amazon Web Services organization. The string must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields. The <code>Value</code> field specifies the ID of the Amazon Web Services organization. Following is an example value for <code>Condition</code>:</p> <p> <code>\'{"Type" : "StringEquals", "Key": "aws:PrincipalOrgID", "Value": "o-1234567890"}\'</code> </p>',
  )
  .configure({ ref: 'Condition' })

export type Condition = typeof ConditionSchema.infer

export const PutPermissionRequestSchema = type({
  'EventBusName?': type(NonPartnerEventBusNameSchema).and(
    type('unknown').describe(
      'The name of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe('The action that you are enabling the other account to perform.'),
  ),
  'Principal?': type(PrincipalSchema).and(
    type('unknown').describe(
      '<p>The 12-digit Amazon Web Services account ID that you are permitting to put events to your default event bus. Specify "*" to permit any account to put events to your default event bus.</p> <p>If you specify "*" without specifying <code>Condition</code>, avoid creating rules that may match undesirable events. To create more secure rules, make sure that the event pattern for each rule contains an <code>account</code> field with a specific account ID from which to receive events. Rules with an account field do not match any events sent from other accounts.</p>',
    ),
  ),
  'StatementId?': type(StatementIdSchema).and(
    type('unknown').describe(
      '<p>An identifier string for the external account that you are granting permissions to. If you later want to revoke the permission for this external account, specify this <code>StatementId</code> when you run <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_RemovePermission.html">RemovePermission</a>.</p> <note> <p>Each <code>StatementId</code> must be unique.</p> </note>',
    ),
  ),
  'Condition?': type(ConditionSchema).and(
    type('unknown').describe(
      '<p>This parameter enables you to limit the permission to accounts that fulfill a certain condition, such as being a member of a certain Amazon Web Services organization. For more information about Amazon Web Services Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html">What Is Amazon Web Services Organizations</a> in the <i>Amazon Web Services Organizations User Guide</i>.</p> <p>If you specify <code>Condition</code> with an Amazon Web Services organization ID, and specify "*" as the value for <code>Principal</code>, you grant permission to all the accounts in the named organization.</p> <p>The <code>Condition</code> is a JSON string which must contain <code>Type</code>, <code>Key</code>, and <code>Value</code> fields.</p>',
    ),
  ),
  'Policy?': type(StringSchema).and(
    type('unknown').describe(
      'A JSON string that describes the permission policy statement. You can include a <code>Policy</code> parameter in the request instead of using the <code>StatementId</code>, <code>Action</code>, <code>Principal</code>, or <code>Condition</code> parameters.',
    ),
  ),
}).configure({ ref: 'PutPermissionRequest' })

export type PutPermissionRequest = typeof PutPermissionRequestSchema.infer

export const PolicyLengthExceededExceptionSchema = type('unknown').configure({
  ref: 'PolicyLengthExceededException',
})

export type PolicyLengthExceededException = typeof PolicyLengthExceededExceptionSchema.infer

export const PutRuleResponseSchema = type({
  'RuleArn?': type(RuleArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the rule.'),
  ),
}).configure({ ref: 'PutRuleResponse' })

export type PutRuleResponse = typeof PutRuleResponseSchema.infer

export const PutRuleRequestSchema = type({
  Name: type(RuleNameSchema).and(
    type('unknown').describe('The name of the rule that you are creating or updating.'),
  ),
  'ScheduleExpression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The scheduling expression. For example, "cron(0 20 * * ? *)" or "rate(5 minutes)".',
    ),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe(
      'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html">Amazon EventBridge event patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
    ),
  ),
  'State?': type(RuleStateSchema).and(
    type('unknown').describe('Indicates whether the rule is enabled or disabled.'),
  ),
  'Description?': type(RuleDescriptionSchema).and(
    type('unknown').describe('A description of the rule.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the IAM role associated with the rule.</p> <p>If you're setting an event bus in another account as the target and that account granted permission to your account through an organization instead of directly by the account ID, you must specify a <code>RoleArn</code> with proper permissions in the <code>Target</code> structure, instead of here in this parameter.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of key-value pairs to associate with the rule.'),
  ),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus to associate with this rule. If you omit this, the default event bus is used.',
    ),
  ),
}).configure({ ref: 'PutRuleRequest' })

export type PutRuleRequest = typeof PutRuleRequestSchema.infer

export const PutTargetsResultEntrySchema = type({
  'TargetId?': type(TargetIdSchema).and(type('unknown').describe('The ID of the target.')),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code that indicates why the target addition failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message that explains why the target addition failed.'),
  ),
})
  .describe('Represents a target that failed to be added to a rule.')
  .configure({ ref: 'PutTargetsResultEntry' })

export type PutTargetsResultEntry = typeof PutTargetsResultEntrySchema.infer

export const PutTargetsResultEntryListSchema = type(PutTargetsResultEntrySchema)
  .array()
  .configure({ ref: 'PutTargetsResultEntryList' })

export type PutTargetsResultEntryList = typeof PutTargetsResultEntryListSchema.infer

export const PutTargetsResponseSchema = type({
  'FailedEntryCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of failed entries.'),
  ),
  'FailedEntries?': type(PutTargetsResultEntryListSchema).and(
    type('unknown').describe('The failed target entries.'),
  ),
}).configure({ ref: 'PutTargetsResponse' })

export type PutTargetsResponse = typeof PutTargetsResponseSchema.infer

export const PutTargetsRequestSchema = type({
  Rule: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
  Targets: type(TargetListSchema).and(
    type('unknown').describe('The targets to update or add to the rule.'),
  ),
}).configure({ ref: 'PutTargetsRequest' })

export type PutTargetsRequest = typeof PutTargetsRequestSchema.infer

export const RemovePermissionRequestSchema = type({
  'StatementId?': type(StatementIdSchema).and(
    type('unknown').describe(
      'The statement ID corresponding to the account that is no longer allowed to put events to the default event bus.',
    ),
  ),
  'RemoveAllPermissions?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether to remove all permissions.'),
  ),
  'EventBusName?': type(NonPartnerEventBusNameSchema).and(
    type('unknown').describe(
      'The name of the event bus to revoke permissions for. If you omit this, the default event bus is used.',
    ),
  ),
}).configure({ ref: 'RemovePermissionRequest' })

export type RemovePermissionRequest = typeof RemovePermissionRequestSchema.infer

export const RemoveTargetsResultEntrySchema = type({
  'TargetId?': type(TargetIdSchema).and(type('unknown').describe('The ID of the target.')),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code that indicates why the target removal failed. If the value is <code>ConcurrentModificationException</code>, too many requests were made at the same time.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The error message that explains why the target removal failed.'),
  ),
})
  .describe('Represents a target that failed to be removed from a rule.')
  .configure({ ref: 'RemoveTargetsResultEntry' })

export type RemoveTargetsResultEntry = typeof RemoveTargetsResultEntrySchema.infer

export const RemoveTargetsResultEntryListSchema = type(RemoveTargetsResultEntrySchema)
  .array()
  .configure({ ref: 'RemoveTargetsResultEntryList' })

export type RemoveTargetsResultEntryList = typeof RemoveTargetsResultEntryListSchema.infer

export const RemoveTargetsResponseSchema = type({
  'FailedEntryCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of failed entries.'),
  ),
  'FailedEntries?': type(RemoveTargetsResultEntryListSchema).and(
    type('unknown').describe('The failed target entries.'),
  ),
}).configure({ ref: 'RemoveTargetsResponse' })

export type RemoveTargetsResponse = typeof RemoveTargetsResponseSchema.infer

export const TargetIdListSchema = type(type(TargetIdSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'TargetIdList' })

export type TargetIdList = typeof TargetIdListSchema.infer

export const RemoveTargetsRequestSchema = type({
  Rule: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'EventBusName?': type(EventBusNameOrArnSchema).and(
    type('unknown').describe(
      'The name or ARN of the event bus associated with the rule. If you omit this, the default event bus is used.',
    ),
  ),
  Ids: type(TargetIdListSchema).and(
    type('unknown').describe('The IDs of the targets to remove from the rule.'),
  ),
  'Force?': type(BooleanSchema).and(
    type('unknown').describe(
      'If this is a managed rule, created by an Amazon Web Services service on your behalf, you must specify <code>Force</code> as <code>True</code> to remove targets. This parameter is ignored for rules that are not managed rules. You can check whether a rule is a managed rule by using <code>DescribeRule</code> or <code>ListRules</code> and checking the <code>ManagedBy</code> field of the response.',
    ),
  ),
}).configure({ ref: 'RemoveTargetsRequest' })

export type RemoveTargetsRequest = typeof RemoveTargetsRequestSchema.infer

export const StartReplayResponseSchema = type({
  'ReplayArn?': type(ReplayArnSchema).and(type('unknown').describe('The ARN of the replay.')),
  'State?': type(ReplayStateSchema).and(type('unknown').describe('The state of the replay.')),
  'StateReason?': type(ReplayStateReasonSchema).and(
    type('unknown').describe('The reason that the replay is in the state.'),
  ),
  'ReplayStartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the replay started.'),
  ),
}).configure({ ref: 'StartReplayResponse' })

export type StartReplayResponse = typeof StartReplayResponseSchema.infer

export const StartReplayRequestSchema = type({
  ReplayName: type(ReplayNameSchema).and(
    type('unknown').describe('The name of the replay to start.'),
  ),
  'Description?': type(ReplayDescriptionSchema).and(
    type('unknown').describe('A description for the replay to start.'),
  ),
  EventSourceArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the archive to replay events from.'),
  ),
  EventStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time to start replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
    ),
  ),
  EventEndTime: type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time to stop replaying events. Only events that occurred between the <code>EventStartTime</code> and <code>EventEndTime</code> are replayed.',
    ),
  ),
  Destination: type(ReplayDestinationSchema).and(
    type('unknown').describe(
      'A <code>ReplayDestination</code> object that includes details about the destination for the replay.',
    ),
  ),
}).configure({ ref: 'StartReplayRequest' })

export type StartReplayRequest = typeof StartReplayRequestSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(
    type('unknown').describe("The ARN of the EventBridge resource that you're adding tags to."),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe('The list of key-value pairs to associate with the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TestEventPatternResponseSchema = type({
  'Result?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the event matches the event pattern.'),
  ),
}).configure({ ref: 'TestEventPatternResponse' })

export type TestEventPatternResponse = typeof TestEventPatternResponseSchema.infer

export const TestEventPatternRequestSchema = type({
  EventPattern: type(EventPatternSchema).and(
    type('unknown').describe(
      'The event pattern. For more information, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eventbridge-and-event-patterns.html">Events and Event Patterns</a> in the <i>Amazon EventBridge User Guide</i>.',
    ),
  ),
  Event: type(StringSchema).and(
    type('unknown').describe(
      '<p>The event, in JSON format, to test against the event pattern. The JSON must follow the format specified in <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/aws-events.html">Amazon Web Services Events</a>, and the following fields are mandatory:</p> <ul> <li> <p> <code>id</code> </p> </li> <li> <p> <code>account</code> </p> </li> <li> <p> <code>source</code> </p> </li> <li> <p> <code>time</code> </p> </li> <li> <p> <code>region</code> </p> </li> <li> <p> <code>resources</code> </p> </li> <li> <p> <code>detail-type</code> </p> </li> </ul>',
    ),
  ),
}).configure({ ref: 'TestEventPatternRequest' })

export type TestEventPatternRequest = typeof TestEventPatternRequestSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the EventBridge resource from which you are removing tags.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The list of tag keys to remove from the resource.'),
  ),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApiDestinationResponseSchema = type({
  'ApiDestinationArn?': type(ApiDestinationArnSchema).and(
    type('unknown').describe('The ARN of the API destination that was updated.'),
  ),
  'ApiDestinationState?': type(ApiDestinationStateSchema).and(
    type('unknown').describe('The state of the API destination that was updated.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the API destination was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp for the time that the API destination was last modified.',
    ),
  ),
}).configure({ ref: 'UpdateApiDestinationResponse' })

export type UpdateApiDestinationResponse = typeof UpdateApiDestinationResponseSchema.infer

export const UpdateApiDestinationRequestSchema = type({
  Name: type(ApiDestinationNameSchema).and(
    type('unknown').describe('The name of the API destination to update.'),
  ),
  'Description?': type(ApiDestinationDescriptionSchema).and(
    type('unknown').describe('The name of the API destination to update.'),
  ),
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection to use for the API destination.'),
  ),
  'InvocationEndpoint?': type(HttpsEndpointSchema).and(
    type('unknown').describe('The URL to the endpoint to use for the API destination.'),
  ),
  'HttpMethod?': type(ApiDestinationHttpMethodSchema).and(
    type('unknown').describe('The method to use for the API destination.'),
  ),
  'InvocationRateLimitPerSecond?': type(ApiDestinationInvocationRateLimitPerSecondSchema).and(
    type('unknown').describe(
      'The maximum number of invocations per second to send to the API destination.',
    ),
  ),
}).configure({ ref: 'UpdateApiDestinationRequest' })

export type UpdateApiDestinationRequest = typeof UpdateApiDestinationRequestSchema.infer

export const UpdateArchiveResponseSchema = type({
  'ArchiveArn?': type(ArchiveArnSchema).and(type('unknown').describe('The ARN of the archive.')),
  'State?': type(ArchiveStateSchema).and(type('unknown').describe('The state of the archive.')),
  'StateReason?': type(ArchiveStateReasonSchema).and(
    type('unknown').describe('The reason that the archive is in the current state.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the archive was updated.'),
  ),
}).configure({ ref: 'UpdateArchiveResponse' })

export type UpdateArchiveResponse = typeof UpdateArchiveResponseSchema.infer

export const UpdateArchiveRequestSchema = type({
  ArchiveName: type(ArchiveNameSchema).and(
    type('unknown').describe('The name of the archive to update.'),
  ),
  'Description?': type(ArchiveDescriptionSchema).and(
    type('unknown').describe('The description for the archive.'),
  ),
  'EventPattern?': type(EventPatternSchema).and(
    type('unknown').describe('The event pattern to use to filter events sent to the archive.'),
  ),
  'RetentionDays?': type(RetentionDaysSchema).and(
    type('unknown').describe('The number of days to retain events in the archive.'),
  ),
}).configure({ ref: 'UpdateArchiveRequest' })

export type UpdateArchiveRequest = typeof UpdateArchiveRequestSchema.infer

export const UpdateConnectionResponseSchema = type({
  'ConnectionArn?': type(ConnectionArnSchema).and(
    type('unknown').describe('The ARN of the connection that was updated.'),
  ),
  'ConnectionState?': type(ConnectionStateSchema).and(
    type('unknown').describe('The state of the connection that was updated.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last modified.'),
  ),
  'LastAuthorizedTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp for the time that the connection was last authorized.'),
  ),
}).configure({ ref: 'UpdateConnectionResponse' })

export type UpdateConnectionResponse = typeof UpdateConnectionResponseSchema.infer

export const UpdateConnectionBasicAuthRequestParametersSchema = type({
  'Username?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The user name to use for Basic authorization.'),
  ),
  'Password?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The password associated with the user name to use for Basic authorization.',
    ),
  ),
})
  .describe('Contains the Basic authorization parameters for the connection.')
  .configure({ ref: 'UpdateConnectionBasicAuthRequestParameters' })

export type UpdateConnectionBasicAuthRequestParameters =
  typeof UpdateConnectionBasicAuthRequestParametersSchema.infer

export const UpdateConnectionOAuthClientRequestParametersSchema = type({
  'ClientID?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The client ID to use for OAuth authorization.'),
  ),
  'ClientSecret?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe(
      'The client secret assciated with the client ID to use for OAuth authorization.',
    ),
  ),
})
  .describe('Contains the OAuth authorization parameters to use for the connection.')
  .configure({ ref: 'UpdateConnectionOAuthClientRequestParameters' })

export type UpdateConnectionOAuthClientRequestParameters =
  typeof UpdateConnectionOAuthClientRequestParametersSchema.infer

export const UpdateConnectionOAuthRequestParametersSchema = type({
  'ClientParameters?': type(UpdateConnectionOAuthClientRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>UpdateConnectionOAuthClientRequestParameters</code> object that contains the client parameters to use for the connection when OAuth is specified as the authorization type.',
    ),
  ),
  'AuthorizationEndpoint?': type(HttpsEndpointSchema).and(
    type('unknown').describe(
      'The URL to the authorization endpoint when OAuth is specified as the authorization type.',
    ),
  ),
  'HttpMethod?': type(ConnectionOAuthHttpMethodSchema).and(
    type('unknown').describe('The method used to connect to the HTTP endpoint.'),
  ),
  'OAuthHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'The additional HTTP parameters used for the OAuth authorization request.',
    ),
  ),
})
  .describe('Contains the OAuth request parameters to use for the connection.')
  .configure({ ref: 'UpdateConnectionOAuthRequestParameters' })

export type UpdateConnectionOAuthRequestParameters =
  typeof UpdateConnectionOAuthRequestParametersSchema.infer

export const UpdateConnectionApiKeyAuthRequestParametersSchema = type({
  'ApiKeyName?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The name of the API key to use for authorization.'),
  ),
  'ApiKeyValue?': type(AuthHeaderParametersSchema).and(
    type('unknown').describe('The value associated with teh API key to use for authorization.'),
  ),
})
  .describe('Contains the API key authorization parameters to use to update the connection.')
  .configure({ ref: 'UpdateConnectionApiKeyAuthRequestParameters' })

export type UpdateConnectionApiKeyAuthRequestParameters =
  typeof UpdateConnectionApiKeyAuthRequestParametersSchema.infer

export const UpdateConnectionAuthRequestParametersSchema = type({
  'BasicAuthParameters?': type(UpdateConnectionBasicAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>UpdateConnectionBasicAuthRequestParameters</code> object that contains the authorization parameters for Basic authorization.',
    ),
  ),
  'OAuthParameters?': type(UpdateConnectionOAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>UpdateConnectionOAuthRequestParameters</code> object that contains the authorization parameters for OAuth authorization.',
    ),
  ),
  'ApiKeyAuthParameters?': type(UpdateConnectionApiKeyAuthRequestParametersSchema).and(
    type('unknown').describe(
      'A <code>UpdateConnectionApiKeyAuthRequestParameters</code> object that contains the authorization parameters for API key authorization.',
    ),
  ),
  'InvocationHttpParameters?': type(ConnectionHttpParametersSchema).and(
    type('unknown').describe(
      'A <code>ConnectionHttpParameters</code> object that contains the additional parameters to use for the connection.',
    ),
  ),
})
  .describe('Contains the additional parameters to use for the connection.')
  .configure({ ref: 'UpdateConnectionAuthRequestParameters' })

export type UpdateConnectionAuthRequestParameters =
  typeof UpdateConnectionAuthRequestParametersSchema.infer

export const UpdateConnectionRequestSchema = type({
  Name: type(ConnectionNameSchema).and(
    type('unknown').describe('The name of the connection to update.'),
  ),
  'Description?': type(ConnectionDescriptionSchema).and(
    type('unknown').describe('A description for the connection.'),
  ),
  'AuthorizationType?': type(ConnectionAuthorizationTypeSchema).and(
    type('unknown').describe('The type of authorization to use for the connection.'),
  ),
  'AuthParameters?': type(UpdateConnectionAuthRequestParametersSchema).and(
    type('unknown').describe('The authorization parameters to use for the connection.'),
  ),
}).configure({ ref: 'UpdateConnectionRequest' })

export type UpdateConnectionRequest = typeof UpdateConnectionRequestSchema.infer

export const UpdateEndpointResponseSchema = type({
  'Name?': type(EndpointNameSchema).and(
    type('unknown').describe('The name of the endpoint you updated in this request.'),
  ),
  'Arn?': type(EndpointArnSchema).and(
    type('unknown').describe('The ARN of the endpoint you updated in this request.'),
  ),
  'RoutingConfig?': type(RoutingConfigSchema).and(
    type('unknown').describe('The routing configuration you updated in this request.'),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe(
      'Whether event replication was enabled or disabled for the endpoint you updated in this request.',
    ),
  ),
  'EventBuses?': type(EndpointEventBusListSchema).and(
    type('unknown').describe(
      'The event buses used for replication for the endpoint you updated in this request.',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role used by event replication for the endpoint you updated in this request.',
    ),
  ),
  'EndpointId?': type(EndpointIdSchema).and(
    type('unknown').describe('The ID of the endpoint you updated in this request.'),
  ),
  'EndpointUrl?': type(EndpointUrlSchema).and(
    type('unknown').describe('The URL of the endpoint you updated in this request.'),
  ),
  'State?': type(EndpointStateSchema).and(
    type('unknown').describe('The state of the endpoint you updated in this request.'),
  ),
}).configure({ ref: 'UpdateEndpointResponse' })

export type UpdateEndpointResponse = typeof UpdateEndpointResponseSchema.infer

export const UpdateEndpointRequestSchema = type({
  Name: type(EndpointNameSchema).and(
    type('unknown').describe('The name of the endpoint you want to update.'),
  ),
  'Description?': type(EndpointDescriptionSchema).and(
    type('unknown').describe('A description for the endpoint.'),
  ),
  'RoutingConfig?': type(RoutingConfigSchema).and(
    type('unknown').describe(
      'Configure the routing policy, including the health check and secondary Region.',
    ),
  ),
  'ReplicationConfig?': type(ReplicationConfigSchema).and(
    type('unknown').describe('Whether event replication was enabled or disabled by this request.'),
  ),
  'EventBuses?': type(EndpointEventBusListSchema).and(
    type('unknown').describe('Define event buses used for replication.'),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the role used by event replication for this request.'),
  ),
}).configure({ ref: 'UpdateEndpointRequest' })

export type UpdateEndpointRequest = typeof UpdateEndpointRequestSchema.infer

export const InputTransformerPathKeySchema = type('string')
  .and(/[A-Za-z0-9\_\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'InputTransformerPathKey' })

export type InputTransformerPathKey = typeof InputTransformerPathKeySchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

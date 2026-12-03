import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessTokenSchema = type('string')

export type AccessToken = typeof AccessTokenSchema.infer

export const TokenTypeSchema = type('string')

export type TokenType = typeof TokenTypeSchema.infer

export const ExpirationInSecondsSchema = type('number.integer')

export type ExpirationInSeconds = typeof ExpirationInSecondsSchema.infer

export const RefreshTokenSchema = type('string')

export type RefreshToken = typeof RefreshTokenSchema.infer

export const IdTokenSchema = type('string')

export type IdToken = typeof IdTokenSchema.infer

export const CreateTokenResponseSchema = type({
  'accessToken?': type(AccessTokenSchema).and(
    type('unknown').describe(
      'An opaque token to access IAM Identity Center resources assigned to a user.',
    ),
  ),
  'tokenType?': type(TokenTypeSchema).and(
    type('unknown').describe(
      'Used to notify the client that the returned token is an access token. The supported type is <code>BearerToken</code>.',
    ),
  ),
  'expiresIn?': type(ExpirationInSecondsSchema).and(
    type('unknown').describe('Indicates the time in seconds when an access token will expire.'),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(
      '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>A token that, if present, can be used to refresh a previously issued access token that might have expired.</p>',
    ),
  ),
  'idToken?': type(IdTokenSchema).and(
    type('unknown').describe(
      '<p>Currently, <code>idToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The identifier of the user that associated with the access token, if present.</p>',
    ),
  ),
})

export type CreateTokenResponse = typeof CreateTokenResponseSchema.infer

export const ScopeSchema = type('string')

export type Scope = typeof ScopeSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InvalidClientExceptionSchema = type('unknown')

export type InvalidClientException = typeof InvalidClientExceptionSchema.infer

export const InvalidGrantExceptionSchema = type('unknown')

export type InvalidGrantException = typeof InvalidGrantExceptionSchema.infer

export const UnauthorizedClientExceptionSchema = type('unknown')

export type UnauthorizedClientException = typeof UnauthorizedClientExceptionSchema.infer

export const UnsupportedGrantTypeExceptionSchema = type('unknown')

export type UnsupportedGrantTypeException = typeof UnsupportedGrantTypeExceptionSchema.infer

export const InvalidScopeExceptionSchema = type('unknown')

export type InvalidScopeException = typeof InvalidScopeExceptionSchema.infer

export const AuthorizationPendingExceptionSchema = type('unknown')

export type AuthorizationPendingException = typeof AuthorizationPendingExceptionSchema.infer

export const SlowDownExceptionSchema = type('unknown')

export type SlowDownException = typeof SlowDownExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ExpiredTokenExceptionSchema = type('unknown')

export type ExpiredTokenException = typeof ExpiredTokenExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ClientIdSchema = type('string')

export type ClientId = typeof ClientIdSchema.infer

export const ClientSecretSchema = type('string')

export type ClientSecret = typeof ClientSecretSchema.infer

export const LongTimeStampTypeSchema = type('number.integer')

export type LongTimeStampType = typeof LongTimeStampTypeSchema.infer

export const URISchema = type('string')

export type URI = typeof URISchema.infer

export const RegisterClientResponseSchema = type({
  'clientId?': type(ClientIdSchema).and(
    type('unknown').describe(
      'The unique identifier string for each client. This client uses this identifier to get authenticated by the service in subsequent calls.',
    ),
  ),
  'clientSecret?': type(ClientSecretSchema).and(
    type('unknown').describe(
      'A secret string generated for the client. The client will use this string to get authenticated by the service in subsequent calls.',
    ),
  ),
  'clientIdIssuedAt?': type(LongTimeStampTypeSchema).and(
    type('unknown').describe(
      'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> were issued.',
    ),
  ),
  'clientSecretExpiresAt?': type(LongTimeStampTypeSchema).and(
    type('unknown').describe(
      'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> will become invalid.',
    ),
  ),
  'authorizationEndpoint?': type(URISchema).and(
    type('unknown').describe('The endpoint where the client can request authorization.'),
  ),
  'tokenEndpoint?': type(URISchema).and(
    type('unknown').describe('The endpoint where the client can get an access token.'),
  ),
})

export type RegisterClientResponse = typeof RegisterClientResponseSchema.infer

export const InvalidClientMetadataExceptionSchema = type('unknown')

export type InvalidClientMetadataException = typeof InvalidClientMetadataExceptionSchema.infer

export const DeviceCodeSchema = type('string')

export type DeviceCode = typeof DeviceCodeSchema.infer

export const UserCodeSchema = type('string')

export type UserCode = typeof UserCodeSchema.infer

export const IntervalInSecondsSchema = type('number.integer')

export type IntervalInSeconds = typeof IntervalInSecondsSchema.infer

export const StartDeviceAuthorizationResponseSchema = type({
  'deviceCode?': type(DeviceCodeSchema).and(
    type('unknown').describe(
      'The short-lived code that is used by the device when polling for a session token.',
    ),
  ),
  'userCode?': type(UserCodeSchema).and(
    type('unknown').describe(
      'A one-time user verification code. This is needed to authorize an in-use device.',
    ),
  ),
  'verificationUri?': type(URISchema).and(
    type('unknown').describe(
      'The URI of the verification page that takes the <code>userCode</code> to authorize the device.',
    ),
  ),
  'verificationUriComplete?': type(URISchema).and(
    type('unknown').describe(
      'An alternate URL that the client can use to automatically launch a browser. This process skips the manual step in which the user visits the verification page and enters their code.',
    ),
  ),
  'expiresIn?': type(ExpirationInSecondsSchema).and(
    type('unknown').describe(
      'Indicates the number of seconds in which the verification code will become invalid.',
    ),
  ),
  'interval?': type(IntervalInSecondsSchema).and(
    type('unknown').describe(
      'Indicates the number of seconds the client must wait between attempts when polling for a session.',
    ),
  ),
})

export type StartDeviceAuthorizationResponse = typeof StartDeviceAuthorizationResponseSchema.infer

export const AuthCodeSchema = type('string')

export type AuthCode = typeof AuthCodeSchema.infer

export const ClientNameSchema = type('string')

export type ClientName = typeof ClientNameSchema.infer

export const ClientTypeSchema = type('string')

export type ClientType = typeof ClientTypeSchema.infer

export const GrantTypeSchema = type('string')

export type GrantType = typeof GrantTypeSchema.infer

export const ScopesSchema = type(ScopeSchema).array()

export type Scopes = typeof ScopesSchema.infer

export const CreateTokenRequestSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(
      'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
    ),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
    ),
  ),
  grantType: type(GrantTypeSchema).and(
    type('unknown').describe(
      '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
    ),
  ),
  'deviceCode?': type(DeviceCodeSchema).and(
    type('unknown').describe(
      'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
    ),
  ),
  'code?': type(AuthCodeSchema).and(
    type('unknown').describe(
      'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
    ),
  ),
  'refreshToken?': type(RefreshTokenSchema).and(
    type('unknown').describe(
      '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
    ),
  ),
  'scope?': type(ScopesSchema).and(
    type('unknown').describe(
      'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
    ),
  ),
  'redirectUri?': type(URISchema).and(
    type('unknown').describe(
      'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
    ),
  ),
})

export type CreateTokenRequest = typeof CreateTokenRequestSchema.infer

export const RegisterClientRequestSchema = type({
  clientName: type(ClientNameSchema).and(
    type('unknown').describe('The friendly name of the client.'),
  ),
  clientType: type(ClientTypeSchema).and(
    type('unknown').describe(
      'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
    ),
  ),
  'scopes?': type(ScopesSchema).and(
    type('unknown').describe(
      'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
    ),
  ),
})

export type RegisterClientRequest = typeof RegisterClientRequestSchema.infer

export const StartDeviceAuthorizationRequestSchema = type({
  clientId: type(ClientIdSchema).and(
    type('unknown').describe(
      'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
    ),
  ),
  clientSecret: type(ClientSecretSchema).and(
    type('unknown').describe(
      'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
    ),
  ),
  startUrl: type(URISchema).and(
    type('unknown').describe(
      'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
    ),
  ),
})

export type StartDeviceAuthorizationRequest = typeof StartDeviceAuthorizationRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      clientId: type('string').describe(
        'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      ),
      clientSecret: type('string').describe(
        'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      ),
      grantType: type('string').describe(
        '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
      ),
      'deviceCode?': type('string').describe(
        'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
      ),
      'code?': type('string').describe(
        'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
      ),
      'refreshToken?': type('string').describe(
        '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
      ),
      'scope?': type(ScopeSchema)
        .array()
        .describe(
          'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        ),
      'redirectUri?': type('string').describe(
        'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateTokenResponseSchema['~standard'] },
})

export const postClientRegisterHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      clientName: type('string').describe('The friendly name of the client.'),
      clientType: type('string').describe(
        'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      ),
      'scopes?': type(ScopeSchema)
        .array()
        .describe(
          'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        ),
    })['~standard'],
  },
  response: { '~standard': RegisterClientResponseSchema['~standard'] },
})

export const postDeviceAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      clientId: type('string').describe(
        'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      ),
      clientSecret: type('string').describe(
        'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      ),
      startUrl: type('string').describe(
        'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
      ),
    })['~standard'],
  },
  response: { '~standard': StartDeviceAuthorizationResponseSchema['~standard'] },
})

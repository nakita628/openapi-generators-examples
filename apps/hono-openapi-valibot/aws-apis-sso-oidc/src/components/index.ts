import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'AccessToken' }))

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const TokenTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'TokenType' }))

export type TokenType = v.InferOutput<typeof TokenTypeSchema>

export const ExpirationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ExpirationInSeconds' }),
)

export type ExpirationInSeconds = v.InferOutput<typeof ExpirationInSecondsSchema>

export const RefreshTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'RefreshToken' }))

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const IdTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'IdToken' }))

export type IdToken = v.InferOutput<typeof IdTokenSchema>

export const CreateTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.intersect([
        AccessTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque token to access IAM Identity Center resources assigned to a user.',
          ),
        ),
      ]),
      tokenType: v.intersect([
        TokenTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to notify the client that the returned token is an access token. The supported type is <code>BearerToken</code>.',
          ),
        ),
      ]),
      expiresIn: v.intersect([
        ExpirationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the time in seconds when an access token will expire.'),
        ),
      ]),
      refreshToken: v.intersect([
        RefreshTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>A token that, if present, can be used to refresh a previously issued access token that might have expired.</p>',
          ),
        ),
      ]),
      idToken: v.intersect([
        IdTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Currently, <code>idToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The identifier of the user that associated with the access token, if present.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTokenResponse' }),
)

export type CreateTokenResponse = v.InferOutput<typeof CreateTokenResponseSchema>

export const ScopeSchema = v.pipe(v.string(), v.metadata({ ref: 'Scope' }))

export type Scope = v.InferOutput<typeof ScopeSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InvalidClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidClientException' }),
)

export type InvalidClientException = v.InferOutput<typeof InvalidClientExceptionSchema>

export const InvalidGrantExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidGrantException' }),
)

export type InvalidGrantException = v.InferOutput<typeof InvalidGrantExceptionSchema>

export const UnauthorizedClientExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedClientException' }),
)

export type UnauthorizedClientException = v.InferOutput<typeof UnauthorizedClientExceptionSchema>

export const UnsupportedGrantTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedGrantTypeException' }),
)

export type UnsupportedGrantTypeException = v.InferOutput<
  typeof UnsupportedGrantTypeExceptionSchema
>

export const InvalidScopeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidScopeException' }),
)

export type InvalidScopeException = v.InferOutput<typeof InvalidScopeExceptionSchema>

export const AuthorizationPendingExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AuthorizationPendingException' }),
)

export type AuthorizationPendingException = v.InferOutput<
  typeof AuthorizationPendingExceptionSchema
>

export const SlowDownExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'SlowDownException' }))

export type SlowDownException = v.InferOutput<typeof SlowDownExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ExpiredTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ExpiredTokenException' }),
)

export type ExpiredTokenException = v.InferOutput<typeof ExpiredTokenExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ClientIdSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientId' }))

export type ClientId = v.InferOutput<typeof ClientIdSchema>

export const ClientSecretSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientSecret' }))

export type ClientSecret = v.InferOutput<typeof ClientSecretSchema>

export const LongTimeStampTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LongTimeStampType' }),
)

export type LongTimeStampType = v.InferOutput<typeof LongTimeStampTypeSchema>

export const URISchema = v.pipe(v.string(), v.metadata({ ref: 'URI' }))

export type URI = v.InferOutput<typeof URISchema>

export const RegisterClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.intersect([
        ClientIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier string for each client. This client uses this identifier to get authenticated by the service in subsequent calls.',
          ),
        ),
      ]),
      clientSecret: v.intersect([
        ClientSecretSchema,
        v.pipe(
          v.any(),
          v.description(
            'A secret string generated for the client. The client will use this string to get authenticated by the service in subsequent calls.',
          ),
        ),
      ]),
      clientIdIssuedAt: v.intersect([
        LongTimeStampTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> were issued.',
          ),
        ),
      ]),
      clientSecretExpiresAt: v.intersect([
        LongTimeStampTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> will become invalid.',
          ),
        ),
      ]),
      authorizationEndpoint: v.intersect([
        URISchema,
        v.pipe(v.any(), v.description('The endpoint where the client can request authorization.')),
      ]),
      tokenEndpoint: v.intersect([
        URISchema,
        v.pipe(v.any(), v.description('The endpoint where the client can get an access token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RegisterClientResponse' }),
)

export type RegisterClientResponse = v.InferOutput<typeof RegisterClientResponseSchema>

export const InvalidClientMetadataExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidClientMetadataException' }),
)

export type InvalidClientMetadataException = v.InferOutput<
  typeof InvalidClientMetadataExceptionSchema
>

export const DeviceCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'DeviceCode' }))

export type DeviceCode = v.InferOutput<typeof DeviceCodeSchema>

export const UserCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'UserCode' }))

export type UserCode = v.InferOutput<typeof UserCodeSchema>

export const IntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'IntervalInSeconds' }),
)

export type IntervalInSeconds = v.InferOutput<typeof IntervalInSecondsSchema>

export const StartDeviceAuthorizationResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceCode: v.intersect([
        DeviceCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short-lived code that is used by the device when polling for a session token.',
          ),
        ),
      ]),
      userCode: v.intersect([
        UserCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A one-time user verification code. This is needed to authorize an in-use device.',
          ),
        ),
      ]),
      verificationUri: v.intersect([
        URISchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI of the verification page that takes the <code>userCode</code> to authorize the device.',
          ),
        ),
      ]),
      verificationUriComplete: v.intersect([
        URISchema,
        v.pipe(
          v.any(),
          v.description(
            'An alternate URL that the client can use to automatically launch a browser. This process skips the manual step in which the user visits the verification page and enters their code.',
          ),
        ),
      ]),
      expiresIn: v.intersect([
        ExpirationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of seconds in which the verification code will become invalid.',
          ),
        ),
      ]),
      interval: v.intersect([
        IntervalInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of seconds the client must wait between attempts when polling for a session.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartDeviceAuthorizationResponse' }),
)

export type StartDeviceAuthorizationResponse = v.InferOutput<
  typeof StartDeviceAuthorizationResponseSchema
>

export const AuthCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'AuthCode' }))

export type AuthCode = v.InferOutput<typeof AuthCodeSchema>

export const ClientNameSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientName' }))

export type ClientName = v.InferOutput<typeof ClientNameSchema>

export const ClientTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientType' }))

export type ClientType = v.InferOutput<typeof ClientTypeSchema>

export const GrantTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'GrantType' }))

export type GrantType = v.InferOutput<typeof GrantTypeSchema>

export const ScopesSchema = v.pipe(v.array(ScopeSchema), v.metadata({ ref: 'Scopes' }))

export type Scopes = v.InferOutput<typeof ScopesSchema>

export const CreateTokenRequestSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        ),
      ),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
        ),
      ),
    ]),
    grantType: v.intersect([
      GrantTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
        ),
      ),
    ]),
    deviceCode: v.optional(
      v.intersect([
        DeviceCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
          ),
        ),
      ]),
    ),
    code: v.optional(
      v.intersect([
        AuthCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
          ),
        ),
      ]),
    ),
    refreshToken: v.optional(
      v.intersect([
        RefreshTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
          ),
        ),
      ]),
    ),
    scope: v.optional(
      v.intersect([
        ScopesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
        ),
      ]),
    ),
    redirectUri: v.optional(
      v.intersect([
        URISchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateTokenRequest' }),
)

export type CreateTokenRequest = v.InferOutput<typeof CreateTokenRequestSchema>

export const RegisterClientRequestSchema = v.pipe(
  v.object({
    clientName: v.intersect([
      ClientNameSchema,
      v.pipe(v.any(), v.description('The friendly name of the client.')),
    ]),
    clientType: v.intersect([
      ClientTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        ),
      ),
    ]),
    scopes: v.optional(
      v.intersect([
        ScopesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RegisterClientRequest' }),
)

export type RegisterClientRequest = v.InferOutput<typeof RegisterClientRequestSchema>

export const StartDeviceAuthorizationRequestSchema = v.pipe(
  v.object({
    clientId: v.intersect([
      ClientIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
    ]),
    clientSecret: v.intersect([
      ClientSecretSchema,
      v.pipe(
        v.any(),
        v.description(
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
        ),
      ),
    ]),
    startUrl: v.intersect([
      URISchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartDeviceAuthorizationRequest' }),
)

export type StartDeviceAuthorizationRequest = v.InferOutput<
  typeof StartDeviceAuthorizationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

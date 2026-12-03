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

export const AccessTokenSchema = Type.String({ ref: 'AccessToken' })

export type AccessToken = Static<typeof AccessTokenSchema>

export const TokenTypeSchema = Type.String({ ref: 'TokenType' })

export type TokenType = Static<typeof TokenTypeSchema>

export const ExpirationInSecondsSchema = Type.Integer({ ref: 'ExpirationInSeconds' })

export type ExpirationInSeconds = Static<typeof ExpirationInSecondsSchema>

export const RefreshTokenSchema = Type.String({ ref: 'RefreshToken' })

export type RefreshToken = Static<typeof RefreshTokenSchema>

export const IdTokenSchema = Type.String({ ref: 'IdToken' })

export type IdToken = Static<typeof IdTokenSchema>

export const CreateTokenResponseSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.Intersect([
        AccessTokenSchema,
        Type.Any({
          description:
            'An opaque token to access IAM Identity Center resources assigned to a user.',
        }),
      ]),
    ),
    tokenType: Type.Optional(
      Type.Intersect([
        TokenTypeSchema,
        Type.Any({
          description:
            'Used to notify the client that the returned token is an access token. The supported type is <code>BearerToken</code>.',
        }),
      ]),
    ),
    expiresIn: Type.Optional(
      Type.Intersect([
        ExpirationInSecondsSchema,
        Type.Any({
          description: 'Indicates the time in seconds when an access token will expire.',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({
          description:
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>A token that, if present, can be used to refresh a previously issued access token that might have expired.</p>',
        }),
      ]),
    ),
    idToken: Type.Optional(
      Type.Intersect([
        IdTokenSchema,
        Type.Any({
          description:
            '<p>Currently, <code>idToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The identifier of the user that associated with the access token, if present.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateTokenResponse' },
)

export type CreateTokenResponse = Static<typeof CreateTokenResponseSchema>

export const ScopeSchema = Type.String({ ref: 'Scope' })

export type Scope = Static<typeof ScopeSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InvalidClientExceptionSchema = Type.Any({ ref: 'InvalidClientException' })

export type InvalidClientException = Static<typeof InvalidClientExceptionSchema>

export const InvalidGrantExceptionSchema = Type.Any({ ref: 'InvalidGrantException' })

export type InvalidGrantException = Static<typeof InvalidGrantExceptionSchema>

export const UnauthorizedClientExceptionSchema = Type.Any({ ref: 'UnauthorizedClientException' })

export type UnauthorizedClientException = Static<typeof UnauthorizedClientExceptionSchema>

export const UnsupportedGrantTypeExceptionSchema = Type.Any({
  ref: 'UnsupportedGrantTypeException',
})

export type UnsupportedGrantTypeException = Static<typeof UnsupportedGrantTypeExceptionSchema>

export const InvalidScopeExceptionSchema = Type.Any({ ref: 'InvalidScopeException' })

export type InvalidScopeException = Static<typeof InvalidScopeExceptionSchema>

export const AuthorizationPendingExceptionSchema = Type.Any({
  ref: 'AuthorizationPendingException',
})

export type AuthorizationPendingException = Static<typeof AuthorizationPendingExceptionSchema>

export const SlowDownExceptionSchema = Type.Any({ ref: 'SlowDownException' })

export type SlowDownException = Static<typeof SlowDownExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ExpiredTokenExceptionSchema = Type.Any({ ref: 'ExpiredTokenException' })

export type ExpiredTokenException = Static<typeof ExpiredTokenExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ClientIdSchema = Type.String({ ref: 'ClientId' })

export type ClientId = Static<typeof ClientIdSchema>

export const ClientSecretSchema = Type.String({ ref: 'ClientSecret' })

export type ClientSecret = Static<typeof ClientSecretSchema>

export const LongTimeStampTypeSchema = Type.Integer({ ref: 'LongTimeStampType' })

export type LongTimeStampType = Static<typeof LongTimeStampTypeSchema>

export const URISchema = Type.String({ ref: 'URI' })

export type URI = Static<typeof URISchema>

export const RegisterClientResponseSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.Intersect([
        ClientIdSchema,
        Type.Any({
          description:
            'The unique identifier string for each client. This client uses this identifier to get authenticated by the service in subsequent calls.',
        }),
      ]),
    ),
    clientSecret: Type.Optional(
      Type.Intersect([
        ClientSecretSchema,
        Type.Any({
          description:
            'A secret string generated for the client. The client will use this string to get authenticated by the service in subsequent calls.',
        }),
      ]),
    ),
    clientIdIssuedAt: Type.Optional(
      Type.Intersect([
        LongTimeStampTypeSchema,
        Type.Any({
          description:
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> were issued.',
        }),
      ]),
    ),
    clientSecretExpiresAt: Type.Optional(
      Type.Intersect([
        LongTimeStampTypeSchema,
        Type.Any({
          description:
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> will become invalid.',
        }),
      ]),
    ),
    authorizationEndpoint: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The endpoint where the client can request authorization.' }),
      ]),
    ),
    tokenEndpoint: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({ description: 'The endpoint where the client can get an access token.' }),
      ]),
    ),
  },
  { ref: 'RegisterClientResponse' },
)

export type RegisterClientResponse = Static<typeof RegisterClientResponseSchema>

export const InvalidClientMetadataExceptionSchema = Type.Any({
  ref: 'InvalidClientMetadataException',
})

export type InvalidClientMetadataException = Static<typeof InvalidClientMetadataExceptionSchema>

export const DeviceCodeSchema = Type.String({ ref: 'DeviceCode' })

export type DeviceCode = Static<typeof DeviceCodeSchema>

export const UserCodeSchema = Type.String({ ref: 'UserCode' })

export type UserCode = Static<typeof UserCodeSchema>

export const IntervalInSecondsSchema = Type.Integer({ ref: 'IntervalInSeconds' })

export type IntervalInSeconds = Static<typeof IntervalInSecondsSchema>

export const StartDeviceAuthorizationResponseSchema = Type.Object(
  {
    deviceCode: Type.Optional(
      Type.Intersect([
        DeviceCodeSchema,
        Type.Any({
          description:
            'The short-lived code that is used by the device when polling for a session token.',
        }),
      ]),
    ),
    userCode: Type.Optional(
      Type.Intersect([
        UserCodeSchema,
        Type.Any({
          description:
            'A one-time user verification code. This is needed to authorize an in-use device.',
        }),
      ]),
    ),
    verificationUri: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({
          description:
            'The URI of the verification page that takes the <code>userCode</code> to authorize the device.',
        }),
      ]),
    ),
    verificationUriComplete: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({
          description:
            'An alternate URL that the client can use to automatically launch a browser. This process skips the manual step in which the user visits the verification page and enters their code.',
        }),
      ]),
    ),
    expiresIn: Type.Optional(
      Type.Intersect([
        ExpirationInSecondsSchema,
        Type.Any({
          description:
            'Indicates the number of seconds in which the verification code will become invalid.',
        }),
      ]),
    ),
    interval: Type.Optional(
      Type.Intersect([
        IntervalInSecondsSchema,
        Type.Any({
          description:
            'Indicates the number of seconds the client must wait between attempts when polling for a session.',
        }),
      ]),
    ),
  },
  { ref: 'StartDeviceAuthorizationResponse' },
)

export type StartDeviceAuthorizationResponse = Static<typeof StartDeviceAuthorizationResponseSchema>

export const AuthCodeSchema = Type.String({ ref: 'AuthCode' })

export type AuthCode = Static<typeof AuthCodeSchema>

export const ClientNameSchema = Type.String({ ref: 'ClientName' })

export type ClientName = Static<typeof ClientNameSchema>

export const ClientTypeSchema = Type.String({ ref: 'ClientType' })

export type ClientType = Static<typeof ClientTypeSchema>

export const GrantTypeSchema = Type.String({ ref: 'GrantType' })

export type GrantType = Static<typeof GrantTypeSchema>

export const ScopesSchema = Type.Array(ScopeSchema, { ref: 'Scopes' })

export type Scopes = Static<typeof ScopesSchema>

export const CreateTokenRequestSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({
        description:
          'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
    ]),
    grantType: Type.Intersect([
      GrantTypeSchema,
      Type.Any({
        description:
          '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
      }),
    ]),
    deviceCode: Type.Optional(
      Type.Intersect([
        DeviceCodeSchema,
        Type.Any({
          description:
            'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
        }),
      ]),
    ),
    code: Type.Optional(
      Type.Intersect([
        AuthCodeSchema,
        Type.Any({
          description:
            'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
        }),
      ]),
    ),
    refreshToken: Type.Optional(
      Type.Intersect([
        RefreshTokenSchema,
        Type.Any({
          description:
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
        }),
      ]),
    ),
    scope: Type.Optional(
      Type.Intersect([
        ScopesSchema,
        Type.Any({
          description:
            'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        }),
      ]),
    ),
    redirectUri: Type.Optional(
      Type.Intersect([
        URISchema,
        Type.Any({
          description:
            'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTokenRequest' },
)

export type CreateTokenRequest = Static<typeof CreateTokenRequestSchema>

export const RegisterClientRequestSchema = Type.Object(
  {
    clientName: Type.Intersect([
      ClientNameSchema,
      Type.Any({ description: 'The friendly name of the client.' }),
    ]),
    clientType: Type.Intersect([
      ClientTypeSchema,
      Type.Any({
        description:
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      }),
    ]),
    scopes: Type.Optional(
      Type.Intersect([
        ScopesSchema,
        Type.Any({
          description:
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterClientRequest' },
)

export type RegisterClientRequest = Static<typeof RegisterClientRequestSchema>

export const StartDeviceAuthorizationRequestSchema = Type.Object(
  {
    clientId: Type.Intersect([
      ClientIdSchema,
      Type.Any({
        description:
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
    ]),
    clientSecret: Type.Intersect([
      ClientSecretSchema,
      Type.Any({
        description:
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
    ]),
    startUrl: Type.Intersect([
      URISchema,
      Type.Any({
        description:
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
      }),
    ]),
  },
  { ref: 'StartDeviceAuthorizationRequest' },
)

export type StartDeviceAuthorizationRequest = Static<typeof StartDeviceAuthorizationRequestSchema>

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

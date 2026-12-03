import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenSchema = z.string()

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const TokenTypeSchema = z.string()

export type TokenType = z.infer<typeof TokenTypeSchema>

export const ExpirationInSecondsSchema = z.int()

export type ExpirationInSeconds = z.infer<typeof ExpirationInSecondsSchema>

export const RefreshTokenSchema = z.string()

export type RefreshToken = z.infer<typeof RefreshTokenSchema>

export const IdTokenSchema = z.string()

export type IdToken = z.infer<typeof IdTokenSchema>

export const CreateTokenResponseSchema = z.object({
  accessToken: z
    .intersection(
      AccessTokenSchema,
      z
        .any()
        .meta({
          description:
            'An opaque token to access IAM Identity Center resources assigned to a user.',
        }),
    )
    .exactOptional(),
  tokenType: z
    .intersection(
      TokenTypeSchema,
      z
        .any()
        .meta({
          description:
            'Used to notify the client that the returned token is an access token. The supported type is <code>BearerToken</code>.',
        }),
    )
    .exactOptional(),
  expiresIn: z
    .intersection(
      ExpirationInSecondsSchema,
      z
        .any()
        .meta({ description: 'Indicates the time in seconds when an access token will expire.' }),
    )
    .exactOptional(),
  refreshToken: z
    .intersection(
      RefreshTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>A token that, if present, can be used to refresh a previously issued access token that might have expired.</p>',
        }),
    )
    .exactOptional(),
  idToken: z
    .intersection(
      IdTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Currently, <code>idToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The identifier of the user that associated with the access token, if present.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateTokenResponse = z.infer<typeof CreateTokenResponseSchema>

export const ScopeSchema = z.string()

export type Scope = z.infer<typeof ScopeSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InvalidClientExceptionSchema = z.any()

export type InvalidClientException = z.infer<typeof InvalidClientExceptionSchema>

export const InvalidGrantExceptionSchema = z.any()

export type InvalidGrantException = z.infer<typeof InvalidGrantExceptionSchema>

export const UnauthorizedClientExceptionSchema = z.any()

export type UnauthorizedClientException = z.infer<typeof UnauthorizedClientExceptionSchema>

export const UnsupportedGrantTypeExceptionSchema = z.any()

export type UnsupportedGrantTypeException = z.infer<typeof UnsupportedGrantTypeExceptionSchema>

export const InvalidScopeExceptionSchema = z.any()

export type InvalidScopeException = z.infer<typeof InvalidScopeExceptionSchema>

export const AuthorizationPendingExceptionSchema = z.any()

export type AuthorizationPendingException = z.infer<typeof AuthorizationPendingExceptionSchema>

export const SlowDownExceptionSchema = z.any()

export type SlowDownException = z.infer<typeof SlowDownExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ExpiredTokenExceptionSchema = z.any()

export type ExpiredTokenException = z.infer<typeof ExpiredTokenExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ClientIdSchema = z.string()

export type ClientId = z.infer<typeof ClientIdSchema>

export const ClientSecretSchema = z.string()

export type ClientSecret = z.infer<typeof ClientSecretSchema>

export const LongTimeStampTypeSchema = z.int()

export type LongTimeStampType = z.infer<typeof LongTimeStampTypeSchema>

export const URISchema = z.string()

export type URI = z.infer<typeof URISchema>

export const RegisterClientResponseSchema = z.object({
  clientId: z
    .intersection(
      ClientIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier string for each client. This client uses this identifier to get authenticated by the service in subsequent calls.',
        }),
    )
    .exactOptional(),
  clientSecret: z
    .intersection(
      ClientSecretSchema,
      z
        .any()
        .meta({
          description:
            'A secret string generated for the client. The client will use this string to get authenticated by the service in subsequent calls.',
        }),
    )
    .exactOptional(),
  clientIdIssuedAt: z
    .intersection(
      LongTimeStampTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> were issued.',
        }),
    )
    .exactOptional(),
  clientSecretExpiresAt: z
    .intersection(
      LongTimeStampTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the time at which the <code>clientId</code> and <code>clientSecret</code> will become invalid.',
        }),
    )
    .exactOptional(),
  authorizationEndpoint: z
    .intersection(
      URISchema,
      z.any().meta({ description: 'The endpoint where the client can request authorization.' }),
    )
    .exactOptional(),
  tokenEndpoint: z
    .intersection(
      URISchema,
      z.any().meta({ description: 'The endpoint where the client can get an access token.' }),
    )
    .exactOptional(),
})

export type RegisterClientResponse = z.infer<typeof RegisterClientResponseSchema>

export const InvalidClientMetadataExceptionSchema = z.any()

export type InvalidClientMetadataException = z.infer<typeof InvalidClientMetadataExceptionSchema>

export const DeviceCodeSchema = z.string()

export type DeviceCode = z.infer<typeof DeviceCodeSchema>

export const UserCodeSchema = z.string()

export type UserCode = z.infer<typeof UserCodeSchema>

export const IntervalInSecondsSchema = z.int()

export type IntervalInSeconds = z.infer<typeof IntervalInSecondsSchema>

export const StartDeviceAuthorizationResponseSchema = z.object({
  deviceCode: z
    .intersection(
      DeviceCodeSchema,
      z
        .any()
        .meta({
          description:
            'The short-lived code that is used by the device when polling for a session token.',
        }),
    )
    .exactOptional(),
  userCode: z
    .intersection(
      UserCodeSchema,
      z
        .any()
        .meta({
          description:
            'A one-time user verification code. This is needed to authorize an in-use device.',
        }),
    )
    .exactOptional(),
  verificationUri: z
    .intersection(
      URISchema,
      z
        .any()
        .meta({
          description:
            'The URI of the verification page that takes the <code>userCode</code> to authorize the device.',
        }),
    )
    .exactOptional(),
  verificationUriComplete: z
    .intersection(
      URISchema,
      z
        .any()
        .meta({
          description:
            'An alternate URL that the client can use to automatically launch a browser. This process skips the manual step in which the user visits the verification page and enters their code.',
        }),
    )
    .exactOptional(),
  expiresIn: z
    .intersection(
      ExpirationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the number of seconds in which the verification code will become invalid.',
        }),
    )
    .exactOptional(),
  interval: z
    .intersection(
      IntervalInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'Indicates the number of seconds the client must wait between attempts when polling for a session.',
        }),
    )
    .exactOptional(),
})

export type StartDeviceAuthorizationResponse = z.infer<
  typeof StartDeviceAuthorizationResponseSchema
>

export const AuthCodeSchema = z.string()

export type AuthCode = z.infer<typeof AuthCodeSchema>

export const ClientNameSchema = z.string()

export type ClientName = z.infer<typeof ClientNameSchema>

export const ClientTypeSchema = z.string()

export type ClientType = z.infer<typeof ClientTypeSchema>

export const GrantTypeSchema = z.string()

export type GrantType = z.infer<typeof GrantTypeSchema>

export const ScopesSchema = z.array(ScopeSchema)

export type Scopes = z.infer<typeof ScopesSchema>

export const CreateTokenRequestSchema = z.object({
  clientId: z.intersection(
    ClientIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
  ),
  clientSecret: z.intersection(
    ClientSecretSchema,
    z
      .any()
      .meta({
        description:
          'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
  ),
  grantType: z.intersection(
    GrantTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
      }),
  ),
  deviceCode: z
    .intersection(
      DeviceCodeSchema,
      z
        .any()
        .meta({
          description:
            'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
        }),
    )
    .exactOptional(),
  code: z
    .intersection(
      AuthCodeSchema,
      z
        .any()
        .meta({
          description:
            'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
        }),
    )
    .exactOptional(),
  refreshToken: z
    .intersection(
      RefreshTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
        }),
    )
    .exactOptional(),
  scope: z
    .intersection(
      ScopesSchema,
      z
        .any()
        .meta({
          description:
            'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        }),
    )
    .exactOptional(),
  redirectUri: z
    .intersection(
      URISchema,
      z
        .any()
        .meta({
          description:
            'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
        }),
    )
    .exactOptional(),
})

export type CreateTokenRequest = z.infer<typeof CreateTokenRequestSchema>

export const RegisterClientRequestSchema = z.object({
  clientName: z.intersection(
    ClientNameSchema,
    z.any().meta({ description: 'The friendly name of the client.' }),
  ),
  clientType: z.intersection(
    ClientTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      }),
  ),
  scopes: z
    .intersection(
      ScopesSchema,
      z
        .any()
        .meta({
          description:
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        }),
    )
    .exactOptional(),
})

export type RegisterClientRequest = z.infer<typeof RegisterClientRequestSchema>

export const StartDeviceAuthorizationRequestSchema = z.object({
  clientId: z.intersection(
    ClientIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
  ),
  clientSecret: z.intersection(
    ClientSecretSchema,
    z
      .any()
      .meta({
        description:
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
  ),
  startUrl: z.intersection(
    URISchema,
    z
      .any()
      .meta({
        description:
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
      }),
  ),
})

export type StartDeviceAuthorizationRequest = z.infer<typeof StartDeviceAuthorizationRequestSchema>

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

export const postTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientId: z
      .string()
      .meta({
        description:
          'The unique identifier string for each client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
    clientSecret: z
      .string()
      .meta({
        description:
          'A secret string generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API.',
      }),
    grantType: z
      .string()
      .meta({
        description:
          '<p>Supports grant types for the authorization code, refresh token, and device code request. For device code requests, specify the following value:</p> <p> <code>urn:ietf:params:oauth:grant-type:<i>device_code</i> </code> </p> <p>For information about how to obtain the device code, see the <a>StartDeviceAuthorization</a> topic.</p>',
      }),
    deviceCode: z
      .string()
      .meta({
        description:
          'Used only when calling this API for the device code grant type. This short-term code is used to identify this authentication attempt. This should come from an in-memory reference to the result of the <a>StartDeviceAuthorization</a> API.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The authorization code received from the authorization service. This parameter is required to perform an authorization grant request to get access to a token.',
      })
      .exactOptional(),
    refreshToken: z
      .string()
      .meta({
        description:
          '<p>Currently, <code>refreshToken</code> is not yet implemented and is not supported. For more information about the features and limitations of the current IAM Identity Center OIDC implementation, see <i>Considerations for Using this Guide</i> in the <a href="https://docs.aws.amazon.com/singlesignon/latest/OIDCAPIReference/Welcome.html">IAM Identity Center OIDC API Reference</a>.</p> <p>The token used to obtain an access token in the event that the access token is invalid or expired.</p>',
      })
      .exactOptional(),
    scope: z
      .array(ScopeSchema)
      .meta({
        description:
          'The list of scopes that is defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
      })
      .exactOptional(),
    redirectUri: z
      .string()
      .meta({
        description:
          'The location of the application that will receive the authorization code. Users authorize the service to send the request to this location.',
      })
      .exactOptional(),
  }),
  response: CreateTokenResponseSchema,
})

export const postClientRegisterHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientName: z.string().meta({ description: 'The friendly name of the client.' }),
    clientType: z
      .string()
      .meta({
        description:
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
      }),
    scopes: z
      .array(ScopeSchema)
      .meta({
        description:
          'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
      })
      .exactOptional(),
  }),
  response: RegisterClientResponseSchema,
})

export const postDeviceAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientId: z
      .string()
      .meta({
        description:
          'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
    clientSecret: z
      .string()
      .meta({
        description:
          'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
      }),
    startUrl: z
      .string()
      .meta({
        description:
          'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
      }),
  }),
  response: StartDeviceAuthorizationResponseSchema,
})

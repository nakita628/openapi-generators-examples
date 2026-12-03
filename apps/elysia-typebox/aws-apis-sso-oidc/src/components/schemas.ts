import { t } from 'elysia'

export const AccessTokenSchema = t.String()

export const TokenTypeSchema = t.String()

export const ExpirationInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const RefreshTokenSchema = t.String()

export const IdTokenSchema = t.String()

export const CreateTokenResponseSchema = t.Object({
  accessToken: t.Optional(t.Intersect([AccessTokenSchema, t.Unknown()])),
  tokenType: t.Optional(t.Intersect([TokenTypeSchema, t.Unknown()])),
  expiresIn: t.Optional(t.Intersect([ExpirationInSecondsSchema, t.Unknown()])),
  refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
  idToken: t.Optional(t.Intersect([IdTokenSchema, t.Unknown()])),
})

export const ScopeSchema = t.String()

export const InvalidRequestExceptionSchema = t.Unknown()

export const InvalidClientExceptionSchema = t.Unknown()

export const InvalidGrantExceptionSchema = t.Unknown()

export const UnauthorizedClientExceptionSchema = t.Unknown()

export const UnsupportedGrantTypeExceptionSchema = t.Unknown()

export const InvalidScopeExceptionSchema = t.Unknown()

export const AuthorizationPendingExceptionSchema = t.Unknown()

export const SlowDownExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ExpiredTokenExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ClientIdSchema = t.String()

export const ClientSecretSchema = t.String()

export const LongTimeStampTypeSchema = t.Integer({ maximum: 9007199254740991 })

export const URISchema = t.String()

export const RegisterClientResponseSchema = t.Object({
  clientId: t.Optional(t.Intersect([ClientIdSchema, t.Unknown()])),
  clientSecret: t.Optional(t.Intersect([ClientSecretSchema, t.Unknown()])),
  clientIdIssuedAt: t.Optional(t.Intersect([LongTimeStampTypeSchema, t.Unknown()])),
  clientSecretExpiresAt: t.Optional(t.Intersect([LongTimeStampTypeSchema, t.Unknown()])),
  authorizationEndpoint: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  tokenEndpoint: t.Optional(t.Intersect([URISchema, t.Unknown()])),
})

export const InvalidClientMetadataExceptionSchema = t.Unknown()

export const DeviceCodeSchema = t.String()

export const UserCodeSchema = t.String()

export const IntervalInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const StartDeviceAuthorizationResponseSchema = t.Object({
  deviceCode: t.Optional(t.Intersect([DeviceCodeSchema, t.Unknown()])),
  userCode: t.Optional(t.Intersect([UserCodeSchema, t.Unknown()])),
  verificationUri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  verificationUriComplete: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  expiresIn: t.Optional(t.Intersect([ExpirationInSecondsSchema, t.Unknown()])),
  interval: t.Optional(t.Intersect([IntervalInSecondsSchema, t.Unknown()])),
})

export const AuthCodeSchema = t.String()

export const ClientNameSchema = t.String()

export const ClientTypeSchema = t.String()

export const GrantTypeSchema = t.String()

export const ScopesSchema = t.Array(ScopeSchema)

export const CreateTokenRequestSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    grantType: t.Intersect([GrantTypeSchema, t.Unknown()]),
    deviceCode: t.Optional(t.Intersect([DeviceCodeSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([AuthCodeSchema, t.Unknown()])),
    refreshToken: t.Optional(t.Intersect([RefreshTokenSchema, t.Unknown()])),
    scope: t.Optional(t.Intersect([ScopesSchema, t.Unknown()])),
    redirectUri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  },
  { title: 'CreateTokenRequest' },
)

export const RegisterClientRequestSchema = t.Object(
  {
    clientName: t.Intersect([ClientNameSchema, t.Unknown()]),
    clientType: t.Intersect([ClientTypeSchema, t.Unknown()]),
    scopes: t.Optional(t.Intersect([ScopesSchema, t.Unknown()])),
  },
  { title: 'RegisterClientRequest' },
)

export const StartDeviceAuthorizationRequestSchema = t.Object(
  {
    clientId: t.Intersect([ClientIdSchema, t.Unknown()]),
    clientSecret: t.Intersect([ClientSecretSchema, t.Unknown()]),
    startUrl: t.Intersect([URISchema, t.Unknown()]),
  },
  { title: 'StartDeviceAuthorizationRequest' },
)

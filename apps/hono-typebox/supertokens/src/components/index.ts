import { Type, Codec, type Static } from 'typebox'

export const UserIdSchema = Type.String({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] })

export type UserId = Static<typeof UserIdSchema>

export const TenantIdSchema = Type.String({ examples: ['customer1'] })

export type TenantId = Static<typeof TenantIdSchema>

export const TimeJoinedSchema = Type.Number({ examples: [1623918032231] })

export type TimeJoined = Static<typeof TimeJoinedSchema>

export const EmailSchema = Type.String({ examples: ['johndoe@gmail.com'] })

export type Email = Static<typeof EmailSchema>

export const PhoneNumberSchema = Type.String({ examples: ['+14155552671'] })

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = Type.String({ examples: ['google'] })

export type ThirdPartyId = Static<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = Type.String({ examples: [106347997792363870000] })

export type ThirdPartyUserId = Static<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = Type.Union([
  Type.Literal('emailpassword'),
  Type.Literal('passwordless'),
  Type.Literal('thirdparty'),
])

export type RecipeId = Static<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = Type.Object({
  id: Type.Optional(UserIdSchema),
  isPrimaryUser: Type.Optional(Type.Boolean({ examples: [true] })),
  tenantIds: Type.Optional(Type.Array(TenantIdSchema)),
  timeJoined: Type.Optional(TimeJoinedSchema),
  emails: Type.Optional(Type.Array(EmailSchema)),
  phoneNumbers: Type.Optional(Type.Array(PhoneNumberSchema)),
  thirdParty: Type.Optional(
    Type.Array(
      Type.Object({
        id: Type.Optional(ThirdPartyIdSchema),
        userId: Type.Optional(ThirdPartyUserIdSchema),
      }),
    ),
  ),
  loginMethods: Type.Optional(
    Type.Array(
      Type.Object({
        tenantIds: Type.Optional(Type.Array(TenantIdSchema)),
        recipeUserId: Type.Optional(UserIdSchema),
        verified: Type.Optional(Type.Boolean({ examples: [true] })),
        timeJoined: Type.Optional(TimeJoinedSchema),
        recipeId: Type.Optional(RecipeIdSchema),
        email: Type.Optional(EmailSchema),
        phoneNumber: Type.Optional(PhoneNumberSchema),
        thirdParty: Type.Optional(
          Type.Object({
            id: Type.Optional(ThirdPartyIdSchema),
            userId: Type.Optional(ThirdPartyUserIdSchema),
          }),
        ),
      }),
    ),
  ),
})

export type AuthRecipeUser = Static<typeof AuthRecipeUserSchema>

export const TokenSchema = Type.String({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })

export type Token = Static<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = Type.Object({
  userId: Type.Optional(UserIdSchema),
  email: Type.Optional(EmailSchema),
})

export type EmailVerificationVerifyTokenRequest = Static<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = Type.Boolean({ examples: [true] })

export type IsVerified = Static<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = Type.Object({
  id: Type.Optional(EmailSchema),
  isVerified: Type.Optional(IsVerifiedSchema),
})

export type ThirdPartyEmail = Static<typeof ThirdPartyEmailSchema>

export const PasswordSchema = Type.String({ examples: ['password123'] })

export type Password = Static<typeof PasswordSchema>

export const RoleSchema = Type.String({ examples: ['admin'] })

export type Role = Static<typeof RoleSchema>

export const PaginationTokenSchema = Type.String({
  examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='],
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const CodeIdSchema = Type.String({
  description: 'Uniquely identifies a code',
  examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
})

export type CodeId = Static<typeof CodeIdSchema>

export const DeviceIdSchema = Type.String({
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
  examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
})

export type DeviceId = Static<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = Type.String({
  description: 'A random identifier that can be used to identify the login attempt/device.',
  examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
})

export type PreAuthSessionId = Static<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = Type.String({
  description: 'This can be used to authenticate the user when paired with the deviceId',
  examples: [456123],
})

export type UserInputCode = Static<typeof UserInputCodeSchema>

export const LinkCodeSchema = Type.String({
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
  examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
})

export type LinkCode = Static<typeof LinkCodeSchema>

export const CodeLifetimeSchema = Type.Number({
  description: 'The maximum lifetime of the code in milliseconds',
  examples: [900000],
})

export type CodeLifetime = Static<typeof CodeLifetimeSchema>

export const StatusOKSchema = Type.Literal('OK')

export type StatusOK = Static<typeof StatusOKSchema>

export const OauthClientSchema = Type.Object({
  clientId: Type.Optional(Type.String({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })),
  clientName: Type.Optional(Type.String({ examples: ['Hello'] })),
  clientSecret: Type.Optional(Type.String({ examples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] })),
  redirectUris: Type.Optional(
    Type.Array(Type.String(), { examples: [['http://localhost:3000/auth/callback/ory']] }),
  ),
  grantTypes: Type.Optional(
    Type.Array(Type.String(), { examples: [['authorization_code', 'refresh_token']] }),
  ),
  responseTypes: Type.Optional(Type.Array(Type.String(), { examples: [['code', 'id_token']] })),
  scope: Type.Optional(Type.String({ examples: ['offline_access openid email'] })),
  audience: Type.Optional(Type.Array(Type.String(), { examples: [[]] })),
  policyUri: Type.Optional(Type.String({ examples: [''] })),
  allowedCorsOrigins: Type.Optional(Type.Array(Type.String(), { examples: [[]] })),
  tosUri: Type.Optional(Type.String({ examples: [''] })),
  clientUri: Type.Optional(Type.String({ examples: [''] })),
  logoUri: Type.Optional(Type.String({ examples: [''] })),
  tokenEndpointAuthMethod: Type.Optional(Type.String({ examples: ['client_secret_post'] })),
  createdAt: Type.Optional(
    Type.String({ format: 'date-time', examples: ['2025-02-24T08:14:40Z'] }),
  ),
  updatedAt: Type.Optional(
    Type.String({ format: 'date-time', examples: ['2025-02-24T08:14:40.362463Z'] }),
  ),
  postLogoutRedirectUris: Type.Optional(
    Type.Array(Type.String(), { examples: [['http://localhost:3000']] }),
  ),
  metadata: Type.Optional(Type.Any({ examples: [{}] })),
  authorizationCodeGrantAccessTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  authorizationCodeGrantIdTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  authorizationCodeGrantRefreshTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  clientCredentialsGrantAccessTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  implicitGrantAccessTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  implicitGrantIdTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  refreshTokenGrantIdTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  refreshTokenGrantAccessTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  refreshTokenGrantRefreshTokenLifespan: Type.Optional(
    Type.Union([Type.String({ examples: ['1h0m0s'] }), Type.Null()]),
  ),
  enableRefreshTokenRotation: Type.Optional(Type.Boolean({ examples: [false] })),
})

export type OauthClient = Static<typeof OauthClientSchema>

export const UserMetadataSchema = Type.Object(
  {},
  {
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  },
)

export type UserMetadata = Static<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = Type.Object(
  {},
  {
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ notifications: { sms: true }, todos: null }],
  },
)

export type UserMetadataUpdate = Static<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = Type.Object(
  {},
  {
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  },
)

export type UserDataInJWT = Static<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = Type.Object(
  {},
  {
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  },
)

export type UserDataInDatabase = Static<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = Type.Boolean({ examples: [false] })

export type EnableAntiCsrf = Static<typeof EnableAntiCsrfSchema>

export const HandleSchema = Type.String({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] })

export type Handle = Static<typeof HandleSchema>

export const MessageSchema = Type.String({ examples: ['Error Message'] })

export type Message = Static<typeof MessageSchema>

export const SessionSchema = Type.Object({
  handle: Type.Optional(HandleSchema),
  userId: Type.Optional(UserIdSchema),
  userDataInJWT: Type.Optional(UserDataInJWTSchema),
  tenantId: Type.Optional(TenantIdSchema),
  recipeUserId: Type.Optional(UserIdSchema),
})

export type Session = Static<typeof SessionSchema>

export const ExpirySchema = Type.Number({ examples: [1637262633029] })

export type Expiry = Static<typeof ExpirySchema>

export const TimeCreatedSchema = Type.Number({ examples: [1637262633029] })

export type TimeCreated = Static<typeof TimeCreatedSchema>

export const CookieInfoSchema = Type.Object({
  token: Type.Optional(TokenSchema),
  expiry: Type.Optional(ExpirySchema),
  createdTime: Type.Optional(TimeCreatedSchema),
})

export type CookieInfo = Static<typeof CookieInfoSchema>

export const SessionHandlesSchema = Type.Array(HandleSchema)

export type SessionHandles = Static<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = Type.Object(
  {},
  {
    description: 'The payload of the JWT, should be a JSON object.',
    examples: [{ 'custom-claim': '' }],
  },
)

export type CreateJWTPayload = Static<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = Type.Literal('RS256', {
  description: 'The algorithm to use when creating the JWT.',
})

export type CreateJWTAlgorithm = Static<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = Type.String({
  description: 'This is used as the value for the issuer claim in the JWT payload.',
  examples: ['https://api.test.com/'],
})

export type JwksDomain = Static<typeof JwksDomainSchema>

export const JwtValiditySchema = Type.Number({
  description: 'Duration in seconds, used to calculate JWT expiry',
  examples: [86400],
})

export type JwtValidity = Static<typeof JwtValiditySchema>

export const JwkSchema = Type.Object(
  {
    alg: Type.Optional(CreateJWTAlgorithmSchema),
    kty: Type.Optional(Type.String({ examples: ['RSA'] })),
    use: Type.Optional(Type.String({ examples: ['sig'] })),
    kid: Type.Optional(Type.String({ description: 'Unique identifier for the JWK' })),
    x5c: Type.Optional(Type.Array(Type.String(), { description: 'X.509 Certificate Chain' })),
  },
  { description: 'A JWK that can be used to verify a JWT' },
)

export type Jwk = Static<typeof JwkSchema>

export const UnauthorisedResponseSchema = Type.Literal('UNAUTHORISED')

export type UnauthorisedResponse = Static<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = Type.Object({
  status: Type.Optional(UnauthorisedResponseSchema),
  message: Type.Optional(MessageSchema),
})

export type UnauthorisedMessageResponse = Static<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = Type.Literal('Hello')

export type HelloResponse = Static<typeof HelloResponseSchema>

export const StatusOKResponseSchema = Type.Object({ status: Type.Optional(Type.Literal('OK')) })

export type StatusOKResponse = Static<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = Type.Object({
  status: Type.Optional(Type.Literal('WRONG_CREDENTIALS_ERROR')),
})

export type WrongCredentialsResponse = Static<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = Type.Object({
  status: Type.Optional(Type.Literal('UNKNOWN_USER_ID_ERROR')),
})

export type UnknownUserIdResponse = Static<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = Type.Object({
  status: Type.Optional(Type.Literal('UNKNOWN_ROLE_ERROR')),
})

export type UnknownRoleResponse = Static<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = Type.Literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponse = Static<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = Type.Literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponse = Static<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = Type.Literal('Internal Error')

export type InternalError = Static<typeof InternalErrorSchema>

export const NotFoundSchema = Type.Literal('Not Found')

export type NotFound = Static<typeof NotFoundSchema>

export const MethodNotSupportedSchema = Type.Literal('Method not supported')

export type MethodNotSupported = Static<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = Type.String()

export type InvalidJSON = Static<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = Type.Literal('Invalid API key')

export type RequestUnauthorised = Static<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = Type.Literal('License Error')

export type LicenseError = Static<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = Type.Object({
  thirdPartyId: Type.String(),
  name: Type.Optional(Type.String()),
  clients: Type.Optional(
    Type.Array(
      Type.Object({
        clientType: Type.Optional(Type.String()),
        clientId: Type.Optional(Type.String()),
        clientSecret: Type.Optional(Type.String()),
        scope: Type.Optional(Type.Array(Type.String())),
        forcePKCE: Type.Optional(Type.Boolean()),
        additionalConfig: Type.Optional(Type.Object({})),
      }),
    ),
  ),
  authorizationEndpoint: Type.Optional(Type.String()),
  authorizationEndpointQueryParams: Type.Optional(Type.Object({})),
  tokenEndpoint: Type.Optional(Type.String()),
  tokenEndpointBodyParams: Type.Optional(Type.Object({})),
  userInfoEndpoint: Type.Optional(Type.String()),
  userInfoEndpointQueryParams: Type.Optional(Type.Object({})),
  userInfoEndpointHeaders: Type.Optional(Type.Object({})),
  jwksURI: Type.Optional(Type.String()),
  oidcDiscoveryEndpoint: Type.Optional(Type.String()),
  requireEmail: Type.Optional(Type.Boolean({ default: true })),
  userInfoMap: Type.Optional(
    Type.Object({
      fromIdTokenPayload: Type.Optional(
        Type.Object({
          userId: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          emailVerified: Type.Optional(Type.String()),
        }),
      ),
      fromUserInfoAPI: Type.Optional(
        Type.Object({
          userId: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          emailVerified: Type.Optional(Type.String()),
        }),
      ),
    }),
  ),
})

export type ThirdPartyProviderConfig = Static<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = Type.Array(Type.String({ examples: ['emailpassword'] }))

export type FirstFactors = Static<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = Type.Array(Type.String({ examples: ['otp-phone'] }))

export type RequiredSecondaryFactors = Static<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = Type.Object({
  emailPasswordEnabled: Type.Optional(Type.Boolean()),
  thirdPartyEnabled: Type.Optional(Type.Boolean()),
  passwordlessEnabled: Type.Optional(Type.Boolean()),
  firstFactors: Type.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: Type.Optional(Type.Object({})),
})

export type TenantInput = Static<typeof TenantInputSchema>

export const TenantInputV2Schema = Type.Object({
  firstFactors: Type.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: Type.Optional(Type.Object({})),
})

export type TenantInputV2 = Static<typeof TenantInputV2Schema>

export const TenantConfigSchema = Type.Object({
  tenantId: TenantIdSchema,
  emailPassword: Type.Object({ enabled: Type.Boolean() }),
  thirdParty: Type.Object({
    enabled: Type.Boolean(),
    providers: Type.Optional(Type.Array(ThirdPartyProviderConfigSchema)),
  }),
  passwordless: Type.Object({ enabled: Type.Boolean() }),
  firstFactors: Type.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: Type.Object({}),
})

export type TenantConfig = Static<typeof TenantConfigSchema>

export const TenantConfigV2Schema = Type.Object({
  tenantId: TenantIdSchema,
  thirdParty: Type.Object({ providers: Type.Optional(Type.Array(ThirdPartyProviderConfigSchema)) }),
  firstFactors: Type.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: Type.Object({}),
})

export type TenantConfigV2 = Static<typeof TenantConfigV2Schema>

export const OauthErrorSchema = Type.Object({
  status: Type.Literal('OAUTH_ERROR'),
  error: Type.String(),
  errorDescription: Type.String(),
  statusCode: Type.Integer(),
})

export type OauthError = Static<typeof OauthErrorSchema>

export const RidParamsSchema = Type.String()
export const ApiKeyParamsSchema = Type.String()
export const ThirdPartyRidParamsSchema = Type.String()
export const PasswordlessRidParamsSchema = Type.String()
export const EmailVerificationRidParamsSchema = Type.String()
export const MultitenancyRidParamsSchema = Type.String()
export const OauthRidParamsSchema = Type.String()
export const UserMetadataRidParamsSchema = Type.String()
export const UserRolesRidParamsSchema = Type.String()
export const SessionRidParamsSchema = Type.String()
export const JwtRIDParamsSchema = Type.String()
export const UserIdMappingRidParamsSchema = Type.String()
export const DashboardRidParamsSchema = Type.String()
export const TotpRidParamsSchema = Type.String()
export const AccountLinkingRidParamsSchema = Type.String()
export const CdiVersionParamsSchema = Type.String()
export const PaginationTokenParamsSchema = Type.String()
export const LimitParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
    (value) => Number.isFinite(Number(value)),
    () => 'must be a finite number',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const TimeJoinedOrderParamsSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])
export const EmailParamsSchema = Type.String({ examples: ['johndoe@gmail.com'] })
export const UserIdParamsSchema = Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
export const UserIdRequiredParamsSchema = Type.String({
  examples: ['fa7a0841-b533-4478-9253-0fde890c576'],
})
export const RoleRequiredParamsSchema = Type.String({ examples: ['admin'] })
export const PermissionRequiredParamsSchema = Type.String({ examples: ['permission'] })
export const IncludeRecipeIdsParamsSchema = Type.String({ examples: ['val1,val2,val3..'] })

export const _400Response = {
  description: 'error code 400',
  content: { 'text/plain': { schema: InvalidJSONSchema } },
}
export const _401Response = {
  description: 'error code 401',
  content: { 'text/plain': { schema: RequestUnauthorisedSchema } },
}
export const _402Response = {
  description: 'error code 402',
  content: { 'text/plain': { schema: LicenseErrorSchema } },
}
export const _404Response = {
  description: 'error code 404',
  content: { 'text/plain': { schema: NotFoundSchema } },
}
export const _405Response = {
  description: 'error code 405',
  content: { 'text/plain': { schema: MethodNotSupportedSchema } },
}
export const _500Response = {
  description: 'error code 500',
  content: { 'text/plain': { schema: InternalErrorSchema } },
}
export const HelloResponse = {
  description: 'return a simple hello message',
  content: { 'application/json': { schema: HelloResponseSchema } },
}

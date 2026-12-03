import { t } from 'elysia'

export const UserIdSchema = t.String({ example: 'fa7a0841-b533-4478-95533-0fde890c3483' })

export const TenantIdSchema = t.String({ example: 'customer1' })

export const TimeJoinedSchema = t.Number({ example: 1623918032231 })

export const EmailSchema = t.String({ example: 'johndoe@gmail.com' })

export const PhoneNumberSchema = t.String({ example: '+14155552671' })

export const ThirdPartyIdSchema = t.String({ example: 'google' })

export const ThirdPartyUserIdSchema = t.String({ example: 106347997792363870000 })

export const RecipeIdSchema = t.UnionEnum(['emailpassword', 'passwordless', 'thirdparty'], {
  default: undefined,
})

export const AuthRecipeUserSchema = t.Object({
  id: t.Optional(UserIdSchema),
  isPrimaryUser: t.Optional(t.Boolean({ example: true })),
  tenantIds: t.Optional(t.Array(TenantIdSchema)),
  timeJoined: t.Optional(TimeJoinedSchema),
  emails: t.Optional(t.Array(EmailSchema)),
  phoneNumbers: t.Optional(t.Array(PhoneNumberSchema)),
  thirdParty: t.Optional(
    t.Array(
      t.Object({ id: t.Optional(ThirdPartyIdSchema), userId: t.Optional(ThirdPartyUserIdSchema) }),
    ),
  ),
  loginMethods: t.Optional(
    t.Array(
      t.Object({
        tenantIds: t.Optional(t.Array(TenantIdSchema)),
        recipeUserId: t.Optional(UserIdSchema),
        verified: t.Optional(t.Boolean({ example: true })),
        timeJoined: t.Optional(TimeJoinedSchema),
        recipeId: t.Optional(RecipeIdSchema),
        email: t.Optional(EmailSchema),
        phoneNumber: t.Optional(PhoneNumberSchema),
        thirdParty: t.Optional(
          t.Object({
            id: t.Optional(ThirdPartyIdSchema),
            userId: t.Optional(ThirdPartyUserIdSchema),
          }),
        ),
      }),
    ),
  ),
})

export const TokenSchema = t.String({ example: 'ZTRiOTBjNz...jI5MTZlODkxw' })

export const EmailVerificationVerifyTokenRequestSchema = t.Object({
  userId: t.Optional(UserIdSchema),
  email: t.Optional(EmailSchema),
})

export const IsVerifiedSchema = t.Boolean({ example: true })

export const ThirdPartyEmailSchema = t.Object({
  id: t.Optional(EmailSchema),
  isVerified: t.Optional(IsVerifiedSchema),
})

export const PasswordSchema = t.String({ example: 'password123' })

export const RoleSchema = t.String({ example: 'admin' })

export const PaginationTokenSchema = t.String({ example: 'ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE=' })

export const CodeIdSchema = t.String({
  example: 'QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I=',
  description: 'Uniquely identifies a code',
})

export const DeviceIdSchema = t.String({
  example: 'TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk=',
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
})

export const PreAuthSessionIdSchema = t.String({
  example: 'kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs=',
  description: 'A random identifier that can be used to identify the login attempt/device.',
})

export const UserInputCodeSchema = t.String({
  example: 456123,
  description: 'This can be used to authenticate the user when paired with the deviceId',
})

export const LinkCodeSchema = t.String({
  example: 'b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8',
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
})

export const CodeLifetimeSchema = t.Number({
  example: 900000,
  description: 'The maximum lifetime of the code in milliseconds',
})

export const StatusOKSchema = t.Literal('OK')

export const OauthClientSchema = t.Object({
  clientId: t.Optional(t.String({ example: 'stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb' })),
  clientName: t.Optional(t.String({ example: 'Hello' })),
  clientSecret: t.Optional(t.String({ example: 'T98n1YIMWqr4wOM.~bV4HOPFmO' })),
  redirectUris: t.Optional(
    t.Array(t.String(), { example: ['http://localhost:3000/auth/callback/ory'] }),
  ),
  grantTypes: t.Optional(t.Array(t.String(), { example: ['authorization_code', 'refresh_token'] })),
  responseTypes: t.Optional(t.Array(t.String(), { example: ['code', 'id_token'] })),
  scope: t.Optional(t.String({ example: 'offline_access openid email' })),
  audience: t.Optional(t.Array(t.String(), { example: [] })),
  policyUri: t.Optional(t.String({ example: '' })),
  allowedCorsOrigins: t.Optional(t.Array(t.String(), { example: [] })),
  tosUri: t.Optional(t.String({ example: '' })),
  clientUri: t.Optional(t.String({ example: '' })),
  logoUri: t.Optional(t.String({ example: '' })),
  tokenEndpointAuthMethod: t.Optional(t.String({ example: 'client_secret_post' })),
  createdAt: t.Optional(t.Date({ example: '2025-02-24T08:14:40Z' })),
  updatedAt: t.Optional(t.Date({ example: '2025-02-24T08:14:40.362463Z' })),
  postLogoutRedirectUris: t.Optional(t.Array(t.String(), { example: ['http://localhost:3000'] })),
  metadata: t.Optional(t.Object({}, { example: {} })),
  authorizationCodeGrantAccessTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  authorizationCodeGrantIdTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  authorizationCodeGrantRefreshTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  clientCredentialsGrantAccessTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  implicitGrantAccessTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  implicitGrantIdTokenLifespan: t.Optional(t.Union([t.String({ example: '1h0m0s' }), t.Null()])),
  refreshTokenGrantIdTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  refreshTokenGrantAccessTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  refreshTokenGrantRefreshTokenLifespan: t.Optional(
    t.Union([t.String({ example: '1h0m0s' }), t.Null()]),
  ),
  enableRefreshTokenRotation: t.Optional(t.Boolean({ example: false })),
})

export const UserMetadataSchema = t.Object(
  {},
  {
    example: { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    description: 'should be a JSON object (not a JSON literal nor an array)',
  },
)

export const UserMetadataUpdateSchema = t.Object(
  {},
  {
    example: { notifications: { sms: true }, todos: null },
    description: 'should be a JSON object (not a JSON literal nor an array)',
  },
)

export const UserDataInJWTSchema = t.Object(
  {},
  {
    example: { test: 123 },
    description: 'should be a JSON object (not a JSON literal nor an array)',
  },
)

export const UserDataInDatabaseSchema = t.Object(
  {},
  {
    example: { test: 123 },
    description: 'should be a JSON object (not a JSON literal nor an array)',
  },
)

export const EnableAntiCsrfSchema = t.Boolean({ example: false })

export const HandleSchema = t.String({ example: '68en6gd6-865b-4af6-ba00-96e5c153257d' })

export const MessageSchema = t.String({ example: 'Error Message' })

export const SessionSchema = t.Object({
  handle: t.Optional(HandleSchema),
  userId: t.Optional(UserIdSchema),
  userDataInJWT: t.Optional(UserDataInJWTSchema),
  tenantId: t.Optional(TenantIdSchema),
  recipeUserId: t.Optional(UserIdSchema),
})

export const ExpirySchema = t.Number({ example: 1637262633029 })

export const TimeCreatedSchema = t.Number({ example: 1637262633029 })

export const CookieInfoSchema = t.Object({
  token: t.Optional(TokenSchema),
  expiry: t.Optional(ExpirySchema),
  createdTime: t.Optional(TimeCreatedSchema),
})

export const SessionHandlesSchema = t.Array(HandleSchema)

export const CreateJWTPayloadSchema = t.Object(
  {},
  {
    example: { 'custom-claim': '' },
    description: 'The payload of the JWT, should be a JSON object.',
  },
)

export const CreateJWTAlgorithmSchema = t.Literal('RS256', {
  description: 'The algorithm to use when creating the JWT.',
})

export const JwksDomainSchema = t.String({
  example: 'https://api.test.com/',
  description: 'This is used as the value for the issuer claim in the JWT payload.',
})

export const JwtValiditySchema = t.Number({
  example: 86400,
  description: 'Duration in seconds, used to calculate JWT expiry',
})

export const JwkSchema = t.Object(
  {
    alg: t.Optional(CreateJWTAlgorithmSchema),
    kty: t.Optional(t.String({ example: 'RSA' })),
    use: t.Optional(t.String({ example: 'sig' })),
    kid: t.Optional(t.String({ description: 'Unique identifier for the JWK' })),
    x5c: t.Optional(t.Array(t.String(), { description: 'X.509 Certificate Chain' })),
  },
  { description: 'A JWK that can be used to verify a JWT' },
)

export const UnauthorisedResponseSchema = t.Literal('UNAUTHORISED')

export const UnauthorisedMessageResponseSchema = t.Object({
  status: t.Optional(UnauthorisedResponseSchema),
  message: t.Optional(MessageSchema),
})

export const HelloResponseSchema = t.Literal('Hello')

export const StatusOKResponseSchema = t.Object({ status: t.Optional(t.Literal('OK')) })

export const WrongCredentialsResponseSchema = t.Object({
  status: t.Optional(t.Literal('WRONG_CREDENTIALS_ERROR')),
})

export const UnknownUserIdResponseSchema = t.Object({
  status: t.Optional(t.Literal('UNKNOWN_USER_ID_ERROR')),
})

export const UnknownRoleResponseSchema = t.Object({
  status: t.Optional(t.Literal('UNKNOWN_ROLE_ERROR')),
})

export const TokenTheftResponseSchema = t.Literal('TOKEN_THEFT_DETECTED')

export const TryRefreshTokenResponseSchema = t.Literal('TRY_REFRESH_TOKEN')

export const InternalErrorSchema = t.Literal('Internal Error')

export const NotFoundSchema = t.Literal('Not Found')

export const MethodNotSupportedSchema = t.Literal('Method not supported')

export const InvalidJSONSchema = t.String()

export const RequestUnauthorisedSchema = t.Literal('Invalid API key')

export const LicenseErrorSchema = t.Literal('License Error')

export const ThirdPartyProviderConfigSchema = t.Object({
  thirdPartyId: t.String(),
  name: t.Optional(t.String()),
  clients: t.Optional(
    t.Array(
      t.Object({
        clientType: t.Optional(t.String()),
        clientId: t.Optional(t.String()),
        clientSecret: t.Optional(t.String()),
        scope: t.Optional(t.Array(t.String())),
        forcePKCE: t.Optional(t.Boolean()),
        additionalConfig: t.Optional(t.Object({})),
      }),
    ),
  ),
  authorizationEndpoint: t.Optional(t.String()),
  authorizationEndpointQueryParams: t.Optional(t.Object({})),
  tokenEndpoint: t.Optional(t.String()),
  tokenEndpointBodyParams: t.Optional(t.Object({})),
  userInfoEndpoint: t.Optional(t.String()),
  userInfoEndpointQueryParams: t.Optional(t.Object({})),
  userInfoEndpointHeaders: t.Optional(t.Object({})),
  jwksURI: t.Optional(t.String()),
  oidcDiscoveryEndpoint: t.Optional(t.String()),
  requireEmail: t.Optional(t.Boolean({ default: true })),
  userInfoMap: t.Optional(
    t.Object({
      fromIdTokenPayload: t.Optional(
        t.Object({
          userId: t.Optional(t.String()),
          email: t.Optional(t.String()),
          emailVerified: t.Optional(t.String()),
        }),
      ),
      fromUserInfoAPI: t.Optional(
        t.Object({
          userId: t.Optional(t.String()),
          email: t.Optional(t.String()),
          emailVerified: t.Optional(t.String()),
        }),
      ),
    }),
  ),
})

export const FirstFactorsSchema = t.Array(t.String({ example: 'emailpassword' }))

export const RequiredSecondaryFactorsSchema = t.Array(t.String({ example: 'otp-phone' }))

export const TenantInputSchema = t.Object({
  emailPasswordEnabled: t.Optional(t.Boolean()),
  thirdPartyEnabled: t.Optional(t.Boolean()),
  passwordlessEnabled: t.Optional(t.Boolean()),
  firstFactors: t.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: t.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: t.Optional(t.Object({})),
})

export const TenantInputV2Schema = t.Object({
  firstFactors: t.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: t.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: t.Optional(t.Object({})),
})

export const TenantConfigSchema = t.Object({
  tenantId: TenantIdSchema,
  emailPassword: t.Object({ enabled: t.Boolean() }),
  thirdParty: t.Object({
    enabled: t.Boolean(),
    providers: t.Optional(t.Array(ThirdPartyProviderConfigSchema)),
  }),
  passwordless: t.Object({ enabled: t.Boolean() }),
  firstFactors: t.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: t.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: t.Object({}),
})

export const TenantConfigV2Schema = t.Object({
  tenantId: TenantIdSchema,
  thirdParty: t.Object({ providers: t.Optional(t.Array(ThirdPartyProviderConfigSchema)) }),
  firstFactors: t.Optional(FirstFactorsSchema),
  requiredSecondaryFactors: t.Optional(RequiredSecondaryFactorsSchema),
  coreConfig: t.Object({}),
})

export const OauthErrorSchema = t.Object({
  status: t.Literal('OAUTH_ERROR'),
  error: t.String(),
  errorDescription: t.String(),
  statusCode: t.Integer({ maximum: 9007199254740991 }),
})

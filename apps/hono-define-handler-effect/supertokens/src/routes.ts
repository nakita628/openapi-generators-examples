import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: ['fa7a0841-b533-4478-95533-0fde890c3483'],
})

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const TenantIdSchema = Schema.String.annotate({ jsonSchemaExamples: ['customer1'] })

export type TenantId = Schema.Schema.Type<typeof TenantIdSchema>

export const TimeJoinedSchema = Schema.Number.annotate({ jsonSchemaExamples: [1623918032231] })

export type TimeJoined = Schema.Schema.Type<typeof TimeJoinedSchema>

export const EmailSchema = Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const PhoneNumberSchema = Schema.String.annotate({ jsonSchemaExamples: ['+14155552671'] })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = Schema.String.annotate({ jsonSchemaExamples: ['google'] })

export type ThirdPartyId = Schema.Schema.Type<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: [106347997792363870000],
})

export type ThirdPartyUserId = Schema.Schema.Type<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = Schema.Literals(['emailpassword', 'passwordless', 'thirdparty'])

export type RecipeId = Schema.Schema.Type<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = Schema.Struct({
  id: Schema.optionalKey(UserIdSchema),
  isPrimaryUser: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  tenantIds: Schema.optionalKey(Schema.Array(TenantIdSchema)),
  timeJoined: Schema.optionalKey(TimeJoinedSchema),
  emails: Schema.optionalKey(Schema.Array(EmailSchema)),
  phoneNumbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
  thirdParty: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(ThirdPartyIdSchema),
        userId: Schema.optionalKey(ThirdPartyUserIdSchema),
      }),
    ),
  ),
  loginMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        tenantIds: Schema.optionalKey(Schema.Array(TenantIdSchema)),
        recipeUserId: Schema.optionalKey(UserIdSchema),
        verified: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        timeJoined: Schema.optionalKey(TimeJoinedSchema),
        recipeId: Schema.optionalKey(RecipeIdSchema),
        email: Schema.optionalKey(EmailSchema),
        phoneNumber: Schema.optionalKey(PhoneNumberSchema),
        thirdParty: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(ThirdPartyIdSchema),
            userId: Schema.optionalKey(ThirdPartyUserIdSchema),
          }),
        ),
      }),
    ),
  ),
})

export type AuthRecipeUser = Schema.Schema.Type<typeof AuthRecipeUserSchema>

export const TokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZTRiOTBjNz...jI5MTZlODkxw'],
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = Schema.Struct({
  userId: Schema.optionalKey(UserIdSchema),
  email: Schema.optionalKey(EmailSchema),
})

export type EmailVerificationVerifyTokenRequest = Schema.Schema.Type<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [true] })

export type IsVerified = Schema.Schema.Type<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = Schema.Struct({
  id: Schema.optionalKey(EmailSchema),
  isVerified: Schema.optionalKey(IsVerifiedSchema),
})

export type ThirdPartyEmail = Schema.Schema.Type<typeof ThirdPartyEmailSchema>

export const PasswordSchema = Schema.String.annotate({ jsonSchemaExamples: ['password123'] })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const RoleSchema = Schema.String.annotate({ jsonSchemaExamples: ['admin'] })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const PaginationTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='],
})

export type PaginationToken = Schema.Schema.Type<typeof PaginationTokenSchema>

export const CodeIdSchema = Schema.String.annotate({
  description: 'Uniquely identifies a code',
  jsonSchemaExamples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
})

export type CodeId = Schema.Schema.Type<typeof CodeIdSchema>

export const DeviceIdSchema = Schema.String.annotate({
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
  jsonSchemaExamples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
})

export type DeviceId = Schema.Schema.Type<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = Schema.String.annotate({
  description: 'A random identifier that can be used to identify the login attempt/device.',
  jsonSchemaExamples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
})

export type PreAuthSessionId = Schema.Schema.Type<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = Schema.String.annotate({
  description: 'This can be used to authenticate the user when paired with the deviceId',
  jsonSchemaExamples: [456123],
})

export type UserInputCode = Schema.Schema.Type<typeof UserInputCodeSchema>

export const LinkCodeSchema = Schema.String.annotate({
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
  jsonSchemaExamples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
})

export type LinkCode = Schema.Schema.Type<typeof LinkCodeSchema>

export const CodeLifetimeSchema = Schema.Number.annotate({
  description: 'The maximum lifetime of the code in milliseconds',
  jsonSchemaExamples: [900000],
})

export type CodeLifetime = Schema.Schema.Type<typeof CodeLifetimeSchema>

export const StatusOKSchema = Schema.Literal('OK')

export type StatusOK = Schema.Schema.Type<typeof StatusOKSchema>

export const OauthClientSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
  ),
  clientName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Hello'] })),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] }),
  ),
  redirectUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['http://localhost:3000/auth/callback/ory']],
    }),
  ),
  grantTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [['authorization_code', 'refresh_token']],
    }),
  ),
  responseTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['code', 'id_token']] }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['offline_access openid email'] }),
  ),
  audience: Schema.optionalKey(Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] })),
  policyUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  allowedCorsOrigins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] }),
  ),
  tosUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  clientUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  logoUri: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  tokenEndpointAuthMethod: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_secret_post'] }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-24T08:14:40Z'] }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2025-02-24T08:14:40.362463Z'] }),
  ),
  postLogoutRedirectUris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['http://localhost:3000']] }),
  ),
  metadata: Schema.optionalKey(Schema.Unknown.annotate({ jsonSchemaExamples: [{}] })),
  authorizationCodeGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  authorizationCodeGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  authorizationCodeGrantRefreshTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  clientCredentialsGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  implicitGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  implicitGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantIdTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantAccessTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  refreshTokenGrantRefreshTokenLifespan: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1h0m0s'] }),
  ),
  enableRefreshTokenRotation: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
})

export type OauthClient = Schema.Schema.Type<typeof OauthClientSchema>

export const UserMetadataSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [
    { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
  ],
})

export type UserMetadata = Schema.Schema.Type<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ notifications: { sms: true }, todos: null }],
})

export type UserMetadataUpdate = Schema.Schema.Type<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ test: 123 }],
})

export type UserDataInJWT = Schema.Schema.Type<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = Schema.Struct({}).annotate({
  description: 'should be a JSON object (not a JSON literal nor an array)',
  jsonSchemaExamples: [{ test: 123 }],
})

export type UserDataInDatabase = Schema.Schema.Type<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [false] })

export type EnableAntiCsrf = Schema.Schema.Type<typeof EnableAntiCsrfSchema>

export const HandleSchema = Schema.String.annotate({
  jsonSchemaExamples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'],
})

export type Handle = Schema.Schema.Type<typeof HandleSchema>

export const MessageSchema = Schema.String.annotate({ jsonSchemaExamples: ['Error Message'] })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const SessionSchema = Schema.Struct({
  handle: Schema.optionalKey(HandleSchema),
  userId: Schema.optionalKey(UserIdSchema),
  userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
  tenantId: Schema.optionalKey(TenantIdSchema),
  recipeUserId: Schema.optionalKey(UserIdSchema),
})

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const ExpirySchema = Schema.Number.annotate({ jsonSchemaExamples: [1637262633029] })

export type Expiry = Schema.Schema.Type<typeof ExpirySchema>

export const TimeCreatedSchema = Schema.Number.annotate({ jsonSchemaExamples: [1637262633029] })

export type TimeCreated = Schema.Schema.Type<typeof TimeCreatedSchema>

export const CookieInfoSchema = Schema.Struct({
  token: Schema.optionalKey(TokenSchema),
  expiry: Schema.optionalKey(ExpirySchema),
  createdTime: Schema.optionalKey(TimeCreatedSchema),
})

export type CookieInfo = Schema.Schema.Type<typeof CookieInfoSchema>

export const SessionHandlesSchema = Schema.Array(HandleSchema)

export type SessionHandles = Schema.Schema.Type<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = Schema.Struct({}).annotate({
  description: 'The payload of the JWT, should be a JSON object.',
  jsonSchemaExamples: [{ 'custom-claim': '' }],
})

export type CreateJWTPayload = Schema.Schema.Type<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = Schema.Literal('RS256').annotate({
  description: 'The algorithm to use when creating the JWT.',
})

export type CreateJWTAlgorithm = Schema.Schema.Type<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = Schema.String.annotate({
  description: 'This is used as the value for the issuer claim in the JWT payload.',
  jsonSchemaExamples: ['https://api.test.com/'],
})

export type JwksDomain = Schema.Schema.Type<typeof JwksDomainSchema>

export const JwtValiditySchema = Schema.Number.annotate({
  description: 'Duration in seconds, used to calculate JWT expiry',
  jsonSchemaExamples: [86400],
})

export type JwtValidity = Schema.Schema.Type<typeof JwtValiditySchema>

export const JwkSchema = Schema.Struct({
  alg: Schema.optionalKey(CreateJWTAlgorithmSchema),
  kty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RSA'] })),
  use: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sig'] })),
  kid: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier for the JWK' })),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'X.509 Certificate Chain' }),
  ),
}).annotate({ description: 'A JWK that can be used to verify a JWT' })

export type Jwk = Schema.Schema.Type<typeof JwkSchema>

export const UnauthorisedResponseSchema = Schema.Literal('UNAUTHORISED')

export type UnauthorisedResponse = Schema.Schema.Type<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = Schema.Struct({
  status: Schema.optionalKey(UnauthorisedResponseSchema),
  message: Schema.optionalKey(MessageSchema),
})

export type UnauthorisedMessageResponse = Schema.Schema.Type<
  typeof UnauthorisedMessageResponseSchema
>

export const HelloResponseSchema = Schema.Literal('Hello')

export type HelloResponse = Schema.Schema.Type<typeof HelloResponseSchema>

export const StatusOKResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('OK')),
})

export type StatusOKResponse = Schema.Schema.Type<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('WRONG_CREDENTIALS_ERROR')),
})

export type WrongCredentialsResponse = Schema.Schema.Type<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')),
})

export type UnknownUserIdResponse = Schema.Schema.Type<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_ROLE_ERROR')),
})

export type UnknownRoleResponse = Schema.Schema.Type<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = Schema.Literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponse = Schema.Schema.Type<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = Schema.Literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponse = Schema.Schema.Type<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = Schema.Literal('Internal Error')

export type InternalError = Schema.Schema.Type<typeof InternalErrorSchema>

export const NotFoundSchema = Schema.Literal('Not Found')

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const MethodNotSupportedSchema = Schema.Literal('Method not supported')

export type MethodNotSupported = Schema.Schema.Type<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = Schema.String

export type InvalidJSON = Schema.Schema.Type<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = Schema.Literal('Invalid API key')

export type RequestUnauthorised = Schema.Schema.Type<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = Schema.Literal('License Error')

export type LicenseError = Schema.Schema.Type<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = Schema.Struct({
  thirdPartyId: Schema.String,
  name: Schema.optionalKey(Schema.String),
  clients: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        clientType: Schema.optionalKey(Schema.String),
        clientId: Schema.optionalKey(Schema.String),
        clientSecret: Schema.optionalKey(Schema.String),
        scope: Schema.optionalKey(Schema.Array(Schema.String)),
        forcePKCE: Schema.optionalKey(Schema.Boolean),
        additionalConfig: Schema.optionalKey(Schema.Struct({})),
      }),
    ),
  ),
  authorizationEndpoint: Schema.optionalKey(Schema.String),
  authorizationEndpointQueryParams: Schema.optionalKey(Schema.Struct({})),
  tokenEndpoint: Schema.optionalKey(Schema.String),
  tokenEndpointBodyParams: Schema.optionalKey(Schema.Struct({})),
  userInfoEndpoint: Schema.optionalKey(Schema.String),
  userInfoEndpointQueryParams: Schema.optionalKey(Schema.Struct({})),
  userInfoEndpointHeaders: Schema.optionalKey(Schema.Struct({})),
  jwksURI: Schema.optionalKey(Schema.String),
  oidcDiscoveryEndpoint: Schema.optionalKey(Schema.String),
  requireEmail: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  userInfoMap: Schema.optionalKey(
    Schema.Struct({
      fromIdTokenPayload: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.String),
        }),
      ),
      fromUserInfoAPI: Schema.optionalKey(
        Schema.Struct({
          userId: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          emailVerified: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export type ThirdPartyProviderConfig = Schema.Schema.Type<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
)

export type FirstFactors = Schema.Schema.Type<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['otp-phone'] }),
)

export type RequiredSecondaryFactors = Schema.Schema.Type<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = Schema.Struct({
  emailPasswordEnabled: Schema.optionalKey(Schema.Boolean),
  thirdPartyEnabled: Schema.optionalKey(Schema.Boolean),
  passwordlessEnabled: Schema.optionalKey(Schema.Boolean),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
})

export type TenantInput = Schema.Schema.Type<typeof TenantInputSchema>

export const TenantInputV2Schema = Schema.Struct({
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
})

export type TenantInputV2 = Schema.Schema.Type<typeof TenantInputV2Schema>

export const TenantConfigSchema = Schema.Struct({
  tenantId: TenantIdSchema,
  emailPassword: Schema.Struct({ enabled: Schema.Boolean }),
  thirdParty: Schema.Struct({
    enabled: Schema.Boolean,
    providers: Schema.optionalKey(Schema.Array(ThirdPartyProviderConfigSchema)),
  }),
  passwordless: Schema.Struct({ enabled: Schema.Boolean }),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.Struct({}),
})

export type TenantConfig = Schema.Schema.Type<typeof TenantConfigSchema>

export const TenantConfigV2Schema = Schema.Struct({
  tenantId: TenantIdSchema,
  thirdParty: Schema.Struct({
    providers: Schema.optionalKey(Schema.Array(ThirdPartyProviderConfigSchema)),
  }),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.Struct({}),
})

export type TenantConfigV2 = Schema.Schema.Type<typeof TenantConfigV2Schema>

export const OauthErrorSchema = Schema.Struct({
  status: Schema.Literal('OAUTH_ERROR'),
  error: Schema.String,
  errorDescription: Schema.String,
  statusCode: Schema.Number.check(Schema.isInt()),
})

export type OauthError = Schema.Schema.Type<typeof OauthErrorSchema>

export const RidParamsSchema = Schema.String
export const ApiKeyParamsSchema = Schema.String
export const ThirdPartyRidParamsSchema = Schema.String
export const PasswordlessRidParamsSchema = Schema.String
export const EmailVerificationRidParamsSchema = Schema.String
export const MultitenancyRidParamsSchema = Schema.String
export const OauthRidParamsSchema = Schema.String
export const UserMetadataRidParamsSchema = Schema.String
export const UserRolesRidParamsSchema = Schema.String
export const SessionRidParamsSchema = Schema.String
export const JwtRIDParamsSchema = Schema.String
export const UserIdMappingRidParamsSchema = Schema.String
export const DashboardRidParamsSchema = Schema.String
export const TotpRidParamsSchema = Schema.String
export const AccountLinkingRidParamsSchema = Schema.String
export const CdiVersionParamsSchema = Schema.String
export const PaginationTokenParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const TimeJoinedOrderParamsSchema = Schema.Literals(['ASC', 'DESC'])
export const EmailParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['johndoe@gmail.com'],
})
export const UserIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
})
export const UserIdRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
})
export const RoleRequiredParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['admin'] })
export const PermissionRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['permission'],
})
export const IncludeRecipeIdsParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['val1,val2,val3..'],
})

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

export const getAppidAppIdRecipeAccountlinkingUserPrimaryCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      recipeUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        wasAlreadyAPrimaryUser: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
      recipeUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        accountsAlreadyLinked: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeAccountlinkingUserPrimaryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      recipeUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        wasAlreadyAPrimaryUser: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeAccountlinkingUserLinkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      primaryUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
      recipeUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        accountsAlreadyLinked: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        ),
        primaryUserId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        user: Schema.optionalKey(AuthRecipeUserSchema),
        description: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeAccountlinkingUserUnlinkHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      recipeUserId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        wasRecipeUserDeleted: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
        wasLinked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ]),
  ),
})

export const putAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      existingDeviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
      newDeviceName: Schema.String.annotate({
        jsonSchemaExamples: ['A better name for my TOTP device'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      deviceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
      ),
      skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
      period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        secret: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'] }),
        ),
        deviceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d1'] })),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdRecipeTotpDeviceListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: StatusOKSchema,
        devices: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              period: Schema.optionalKey(Schema.Number),
              skew: Schema.optionalKey(Schema.Number),
              verified: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        ),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeTotpDeviceRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didDeviceExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeTotpVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
      allowUnverifiedDevices: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
        currentNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maxNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
        retryAfterMs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [90000] })),
        currentNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maxNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
      totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        wasAlreadyVerified: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
        currentNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maxNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
        retryAfterMs: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [90000] })),
        currentNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maxNumberOfFailedAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
    ]),
  ),
})

export const getAppidAppIdRecipeUseridMapHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String,
      userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: StatusOKSchema,
        superTokensUserId: UserIdSchema,
        externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
        externalUserIdInfo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdRecipeUseridMapHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      superTokensUserId: UserIdSchema,
      externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
      externalUserIdInfo: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
      ),
      force: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR')),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR')),
        doesSuperTokensUserIdExist: Schema.optionalKey(Schema.Boolean),
        doesExternalUserIdExist: Schema.optionalKey(Schema.Boolean),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeUseridMapRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
      force: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      didMappingExist: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const putAppidAppIdRecipeUseridExternalUserIdInfoHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
      externalUserIdInfo: Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['new external userId info'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
      Schema.Struct({
        preAuthSessionId: PreAuthSessionIdSchema,
        deviceId: DeviceIdSchema,
        userInputCode: UserInputCodeSchema,
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        consumedDevice: Schema.optionalKey(
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            failedCodeInputAttemptCount: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            email: Schema.optionalKey(EmailSchema),
            phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
        ),
        failedCodeInputAttemptCount: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maximumCodeInputAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
      Schema.Struct({
        preAuthSessionId: PreAuthSessionIdSchema,
        deviceId: DeviceIdSchema,
        userInputCode: UserInputCodeSchema,
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        createdNewUser: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        user: Schema.optionalKey(AuthRecipeUserSchema),
        recipeUserId: Schema.optionalKey(UserIdSchema),
        consumedDevice: Schema.optionalKey(
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            failedCodeInputAttemptCount: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            email: Schema.optionalKey(EmailSchema),
            phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
        ),
        failedCodeInputAttemptCount: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
        ),
        maximumCodeInputAttempts: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        email: EmailSchema,
        userInputCode: Schema.optionalKey(UserInputCodeSchema),
      }).annotate({ jsonSchemaExamples: [{ email: 'test@example.com' }] }),
      Schema.Struct({
        phoneNumber: PhoneNumberSchema,
        userInputCode: Schema.optionalKey(UserInputCodeSchema),
      }),
      Schema.Struct({
        deviceId: DeviceIdSchema,
        userInputCode: Schema.optionalKey(UserInputCodeSchema),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
        codeId: Schema.optionalKey(CodeIdSchema),
        deviceId: Schema.optionalKey(DeviceIdSchema),
        userInputCode: Schema.optionalKey(UserInputCodeSchema),
        linkCode: Schema.optionalKey(LinkCodeSchema),
        timeCreated: Schema.optionalKey(TimeCreatedSchema),
        codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR']),
        ),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ codeId: CodeIdSchema }),
      Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const getAppidAppIdTenantIdRecipeSigninupCodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      phoneNumber: Schema.optionalKey(PhoneNumberSchema),
      deviceId: Schema.optionalKey(DeviceIdSchema),
      preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      devices: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
            failedCodeInputAttemptCount: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [2] }),
            ),
            email: Schema.optionalKey(EmailSchema),
            phoneNumber: Schema.optionalKey(PhoneNumberSchema),
            codes: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  codeId: Schema.optionalKey(CodeIdSchema),
                  timeCreated: Schema.optionalKey(TimeCreatedSchema),
                  codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupCodesRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ email: EmailSchema }),
      Schema.Struct({ phoneNumber: PhoneNumberSchema }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const getAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      ),
      email: Schema.optionalKey(EmailSchema),
      phoneNumber: Schema.optionalKey(PhoneNumberSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals([
            'UNKNOWN_USER_ID_ERROR',
            'UNKNOWN_EMAIL_ERROR',
            'UNKNOWN_PHONE_NUMBER_ERROR',
          ]),
        ),
      }),
    ]),
  ),
})

export const putAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        recipeUserId: Schema.optionalKey(UserIdSchema),
        email: Schema.optionalKey(Schema.NullOr(EmailSchema)),
        phoneNumber: Schema.optionalKey(Schema.NullOr(PhoneNumberSchema)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['userId'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals([
            'OK',
            'UNKNOWN_USER_ID_ERROR',
            'EMAIL_ALREADY_EXISTS_ERROR',
            'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
          ]),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals([
            'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
            'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
          ]),
        ),
        reason: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(EmailSchema),
      password: Schema.optionalKey(PasswordSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
        recipeUserId: Schema.optionalKey(UserIdSchema),
      }),
      WrongCredentialsResponseSchema,
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSignupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(EmailSchema),
      password: Schema.optionalKey(PasswordSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
        recipeUserId: Schema.optionalKey(UserIdSchema),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(EmailSchema),
      userId: Schema.optionalKey(UserIdSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']),
        ),
      }),
    ]),
  ),
})

export const putAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      recipeUserId: Schema.optionalKey(UserIdSchema),
      email: Schema.optionalKey(EmailSchema),
      password: Schema.optionalKey(PasswordSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR']),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
        reason: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, email: EmailSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        token: Schema.optionalKey(TokenSchema),
      }),
      UnknownUserIdResponseSchema,
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literal('token')),
      token: Schema.optionalKey(TokenSchema),
      newPassword: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['newpassword123'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userId: Schema.optionalKey(UserIdSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(EmailSchema),
      passwordHash: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['passwordHash'] }),
      ),
      hashingAlgorithm: Schema.optionalKey(
        Schema.Literals(['argon2', 'bcrypt', 'firebase_scrypt']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      user: Schema.optionalKey(AuthRecipeUserSchema),
      didUserAlreadyExist: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userId: Schema.optionalKey(UserIdSchema),
        email: Schema.optionalKey(EmailSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSigninupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
      thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
      email: Schema.optionalKey(ThirdPartyEmailSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        createdNewUser: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        user: Schema.optionalKey(AuthRecipeUserSchema),
        recipeUserId: Schema.optionalKey(UserIdSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
        reason: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeUserHandler3 = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      ),
      thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
      thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.Literals(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']),
        ),
      }),
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeUsersByEmailHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        token: Schema.optionalKey(TokenSchema),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_VERIFIED_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
  ),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literal('token')),
      token: Schema.optionalKey(TokenSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userId: Schema.optionalKey(UserIdSchema),
        email: Schema.optionalKey(EmailSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR')),
      }),
    ]),
  ),
})

export const getAppidAppIdRecipeUserEmailVerifyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      isVerified: Schema.optionalKey(IsVerifiedSchema),
    }),
  ),
})

export const postAppidAppIdRecipeUserEmailVerifyRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
  ),
})

export const getAppidAppIdRecipeUserMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      metadata: Schema.optionalKey(UserMetadataSchema),
    }),
  ),
})

export const putAppidAppIdRecipeUserMetadataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(UserIdSchema),
      metadataUpdate: Schema.optionalKey(UserMetadataUpdateSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      metadata: Schema.optionalKey(UserMetadataSchema),
    }),
  ),
})

export const postAppidAppIdRecipeUserMetadataRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(UserIdSchema) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const putAppidAppIdTenantIdRecipeUserRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didUserAlreadyHaveRole: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
      }),
      UnknownRoleResponseSchema,
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeUserRoleRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didUserHaveRole: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        ),
      }),
      UnknownRoleResponseSchema,
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeUserRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.annotate({
        jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      roles: Schema.optionalKey(Schema.Array(RoleSchema)),
    }),
  ),
})

export const getAppidAppIdTenantIdRecipeRoleUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        users: Schema.optionalKey(Schema.Array(UserIdSchema)),
      }),
      UnknownRoleResponseSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeRoleHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: RoleSchema,
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      createdNewRole: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const getAppidAppIdRecipeRolePermissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        permissions: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
        ),
      }),
      UnknownRoleResponseSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeRolePermissionsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: RoleSchema,
      permissions: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      UnknownRoleResponseSchema,
    ]),
  ),
})

export const getAppidAppIdRecipePermissionRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ permission: Schema.String.annotate({ jsonSchemaExamples: ['permission'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      roles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
      ),
    }),
  ),
})

export const postAppidAppIdRecipeRoleRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ role: RoleSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      didRoleExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const getAppidAppIdRecipeRolesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      roles: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
      ),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeSessionHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(UserIdSchema),
      userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
      userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
      enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
      useDynamicSigningKey: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Decides if the token should be signed with a dynamic or static key, defaults to true',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      session: Schema.optionalKey(SessionSchema),
      accessToken: Schema.optionalKey(CookieInfoSchema),
      refreshToken: Schema.optionalKey(CookieInfoSchema),
      antiCsrfToken: Schema.optionalKey(TokenSchema),
    }),
  ),
})

export const getAppidAppIdRecipeSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
        userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
        userId: Schema.optionalKey(UserIdSchema),
        expiry: Schema.optionalKey(ExpirySchema),
        timeCreated: Schema.optionalKey(TimeCreatedSchema),
        sessionHandle: Schema.optionalKey(HandleSchema),
        tenantId: Schema.optionalKey(TenantIdSchema),
      }),
      UnauthorisedMessageResponseSchema,
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeSessionRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ sessionHandles: Schema.optionalKey(SessionHandlesSchema) }),
      Schema.Struct({
        userId: UserIdSchema,
        revokeAcrossAllTenants: Schema.optionalKey(Schema.Boolean),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      sessionHandlesRevoked: Schema.optionalKey(SessionHandlesSchema),
    }),
  ),
})

export const postAppidAppIdRecipeSessionVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accessToken: Schema.optionalKey(TokenSchema),
      enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
      doAntiCsrfCheck: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      checkDatabase: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
          jsonSchemaExamples: [false],
        }),
      ),
      antiCsrfToken: Schema.optionalKey(TokenSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        session: Schema.optionalKey(SessionSchema),
        accessToken: Schema.optionalKey(CookieInfoSchema),
      }),
      UnauthorisedMessageResponseSchema,
      Schema.Struct({
        status: Schema.optionalKey(TryRefreshTokenResponseSchema),
        message: Schema.optionalKey(MessageSchema),
      }),
    ]),
  ),
})

export const postAppidAppIdRecipeSessionRefreshHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      refreshToken: TokenSchema,
      enableAntiCsrf: EnableAntiCsrfSchema,
      antiCsrfToken: Schema.optionalKey(TokenSchema),
      useDynamicSigningKey: Schema.Boolean,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        session: Schema.optionalKey(SessionSchema),
        accessToken: Schema.optionalKey(CookieInfoSchema),
        refreshToken: Schema.optionalKey(CookieInfoSchema),
        antiCsrfToken: Schema.optionalKey(TokenSchema),
      }),
      Schema.Struct({
        status: Schema.optionalKey(TokenTheftResponseSchema),
        session: Schema.optionalKey(
          Schema.Struct({
            handle: Schema.optionalKey(HandleSchema),
            userId: Schema.optionalKey(UserIdSchema),
          }),
        ),
      }),
      UnauthorisedMessageResponseSchema,
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeSessionUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      ),
      fetchAcrossAllTenants: Schema.optionalKey(Schema.Literals(['true', 'false'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      sessionHandles: Schema.optionalKey(SessionHandlesSchema),
    }),
  ),
})

export const postAppidAppIdRecipeSessionRegenerateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      accessToken: Schema.optionalKey(TokenSchema),
      userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        session: Schema.optionalKey(SessionSchema),
        accessToken: Schema.optionalKey(CookieInfoSchema),
      }),
      UnauthorisedMessageResponseSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeSessionDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
      }),
      UnauthorisedMessageResponseSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeSessionDataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionHandle: Schema.optionalKey(HandleSchema),
      userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
  ),
})

export const postAppidAppIdRecipeJwtHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      payload: Schema.optionalKey(CreateJWTPayloadSchema),
      algorithm: Schema.optionalKey(CreateJWTAlgorithmSchema),
      jwksDomain: Schema.optionalKey(JwksDomainSchema),
      validity: Schema.optionalKey(JwtValiditySchema),
      useStaticSigningKey: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Decides if the token should be signed with a dynamic or static key, defaults to true',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        jwt: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
            ],
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNSUPPORTED_ALGORITHM_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdRecipeJwtJwksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literal('OK')),
      keys: Schema.optionalKey(Schema.Array(JwkSchema)),
    }),
  ),
})

export const getAppidAppIdWellKnownJwksJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ keys: Schema.optionalKey(Schema.Array(JwkSchema)) }),
  ),
})

export const getAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
      }),
      UnauthorisedMessageResponseSchema,
    ]),
  ),
})

export const putAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionHandle: Schema.optionalKey(HandleSchema),
      userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
  ),
})

export const putAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
        ),
        newPassword: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
        ),
        newEmail: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
        ),
      }),
      Schema.Struct({
        userId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['ue21r-fw32r3-d121-d1'] }),
        ),
        newPassword: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
        ),
        newEmail: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('OK')),
        user: Schema.optionalKey(
          Schema.Struct({
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['r23r-f235th54-g3413gf-r32dr2'] }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            timeCreated: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [391238234792] }),
            ),
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Your password must have at least 8 characters'],
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ERROR')) }),
    ]),
  ),
})

export const postAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('OK')),
        user: Schema.optionalKey(
          Schema.Struct({
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['example-userid'] }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            timeCreated: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [1231321231] }),
            ),
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['Your password must have at least 8 characters'],
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')) }),
    ]),
  ),
})

export const deleteAppidAppIdRecipeDashboardUserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      didUserExist: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getAppidAppIdRecipeDashboardUsersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literal('OK')),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['uf2323-f223r233-f23-f23-f2f32'] }),
            ),
            timeCreated: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
            ),
            isSuspended: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postAppidAppIdRecipeDashboardSessionVerifyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['rf32f-f32342f-32f-323r2f3-23'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('OK')),
        email: Schema.optionalKey(Schema.String),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
            ],
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVAlID_SESSION_ERROR')) }),
    ]),
  ),
})

export const deleteAppidAppIdRecipeDashboardSessionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessionId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const postAppidAppIdRecipeDashboardSigninHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
      password: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('OK')),
        sessionId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
        message: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
            ],
          }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVAlID_CREDENTIALS_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdRecipeDashboardUserSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sessions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            userId: Schema.optionalKey(UserIdSchema),
            sessionId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
            ),
            timeCreated: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
            ),
            expiry: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getAppidAppIdApiversionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      websiteDomain: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
      ),
      apiDomain: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://api.example.com'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      versions: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['2.13']] })),
      ),
    }),
  ),
})

export const getAppidAppIdTenantIdIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HelloResponseSchema),
})

export const getAppidAppIdTenantIdHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HelloResponseSchema),
})

export const putAppidAppIdTenantIdHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HelloResponseSchema),
})

export const postAppidAppIdTenantIdHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HelloResponseSchema),
})

export const deleteAppidAppIdTenantIdHelloHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HelloResponseSchema),
})

export const getAppidAppIdTelemetryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        exists: Schema.optionalKey(Schema.Literal(true)),
        telemetryId: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] }),
        ),
      }),
      Schema.Struct({
        exists: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [[false]] })),
      }),
    ]),
  ),
})

export const getAppidAppIdTenantIdUsersCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeRecipeIds: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
      ),
      includeAllTenants: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000000] })),
    }),
  ),
})

export const getAppidAppIdUsersCountActiveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [1679875200000] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [100000] })),
    }),
  ),
})

export const getAppidAppIdTenantIdUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeRecipeIds: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
      ),
      paginationToken: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      timeJoinedOrder: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
      phone: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [911234567890] }),
      ),
      recipe: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] })),
      provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['google'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      users: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(Schema.Struct({ user: Schema.optionalKey(AuthRecipeUserSchema) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['user'].includes(key))),
          ),
        ),
      ),
      nextPaginationToken: Schema.optionalKey(PaginationTokenSchema),
    }),
  ),
})

export const postAppidAppIdUserRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      removeAllLinkedAccounts: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const getAppidAppIdUserSearchTagsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: [['email', 'phone', 'provider']] }),
        ),
      ),
    }),
  ),
})

export const getAppidAppIdEeFeatureflagHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      features: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['feature_1', 'feature_2']] }),
      ),
      usageStats: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const getAppidAppIdEeLicenseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        licenseKey: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('NO_LICENSE_KEY_FOUND_ERROR')) }),
    ]),
  ),
})

export const putAppidAppIdEeLicenseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      licenseKey: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('MISSING_EE_FOLDER_ERROR')) }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('INVALID_LICENSE_KEY_ERROR')) }),
    ]),
  ),
})

export const deleteAppidAppIdEeLicenseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
  ),
})

export const getAppidAppIdUserIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        user: Schema.optionalKey(AuthRecipeUserSchema),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdTenantIdUsersByAccountinfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
      phoneNumber: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['+911234567890'] }),
      ),
      thirdPartyId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['google'] })),
      thirdPartyUserId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
      ),
      doUnionOfAccountInfo: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
    }),
  ),
})

export const getAppidAppIdRequestsStatsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(StatusOKSchema),
      atMinute: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [16382348] })),
      averageRequestsPerSecond: Schema.optionalKey(
        Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [10.5] })),
      ),
      peakRequestsPerSecond: Schema.optionalKey(
        Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
      ),
    }),
  ),
})

export const putAppidAppIdRecipeMultitenancyTenantHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({ tenantId: TenantIdSchema })
      const M1 = TenantInputSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const putAppidAppIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({ tenantId: TenantIdSchema })
      const M1 = TenantInputV2Schema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = TenantConfigSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = TenantConfigV2Schema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')) }),
    ]),
  ),
})

export const getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: StatusOKSchema,
      config: Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password_reset_token_lifetime'] }),
          ),
          valueType: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['string', 'number', 'boolean'])).annotate({
              jsonSchemaExamples: ['number'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.String, Schema.Number, Schema.Boolean])).annotate({
              jsonSchemaExamples: [3600000],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
              ],
            }),
          ),
          isDifferentAcrossTenants: Schema.optionalKey(Schema.Boolean),
          possibleValues: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          isNullable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          defaultValue: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.String, Schema.Number, Schema.Boolean])).annotate({
              jsonSchemaExamples: [3600000],
            }),
          ),
          isPluginProperty: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          isPluginPropertyEditable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    }),
  ),
})

export const postAppidAppIdRecipeMultitenancyTenantRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ tenantId: TenantIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
  ),
})

export const getAppidAppIdRecipeMultitenancyTenantListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, tenants: Schema.Array(TenantConfigSchema) }),
  ),
})

export const getAppidAppIdRecipeMultitenancyTenantListV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, tenants: Schema.Array(TenantConfigV2Schema) }),
  ),
})

export const putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: ThirdPartyProviderConfigSchema,
      skipValidation: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
      Schema.Struct({ status: Schema.Literal('CONFIG_VALIDATION_ERROR'), reason: Schema.String }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ thirdPartyId: ThirdPartyIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didConfigExist: Schema.optionalKey(Schema.Boolean),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ status: StatusOKSchema, wasAlreadyAssociated: Schema.Boolean }),
      Schema.Struct({
        status: Schema.Literals([
          'UNKNOWN_USER_ID_ERROR',
          'EMAIL_ALREADY_EXISTS_ERROR',
          'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
          'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
        ]),
      }),
      Schema.Struct({
        status: Schema.optionalKey(Schema.Literal('ASSOCIATION_NOT_ALLOWED_ERROR')),
        reason: Schema.optionalKey(Schema.String),
      }),
    ]),
  ),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, wasAssociated: Schema.Boolean }),
  ),
})

export const getAppidAppIdRecipeOauthClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = OauthClientSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OauthClientSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = OauthClientSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(OauthClientSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = OauthClientSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      OauthErrorSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeOauthClientsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [250] }),
      ),
      pageToken: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] })),
      clientName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My App'] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        clients: Schema.optionalKey(Schema.Array(OauthClientSchema)),
        nextPaginationToken: Schema.optionalKey(Schema.String),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthClientsRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeOauthAuthRequestsConsentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        client: Schema.optionalKey(OauthClientSchema),
        requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
        requestedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
        requestedClaims: Schema.optionalKey(
          Schema.Struct({
            idToken: Schema.optionalKey(
              Schema.Struct({
                property1: Schema.optionalKey(Schema.String),
                property2: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
        loginHint: Schema.optionalKey(Schema.String),
        uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
        acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
        subject: Schema.optionalKey(Schema.String),
        requestUrl: Schema.optionalKey(Schema.String),
        skip: Schema.optionalKey(Schema.Boolean),
        clientId: Schema.optionalKey(Schema.String),
        redirectUri: Schema.optionalKey(Schema.String),
        forceSubjectIdentifier: Schema.optionalKey(Schema.String),
        requestedAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
        context: Schema.optionalKey(Schema.Struct({})),
        sessionId: Schema.optionalKey(Schema.String),
        loginSessionId: Schema.optionalKey(Schema.String),
        loginChallenge: Schema.optionalKey(Schema.String),
        loginRequestedAt: Schema.optionalKey(Schema.String),
        consentRequestedAt: Schema.optionalKey(Schema.String),
        consentChallenge: Schema.optionalKey(Schema.String),
        consentSkip: Schema.optionalKey(Schema.Boolean),
        consentRemember: Schema.optionalKey(Schema.Boolean),
        consentRememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        consentError: Schema.optionalKey(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        ),
        consentErrorDebug: Schema.optionalKey(Schema.String),
        consentErrorDescription: Schema.optionalKey(Schema.String),
        consentErrorHint: Schema.optionalKey(Schema.String),
        consentErrorCode: Schema.optionalKey(Schema.String),
        consentStatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        sessionIdToken: Schema.optionalKey(
          Schema.Struct({
            property1: Schema.optionalKey(Schema.String),
            property2: Schema.optionalKey(Schema.String),
          }),
        ),
        sessionAccessToken: Schema.optionalKey(
          Schema.Struct({
            property1: Schema.optionalKey(Schema.String),
            property2: Schema.optionalKey(Schema.String),
          }),
        ),
        sessionToken: Schema.optionalKey(
          Schema.Struct({
            property1: Schema.optionalKey(Schema.String),
            property2: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(Schema.Struct({})),
      grantAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
      grantScope: Schema.optionalKey(Schema.Array(Schema.String)),
      handledAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-08-24T14:15:22Z'] }),
      ),
      remember: Schema.optionalKey(Schema.Boolean),
      rememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      session: Schema.optionalKey(
        Schema.Struct({
          accessToken: Schema.optionalKey(Schema.Unknown),
          idToken: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(Schema.String),
      errorDebug: Schema.optionalKey(Schema.String),
      errorDescription: Schema.optionalKey(Schema.String),
      errorHint: Schema.optionalKey(Schema.String),
      statusCode: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeOauthAuthRequestsLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        challenge: Schema.optionalKey(Schema.String),
        client: Schema.optionalKey(OauthClientSchema),
        oidcContext: Schema.optionalKey(
          Schema.Struct({
            acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
            display: Schema.optionalKey(Schema.String),
            idTokenHintClaims: Schema.optionalKey(Schema.Struct({})),
            loginHint: Schema.optionalKey(Schema.String),
            uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
            requestUrl: Schema.optionalKey(Schema.String),
            requestedAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
            requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
            sessionId: Schema.optionalKey(Schema.String),
            skip: Schema.optionalKey(Schema.Boolean),
            subject: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      acr: Schema.optionalKey(Schema.String),
      amr: Schema.optionalKey(Schema.Array(Schema.String)),
      context: Schema.optionalKey(Schema.NullOr(Schema.String)),
      extendSessionLifespan: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      ),
      forceSubjectIdentifier: Schema.optionalKey(Schema.String),
      identityProviderSessionId: Schema.optionalKey(Schema.String),
      remember: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      rememberFor: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      subject: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/login?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(Schema.String),
      errorDebug: Schema.optionalKey(Schema.String),
      errorDescription: Schema.optionalKey(Schema.String),
      errorHint: Schema.optionalKey(Schema.String),
      statusCode: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/login?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }), OauthErrorSchema]),
  ),
})

export const postAppidAppIdRecipeOauthSessionRevokeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ sessionHandle: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthTokenRevokeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthTokensRevokeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        didExist: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeOauthAuthHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
        const M1 = OauthClientSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      iss: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://api.auth.com'] }),
      ),
      inputBody: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
      useStaticSigningKey: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      ),
      authorizationHeader: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bearer 1234567890'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: StatusOKSchema,
        access_token: Schema.String.annotate({
          jsonSchemaExamples: [
            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
          ],
        }),
        expires_in: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3599] }),
        ),
        id_token: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
            ],
          }),
        ),
        refresh_token: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
            ],
          }),
        ),
        scope: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['openid offline_access'] }),
        ),
        token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bearer'] })),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const getAppidAppIdRecipeOauthSessionsLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      clientId: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
        }),
      ),
      idTokenHint: Schema.optionalKey(Schema.String),
      postLogoutRedirectUri: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        redirectTo: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const postAppidAppIdRecipeOauthIntrospectHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        active: Schema.optionalKey(Schema.Boolean),
        iat: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740992368] }),
        ),
        exp: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740995969] }),
        ),
        client_id: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
          }),
        ),
        iss: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['http://localhost:3001/auth'] }),
        ),
        jti: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] }),
        ),
        nbf: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1740992368] }),
        ),
        scp: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['openid', 'offline_access']],
          }),
        ),
        sub: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
        ),
        stt: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        ),
        sessionHandle: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] }),
        ),
        rsub: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
        ),
        tId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['public'] })),
        gid: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] }),
        ),
        token_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] })),
        token_use: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['access_token'] }),
        ),
      }),
      OauthErrorSchema,
    ]),
  ),
})

export const postRecipeTotpDeviceImportHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: UserIdSchema,
      deviceName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
      ),
      skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
      period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
      secretKey: Schema.String.annotate({
        jsonSchemaExamples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        deviceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['d1'] })),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
    ]),
  ),
})

export const putRecipeMultitenancyConnectionuridomainHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        connectionUriDomain: Schema.String.annotate({
          jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
        }),
      })
      const M1 = TenantInputSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const putRecipeMultitenancyConnectionuridomainV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        connectionUriDomain: Schema.String.annotate({
          jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
        }),
      })
      const M1 = TenantInputV2Schema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const postRecipeMultitenancyConnectionuridomainRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      connectionUriDomain: Schema.String.annotate({
        jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
  ),
})

export const getRecipeMultitenancyConnectionuridomainListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: StatusOKSchema,
      connectionUriDomains: Schema.Array(
        Schema.Struct({
          connectionUriDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['core-1234.supertokens.io:3567'] }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
                tenants: Schema.optionalKey(Schema.Array(TenantConfigSchema)),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getRecipeMultitenancyConnectionuridomainListV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: StatusOKSchema,
      connectionUriDomains: Schema.Array(
        Schema.Struct({
          connectionUriDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['core-1234.supertokens.io:3567'] }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
                tenants: Schema.optionalKey(Schema.Array(TenantConfigV2Schema)),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putRecipeMultitenancyAppHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({ appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }) })
      const M1 = TenantInputSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const putRecipeMultitenancyAppV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({ appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }) })
      const M1 = TenantInputV2Schema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
  ),
})

export const postRecipeMultitenancyAppRemoveHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
  ),
})

export const getRecipeMultitenancyAppListHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: StatusOKSchema,
      apps: Schema.Array(
        Schema.Struct({
          appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
          tenants: Schema.optionalKey(Schema.Array(TenantConfigSchema)),
        }),
      ),
    }),
  ),
})

export const getRecipeMultitenancyAppListV2Handler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      rid: Schema.optionalKey(Schema.String),
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: StatusOKSchema,
      apps: Schema.Array(
        Schema.Struct({
          appId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app1'] })),
          tenants: Schema.optionalKey(Schema.Array(TenantConfigV2Schema)),
        }),
      ),
    }),
  ),
})

export const getConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [21307] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(Schema.String),
      'cdi-version': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        status: Schema.optionalKey(StatusOKSchema),
        path: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/usr/lib/supertokens/config.yaml'] }),
        ),
      }),
      Schema.Struct({ status: Schema.optionalKey(Schema.Literal('NOT_ALLOWED')) }),
    ]),
  ),
})

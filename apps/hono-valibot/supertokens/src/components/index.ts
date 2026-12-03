import * as v from 'valibot'

export const UserIdSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const TenantIdSchema = v.pipe(v.string(), v.metadata({ examples: ['customer1'] }))

export type TenantId = v.InferOutput<typeof TenantIdSchema>

export const TimeJoinedSchema = v.pipe(v.number(), v.metadata({ examples: [1623918032231] }))

export type TimeJoined = v.InferOutput<typeof TimeJoinedSchema>

export const EmailSchema = v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] }))

export type Email = v.InferOutput<typeof EmailSchema>

export const PhoneNumberSchema = v.pipe(v.string(), v.metadata({ examples: ['+14155552671'] }))

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = v.pipe(v.string(), v.metadata({ examples: ['google'] }))

export type ThirdPartyId = v.InferOutput<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = v.pipe(
  v.string(),
  v.metadata({ examples: [106347997792363870000] }),
)

export type ThirdPartyUserId = v.InferOutput<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = v.picklist(['emailpassword', 'passwordless', 'thirdparty'])

export type RecipeId = v.InferOutput<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = v.partial(
  v.object({
    id: UserIdSchema,
    isPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    tenantIds: v.array(TenantIdSchema),
    timeJoined: TimeJoinedSchema,
    emails: v.array(EmailSchema),
    phoneNumbers: v.array(PhoneNumberSchema),
    thirdParty: v.array(
      v.partial(v.object({ id: ThirdPartyIdSchema, userId: ThirdPartyUserIdSchema })),
    ),
    loginMethods: v.array(
      v.partial(
        v.object({
          tenantIds: v.array(TenantIdSchema),
          recipeUserId: UserIdSchema,
          verified: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          timeJoined: TimeJoinedSchema,
          recipeId: RecipeIdSchema,
          email: EmailSchema,
          phoneNumber: PhoneNumberSchema,
          thirdParty: v.partial(
            v.object({ id: ThirdPartyIdSchema, userId: ThirdPartyUserIdSchema }),
          ),
        }),
      ),
    ),
  }),
)

export type AuthRecipeUser = v.InferOutput<typeof AuthRecipeUserSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = v.partial(
  v.object({ userId: UserIdSchema, email: EmailSchema }),
)

export type EmailVerificationVerifyTokenRequest = v.InferOutput<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = v.pipe(v.boolean(), v.metadata({ examples: [true] }))

export type IsVerified = v.InferOutput<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = v.partial(
  v.object({ id: EmailSchema, isVerified: IsVerifiedSchema }),
)

export type ThirdPartyEmail = v.InferOutput<typeof ThirdPartyEmailSchema>

export const PasswordSchema = v.pipe(v.string(), v.metadata({ examples: ['password123'] }))

export type Password = v.InferOutput<typeof PasswordSchema>

export const RoleSchema = v.pipe(v.string(), v.metadata({ examples: ['admin'] }))

export type Role = v.InferOutput<typeof RoleSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='] }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const CodeIdSchema = v.pipe(
  v.string(),
  v.description('Uniquely identifies a code'),
  v.metadata({ examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='] }),
)

export type CodeId = v.InferOutput<typeof CodeIdSchema>

export const DeviceIdSchema = v.pipe(
  v.string(),
  v.description(
    'A random identifier that should be stored on the device that started the sign in process.',
  ),
  v.metadata({ examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='] }),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = v.pipe(
  v.string(),
  v.description('A random identifier that can be used to identify the login attempt/device.'),
  v.metadata({ examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='] }),
)

export type PreAuthSessionId = v.InferOutput<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = v.pipe(
  v.string(),
  v.description('This can be used to authenticate the user when paired with the deviceId'),
  v.metadata({ examples: [456123] }),
)

export type UserInputCode = v.InferOutput<typeof UserInputCodeSchema>

export const LinkCodeSchema = v.pipe(
  v.string(),
  v.description('URL-safe string that can be used to authenticate the user, without the deviceId'),
  v.metadata({ examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'] }),
)

export type LinkCode = v.InferOutput<typeof LinkCodeSchema>

export const CodeLifetimeSchema = v.pipe(
  v.number(),
  v.description('The maximum lifetime of the code in milliseconds'),
  v.metadata({ examples: [900000] }),
)

export type CodeLifetime = v.InferOutput<typeof CodeLifetimeSchema>

export const StatusOKSchema = v.literal('OK')

export type StatusOK = v.InferOutput<typeof StatusOKSchema>

export const OauthClientSchema = v.partial(
  v.object({
    clientId: v.pipe(
      v.string(),
      v.metadata({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
    ),
    clientName: v.pipe(v.string(), v.metadata({ examples: ['Hello'] })),
    clientSecret: v.pipe(v.string(), v.metadata({ examples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] })),
    redirectUris: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['http://localhost:3000/auth/callback/ory']] }),
    ),
    grantTypes: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['authorization_code', 'refresh_token']] }),
    ),
    responseTypes: v.pipe(v.array(v.string()), v.metadata({ examples: [['code', 'id_token']] })),
    scope: v.pipe(v.string(), v.metadata({ examples: ['offline_access openid email'] })),
    audience: v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
    policyUri: v.pipe(v.string(), v.metadata({ examples: [''] })),
    allowedCorsOrigins: v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
    tosUri: v.pipe(v.string(), v.metadata({ examples: [''] })),
    clientUri: v.pipe(v.string(), v.metadata({ examples: [''] })),
    logoUri: v.pipe(v.string(), v.metadata({ examples: [''] })),
    tokenEndpointAuthMethod: v.pipe(v.string(), v.metadata({ examples: ['client_secret_post'] })),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2025-02-24T08:14:40Z'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2025-02-24T08:14:40.362463Z'] }),
    ),
    postLogoutRedirectUris: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['http://localhost:3000']] }),
    ),
    metadata: v.pipe(v.any(), v.metadata({ examples: [{}] })),
    authorizationCodeGrantAccessTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    authorizationCodeGrantIdTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    authorizationCodeGrantRefreshTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    clientCredentialsGrantAccessTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    implicitGrantAccessTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    implicitGrantIdTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    refreshTokenGrantIdTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    refreshTokenGrantAccessTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    refreshTokenGrantRefreshTokenLifespan: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['1h0m0s'] }),
    ),
    enableRefreshTokenRotation: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type OauthClient = v.InferOutput<typeof OauthClientSchema>

export const UserMetadataSchema = v.pipe(
  v.object({}),
  v.description('should be a JSON object (not a JSON literal nor an array)'),
  v.metadata({
    examples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  }),
)

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = v.pipe(
  v.object({}),
  v.description('should be a JSON object (not a JSON literal nor an array)'),
  v.metadata({ examples: [{ notifications: { sms: true }, todos: null }] }),
)

export type UserMetadataUpdate = v.InferOutput<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = v.pipe(
  v.object({}),
  v.description('should be a JSON object (not a JSON literal nor an array)'),
  v.metadata({ examples: [{ test: 123 }] }),
)

export type UserDataInJWT = v.InferOutput<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = v.pipe(
  v.object({}),
  v.description('should be a JSON object (not a JSON literal nor an array)'),
  v.metadata({ examples: [{ test: 123 }] }),
)

export type UserDataInDatabase = v.InferOutput<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = v.pipe(v.boolean(), v.metadata({ examples: [false] }))

export type EnableAntiCsrf = v.InferOutput<typeof EnableAntiCsrfSchema>

export const HandleSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] }),
)

export type Handle = v.InferOutput<typeof HandleSchema>

export const MessageSchema = v.pipe(v.string(), v.metadata({ examples: ['Error Message'] }))

export type Message = v.InferOutput<typeof MessageSchema>

export const SessionSchema = v.partial(
  v.object({
    handle: HandleSchema,
    userId: UserIdSchema,
    userDataInJWT: UserDataInJWTSchema,
    tenantId: TenantIdSchema,
    recipeUserId: UserIdSchema,
  }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const ExpirySchema = v.pipe(v.number(), v.metadata({ examples: [1637262633029] }))

export type Expiry = v.InferOutput<typeof ExpirySchema>

export const TimeCreatedSchema = v.pipe(v.number(), v.metadata({ examples: [1637262633029] }))

export type TimeCreated = v.InferOutput<typeof TimeCreatedSchema>

export const CookieInfoSchema = v.partial(
  v.object({ token: TokenSchema, expiry: ExpirySchema, createdTime: TimeCreatedSchema }),
)

export type CookieInfo = v.InferOutput<typeof CookieInfoSchema>

export const SessionHandlesSchema = v.array(HandleSchema)

export type SessionHandles = v.InferOutput<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = v.pipe(
  v.object({}),
  v.description('The payload of the JWT, should be a JSON object.'),
  v.metadata({ examples: [{ 'custom-claim': '' }] }),
)

export type CreateJWTPayload = v.InferOutput<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = v.pipe(
  v.literal('RS256'),
  v.description('The algorithm to use when creating the JWT.'),
)

export type CreateJWTAlgorithm = v.InferOutput<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = v.pipe(
  v.string(),
  v.description('This is used as the value for the issuer claim in the JWT payload.'),
  v.metadata({ examples: ['https://api.test.com/'] }),
)

export type JwksDomain = v.InferOutput<typeof JwksDomainSchema>

export const JwtValiditySchema = v.pipe(
  v.number(),
  v.description('Duration in seconds, used to calculate JWT expiry'),
  v.metadata({ examples: [86400] }),
)

export type JwtValidity = v.InferOutput<typeof JwtValiditySchema>

export const JwkSchema = v.pipe(
  v.partial(
    v.object({
      alg: CreateJWTAlgorithmSchema,
      kty: v.pipe(v.string(), v.metadata({ examples: ['RSA'] })),
      use: v.pipe(v.string(), v.metadata({ examples: ['sig'] })),
      kid: v.pipe(v.string(), v.description('Unique identifier for the JWK')),
      x5c: v.pipe(v.array(v.string()), v.description('X.509 Certificate Chain')),
    }),
  ),
  v.description('A JWK that can be used to verify a JWT'),
)

export type Jwk = v.InferOutput<typeof JwkSchema>

export const UnauthorisedResponseSchema = v.literal('UNAUTHORISED')

export type UnauthorisedResponse = v.InferOutput<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = v.partial(
  v.object({ status: UnauthorisedResponseSchema, message: MessageSchema }),
)

export type UnauthorisedMessageResponse = v.InferOutput<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = v.literal('Hello')

export type HelloResponse = v.InferOutput<typeof HelloResponseSchema>

export const StatusOKResponseSchema = v.partial(v.object({ status: v.literal('OK') }))

export type StatusOKResponse = v.InferOutput<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = v.partial(
  v.object({ status: v.literal('WRONG_CREDENTIALS_ERROR') }),
)

export type WrongCredentialsResponse = v.InferOutput<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = v.partial(
  v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') }),
)

export type UnknownUserIdResponse = v.InferOutput<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = v.partial(
  v.object({ status: v.literal('UNKNOWN_ROLE_ERROR') }),
)

export type UnknownRoleResponse = v.InferOutput<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = v.literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponse = v.InferOutput<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = v.literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponse = v.InferOutput<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = v.literal('Internal Error')

export type InternalError = v.InferOutput<typeof InternalErrorSchema>

export const NotFoundSchema = v.literal('Not Found')

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const MethodNotSupportedSchema = v.literal('Method not supported')

export type MethodNotSupported = v.InferOutput<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = v.string()

export type InvalidJSON = v.InferOutput<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = v.literal('Invalid API key')

export type RequestUnauthorised = v.InferOutput<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = v.literal('License Error')

export type LicenseError = v.InferOutput<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = v.object({
  thirdPartyId: v.string(),
  name: v.optional(v.string()),
  clients: v.optional(
    v.array(
      v.partial(
        v.object({
          clientType: v.string(),
          clientId: v.string(),
          clientSecret: v.string(),
          scope: v.array(v.string()),
          forcePKCE: v.boolean(),
          additionalConfig: v.object({}),
        }),
      ),
    ),
  ),
  authorizationEndpoint: v.optional(v.string()),
  authorizationEndpointQueryParams: v.optional(v.object({})),
  tokenEndpoint: v.optional(v.string()),
  tokenEndpointBodyParams: v.optional(v.object({})),
  userInfoEndpoint: v.optional(v.string()),
  userInfoEndpointQueryParams: v.optional(v.object({})),
  userInfoEndpointHeaders: v.optional(v.object({})),
  jwksURI: v.optional(v.string()),
  oidcDiscoveryEndpoint: v.optional(v.string()),
  requireEmail: v.optional(v.boolean(), true),
  userInfoMap: v.optional(
    v.partial(
      v.object({
        fromIdTokenPayload: v.partial(
          v.object({ userId: v.string(), email: v.string(), emailVerified: v.string() }),
        ),
        fromUserInfoAPI: v.partial(
          v.object({ userId: v.string(), email: v.string(), emailVerified: v.string() }),
        ),
      }),
    ),
  ),
})

export type ThirdPartyProviderConfig = v.InferOutput<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] })),
)

export type FirstFactors = v.InferOutput<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['otp-phone'] })),
)

export type RequiredSecondaryFactors = v.InferOutput<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = v.partial(
  v.object({
    emailPasswordEnabled: v.boolean(),
    thirdPartyEnabled: v.boolean(),
    passwordlessEnabled: v.boolean(),
    firstFactors: FirstFactorsSchema,
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema,
    coreConfig: v.object({}),
  }),
)

export type TenantInput = v.InferOutput<typeof TenantInputSchema>

export const TenantInputV2Schema = v.partial(
  v.object({
    firstFactors: FirstFactorsSchema,
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema,
    coreConfig: v.object({}),
  }),
)

export type TenantInputV2 = v.InferOutput<typeof TenantInputV2Schema>

export const TenantConfigSchema = v.object({
  tenantId: TenantIdSchema,
  emailPassword: v.object({ enabled: v.boolean() }),
  thirdParty: v.object({
    enabled: v.boolean(),
    providers: v.optional(v.array(ThirdPartyProviderConfigSchema)),
  }),
  passwordless: v.object({ enabled: v.boolean() }),
  firstFactors: v.optional(FirstFactorsSchema),
  requiredSecondaryFactors: v.optional(RequiredSecondaryFactorsSchema),
  coreConfig: v.object({}),
})

export type TenantConfig = v.InferOutput<typeof TenantConfigSchema>

export const TenantConfigV2Schema = v.object({
  tenantId: TenantIdSchema,
  thirdParty: v.partial(v.object({ providers: v.array(ThirdPartyProviderConfigSchema) })),
  firstFactors: v.optional(FirstFactorsSchema),
  requiredSecondaryFactors: v.optional(RequiredSecondaryFactorsSchema),
  coreConfig: v.object({}),
})

export type TenantConfigV2 = v.InferOutput<typeof TenantConfigV2Schema>

export const OauthErrorSchema = v.object({
  status: v.literal('OAUTH_ERROR'),
  error: v.string(),
  errorDescription: v.string(),
  statusCode: v.pipe(v.number(), v.integer()),
})

export type OauthError = v.InferOutput<typeof OauthErrorSchema>

export const RidParamsSchema = v.string()
export const ApiKeyParamsSchema = v.string()
export const ThirdPartyRidParamsSchema = v.string()
export const PasswordlessRidParamsSchema = v.string()
export const EmailVerificationRidParamsSchema = v.string()
export const MultitenancyRidParamsSchema = v.string()
export const OauthRidParamsSchema = v.string()
export const UserMetadataRidParamsSchema = v.string()
export const UserRolesRidParamsSchema = v.string()
export const SessionRidParamsSchema = v.string()
export const JwtRIDParamsSchema = v.string()
export const UserIdMappingRidParamsSchema = v.string()
export const DashboardRidParamsSchema = v.string()
export const TotpRidParamsSchema = v.string()
export const AccountLinkingRidParamsSchema = v.string()
export const CdiVersionParamsSchema = v.string()
export const PaginationTokenParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const TimeJoinedOrderParamsSchema = v.picklist(['ASC', 'DESC'])
export const EmailParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] }))
export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
)
export const UserIdRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
)
export const RoleRequiredParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['admin'] }))
export const PermissionRequiredParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['permission'] }),
)
export const IncludeRecipeIdsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['val1,val2,val3..'] }),
)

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

import { defineHandler } from 'hono/factory'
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

export const getAppidAppIdRecipeAccountlinkingUserPrimaryCheckHandler = defineHandler({
  query: v.object({
    recipeUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
  ]),
})

export const getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler = defineHandler({
  query: v.object({
    primaryUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
    recipeUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
    v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserPrimaryHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    recipeUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        user: AuthRecipeUserSchema,
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserLinkHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    primaryUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
    recipeUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        user: AuthRecipeUserSchema,
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        description: v.string(),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        user: AuthRecipeUserSchema,
        description: v.string(),
      }),
    ),
    v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserUnlinkHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    recipeUserId: v.pipe(
      v.string(),
      v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    ),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        wasRecipeUserDeleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        wasLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  ]),
})

export const putAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    existingDeviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
    newDeviceName: v.pipe(
      v.string(),
      v.metadata({ examples: ['A better name for my TOTP device'] }),
    ),
  }),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema })),
    v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
    v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
  ]),
})

export const postAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
    skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
    period: v.pipe(v.number(), v.metadata({ examples: [30] })),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        secret: v.pipe(v.string(), v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] })),
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
  ]),
})

export const getAppidAppIdRecipeTotpDeviceListHandler = defineHandler({
  query: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.object({
      status: StatusOKSchema,
      devices: v.optional(
        v.array(
          v.partial(
            v.object({
              name: v.string(),
              period: v.number(),
              skew: v.number(),
              verified: v.boolean(),
            }),
          ),
        ),
      ),
    }),
  ]),
})

export const postAppidAppIdRecipeTotpDeviceRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didDeviceExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  ]),
})

export const postAppidAppIdTenantIdRecipeTotpVerifyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
    allowUnverifiedDevices: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema })),
    v.partial(
      v.object({
        status: v.literal('INVALID_TOTP_ERROR'),
        currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
    v.partial(
      v.object({
        status: v.literal('LIMIT_REACHED_ERROR'),
        retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
        currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
  ]),
})

export const postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
    totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        wasAlreadyVerified: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
    v.partial(
      v.object({
        status: v.literal('INVALID_TOTP_ERROR'),
        currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('LIMIT_REACHED_ERROR'),
        retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
        currentNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
  ]),
})

export const getAppidAppIdRecipeUseridMapHandler = defineHandler({
  query: v.object({
    userId: v.string(),
    userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.object({
      status: StatusOKSchema,
      superTokensUserId: UserIdSchema,
      externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
      externalUserIdInfo: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
      ),
    }),
    v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
  ]),
})

export const postAppidAppIdRecipeUseridMapHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    superTokensUserId: UserIdSchema,
    externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
    externalUserIdInfo: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
    ),
    force: v.optional(v.boolean()),
  }),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema })),
    v.partial(v.object({ status: v.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR') })),
    v.partial(
      v.object({
        status: v.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR'),
        doesSuperTokensUserIdExist: v.boolean(),
        doesExternalUserIdExist: v.boolean(),
      }),
    ),
  ]),
})

export const postAppidAppIdRecipeUseridMapRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
    force: v.optional(v.boolean()),
  }),
  response: v.partial(v.object({ status: StatusOKSchema, didMappingExist: v.boolean() })),
})

export const putAppidAppIdRecipeUseridExternalUserIdInfoHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
    externalUserIdInfo: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['new external userId info'] }),
    ),
  }),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema })),
    v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    v.object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        consumedDevice: v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
          email: v.optional(EmailSchema),
          phoneNumber: v.optional(PhoneNumberSchema),
        }),
      }),
    ),
    v.partial(
      v.object({
        status: v.picklist(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
        failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    v.object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        user: AuthRecipeUserSchema,
        recipeUserId: UserIdSchema,
        consumedDevice: v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
          email: v.optional(EmailSchema),
          phoneNumber: v.optional(PhoneNumberSchema),
        }),
      }),
    ),
    v.partial(
      v.object({
        status: v.picklist(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR']),
        failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
        maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.pipe(
      v.object({ email: EmailSchema, userInputCode: v.optional(UserInputCodeSchema) }),
      v.metadata({ examples: [{ email: 'test@example.com' }] }),
    ),
    v.object({ phoneNumber: PhoneNumberSchema, userInputCode: v.optional(UserInputCodeSchema) }),
    v.object({ deviceId: DeviceIdSchema, userInputCode: v.optional(UserInputCodeSchema) }),
  ]),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        preAuthSessionId: PreAuthSessionIdSchema,
        codeId: CodeIdSchema,
        deviceId: DeviceIdSchema,
        userInputCode: UserInputCodeSchema,
        linkCode: LinkCodeSchema,
        timeCreated: TimeCreatedSchema,
        codeLifetime: CodeLifetimeSchema,
      }),
    ),
    v.partial(
      v.object({
        status: v.picklist(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR']),
      }),
    ),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.object({ codeId: CodeIdSchema }),
    v.object({ preAuthSessionId: PreAuthSessionIdSchema }),
  ]),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const getAppidAppIdTenantIdRecipeSigninupCodesHandler = defineHandler({
  query: v.partial(
    v.object({
      email: v.string(),
      phoneNumber: PhoneNumberSchema,
      deviceId: DeviceIdSchema,
      preAuthSessionId: PreAuthSessionIdSchema,
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      devices: v.array(
        v.partial(
          v.object({
            preAuthSessionId: PreAuthSessionIdSchema,
            failedCodeInputAttemptCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
            email: EmailSchema,
            phoneNumber: PhoneNumberSchema,
            codes: v.array(
              v.partial(
                v.object({
                  codeId: CodeIdSchema,
                  timeCreated: TimeCreatedSchema,
                  codeLifetime: CodeLifetimeSchema,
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
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([v.object({ email: EmailSchema }), v.object({ phoneNumber: PhoneNumberSchema })]),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const getAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
      email: EmailSchema,
      phoneNumber: PhoneNumberSchema,
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
    v.partial(
      v.object({
        status: v.picklist([
          'UNKNOWN_USER_ID_ERROR',
          'UNKNOWN_EMAIL_ERROR',
          'UNKNOWN_PHONE_NUMBER_ERROR',
        ]),
      }),
    ),
  ]),
})

export const putAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.pipe(
    v.looseObject({
      recipeUserId: v.optional(UserIdSchema),
      email: v.optional(v.nullable(EmailSchema)),
      phoneNumber: v.optional(v.nullable(PhoneNumberSchema)),
    }),
    v.check((input) => ['userId'].every((key) => key in input)),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: v.picklist([
          'OK',
          'UNKNOWN_USER_ID_ERROR',
          'EMAIL_ALREADY_EXISTS_ERROR',
          'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
        ]),
      }),
    ),
    v.partial(
      v.object({
        status: v.picklist([
          'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
          'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
        ]),
        reason: v.string(),
      }),
    ),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ email: EmailSchema, password: PasswordSchema })),
  response: v.union([
    v.partial(
      v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema, recipeUserId: UserIdSchema }),
    ),
    WrongCredentialsResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeSignupHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ email: EmailSchema, password: PasswordSchema })),
  response: v.union([
    v.partial(
      v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema, recipeUserId: UserIdSchema }),
    ),
    v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
  ]),
})

export const getAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  query: v.partial(v.object({ email: EmailSchema, userId: UserIdSchema })),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
    v.partial(v.object({ status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']) })),
  ]),
})

export const putAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({ recipeUserId: UserIdSchema, email: EmailSchema, password: PasswordSchema }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: v.picklist(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR']),
      }),
    ),
    v.partial(
      v.object({ status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'), reason: v.string() }),
    ),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ userId: UserIdSchema, email: EmailSchema }),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
    UnknownUserIdResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      method: v.literal('token'),
      token: TokenSchema,
      newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpassword123'] })),
    }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema })),
    v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      email: EmailSchema,
      passwordHash: v.pipe(v.string(), v.metadata({ examples: ['passwordHash'] })),
      hashingAlgorithm: v.picklist(['argon2', 'bcrypt', 'firebase_scrypt']),
    }),
  ),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      user: AuthRecipeUserSchema,
      didUserAlreadyExist: v.boolean(),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ token: TokenSchema })),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
    v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      thirdPartyId: ThirdPartyIdSchema,
      thirdPartyUserId: ThirdPartyUserIdSchema,
      email: ThirdPartyEmailSchema,
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        user: AuthRecipeUserSchema,
        recipeUserId: UserIdSchema,
      }),
    ),
    v.partial(
      v.object({ status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'), reason: v.string() }),
    ),
  ]),
})

export const getAppidAppIdTenantIdRecipeUserHandler3 = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
      thirdPartyId: ThirdPartyIdSchema,
      thirdPartyUserId: ThirdPartyUserIdSchema,
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
    v.partial(
      v.object({ status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']) }),
    ),
  ]),
})

export const getAppidAppIdTenantIdRecipeUsersByEmailHandler = defineHandler({
  query: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) })),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
    v.partial(v.object({ status: v.literal('EMAIL_ALREADY_VERIFIED_ERROR') })),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: v.partial(v.object({ status: v.literal('OK') })),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ method: v.literal('token'), token: TokenSchema })),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema })),
    v.partial(v.object({ status: v.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR') })),
  ]),
})

export const getAppidAppIdRecipeUserEmailVerifyHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
      email: v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, isVerified: IsVerifiedSchema })),
})

export const postAppidAppIdRecipeUserEmailVerifyRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: v.partial(v.object({ status: v.literal('OK') })),
})

export const getAppidAppIdRecipeUserMetadataHandler = defineHandler({
  query: v.object({
    userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })),
})

export const putAppidAppIdRecipeUserMetadataHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ userId: UserIdSchema, metadataUpdate: UserMetadataUpdateSchema })),
  response: v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })),
})

export const postAppidAppIdRecipeUserMetadataRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ userId: UserIdSchema })),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const putAppidAppIdTenantIdRecipeUserRoleHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ userId: UserIdSchema, role: RoleSchema }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didUserAlreadyHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    UnknownRoleResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeUserRoleRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ userId: UserIdSchema, role: RoleSchema }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didUserHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    UnknownRoleResponseSchema,
  ]),
})

export const getAppidAppIdTenantIdRecipeUserRolesHandler = defineHandler({
  query: v.object({
    userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, roles: v.array(RoleSchema) })),
})

export const getAppidAppIdTenantIdRecipeRoleUsersHandler = defineHandler({
  query: v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, users: v.array(UserIdSchema) })),
    UnknownRoleResponseSchema,
  ]),
})

export const putAppidAppIdRecipeRoleHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    role: RoleSchema,
    permissions: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] })))),
  }),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      createdNewRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
})

export const getAppidAppIdRecipeRolePermissionsHandler = defineHandler({
  query: v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
      }),
    ),
    UnknownRoleResponseSchema,
  ]),
})

export const postAppidAppIdRecipeRolePermissionsRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    role: RoleSchema,
    permissions: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] })))),
  }),
  response: v.union([v.partial(v.object({ status: StatusOKSchema })), UnknownRoleResponseSchema]),
})

export const getAppidAppIdRecipePermissionRolesHandler = defineHandler({
  query: v.object({ permission: v.pipe(v.string(), v.metadata({ examples: ['permission'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
    }),
  ),
})

export const postAppidAppIdRecipeRoleRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ role: RoleSchema }),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      didRoleExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
})

export const getAppidAppIdRecipeRolesHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
    }),
  ),
})

export const postAppidAppIdTenantIdRecipeSessionHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      userId: UserIdSchema,
      userDataInJWT: UserDataInJWTSchema,
      userDataInDatabase: UserDataInDatabaseSchema,
      enableAntiCsrf: EnableAntiCsrfSchema,
      useDynamicSigningKey: v.pipe(
        v.boolean(),
        v.description(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      session: SessionSchema,
      accessToken: CookieInfoSchema,
      refreshToken: CookieInfoSchema,
      antiCsrfToken: TokenSchema,
    }),
  ),
})

export const getAppidAppIdRecipeSessionHandler = defineHandler({
  query: v.partial(v.object({ sessionHandle: HandleSchema })),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        userDataInDatabase: UserDataInDatabaseSchema,
        userDataInJWT: UserDataInJWTSchema,
        userId: UserIdSchema,
        expiry: ExpirySchema,
        timeCreated: TimeCreatedSchema,
        sessionHandle: HandleSchema,
        tenantId: TenantIdSchema,
      }),
    ),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeSessionRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.partial(v.object({ sessionHandles: SessionHandlesSchema })),
    v.object({ userId: UserIdSchema, revokeAcrossAllTenants: v.optional(v.boolean()) }),
  ]),
  response: v.partial(
    v.object({ status: StatusOKSchema, sessionHandlesRevoked: SessionHandlesSchema }),
  ),
})

export const postAppidAppIdRecipeSessionVerifyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      accessToken: TokenSchema,
      enableAntiCsrf: EnableAntiCsrfSchema,
      doAntiCsrfCheck: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      checkDatabase: v.pipe(
        v.boolean(),
        v.description(
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        ),
        v.metadata({ examples: [false] }),
      ),
      antiCsrfToken: TokenSchema,
    }),
  ),
  response: v.union([
    v.partial(
      v.object({ status: StatusOKSchema, session: SessionSchema, accessToken: CookieInfoSchema }),
    ),
    UnauthorisedMessageResponseSchema,
    v.partial(v.object({ status: TryRefreshTokenResponseSchema, message: MessageSchema })),
  ]),
})

export const postAppidAppIdRecipeSessionRefreshHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    refreshToken: TokenSchema,
    enableAntiCsrf: EnableAntiCsrfSchema,
    antiCsrfToken: v.optional(TokenSchema),
    useDynamicSigningKey: v.boolean(),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        session: SessionSchema,
        accessToken: CookieInfoSchema,
        refreshToken: CookieInfoSchema,
        antiCsrfToken: TokenSchema,
      }),
    ),
    v.partial(
      v.object({
        status: TokenTheftResponseSchema,
        session: v.partial(v.object({ handle: HandleSchema, userId: UserIdSchema })),
      }),
    ),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const getAppidAppIdTenantIdRecipeSessionUserHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
      fetchAcrossAllTenants: v.picklist(['true', 'false']),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, sessionHandles: SessionHandlesSchema })),
})

export const postAppidAppIdRecipeSessionRegenerateHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ accessToken: TokenSchema, userDataInJWT: UserDataInJWTSchema })),
  response: v.union([
    v.partial(
      v.object({ status: StatusOKSchema, session: SessionSchema, accessToken: CookieInfoSchema }),
    ),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const getAppidAppIdRecipeSessionDataHandler = defineHandler({
  query: v.partial(v.object({ sessionHandle: HandleSchema })),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, userDataInDatabase: UserDataInDatabaseSchema })),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const putAppidAppIdRecipeSessionDataHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({ sessionHandle: HandleSchema, userDataInDatabase: UserDataInDatabaseSchema }),
  ),
  response: v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
})

export const postAppidAppIdRecipeJwtHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      payload: CreateJWTPayloadSchema,
      algorithm: CreateJWTAlgorithmSchema,
      jwksDomain: JwksDomainSchema,
      validity: JwtValiditySchema,
      useStaticSigningKey: v.pipe(
        v.boolean(),
        v.description(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        jwt: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
            ],
          }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('UNSUPPORTED_ALGORITHM_ERROR') })),
  ]),
})

export const getAppidAppIdRecipeJwtJwksHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: v.literal('OK'), keys: v.array(JwkSchema) })),
})

export const getAppidAppIdWellKnownJwksJsonHandler = defineHandler({
  response: v.partial(v.object({ keys: v.array(JwkSchema) })),
})

export const getAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  query: v.partial(v.object({ sessionHandle: HandleSchema })),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, userDataInJWT: UserDataInJWTSchema })),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const putAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ sessionHandle: HandleSchema, userDataInJWT: UserDataInJWTSchema })),
  response: v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
})

export const putAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.union([
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
      }),
    ),
    v.partial(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: ['ue21r-fw32r3-d121-d1'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
      }),
    ),
  ]),
  response: v.union([
    v.partial(
      v.object({
        status: v.literal('OK'),
        user: v.partial(
          v.object({
            userId: v.pipe(v.string(), v.metadata({ examples: ['r23r-f235th54-g3413gf-r32dr2'] })),
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            timeCreated: v.pipe(v.number(), v.metadata({ examples: [391238234792] })),
          }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
    v.partial(
      v.object({
        status: v.literal('PASSWORD_WEAK_ERROR'),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Your password must have at least 8 characters'] }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
    v.partial(v.object({ status: v.literal('UNKNOWN_USER_ERROR') })),
  ]),
})

export const postAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: v.literal('OK'),
        user: v.partial(
          v.object({
            userId: v.pipe(v.string(), v.metadata({ examples: ['example-userid'] })),
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            timeCreated: v.pipe(v.number(), v.metadata({ examples: [1231321231] })),
          }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
    v.partial(
      v.object({
        status: v.literal('PASSWORD_WEAK_ERROR'),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Your password must have at least 8 characters'] }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
  ]),
})

export const deleteAppidAppIdRecipeDashboardUserHandler = defineHandler({
  query: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
      userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema, didUserExist: v.boolean() })),
})

export const getAppidAppIdRecipeDashboardUsersHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(
    v.object({
      status: v.literal('OK'),
      users: v.array(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            userId: v.pipe(v.string(), v.metadata({ examples: ['uf2323-f223r233-f23-f23-f2f32'] })),
            timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
            isSuspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          }),
        ),
      ),
    }),
  ),
})

export const postAppidAppIdRecipeDashboardSessionVerifyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      sessionId: v.pipe(v.string(), v.metadata({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
    }),
  ),
  response: v.union([
    v.partial(v.object({ status: v.literal('OK'), email: v.string() })),
    v.partial(
      v.object({
        status: v.literal('USER_SUSPENDED_ERROR'),
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
            ],
          }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('INVAlID_SESSION_ERROR') })),
  ]),
})

export const deleteAppidAppIdRecipeDashboardSessionHandler = defineHandler({
  query: v.partial(
    v.object({
      sessionId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const postAppidAppIdRecipeDashboardSigninHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
      password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: v.literal('OK'),
        sessionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.partial(
      v.object({
        status: v.literal('USER_SUSPENDED_ERROR'),
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
            ],
          }),
        ),
      }),
    ),
    v.partial(v.object({ status: v.literal('INVAlID_CREDENTIALS_ERROR') })),
  ]),
})

export const getAppidAppIdRecipeDashboardUserSessionsHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.partial(
    v.object({
      sessions: v.array(
        v.partial(
          v.object({
            userId: UserIdSchema,
            sessionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
            ),
            timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
            expiry: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
          }),
        ),
      ),
    }),
  ),
})

export const getAppidAppIdApiversionHandler = defineHandler({
  query: v.partial(
    v.object({
      websiteDomain: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
      apiDomain: v.pipe(v.string(), v.metadata({ examples: ['https://api.example.com'] })),
    }),
  ),
  header: v.partial(v.object({ authorization: v.string() })),
  response: v.partial(
    v.object({ versions: v.array(v.pipe(v.string(), v.metadata({ examples: [['2.13']] }))) }),
  ),
})

export const getAppidAppIdTenantIdIndexHandler = defineHandler({ response: HelloResponseSchema })

export const getAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const putAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const postAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const deleteAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const getAppidAppIdTelemetryHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.union([
    v.partial(
      v.object({
        exists: v.literal(true),
        telemetryId: v.pipe(
          v.string(),
          v.metadata({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] }),
        ),
      }),
    ),
    v.partial(v.object({ exists: v.pipe(v.boolean(), v.metadata({ examples: [[false]] })) })),
  ]),
})

export const getAppidAppIdTenantIdUsersCountHandler = defineHandler({
  query: v.object({
    includeRecipeIds: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
    ),
    includeAllTenants: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      count: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
    }),
  ),
})

export const getAppidAppIdUsersCountActiveHandler = defineHandler({
  query: v.object({
    since: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [1679875200000] }),
    ),
  }),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      count: v.pipe(v.number(), v.metadata({ examples: [100000] })),
    }),
  ),
})

export const getAppidAppIdTenantIdUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      includeRecipeIds: v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
      paginationToken: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      timeJoinedOrder: v.picklist(['ASC', 'DESC']),
      email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
      phone: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [911234567890] }),
      ),
      recipe: v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] })),
      provider: v.pipe(v.string(), v.metadata({ examples: ['google'] })),
    }),
  ),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      users: v.array(v.partial(v.strictObject({ user: AuthRecipeUserSchema }))),
      nextPaginationToken: PaginationTokenSchema,
    }),
  ),
})

export const postAppidAppIdUserRemoveHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  json: v.object({
    userId: UserIdSchema,
    removeAllLinkedAccounts: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  }),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const getAppidAppIdUserSearchTagsHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      tags: v.array(v.pipe(v.string(), v.metadata({ examples: [['email', 'phone', 'provider']] }))),
    }),
  ),
})

export const getAppidAppIdEeFeatureflagHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      features: v.pipe(v.array(v.string()), v.metadata({ examples: [['feature_1', 'feature_2']] })),
      usageStats: v.object({}),
    }),
  ),
})

export const getAppidAppIdEeLicenseHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('NO_LICENSE_KEY_FOUND_ERROR') })),
  ]),
})

export const putAppidAppIdEeLicenseHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  json: v.partial(
    v.object({
      licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
    }),
  ),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema })),
    v.partial(v.object({ status: v.literal('MISSING_EE_FOLDER_ERROR') })),
    v.partial(v.object({ status: v.literal('INVALID_LICENSE_KEY_ERROR') })),
  ]),
})

export const deleteAppidAppIdEeLicenseHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(v.object({ status: StatusOKSchema })),
})

export const getAppidAppIdUserIdHandler = defineHandler({
  query: v.partial(
    v.object({
      userId: v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
    }),
  ),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.union([
    v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
    v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
  ]),
})

export const getAppidAppIdTenantIdUsersByAccountinfoHandler = defineHandler({
  query: v.object({
    email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
    phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+911234567890'] }))),
    thirdPartyId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
    thirdPartyUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
    doUnionOfAccountInfo: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) })),
})

export const getAppidAppIdRequestsStatsHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.partial(
    v.object({
      status: StatusOKSchema,
      atMinute: v.pipe(v.number(), v.metadata({ examples: [16382348] })),
      averageRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [10.5] }))),
      peakRequestsPerSecond: v.array(v.pipe(v.number(), v.metadata({ examples: [20] }))),
    }),
  ),
})

export const putAppidAppIdRecipeMultitenancyTenantHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputSchema]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const putAppidAppIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputV2Schema]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigSchema]),
    v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
  ]),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), TenantConfigV2Schema]),
    v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
  ]),
})

export const getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({
    status: StatusOKSchema,
    config: v.array(
      v.partial(
        v.object({
          key: v.pipe(v.string(), v.metadata({ examples: ['password_reset_token_lifetime'] })),
          valueType: v.pipe(
            v.nullable(v.picklist(['string', 'number', 'boolean'])),
            v.metadata({ examples: ['number'] }),
          ),
          value: v.pipe(
            v.nullable(v.union([v.string(), v.number(), v.boolean()])),
            v.metadata({ examples: [3600000] }),
          ),
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
              ],
            }),
          ),
          isDifferentAcrossTenants: v.boolean(),
          possibleValues: v.nullable(v.array(v.string())),
          isNullable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          defaultValue: v.pipe(
            v.nullable(v.union([v.string(), v.number(), v.boolean()])),
            v.metadata({ examples: [3600000] }),
          ),
          isPluginProperty: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          isPluginPropertyEditable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
  }),
})

export const postAppidAppIdRecipeMultitenancyTenantRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ tenantId: TenantIdSchema }),
  response: v.object({ status: StatusOKSchema, didExist: v.boolean() }),
})

export const getAppidAppIdRecipeMultitenancyTenantListHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigSchema) }),
})

export const getAppidAppIdRecipeMultitenancyTenantListV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigV2Schema) }),
})

export const putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    config: ThirdPartyProviderConfigSchema,
    skipValidation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  }),
  response: v.union([
    v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
    v.object({ status: v.literal('CONFIG_VALIDATION_ERROR'), reason: v.string() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ thirdPartyId: ThirdPartyIdSchema }),
  response: v.union([v.partial(v.object({ status: StatusOKSchema, didConfigExist: v.boolean() }))]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ recipeUserId: UserIdSchema }),
  response: v.union([
    v.object({ status: StatusOKSchema, wasAlreadyAssociated: v.boolean() }),
    v.object({
      status: v.picklist([
        'UNKNOWN_USER_ID_ERROR',
        'EMAIL_ALREADY_EXISTS_ERROR',
        'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
        'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
      ]),
    }),
    v.partial(v.object({ status: v.literal('ASSOCIATION_NOT_ALLOWED_ERROR'), reason: v.string() })),
  ]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ recipeUserId: UserIdSchema }),
  response: v.object({ status: StatusOKSchema, wasAssociated: v.boolean() }),
})

export const getAppidAppIdRecipeOauthClientsHandler = defineHandler({
  query: v.object({ clientId: v.string() }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: OauthClientSchema,
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: OauthClientSchema,
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthClientsListHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [250] }),
      ),
      pageToken: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
      clientName: v.pipe(v.string(), v.metadata({ examples: ['My App'] })),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        clients: v.array(OauthClientSchema),
        nextPaginationToken: v.string(),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthClientsRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.metadata({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
      ),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthRequestsConsentHandler = defineHandler({
  query: v.object({
    consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        client: OauthClientSchema,
        requestedScope: v.array(v.string()),
        requestedAudience: v.array(v.string()),
        requestedClaims: v.partial(
          v.object({
            idToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
          }),
        ),
        loginHint: v.string(),
        uiLocales: v.array(v.string()),
        acrValues: v.array(v.string()),
        subject: v.string(),
        requestUrl: v.string(),
        skip: v.boolean(),
        clientId: v.string(),
        redirectUri: v.string(),
        forceSubjectIdentifier: v.string(),
        requestedAccessTokenAudience: v.array(v.string()),
        context: v.object({}),
        sessionId: v.string(),
        loginSessionId: v.string(),
        loginChallenge: v.string(),
        loginRequestedAt: v.string(),
        consentRequestedAt: v.string(),
        consentChallenge: v.string(),
        consentSkip: v.boolean(),
        consentRemember: v.boolean(),
        consentRememberFor: v.pipe(v.number(), v.integer()),
        consentError: v.partial(v.object({ name: v.string(), description: v.string() })),
        consentErrorDebug: v.string(),
        consentErrorDescription: v.string(),
        consentErrorHint: v.string(),
        consentErrorCode: v.string(),
        consentStatusCode: v.pipe(v.number(), v.integer()),
        sessionIdToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
        sessionAccessToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
        sessionToken: v.partial(v.object({ property1: v.string(), property2: v.string() })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler = defineHandler({
  query: v.object({
    consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      context: v.object({}),
      grantAccessTokenAudience: v.array(v.string()),
      grantScope: v.array(v.string()),
      handledAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2019-08-24T14:15:22Z'] }),
      ),
      remember: v.boolean(),
      rememberFor: v.pipe(v.number(), v.integer()),
      session: v.partial(v.object({ accessToken: v.any(), idToken: v.any() })),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler = defineHandler({
  query: v.object({
    consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
  }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      error: v.string(),
      errorDebug: v.string(),
      errorDescription: v.string(),
      errorHint: v.string(),
      statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthRequestsLoginHandler = defineHandler({
  query: v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        challenge: v.string(),
        client: OauthClientSchema,
        oidcContext: v.partial(
          v.object({
            acrValues: v.array(v.string()),
            display: v.string(),
            idTokenHintClaims: v.object({}),
            loginHint: v.string(),
            uiLocales: v.array(v.string()),
            requestUrl: v.string(),
            requestedAccessTokenAudience: v.array(v.string()),
            requestedScope: v.array(v.string()),
            sessionId: v.string(),
            skip: v.boolean(),
            subject: v.string(),
          }),
        ),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler = defineHandler({
  query: v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    acr: v.optional(v.string()),
    amr: v.optional(v.array(v.string())),
    context: v.optional(v.nullable(v.string())),
    extendSessionLifespan: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    forceSubjectIdentifier: v.optional(v.string()),
    identityProviderSessionId: v.optional(v.string()),
    remember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
    rememberFor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] }))),
    subject: v.string(),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/login?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler = defineHandler({
  query: v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      error: v.string(),
      errorDebug: v.string(),
      errorDescription: v.string(),
      errorHint: v.string(),
      statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/login?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ challenge: v.string() })),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ challenge: v.string() })),
  response: v.union([v.partial(v.object({ status: StatusOKSchema })), OauthErrorSchema]),
})

export const postAppidAppIdRecipeOauthSessionRevokeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ sessionHandle: v.string() })),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokenRevokeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(v.object({ token: v.string() })),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokensRevokeHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      client_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
      ),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokenHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.partial(
    v.object({
      iss: v.pipe(v.string(), v.metadata({ examples: ['https://api.auth.com'] })),
      inputBody: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
      useStaticSigningKey: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      authorizationHeader: v.pipe(v.string(), v.metadata({ examples: ['Bearer 1234567890'] })),
    }),
  ),
  response: v.union([
    v.object({
      status: StatusOKSchema,
      access_token: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
          ],
        }),
      ),
      expires_in: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3599] })),
      ),
      id_token: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
            ],
          }),
        ),
      ),
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
            ],
          }),
        ),
      ),
      scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['openid offline_access'] }))),
      token_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['bearer'] }))),
    }),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthSessionsLogoutHandler = defineHandler({
  query: v.partial(
    v.object({
      clientId: v.pipe(
        v.string(),
        v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
      ),
      idTokenHint: v.string(),
      postLogoutRedirectUri: v.string(),
      state: v.string(),
    }),
  ),
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        redirectTo: v.pipe(v.string(), v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthIntrospectHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ token: v.string() }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        active: v.boolean(),
        iat: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740992368] })),
        exp: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740995969] })),
        client_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
        ),
        iss: v.pipe(v.string(), v.metadata({ examples: ['http://localhost:3001/auth'] })),
        jti: v.pipe(v.string(), v.metadata({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] })),
        nbf: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1740992368] })),
        scp: v.pipe(v.array(v.string()), v.metadata({ examples: [['openid', 'offline_access']] })),
        sub: v.pipe(v.string(), v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })),
        stt: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        sessionHandle: v.pipe(
          v.string(),
          v.metadata({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] }),
        ),
        rsub: v.pipe(
          v.string(),
          v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
        ),
        tId: v.pipe(v.string(), v.metadata({ examples: ['public'] })),
        gid: v.pipe(v.string(), v.metadata({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] })),
        token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
        token_use: v.pipe(v.string(), v.metadata({ examples: ['access_token'] })),
      }),
    ),
    OauthErrorSchema,
  ]),
})

export const postRecipeTotpDeviceImportHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    userId: UserIdSchema,
    deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
    skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
    period: v.pipe(v.number(), v.metadata({ examples: [30] })),
    secretKey: v.pipe(v.string(), v.metadata({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] })),
  }),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
  ]),
})

export const putRecipeMultitenancyConnectionuridomainHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([
    v.object({
      connectionUriDomain: v.pipe(
        v.string(),
        v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
      ),
    }),
    TenantInputSchema,
  ]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const putRecipeMultitenancyConnectionuridomainV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([
    v.object({
      connectionUriDomain: v.pipe(
        v.string(),
        v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
      ),
    }),
    TenantInputV2Schema,
  ]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const postRecipeMultitenancyConnectionuridomainRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({
    connectionUriDomain: v.pipe(
      v.string(),
      v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
    ),
  }),
  response: v.object({ status: StatusOKSchema, didExist: v.boolean() }),
})

export const getRecipeMultitenancyConnectionuridomainListHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({
    status: StatusOKSchema,
    connectionUriDomains: v.array(
      v.partial(
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
          apps: v.array(
            v.partial(
              v.object({
                appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                tenants: v.array(TenantConfigSchema),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
})

export const getRecipeMultitenancyConnectionuridomainListV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({
    status: StatusOKSchema,
    connectionUriDomains: v.array(
      v.partial(
        v.object({
          connectionUriDomain: v.pipe(
            v.string(),
            v.metadata({ examples: ['core-1234.supertokens.io:3567'] }),
          ),
          apps: v.array(
            v.partial(
              v.object({
                appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
                tenants: v.array(TenantConfigV2Schema),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
})

export const putRecipeMultitenancyAppHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([
    v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
    TenantInputSchema,
  ]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const putRecipeMultitenancyAppV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.intersect([
    v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
    TenantInputV2Schema,
  ]),
  response: v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
})

export const postRecipeMultitenancyAppRemoveHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  json: v.object({ appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })) }),
  response: v.object({ status: StatusOKSchema, didExist: v.boolean() }),
})

export const getRecipeMultitenancyAppListHandler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({
    status: StatusOKSchema,
    apps: v.array(
      v.partial(
        v.object({
          appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
          tenants: v.array(TenantConfigSchema),
        }),
      ),
    ),
  }),
})

export const getRecipeMultitenancyAppListV2Handler = defineHandler({
  header: v.partial(
    v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
  ),
  response: v.object({
    status: StatusOKSchema,
    apps: v.array(
      v.partial(
        v.object({
          appId: v.pipe(v.string(), v.metadata({ examples: ['app1'] })),
          tenants: v.array(TenantConfigV2Schema),
        }),
      ),
    ),
  }),
})

export const getConfigHandler = defineHandler({
  query: v.partial(v.object({ pid: v.pipe(v.string(), v.metadata({ examples: [21307] })) })),
  header: v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
  response: v.union([
    v.partial(
      v.object({
        status: StatusOKSchema,
        path: v.pipe(v.string(), v.metadata({ examples: ['/usr/lib/supertokens/config.yaml'] })),
      }),
    ),
    v.partial(v.object({ status: v.literal('NOT_ALLOWED') })),
  ]),
})

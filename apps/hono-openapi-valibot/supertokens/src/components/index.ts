import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] })),
  v.metadata({ ref: 'userId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const TenantIdSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['customer1'] })),
  v.metadata({ ref: 'tenantId' }),
)

export type TenantId = v.InferOutput<typeof TenantIdSchema>

export const TimeJoinedSchema = v.pipe(
  v.pipe(v.number(), v.metadata({ examples: [1623918032231] })),
  v.metadata({ ref: 'timeJoined' }),
)

export type TimeJoined = v.InferOutput<typeof TimeJoinedSchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const PhoneNumberSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['+14155552671'] })),
  v.metadata({ ref: 'phoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['google'] })),
  v.metadata({ ref: 'thirdPartyId' }),
)

export type ThirdPartyId = v.InferOutput<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: [106347997792363870000] })),
  v.metadata({ ref: 'thirdPartyUserId' }),
)

export type ThirdPartyUserId = v.InferOutput<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = v.pipe(
  v.picklist(['emailpassword', 'passwordless', 'thirdparty']),
  v.metadata({ ref: 'recipeId' }),
)

export type RecipeId = v.InferOutput<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'authRecipeUser' }),
)

export type AuthRecipeUser = v.InferOutput<typeof AuthRecipeUserSchema>

export const TokenSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })),
  v.metadata({ ref: 'token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = v.pipe(
  v.partial(v.object({ userId: UserIdSchema, email: EmailSchema })),
  v.metadata({ ref: 'emailVerificationVerifyTokenRequest' }),
)

export type EmailVerificationVerifyTokenRequest = v.InferOutput<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = v.pipe(
  v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  v.metadata({ ref: 'isVerified' }),
)

export type IsVerified = v.InferOutput<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = v.pipe(
  v.partial(v.object({ id: EmailSchema, isVerified: IsVerifiedSchema })),
  v.metadata({ ref: 'thirdPartyEmail' }),
)

export type ThirdPartyEmail = v.InferOutput<typeof ThirdPartyEmailSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['password123'] })),
  v.metadata({ ref: 'password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const RoleSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
  v.metadata({ ref: 'role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='] })),
  v.metadata({ ref: 'paginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const CodeIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Uniquely identifies a code'),
    v.metadata({ examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='] }),
  ),
  v.metadata({ ref: 'codeId' }),
)

export type CodeId = v.InferOutput<typeof CodeIdSchema>

export const DeviceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A random identifier that should be stored on the device that started the sign in process.',
    ),
    v.metadata({ examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='] }),
  ),
  v.metadata({ ref: 'deviceId' }),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A random identifier that can be used to identify the login attempt/device.'),
    v.metadata({ examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='] }),
  ),
  v.metadata({ ref: 'preAuthSessionId' }),
)

export type PreAuthSessionId = v.InferOutput<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('This can be used to authenticate the user when paired with the deviceId'),
    v.metadata({ examples: [456123] }),
  ),
  v.metadata({ ref: 'userInputCode' }),
)

export type UserInputCode = v.InferOutput<typeof UserInputCodeSchema>

export const LinkCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'URL-safe string that can be used to authenticate the user, without the deviceId',
    ),
    v.metadata({ examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'] }),
  ),
  v.metadata({ ref: 'linkCode' }),
)

export type LinkCode = v.InferOutput<typeof LinkCodeSchema>

export const CodeLifetimeSchema = v.pipe(
  v.pipe(
    v.number(),
    v.description('The maximum lifetime of the code in milliseconds'),
    v.metadata({ examples: [900000] }),
  ),
  v.metadata({ ref: 'codeLifetime' }),
)

export type CodeLifetime = v.InferOutput<typeof CodeLifetimeSchema>

export const StatusOKSchema = v.pipe(v.literal('OK'), v.metadata({ ref: 'statusOK' }))

export type StatusOK = v.InferOutput<typeof StatusOKSchema>

export const OauthClientSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'oauthClient' }),
)

export type OauthClient = v.InferOutput<typeof OauthClientSchema>

export const UserMetadataSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('should be a JSON object (not a JSON literal nor an array)'),
    v.metadata({
      examples: [
        { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
      ],
    }),
  ),
  v.metadata({ ref: 'userMetadata' }),
)

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('should be a JSON object (not a JSON literal nor an array)'),
    v.metadata({ examples: [{ notifications: { sms: true }, todos: null }] }),
  ),
  v.metadata({ ref: 'userMetadataUpdate' }),
)

export type UserMetadataUpdate = v.InferOutput<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('should be a JSON object (not a JSON literal nor an array)'),
    v.metadata({ examples: [{ test: 123 }] }),
  ),
  v.metadata({ ref: 'userDataInJWT' }),
)

export type UserDataInJWT = v.InferOutput<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('should be a JSON object (not a JSON literal nor an array)'),
    v.metadata({ examples: [{ test: 123 }] }),
  ),
  v.metadata({ ref: 'userDataInDatabase' }),
)

export type UserDataInDatabase = v.InferOutput<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = v.pipe(
  v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  v.metadata({ ref: 'enableAntiCsrf' }),
)

export type EnableAntiCsrf = v.InferOutput<typeof EnableAntiCsrfSchema>

export const HandleSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] })),
  v.metadata({ ref: 'handle' }),
)

export type Handle = v.InferOutput<typeof HandleSchema>

export const MessageSchema = v.pipe(
  v.pipe(v.string(), v.metadata({ examples: ['Error Message'] })),
  v.metadata({ ref: 'message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const SessionSchema = v.pipe(
  v.partial(
    v.object({
      handle: HandleSchema,
      userId: UserIdSchema,
      userDataInJWT: UserDataInJWTSchema,
      tenantId: TenantIdSchema,
      recipeUserId: UserIdSchema,
    }),
  ),
  v.metadata({ ref: 'session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const ExpirySchema = v.pipe(
  v.pipe(v.number(), v.metadata({ examples: [1637262633029] })),
  v.metadata({ ref: 'expiry' }),
)

export type Expiry = v.InferOutput<typeof ExpirySchema>

export const TimeCreatedSchema = v.pipe(
  v.pipe(v.number(), v.metadata({ examples: [1637262633029] })),
  v.metadata({ ref: 'timeCreated' }),
)

export type TimeCreated = v.InferOutput<typeof TimeCreatedSchema>

export const CookieInfoSchema = v.pipe(
  v.partial(v.object({ token: TokenSchema, expiry: ExpirySchema, createdTime: TimeCreatedSchema })),
  v.metadata({ ref: 'cookieInfo' }),
)

export type CookieInfo = v.InferOutput<typeof CookieInfoSchema>

export const SessionHandlesSchema = v.pipe(
  v.array(HandleSchema),
  v.metadata({ ref: 'sessionHandles' }),
)

export type SessionHandles = v.InferOutput<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('The payload of the JWT, should be a JSON object.'),
    v.metadata({ examples: [{ 'custom-claim': '' }] }),
  ),
  v.metadata({ ref: 'createJWTPayload' }),
)

export type CreateJWTPayload = v.InferOutput<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = v.pipe(
  v.pipe(v.literal('RS256'), v.description('The algorithm to use when creating the JWT.')),
  v.metadata({ ref: 'createJWTAlgorithm' }),
)

export type CreateJWTAlgorithm = v.InferOutput<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('This is used as the value for the issuer claim in the JWT payload.'),
    v.metadata({ examples: ['https://api.test.com/'] }),
  ),
  v.metadata({ ref: 'jwksDomain' }),
)

export type JwksDomain = v.InferOutput<typeof JwksDomainSchema>

export const JwtValiditySchema = v.pipe(
  v.pipe(
    v.number(),
    v.description('Duration in seconds, used to calculate JWT expiry'),
    v.metadata({ examples: [86400] }),
  ),
  v.metadata({ ref: 'jwtValidity' }),
)

export type JwtValidity = v.InferOutput<typeof JwtValiditySchema>

export const JwkSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'jwk' }),
)

export type Jwk = v.InferOutput<typeof JwkSchema>

export const UnauthorisedResponseSchema = v.pipe(
  v.literal('UNAUTHORISED'),
  v.metadata({ ref: 'unauthorisedResponse' }),
)

export type UnauthorisedResponse = v.InferOutput<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = v.pipe(
  v.partial(v.object({ status: UnauthorisedResponseSchema, message: MessageSchema })),
  v.metadata({ ref: 'unauthorisedMessageResponse' }),
)

export type UnauthorisedMessageResponse = v.InferOutput<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = v.pipe(v.literal('Hello'), v.metadata({ ref: 'helloResponse' }))

export type HelloResponse = v.InferOutput<typeof HelloResponseSchema>

export const StatusOKResponseSchema = v.pipe(
  v.partial(v.object({ status: v.literal('OK') })),
  v.metadata({ ref: 'statusOKResponse' }),
)

export type StatusOKResponse = v.InferOutput<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = v.pipe(
  v.partial(v.object({ status: v.literal('WRONG_CREDENTIALS_ERROR') })),
  v.metadata({ ref: 'wrongCredentialsResponse' }),
)

export type WrongCredentialsResponse = v.InferOutput<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = v.pipe(
  v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
  v.metadata({ ref: 'unknownUserIdResponse' }),
)

export type UnknownUserIdResponse = v.InferOutput<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = v.pipe(
  v.partial(v.object({ status: v.literal('UNKNOWN_ROLE_ERROR') })),
  v.metadata({ ref: 'unknownRoleResponse' }),
)

export type UnknownRoleResponse = v.InferOutput<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = v.pipe(
  v.literal('TOKEN_THEFT_DETECTED'),
  v.metadata({ ref: 'tokenTheftResponse' }),
)

export type TokenTheftResponse = v.InferOutput<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = v.pipe(
  v.literal('TRY_REFRESH_TOKEN'),
  v.metadata({ ref: 'tryRefreshTokenResponse' }),
)

export type TryRefreshTokenResponse = v.InferOutput<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = v.pipe(
  v.literal('Internal Error'),
  v.metadata({ ref: 'internalError' }),
)

export type InternalError = v.InferOutput<typeof InternalErrorSchema>

export const NotFoundSchema = v.pipe(v.literal('Not Found'), v.metadata({ ref: 'notFound' }))

export type NotFound = v.InferOutput<typeof NotFoundSchema>

export const MethodNotSupportedSchema = v.pipe(
  v.literal('Method not supported'),
  v.metadata({ ref: 'methodNotSupported' }),
)

export type MethodNotSupported = v.InferOutput<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = v.pipe(v.string(), v.metadata({ ref: 'invalidJSON' }))

export type InvalidJSON = v.InferOutput<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = v.pipe(
  v.literal('Invalid API key'),
  v.metadata({ ref: 'requestUnauthorised' }),
)

export type RequestUnauthorised = v.InferOutput<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = v.pipe(
  v.literal('License Error'),
  v.metadata({ ref: 'licenseError' }),
)

export type LicenseError = v.InferOutput<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'thirdPartyProviderConfig' }),
)

export type ThirdPartyProviderConfig = v.InferOutput<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] }))),
  v.metadata({ ref: 'firstFactors' }),
)

export type FirstFactors = v.InferOutput<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['otp-phone'] }))),
  v.metadata({ ref: 'requiredSecondaryFactors' }),
)

export type RequiredSecondaryFactors = v.InferOutput<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = v.pipe(
  v.partial(
    v.object({
      emailPasswordEnabled: v.boolean(),
      thirdPartyEnabled: v.boolean(),
      passwordlessEnabled: v.boolean(),
      firstFactors: FirstFactorsSchema,
      requiredSecondaryFactors: RequiredSecondaryFactorsSchema,
      coreConfig: v.object({}),
    }),
  ),
  v.metadata({ ref: 'tenantInput' }),
)

export type TenantInput = v.InferOutput<typeof TenantInputSchema>

export const TenantInputV2Schema = v.pipe(
  v.partial(
    v.object({
      firstFactors: FirstFactorsSchema,
      requiredSecondaryFactors: RequiredSecondaryFactorsSchema,
      coreConfig: v.object({}),
    }),
  ),
  v.metadata({ ref: 'tenantInputV2' }),
)

export type TenantInputV2 = v.InferOutput<typeof TenantInputV2Schema>

export const TenantConfigSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'tenantConfig' }),
)

export type TenantConfig = v.InferOutput<typeof TenantConfigSchema>

export const TenantConfigV2Schema = v.pipe(
  v.object({
    tenantId: TenantIdSchema,
    thirdParty: v.partial(v.object({ providers: v.array(ThirdPartyProviderConfigSchema) })),
    firstFactors: v.optional(FirstFactorsSchema),
    requiredSecondaryFactors: v.optional(RequiredSecondaryFactorsSchema),
    coreConfig: v.object({}),
  }),
  v.metadata({ ref: 'tenantConfigV2' }),
)

export type TenantConfigV2 = v.InferOutput<typeof TenantConfigV2Schema>

export const OauthErrorSchema = v.pipe(
  v.object({
    status: v.literal('OAUTH_ERROR'),
    error: v.string(),
    errorDescription: v.string(),
    statusCode: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'oauthError' }),
)

export type OauthError = v.InferOutput<typeof OauthErrorSchema>

export const RidParamsSchema = resolver(v.string())
export const ApiKeyParamsSchema = resolver(v.string())
export const ThirdPartyRidParamsSchema = resolver(v.string())
export const PasswordlessRidParamsSchema = resolver(v.string())
export const EmailVerificationRidParamsSchema = resolver(v.string())
export const MultitenancyRidParamsSchema = resolver(v.string())
export const OauthRidParamsSchema = resolver(v.string())
export const UserMetadataRidParamsSchema = resolver(v.string())
export const UserRolesRidParamsSchema = resolver(v.string())
export const SessionRidParamsSchema = resolver(v.string())
export const JwtRIDParamsSchema = resolver(v.string())
export const UserIdMappingRidParamsSchema = resolver(v.string())
export const DashboardRidParamsSchema = resolver(v.string())
export const TotpRidParamsSchema = resolver(v.string())
export const AccountLinkingRidParamsSchema = resolver(v.string())
export const CdiVersionParamsSchema = resolver(v.string())
export const PaginationTokenParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
)
export const TimeJoinedOrderParamsSchema = resolver(v.picklist(['ASC', 'DESC']))
export const EmailParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
)
export const UserIdParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
)
export const UserIdRequiredParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
)
export const RoleRequiredParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
)
export const PermissionRequiredParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['permission'] })),
)
export const IncludeRecipeIdsParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
)

export const _400Response = {
  description: 'error code 400',
  content: { 'text/plain': { schema: resolver(InvalidJSONSchema) } },
}
export const _401Response = {
  description: 'error code 401',
  content: { 'text/plain': { schema: resolver(RequestUnauthorisedSchema) } },
}
export const _402Response = {
  description: 'error code 402',
  content: { 'text/plain': { schema: resolver(LicenseErrorSchema) } },
}
export const _404Response = {
  description: 'error code 404',
  content: { 'text/plain': { schema: resolver(NotFoundSchema) } },
}
export const _405Response = {
  description: 'error code 405',
  content: { 'text/plain': { schema: resolver(MethodNotSupportedSchema) } },
}
export const _500Response = {
  description: 'error code 500',
  content: { 'text/plain': { schema: resolver(InternalErrorSchema) } },
}
export const HelloResponse = {
  description: 'return a simple hello message',
  content: { 'application/json': { schema: resolver(HelloResponseSchema) } },
}

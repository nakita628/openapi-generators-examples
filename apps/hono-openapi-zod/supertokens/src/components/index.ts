import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const UserIdSchema = z
  .string()
  .meta({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] })
  .meta({ ref: 'userId' })

export type UserId = z.infer<typeof UserIdSchema>

export const TenantIdSchema = z
  .string()
  .meta({ examples: ['customer1'] })
  .meta({ ref: 'tenantId' })

export type TenantId = z.infer<typeof TenantIdSchema>

export const TimeJoinedSchema = z
  .number()
  .meta({ examples: [1623918032231] })
  .meta({ ref: 'timeJoined' })

export type TimeJoined = z.infer<typeof TimeJoinedSchema>

export const EmailSchema = z
  .string()
  .meta({ examples: ['johndoe@gmail.com'] })
  .meta({ ref: 'email' })

export type Email = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z
  .string()
  .meta({ examples: ['+14155552671'] })
  .meta({ ref: 'phoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = z
  .string()
  .meta({ examples: ['google'] })
  .meta({ ref: 'thirdPartyId' })

export type ThirdPartyId = z.infer<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = z
  .string()
  .meta({ examples: [106347997792363870000] })
  .meta({ ref: 'thirdPartyUserId' })

export type ThirdPartyUserId = z.infer<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = z
  .enum(['emailpassword', 'passwordless', 'thirdparty'])
  .meta({ ref: 'recipeId' })

export type RecipeId = z.infer<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = z
  .object({
    id: UserIdSchema.exactOptional(),
    isPrimaryUser: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    tenantIds: z.array(TenantIdSchema).exactOptional(),
    timeJoined: TimeJoinedSchema.exactOptional(),
    emails: z.array(EmailSchema).exactOptional(),
    phoneNumbers: z.array(PhoneNumberSchema).exactOptional(),
    thirdParty: z
      .array(
        z.object({
          id: ThirdPartyIdSchema.exactOptional(),
          userId: ThirdPartyUserIdSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    loginMethods: z
      .array(
        z.object({
          tenantIds: z.array(TenantIdSchema).exactOptional(),
          recipeUserId: UserIdSchema.exactOptional(),
          verified: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          timeJoined: TimeJoinedSchema.exactOptional(),
          recipeId: RecipeIdSchema.exactOptional(),
          email: EmailSchema.exactOptional(),
          phoneNumber: PhoneNumberSchema.exactOptional(),
          thirdParty: z
            .object({
              id: ThirdPartyIdSchema.exactOptional(),
              userId: ThirdPartyUserIdSchema.exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'authRecipeUser' })

export type AuthRecipeUser = z.infer<typeof AuthRecipeUserSchema>

export const TokenSchema = z
  .string()
  .meta({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })
  .meta({ ref: 'token' })

export type Token = z.infer<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = z
  .object({ userId: UserIdSchema.exactOptional(), email: EmailSchema.exactOptional() })
  .meta({ ref: 'emailVerificationVerifyTokenRequest' })

export type EmailVerificationVerifyTokenRequest = z.infer<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = z
  .boolean()
  .meta({ examples: [true] })
  .meta({ ref: 'isVerified' })

export type IsVerified = z.infer<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = z
  .object({ id: EmailSchema.exactOptional(), isVerified: IsVerifiedSchema.exactOptional() })
  .meta({ ref: 'thirdPartyEmail' })

export type ThirdPartyEmail = z.infer<typeof ThirdPartyEmailSchema>

export const PasswordSchema = z
  .string()
  .meta({ examples: ['password123'] })
  .meta({ ref: 'password' })

export type Password = z.infer<typeof PasswordSchema>

export const RoleSchema = z
  .string()
  .meta({ examples: ['admin'] })
  .meta({ ref: 'role' })

export type Role = z.infer<typeof RoleSchema>

export const PaginationTokenSchema = z
  .string()
  .meta({ examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='] })
  .meta({ ref: 'paginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const CodeIdSchema = z
  .string()
  .meta({
    description: 'Uniquely identifies a code',
    examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
  })
  .meta({ ref: 'codeId' })

export type CodeId = z.infer<typeof CodeIdSchema>

export const DeviceIdSchema = z
  .string()
  .meta({
    description:
      'A random identifier that should be stored on the device that started the sign in process.',
    examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
  })
  .meta({ ref: 'deviceId' })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = z
  .string()
  .meta({
    description: 'A random identifier that can be used to identify the login attempt/device.',
    examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
  })
  .meta({ ref: 'preAuthSessionId' })

export type PreAuthSessionId = z.infer<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = z
  .string()
  .meta({
    description: 'This can be used to authenticate the user when paired with the deviceId',
    examples: [456123],
  })
  .meta({ ref: 'userInputCode' })

export type UserInputCode = z.infer<typeof UserInputCodeSchema>

export const LinkCodeSchema = z
  .string()
  .meta({
    description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
    examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
  })
  .meta({ ref: 'linkCode' })

export type LinkCode = z.infer<typeof LinkCodeSchema>

export const CodeLifetimeSchema = z
  .number()
  .meta({ description: 'The maximum lifetime of the code in milliseconds', examples: [900000] })
  .meta({ ref: 'codeLifetime' })

export type CodeLifetime = z.infer<typeof CodeLifetimeSchema>

export const StatusOKSchema = z.literal('OK').meta({ ref: 'statusOK' })

export type StatusOK = z.infer<typeof StatusOKSchema>

export const OauthClientSchema = z
  .object({
    clientId: z
      .string()
      .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
      .exactOptional(),
    clientName: z
      .string()
      .meta({ examples: ['Hello'] })
      .exactOptional(),
    clientSecret: z
      .string()
      .meta({ examples: ['T98n1YIMWqr4wOM.~bV4HOPFmO'] })
      .exactOptional(),
    redirectUris: z
      .array(z.string())
      .meta({ examples: [['http://localhost:3000/auth/callback/ory']] })
      .exactOptional(),
    grantTypes: z
      .array(z.string())
      .meta({ examples: [['authorization_code', 'refresh_token']] })
      .exactOptional(),
    responseTypes: z
      .array(z.string())
      .meta({ examples: [['code', 'id_token']] })
      .exactOptional(),
    scope: z
      .string()
      .meta({ examples: ['offline_access openid email'] })
      .exactOptional(),
    audience: z
      .array(z.string())
      .meta({ examples: [[]] })
      .exactOptional(),
    policyUri: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    allowedCorsOrigins: z
      .array(z.string())
      .meta({ examples: [[]] })
      .exactOptional(),
    tosUri: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    clientUri: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    logoUri: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    tokenEndpointAuthMethod: z
      .string()
      .meta({ examples: ['client_secret_post'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-24T08:14:40Z'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-02-24T08:14:40.362463Z'] })
      .exactOptional(),
    postLogoutRedirectUris: z
      .array(z.string())
      .meta({ examples: [['http://localhost:3000']] })
      .exactOptional(),
    metadata: z
      .any()
      .meta({ examples: [{}] })
      .exactOptional(),
    authorizationCodeGrantAccessTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    authorizationCodeGrantIdTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    authorizationCodeGrantRefreshTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    clientCredentialsGrantAccessTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    implicitGrantAccessTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    implicitGrantIdTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    refreshTokenGrantIdTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    refreshTokenGrantAccessTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    refreshTokenGrantRefreshTokenLifespan: z
      .string()
      .nullable()
      .meta({ examples: ['1h0m0s'] })
      .exactOptional(),
    enableRefreshTokenRotation: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  })
  .meta({ ref: 'oauthClient' })

export type OauthClient = z.infer<typeof OauthClientSchema>

export const UserMetadataSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  })
  .meta({ ref: 'userMetadata' })

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ notifications: { sms: true }, todos: null }],
  })
  .meta({ ref: 'userMetadataUpdate' })

export type UserMetadataUpdate = z.infer<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })
  .meta({ ref: 'userDataInJWT' })

export type UserDataInJWT = z.infer<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })
  .meta({ ref: 'userDataInDatabase' })

export type UserDataInDatabase = z.infer<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = z
  .boolean()
  .meta({ examples: [false] })
  .meta({ ref: 'enableAntiCsrf' })

export type EnableAntiCsrf = z.infer<typeof EnableAntiCsrfSchema>

export const HandleSchema = z
  .string()
  .meta({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] })
  .meta({ ref: 'handle' })

export type Handle = z.infer<typeof HandleSchema>

export const MessageSchema = z
  .string()
  .meta({ examples: ['Error Message'] })
  .meta({ ref: 'message' })

export type Message = z.infer<typeof MessageSchema>

export const SessionSchema = z
  .object({
    handle: HandleSchema.exactOptional(),
    userId: UserIdSchema.exactOptional(),
    userDataInJWT: UserDataInJWTSchema.exactOptional(),
    tenantId: TenantIdSchema.exactOptional(),
    recipeUserId: UserIdSchema.exactOptional(),
  })
  .meta({ ref: 'session' })

export type Session = z.infer<typeof SessionSchema>

export const ExpirySchema = z
  .number()
  .meta({ examples: [1637262633029] })
  .meta({ ref: 'expiry' })

export type Expiry = z.infer<typeof ExpirySchema>

export const TimeCreatedSchema = z
  .number()
  .meta({ examples: [1637262633029] })
  .meta({ ref: 'timeCreated' })

export type TimeCreated = z.infer<typeof TimeCreatedSchema>

export const CookieInfoSchema = z
  .object({
    token: TokenSchema.exactOptional(),
    expiry: ExpirySchema.exactOptional(),
    createdTime: TimeCreatedSchema.exactOptional(),
  })
  .meta({ ref: 'cookieInfo' })

export type CookieInfo = z.infer<typeof CookieInfoSchema>

export const SessionHandlesSchema = z.array(HandleSchema).meta({ ref: 'sessionHandles' })

export type SessionHandles = z.infer<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = z
  .object({})
  .meta({
    description: 'The payload of the JWT, should be a JSON object.',
    examples: [{ 'custom-claim': '' }],
  })
  .meta({ ref: 'createJWTPayload' })

export type CreateJWTPayload = z.infer<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = z
  .literal('RS256')
  .meta({ description: 'The algorithm to use when creating the JWT.' })
  .meta({ ref: 'createJWTAlgorithm' })

export type CreateJWTAlgorithm = z.infer<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = z
  .string()
  .meta({
    description: 'This is used as the value for the issuer claim in the JWT payload.',
    examples: ['https://api.test.com/'],
  })
  .meta({ ref: 'jwksDomain' })

export type JwksDomain = z.infer<typeof JwksDomainSchema>

export const JwtValiditySchema = z
  .number()
  .meta({ description: 'Duration in seconds, used to calculate JWT expiry', examples: [86400] })
  .meta({ ref: 'jwtValidity' })

export type JwtValidity = z.infer<typeof JwtValiditySchema>

export const JwkSchema = z
  .object({
    alg: CreateJWTAlgorithmSchema.exactOptional(),
    kty: z
      .string()
      .meta({ examples: ['RSA'] })
      .exactOptional(),
    use: z
      .string()
      .meta({ examples: ['sig'] })
      .exactOptional(),
    kid: z.string().meta({ description: 'Unique identifier for the JWK' }).exactOptional(),
    x5c: z.array(z.string()).meta({ description: 'X.509 Certificate Chain' }).exactOptional(),
  })
  .meta({ description: 'A JWK that can be used to verify a JWT' })
  .meta({ ref: 'jwk' })

export type Jwk = z.infer<typeof JwkSchema>

export const UnauthorisedResponseSchema = z
  .literal('UNAUTHORISED')
  .meta({ ref: 'unauthorisedResponse' })

export type UnauthorisedResponse = z.infer<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = z
  .object({
    status: UnauthorisedResponseSchema.exactOptional(),
    message: MessageSchema.exactOptional(),
  })
  .meta({ ref: 'unauthorisedMessageResponse' })

export type UnauthorisedMessageResponse = z.infer<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = z.literal('Hello').meta({ ref: 'helloResponse' })

export type HelloResponse = z.infer<typeof HelloResponseSchema>

export const StatusOKResponseSchema = z
  .object({ status: z.literal('OK').exactOptional() })
  .meta({ ref: 'statusOKResponse' })

export type StatusOKResponse = z.infer<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = z
  .object({ status: z.literal('WRONG_CREDENTIALS_ERROR').exactOptional() })
  .meta({ ref: 'wrongCredentialsResponse' })

export type WrongCredentialsResponse = z.infer<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = z
  .object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() })
  .meta({ ref: 'unknownUserIdResponse' })

export type UnknownUserIdResponse = z.infer<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = z
  .object({ status: z.literal('UNKNOWN_ROLE_ERROR').exactOptional() })
  .meta({ ref: 'unknownRoleResponse' })

export type UnknownRoleResponse = z.infer<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = z
  .literal('TOKEN_THEFT_DETECTED')
  .meta({ ref: 'tokenTheftResponse' })

export type TokenTheftResponse = z.infer<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = z
  .literal('TRY_REFRESH_TOKEN')
  .meta({ ref: 'tryRefreshTokenResponse' })

export type TryRefreshTokenResponse = z.infer<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = z.literal('Internal Error').meta({ ref: 'internalError' })

export type InternalError = z.infer<typeof InternalErrorSchema>

export const NotFoundSchema = z.literal('Not Found').meta({ ref: 'notFound' })

export type NotFound = z.infer<typeof NotFoundSchema>

export const MethodNotSupportedSchema = z
  .literal('Method not supported')
  .meta({ ref: 'methodNotSupported' })

export type MethodNotSupported = z.infer<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = z.string().meta({ ref: 'invalidJSON' })

export type InvalidJSON = z.infer<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = z
  .literal('Invalid API key')
  .meta({ ref: 'requestUnauthorised' })

export type RequestUnauthorised = z.infer<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = z.literal('License Error').meta({ ref: 'licenseError' })

export type LicenseError = z.infer<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = z
  .object({
    thirdPartyId: z.string(),
    name: z.string().exactOptional(),
    clients: z
      .array(
        z.object({
          clientType: z.string().exactOptional(),
          clientId: z.string().exactOptional(),
          clientSecret: z.string().exactOptional(),
          scope: z.array(z.string()).exactOptional(),
          forcePKCE: z.boolean().exactOptional(),
          additionalConfig: z.object({}).exactOptional(),
        }),
      )
      .exactOptional(),
    authorizationEndpoint: z.string().exactOptional(),
    authorizationEndpointQueryParams: z.object({}).exactOptional(),
    tokenEndpoint: z.string().exactOptional(),
    tokenEndpointBodyParams: z.object({}).exactOptional(),
    userInfoEndpoint: z.string().exactOptional(),
    userInfoEndpointQueryParams: z.object({}).exactOptional(),
    userInfoEndpointHeaders: z.object({}).exactOptional(),
    jwksURI: z.string().exactOptional(),
    oidcDiscoveryEndpoint: z.string().exactOptional(),
    requireEmail: z.boolean().default(true).exactOptional(),
    userInfoMap: z
      .object({
        fromIdTokenPayload: z
          .object({
            userId: z.string().exactOptional(),
            email: z.string().exactOptional(),
            emailVerified: z.string().exactOptional(),
          })
          .exactOptional(),
        fromUserInfoAPI: z
          .object({
            userId: z.string().exactOptional(),
            email: z.string().exactOptional(),
            emailVerified: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'thirdPartyProviderConfig' })

export type ThirdPartyProviderConfig = z.infer<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = z
  .array(z.string().meta({ examples: ['emailpassword'] }))
  .meta({ ref: 'firstFactors' })

export type FirstFactors = z.infer<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = z
  .array(z.string().meta({ examples: ['otp-phone'] }))
  .meta({ ref: 'requiredSecondaryFactors' })

export type RequiredSecondaryFactors = z.infer<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = z
  .object({
    emailPasswordEnabled: z.boolean().exactOptional(),
    thirdPartyEnabled: z.boolean().exactOptional(),
    passwordlessEnabled: z.boolean().exactOptional(),
    firstFactors: FirstFactorsSchema.exactOptional(),
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
    coreConfig: z.object({}).exactOptional(),
  })
  .meta({ ref: 'tenantInput' })

export type TenantInput = z.infer<typeof TenantInputSchema>

export const TenantInputV2Schema = z
  .object({
    firstFactors: FirstFactorsSchema.exactOptional(),
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
    coreConfig: z.object({}).exactOptional(),
  })
  .meta({ ref: 'tenantInputV2' })

export type TenantInputV2 = z.infer<typeof TenantInputV2Schema>

export const TenantConfigSchema = z
  .object({
    tenantId: TenantIdSchema,
    emailPassword: z.object({ enabled: z.boolean() }),
    thirdParty: z.object({
      enabled: z.boolean(),
      providers: z.array(ThirdPartyProviderConfigSchema).exactOptional(),
    }),
    passwordless: z.object({ enabled: z.boolean() }),
    firstFactors: FirstFactorsSchema.exactOptional(),
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
    coreConfig: z.object({}),
  })
  .meta({ ref: 'tenantConfig' })

export type TenantConfig = z.infer<typeof TenantConfigSchema>

export const TenantConfigV2Schema = z
  .object({
    tenantId: TenantIdSchema,
    thirdParty: z.object({ providers: z.array(ThirdPartyProviderConfigSchema).exactOptional() }),
    firstFactors: FirstFactorsSchema.exactOptional(),
    requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
    coreConfig: z.object({}),
  })
  .meta({ ref: 'tenantConfigV2' })

export type TenantConfigV2 = z.infer<typeof TenantConfigV2Schema>

export const OauthErrorSchema = z
  .object({
    status: z.literal('OAUTH_ERROR'),
    error: z.string(),
    errorDescription: z.string(),
    statusCode: z.int(),
  })
  .meta({ ref: 'oauthError' })

export type OauthError = z.infer<typeof OauthErrorSchema>

export const RidParamsSchema = resolver(z.string())
export const ApiKeyParamsSchema = resolver(z.string())
export const ThirdPartyRidParamsSchema = resolver(z.string())
export const PasswordlessRidParamsSchema = resolver(z.string())
export const EmailVerificationRidParamsSchema = resolver(z.string())
export const MultitenancyRidParamsSchema = resolver(z.string())
export const OauthRidParamsSchema = resolver(z.string())
export const UserMetadataRidParamsSchema = resolver(z.string())
export const UserRolesRidParamsSchema = resolver(z.string())
export const SessionRidParamsSchema = resolver(z.string())
export const JwtRIDParamsSchema = resolver(z.string())
export const UserIdMappingRidParamsSchema = resolver(z.string())
export const DashboardRidParamsSchema = resolver(z.string())
export const TotpRidParamsSchema = resolver(z.string())
export const AccountLinkingRidParamsSchema = resolver(z.string())
export const CdiVersionParamsSchema = resolver(z.string())
export const PaginationTokenParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const TimeJoinedOrderParamsSchema = resolver(z.enum(['ASC', 'DESC']))
export const EmailParamsSchema = resolver(z.string().meta({ examples: ['johndoe@gmail.com'] }))
export const UserIdParamsSchema = resolver(
  z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
)
export const UserIdRequiredParamsSchema = resolver(
  z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
)
export const RoleRequiredParamsSchema = resolver(z.string().meta({ examples: ['admin'] }))
export const PermissionRequiredParamsSchema = resolver(
  z.string().meta({ examples: ['permission'] }),
)
export const IncludeRecipeIdsParamsSchema = resolver(
  z.string().meta({ examples: ['val1,val2,val3..'] }),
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

import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const UserIdSchema = Type.String({
  ref: 'userId',
  examples: ['fa7a0841-b533-4478-95533-0fde890c3483'],
})

export type UserId = Static<typeof UserIdSchema>

export const TenantIdSchema = Type.String({ ref: 'tenantId', examples: ['customer1'] })

export type TenantId = Static<typeof TenantIdSchema>

export const TimeJoinedSchema = Type.Number({ ref: 'timeJoined', examples: [1623918032231] })

export type TimeJoined = Static<typeof TimeJoinedSchema>

export const EmailSchema = Type.String({ ref: 'email', examples: ['johndoe@gmail.com'] })

export type Email = Static<typeof EmailSchema>

export const PhoneNumberSchema = Type.String({ ref: 'phoneNumber', examples: ['+14155552671'] })

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = Type.String({ ref: 'thirdPartyId', examples: ['google'] })

export type ThirdPartyId = Static<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = Type.String({
  ref: 'thirdPartyUserId',
  examples: [106347997792363870000],
})

export type ThirdPartyUserId = Static<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = Type.Union(
  [Type.Literal('emailpassword'), Type.Literal('passwordless'), Type.Literal('thirdparty')],
  { ref: 'recipeId' },
)

export type RecipeId = Static<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = Type.Object(
  {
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
  },
  { ref: 'authRecipeUser' },
)

export type AuthRecipeUser = Static<typeof AuthRecipeUserSchema>

export const TokenSchema = Type.String({ ref: 'token', examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })

export type Token = Static<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = Type.Object(
  { userId: Type.Optional(UserIdSchema), email: Type.Optional(EmailSchema) },
  { ref: 'emailVerificationVerifyTokenRequest' },
)

export type EmailVerificationVerifyTokenRequest = Static<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = Type.Boolean({ ref: 'isVerified', examples: [true] })

export type IsVerified = Static<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = Type.Object(
  { id: Type.Optional(EmailSchema), isVerified: Type.Optional(IsVerifiedSchema) },
  { ref: 'thirdPartyEmail' },
)

export type ThirdPartyEmail = Static<typeof ThirdPartyEmailSchema>

export const PasswordSchema = Type.String({ ref: 'password', examples: ['password123'] })

export type Password = Static<typeof PasswordSchema>

export const RoleSchema = Type.String({ ref: 'role', examples: ['admin'] })

export type Role = Static<typeof RoleSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'paginationToken',
  examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='],
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const CodeIdSchema = Type.String({
  ref: 'codeId',
  description: 'Uniquely identifies a code',
  examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
})

export type CodeId = Static<typeof CodeIdSchema>

export const DeviceIdSchema = Type.String({
  ref: 'deviceId',
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
  examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
})

export type DeviceId = Static<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = Type.String({
  ref: 'preAuthSessionId',
  description: 'A random identifier that can be used to identify the login attempt/device.',
  examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
})

export type PreAuthSessionId = Static<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = Type.String({
  ref: 'userInputCode',
  description: 'This can be used to authenticate the user when paired with the deviceId',
  examples: [456123],
})

export type UserInputCode = Static<typeof UserInputCodeSchema>

export const LinkCodeSchema = Type.String({
  ref: 'linkCode',
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
  examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
})

export type LinkCode = Static<typeof LinkCodeSchema>

export const CodeLifetimeSchema = Type.Number({
  ref: 'codeLifetime',
  description: 'The maximum lifetime of the code in milliseconds',
  examples: [900000],
})

export type CodeLifetime = Static<typeof CodeLifetimeSchema>

export const StatusOKSchema = Type.Literal('OK', { ref: 'statusOK' })

export type StatusOK = Static<typeof StatusOKSchema>

export const OauthClientSchema = Type.Object(
  {
    clientId: Type.Optional(
      Type.String({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
    ),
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
  },
  { ref: 'oauthClient' },
)

export type OauthClient = Static<typeof OauthClientSchema>

export const UserMetadataSchema = Type.Object(
  {},
  {
    ref: 'userMetadata',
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
    ref: 'userMetadataUpdate',
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ notifications: { sms: true }, todos: null }],
  },
)

export type UserMetadataUpdate = Static<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = Type.Object(
  {},
  {
    ref: 'userDataInJWT',
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  },
)

export type UserDataInJWT = Static<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = Type.Object(
  {},
  {
    ref: 'userDataInDatabase',
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  },
)

export type UserDataInDatabase = Static<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = Type.Boolean({ ref: 'enableAntiCsrf', examples: [false] })

export type EnableAntiCsrf = Static<typeof EnableAntiCsrfSchema>

export const HandleSchema = Type.String({
  ref: 'handle',
  examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'],
})

export type Handle = Static<typeof HandleSchema>

export const MessageSchema = Type.String({ ref: 'message', examples: ['Error Message'] })

export type Message = Static<typeof MessageSchema>

export const SessionSchema = Type.Object(
  {
    handle: Type.Optional(HandleSchema),
    userId: Type.Optional(UserIdSchema),
    userDataInJWT: Type.Optional(UserDataInJWTSchema),
    tenantId: Type.Optional(TenantIdSchema),
    recipeUserId: Type.Optional(UserIdSchema),
  },
  { ref: 'session' },
)

export type Session = Static<typeof SessionSchema>

export const ExpirySchema = Type.Number({ ref: 'expiry', examples: [1637262633029] })

export type Expiry = Static<typeof ExpirySchema>

export const TimeCreatedSchema = Type.Number({ ref: 'timeCreated', examples: [1637262633029] })

export type TimeCreated = Static<typeof TimeCreatedSchema>

export const CookieInfoSchema = Type.Object(
  {
    token: Type.Optional(TokenSchema),
    expiry: Type.Optional(ExpirySchema),
    createdTime: Type.Optional(TimeCreatedSchema),
  },
  { ref: 'cookieInfo' },
)

export type CookieInfo = Static<typeof CookieInfoSchema>

export const SessionHandlesSchema = Type.Array(HandleSchema, { ref: 'sessionHandles' })

export type SessionHandles = Static<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = Type.Object(
  {},
  {
    ref: 'createJWTPayload',
    description: 'The payload of the JWT, should be a JSON object.',
    examples: [{ 'custom-claim': '' }],
  },
)

export type CreateJWTPayload = Static<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = Type.Literal('RS256', {
  ref: 'createJWTAlgorithm',
  description: 'The algorithm to use when creating the JWT.',
})

export type CreateJWTAlgorithm = Static<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = Type.String({
  ref: 'jwksDomain',
  description: 'This is used as the value for the issuer claim in the JWT payload.',
  examples: ['https://api.test.com/'],
})

export type JwksDomain = Static<typeof JwksDomainSchema>

export const JwtValiditySchema = Type.Number({
  ref: 'jwtValidity',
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
  { ref: 'jwk', description: 'A JWK that can be used to verify a JWT' },
)

export type Jwk = Static<typeof JwkSchema>

export const UnauthorisedResponseSchema = Type.Literal('UNAUTHORISED', {
  ref: 'unauthorisedResponse',
})

export type UnauthorisedResponse = Static<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = Type.Object(
  { status: Type.Optional(UnauthorisedResponseSchema), message: Type.Optional(MessageSchema) },
  { ref: 'unauthorisedMessageResponse' },
)

export type UnauthorisedMessageResponse = Static<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = Type.Literal('Hello', { ref: 'helloResponse' })

export type HelloResponse = Static<typeof HelloResponseSchema>

export const StatusOKResponseSchema = Type.Object(
  { status: Type.Optional(Type.Literal('OK')) },
  { ref: 'statusOKResponse' },
)

export type StatusOKResponse = Static<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = Type.Object(
  { status: Type.Optional(Type.Literal('WRONG_CREDENTIALS_ERROR')) },
  { ref: 'wrongCredentialsResponse' },
)

export type WrongCredentialsResponse = Static<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = Type.Object(
  { status: Type.Optional(Type.Literal('UNKNOWN_USER_ID_ERROR')) },
  { ref: 'unknownUserIdResponse' },
)

export type UnknownUserIdResponse = Static<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = Type.Object(
  { status: Type.Optional(Type.Literal('UNKNOWN_ROLE_ERROR')) },
  { ref: 'unknownRoleResponse' },
)

export type UnknownRoleResponse = Static<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = Type.Literal('TOKEN_THEFT_DETECTED', {
  ref: 'tokenTheftResponse',
})

export type TokenTheftResponse = Static<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = Type.Literal('TRY_REFRESH_TOKEN', {
  ref: 'tryRefreshTokenResponse',
})

export type TryRefreshTokenResponse = Static<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = Type.Literal('Internal Error', { ref: 'internalError' })

export type InternalError = Static<typeof InternalErrorSchema>

export const NotFoundSchema = Type.Literal('Not Found', { ref: 'notFound' })

export type NotFound = Static<typeof NotFoundSchema>

export const MethodNotSupportedSchema = Type.Literal('Method not supported', {
  ref: 'methodNotSupported',
})

export type MethodNotSupported = Static<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = Type.String({ ref: 'invalidJSON' })

export type InvalidJSON = Static<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = Type.Literal('Invalid API key', {
  ref: 'requestUnauthorised',
})

export type RequestUnauthorised = Static<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = Type.Literal('License Error', { ref: 'licenseError' })

export type LicenseError = Static<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = Type.Object(
  {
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
  },
  { ref: 'thirdPartyProviderConfig' },
)

export type ThirdPartyProviderConfig = Static<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = Type.Array(Type.String({ examples: ['emailpassword'] }), {
  ref: 'firstFactors',
})

export type FirstFactors = Static<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = Type.Array(Type.String({ examples: ['otp-phone'] }), {
  ref: 'requiredSecondaryFactors',
})

export type RequiredSecondaryFactors = Static<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = Type.Object(
  {
    emailPasswordEnabled: Type.Optional(Type.Boolean()),
    thirdPartyEnabled: Type.Optional(Type.Boolean()),
    passwordlessEnabled: Type.Optional(Type.Boolean()),
    firstFactors: Type.Optional(FirstFactorsSchema),
    requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
    coreConfig: Type.Optional(Type.Object({})),
  },
  { ref: 'tenantInput' },
)

export type TenantInput = Static<typeof TenantInputSchema>

export const TenantInputV2Schema = Type.Object(
  {
    firstFactors: Type.Optional(FirstFactorsSchema),
    requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
    coreConfig: Type.Optional(Type.Object({})),
  },
  { ref: 'tenantInputV2' },
)

export type TenantInputV2 = Static<typeof TenantInputV2Schema>

export const TenantConfigSchema = Type.Object(
  {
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
  },
  { ref: 'tenantConfig' },
)

export type TenantConfig = Static<typeof TenantConfigSchema>

export const TenantConfigV2Schema = Type.Object(
  {
    tenantId: TenantIdSchema,
    thirdParty: Type.Object({
      providers: Type.Optional(Type.Array(ThirdPartyProviderConfigSchema)),
    }),
    firstFactors: Type.Optional(FirstFactorsSchema),
    requiredSecondaryFactors: Type.Optional(RequiredSecondaryFactorsSchema),
    coreConfig: Type.Object({}),
  },
  { ref: 'tenantConfigV2' },
)

export type TenantConfigV2 = Static<typeof TenantConfigV2Schema>

export const OauthErrorSchema = Type.Object(
  {
    status: Type.Literal('OAUTH_ERROR'),
    error: Type.String(),
    errorDescription: Type.String(),
    statusCode: Type.Integer(),
  },
  { ref: 'oauthError' },
)

export type OauthError = Static<typeof OauthErrorSchema>

export const RidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ThirdPartyRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PasswordlessRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EmailVerificationRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MultitenancyRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserMetadataRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserRolesRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SessionRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JwtRIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIdMappingRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DashboardRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TotpRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AccountLinkingRidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CdiVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TimeJoinedOrderParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
)
export const EmailParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['johndoe@gmail.com'] })),
)
export const UserIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
)
export const UserIdRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
)
export const RoleRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['admin'] })),
)
export const PermissionRequiredParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['permission'] })),
)
export const IncludeRecipeIdsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['val1,val2,val3..'] })),
)

export const _400Response = {
  description: 'error code 400',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(InvalidJSONSchema)) } },
}
export const _401Response = {
  description: 'error code 401',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(RequestUnauthorisedSchema)) } },
}
export const _402Response = {
  description: 'error code 402',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(LicenseErrorSchema)) } },
}
export const _404Response = {
  description: 'error code 404',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
}
export const _405Response = {
  description: 'error code 405',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(MethodNotSupportedSchema)) } },
}
export const _500Response = {
  description: 'error code 500',
  content: { 'text/plain': { schema: resolver(toStandardSchemaV1(InternalErrorSchema)) } },
}
export const HelloResponse = {
  description: 'return a simple hello message',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(HelloResponseSchema)) } },
}

import { type } from 'arktype'

export const UserIdSchema = type('string')

export type UserId = typeof UserIdSchema.infer

export const TenantIdSchema = type('string')

export type TenantId = typeof TenantIdSchema.infer

export const TimeJoinedSchema = type('number')

export type TimeJoined = typeof TimeJoinedSchema.infer

export const EmailSchema = type('string')

export type Email = typeof EmailSchema.infer

export const PhoneNumberSchema = type('string')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const ThirdPartyIdSchema = type('string')

export type ThirdPartyId = typeof ThirdPartyIdSchema.infer

export const ThirdPartyUserIdSchema = type('string')

export type ThirdPartyUserId = typeof ThirdPartyUserIdSchema.infer

export const RecipeIdSchema = type("'emailpassword' | 'passwordless' | 'thirdparty'")

export type RecipeId = typeof RecipeIdSchema.infer

export const AuthRecipeUserSchema = type({
  'id?': UserIdSchema,
  'isPrimaryUser?': 'boolean',
  'tenantIds?': type(TenantIdSchema).array(),
  'timeJoined?': TimeJoinedSchema,
  'emails?': type(EmailSchema).array(),
  'phoneNumbers?': type(PhoneNumberSchema).array(),
  'thirdParty?': type(
    type({ 'id?': ThirdPartyIdSchema, 'userId?': ThirdPartyUserIdSchema }),
  ).array(),
  'loginMethods?': type(
    type({
      'tenantIds?': type(TenantIdSchema).array(),
      'recipeUserId?': UserIdSchema,
      'verified?': 'boolean',
      'timeJoined?': TimeJoinedSchema,
      'recipeId?': RecipeIdSchema,
      'email?': EmailSchema,
      'phoneNumber?': PhoneNumberSchema,
      'thirdParty?': type({ 'id?': ThirdPartyIdSchema, 'userId?': ThirdPartyUserIdSchema }),
    }),
  ).array(),
})

export type AuthRecipeUser = typeof AuthRecipeUserSchema.infer

export const TokenSchema = type('string')

export type Token = typeof TokenSchema.infer

export const EmailVerificationVerifyTokenRequestSchema = type({
  'userId?': UserIdSchema,
  'email?': EmailSchema,
})

export type EmailVerificationVerifyTokenRequest =
  typeof EmailVerificationVerifyTokenRequestSchema.infer

export const IsVerifiedSchema = type('boolean')

export type IsVerified = typeof IsVerifiedSchema.infer

export const ThirdPartyEmailSchema = type({ 'id?': EmailSchema, 'isVerified?': IsVerifiedSchema })

export type ThirdPartyEmail = typeof ThirdPartyEmailSchema.infer

export const PasswordSchema = type('string')

export type Password = typeof PasswordSchema.infer

export const RoleSchema = type('string')

export type Role = typeof RoleSchema.infer

export const PaginationTokenSchema = type('string')

export type PaginationToken = typeof PaginationTokenSchema.infer

export const CodeIdSchema = type('string').describe('Uniquely identifies a code')

export type CodeId = typeof CodeIdSchema.infer

export const DeviceIdSchema = type('string').describe(
  'A random identifier that should be stored on the device that started the sign in process.',
)

export type DeviceId = typeof DeviceIdSchema.infer

export const PreAuthSessionIdSchema = type('string').describe(
  'A random identifier that can be used to identify the login attempt/device.',
)

export type PreAuthSessionId = typeof PreAuthSessionIdSchema.infer

export const UserInputCodeSchema = type('string').describe(
  'This can be used to authenticate the user when paired with the deviceId',
)

export type UserInputCode = typeof UserInputCodeSchema.infer

export const LinkCodeSchema = type('string').describe(
  'URL-safe string that can be used to authenticate the user, without the deviceId',
)

export type LinkCode = typeof LinkCodeSchema.infer

export const CodeLifetimeSchema = type('number').describe(
  'The maximum lifetime of the code in milliseconds',
)

export type CodeLifetime = typeof CodeLifetimeSchema.infer

export const StatusOKSchema = type("'OK'")

export type StatusOK = typeof StatusOKSchema.infer

export const OauthClientSchema = type({
  'clientId?': 'string',
  'clientName?': 'string',
  'clientSecret?': 'string',
  'redirectUris?': 'string[]',
  'grantTypes?': 'string[]',
  'responseTypes?': 'string[]',
  'scope?': 'string',
  'audience?': 'string[]',
  'policyUri?': 'string',
  'allowedCorsOrigins?': 'string[]',
  'tosUri?': 'string',
  'clientUri?': 'string',
  'logoUri?': 'string',
  'tokenEndpointAuthMethod?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'postLogoutRedirectUris?': 'string[]',
  'metadata?': 'unknown',
  'authorizationCodeGrantAccessTokenLifespan?': 'string | null',
  'authorizationCodeGrantIdTokenLifespan?': 'string | null',
  'authorizationCodeGrantRefreshTokenLifespan?': 'string | null',
  'clientCredentialsGrantAccessTokenLifespan?': 'string | null',
  'implicitGrantAccessTokenLifespan?': 'string | null',
  'implicitGrantIdTokenLifespan?': 'string | null',
  'refreshTokenGrantIdTokenLifespan?': 'string | null',
  'refreshTokenGrantAccessTokenLifespan?': 'string | null',
  'refreshTokenGrantRefreshTokenLifespan?': 'string | null',
  'enableRefreshTokenRotation?': 'boolean',
})

export type OauthClient = typeof OauthClientSchema.infer

export const UserMetadataSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserMetadata = typeof UserMetadataSchema.infer

export const UserMetadataUpdateSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserMetadataUpdate = typeof UserMetadataUpdateSchema.infer

export const UserDataInJWTSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserDataInJWT = typeof UserDataInJWTSchema.infer

export const UserDataInDatabaseSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserDataInDatabase = typeof UserDataInDatabaseSchema.infer

export const EnableAntiCsrfSchema = type('boolean')

export type EnableAntiCsrf = typeof EnableAntiCsrfSchema.infer

export const HandleSchema = type('string')

export type Handle = typeof HandleSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const SessionSchema = type({
  'handle?': HandleSchema,
  'userId?': UserIdSchema,
  'userDataInJWT?': UserDataInJWTSchema,
  'tenantId?': TenantIdSchema,
  'recipeUserId?': UserIdSchema,
})

export type Session = typeof SessionSchema.infer

export const ExpirySchema = type('number')

export type Expiry = typeof ExpirySchema.infer

export const TimeCreatedSchema = type('number')

export type TimeCreated = typeof TimeCreatedSchema.infer

export const CookieInfoSchema = type({
  'token?': TokenSchema,
  'expiry?': ExpirySchema,
  'createdTime?': TimeCreatedSchema,
})

export type CookieInfo = typeof CookieInfoSchema.infer

export const SessionHandlesSchema = type(HandleSchema).array()

export type SessionHandles = typeof SessionHandlesSchema.infer

export const CreateJWTPayloadSchema = type({}).describe(
  'The payload of the JWT, should be a JSON object.',
)

export type CreateJWTPayload = typeof CreateJWTPayloadSchema.infer

export const CreateJWTAlgorithmSchema = type("'RS256'").describe(
  'The algorithm to use when creating the JWT.',
)

export type CreateJWTAlgorithm = typeof CreateJWTAlgorithmSchema.infer

export const JwksDomainSchema = type('string').describe(
  'This is used as the value for the issuer claim in the JWT payload.',
)

export type JwksDomain = typeof JwksDomainSchema.infer

export const JwtValiditySchema = type('number').describe(
  'Duration in seconds, used to calculate JWT expiry',
)

export type JwtValidity = typeof JwtValiditySchema.infer

export const JwkSchema = type({
  'alg?': CreateJWTAlgorithmSchema,
  'kty?': 'string',
  'use?': 'string',
  'kid?': type('string').describe('Unique identifier for the JWK'),
  'x5c?': type('string[]').describe('X.509 Certificate Chain'),
}).describe('A JWK that can be used to verify a JWT')

export type Jwk = typeof JwkSchema.infer

export const UnauthorisedResponseSchema = type("'UNAUTHORISED'")

export type UnauthorisedResponse = typeof UnauthorisedResponseSchema.infer

export const UnauthorisedMessageResponseSchema = type({
  'status?': UnauthorisedResponseSchema,
  'message?': MessageSchema,
})

export type UnauthorisedMessageResponse = typeof UnauthorisedMessageResponseSchema.infer

export const HelloResponseSchema = type("'Hello'")

export type HelloResponse = typeof HelloResponseSchema.infer

export const StatusOKResponseSchema = type({ 'status?': "'OK'" })

export type StatusOKResponse = typeof StatusOKResponseSchema.infer

export const WrongCredentialsResponseSchema = type({ 'status?': "'WRONG_CREDENTIALS_ERROR'" })

export type WrongCredentialsResponse = typeof WrongCredentialsResponseSchema.infer

export const UnknownUserIdResponseSchema = type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" })

export type UnknownUserIdResponse = typeof UnknownUserIdResponseSchema.infer

export const UnknownRoleResponseSchema = type({ 'status?': "'UNKNOWN_ROLE_ERROR'" })

export type UnknownRoleResponse = typeof UnknownRoleResponseSchema.infer

export const TokenTheftResponseSchema = type("'TOKEN_THEFT_DETECTED'")

export type TokenTheftResponse = typeof TokenTheftResponseSchema.infer

export const TryRefreshTokenResponseSchema = type("'TRY_REFRESH_TOKEN'")

export type TryRefreshTokenResponse = typeof TryRefreshTokenResponseSchema.infer

export const InternalErrorSchema = type("'Internal Error'")

export type InternalError = typeof InternalErrorSchema.infer

export const NotFoundSchema = type("'Not Found'")

export type NotFound = typeof NotFoundSchema.infer

export const MethodNotSupportedSchema = type("'Method not supported'")

export type MethodNotSupported = typeof MethodNotSupportedSchema.infer

export const InvalidJSONSchema = type('string')

export type InvalidJSON = typeof InvalidJSONSchema.infer

export const RequestUnauthorisedSchema = type("'Invalid API key'")

export type RequestUnauthorised = typeof RequestUnauthorisedSchema.infer

export const LicenseErrorSchema = type("'License Error'")

export type LicenseError = typeof LicenseErrorSchema.infer

export const ThirdPartyProviderConfigSchema = type({
  thirdPartyId: 'string',
  'name?': 'string',
  'clients?': type(
    type({
      'clientType?': 'string',
      'clientId?': 'string',
      'clientSecret?': 'string',
      'scope?': 'string[]',
      'forcePKCE?': 'boolean',
      'additionalConfig?': type({}),
    }),
  ).array(),
  'authorizationEndpoint?': 'string',
  'authorizationEndpointQueryParams?': type({}),
  'tokenEndpoint?': 'string',
  'tokenEndpointBodyParams?': type({}),
  'userInfoEndpoint?': 'string',
  'userInfoEndpointQueryParams?': type({}),
  'userInfoEndpointHeaders?': type({}),
  'jwksURI?': 'string',
  'oidcDiscoveryEndpoint?': 'string',
  'requireEmail?': 'boolean',
  'userInfoMap?': type({
    'fromIdTokenPayload?': type({
      'userId?': 'string',
      'email?': 'string',
      'emailVerified?': 'string',
    }),
    'fromUserInfoAPI?': type({
      'userId?': 'string',
      'email?': 'string',
      'emailVerified?': 'string',
    }),
  }),
})

export type ThirdPartyProviderConfig = typeof ThirdPartyProviderConfigSchema.infer

export const FirstFactorsSchema = type('string[]')

export type FirstFactors = typeof FirstFactorsSchema.infer

export const RequiredSecondaryFactorsSchema = type('string[]')

export type RequiredSecondaryFactors = typeof RequiredSecondaryFactorsSchema.infer

export const TenantInputSchema = type({
  'emailPasswordEnabled?': 'boolean',
  'thirdPartyEnabled?': 'boolean',
  'passwordlessEnabled?': 'boolean',
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  'coreConfig?': type({}),
})

export type TenantInput = typeof TenantInputSchema.infer

export const TenantInputV2Schema = type({
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  'coreConfig?': type({}),
})

export type TenantInputV2 = typeof TenantInputV2Schema.infer

export const TenantConfigSchema = type({
  tenantId: TenantIdSchema,
  emailPassword: type({ enabled: 'boolean' }),
  thirdParty: type({
    enabled: 'boolean',
    'providers?': type(ThirdPartyProviderConfigSchema).array(),
  }),
  passwordless: type({ enabled: 'boolean' }),
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  coreConfig: type({}),
})

export type TenantConfig = typeof TenantConfigSchema.infer

export const TenantConfigV2Schema = type({
  tenantId: TenantIdSchema,
  thirdParty: type({ 'providers?': type(ThirdPartyProviderConfigSchema).array() }),
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  coreConfig: type({}),
})

export type TenantConfigV2 = typeof TenantConfigV2Schema.infer

export const OauthErrorSchema = type({
  status: "'OAUTH_ERROR'",
  error: 'string',
  errorDescription: 'string',
  statusCode: 'number.integer',
})

export type OauthError = typeof OauthErrorSchema.infer

export const RidParamsSchema = type('string')
export const ApiKeyParamsSchema = type('string')
export const ThirdPartyRidParamsSchema = type('string')
export const PasswordlessRidParamsSchema = type('string')
export const EmailVerificationRidParamsSchema = type('string')
export const MultitenancyRidParamsSchema = type('string')
export const OauthRidParamsSchema = type('string')
export const UserMetadataRidParamsSchema = type('string')
export const UserRolesRidParamsSchema = type('string')
export const SessionRidParamsSchema = type('string')
export const JwtRIDParamsSchema = type('string')
export const UserIdMappingRidParamsSchema = type('string')
export const DashboardRidParamsSchema = type('string')
export const TotpRidParamsSchema = type('string')
export const AccountLinkingRidParamsSchema = type('string')
export const CdiVersionParamsSchema = type('string')
export const PaginationTokenParamsSchema = type('string')
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TimeJoinedOrderParamsSchema = type("'ASC' | 'DESC'")
export const EmailParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const UserIdRequiredParamsSchema = type('string')
export const RoleRequiredParamsSchema = type('string')
export const PermissionRequiredParamsSchema = type('string')
export const IncludeRecipeIdsParamsSchema = type('string')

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

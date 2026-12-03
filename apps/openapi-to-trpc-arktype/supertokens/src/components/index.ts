import { type } from 'arktype'

export const UserIdSchema = type('string')

export type UserIdSchema = typeof UserIdSchema.infer

export const TenantIdSchema = type('string')

export type TenantIdSchema = typeof TenantIdSchema.infer

export const TimeJoinedSchema = type('number')

export type TimeJoinedSchema = typeof TimeJoinedSchema.infer

export const EmailSchema = type('string')

export type EmailSchema = typeof EmailSchema.infer

export const PhoneNumberSchema = type('string')

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const ThirdPartyIdSchema = type('string')

export type ThirdPartyIdSchema = typeof ThirdPartyIdSchema.infer

export const ThirdPartyUserIdSchema = type('string')

export type ThirdPartyUserIdSchema = typeof ThirdPartyUserIdSchema.infer

export const RecipeIdSchema = type("'emailpassword' | 'passwordless' | 'thirdparty'")

export type RecipeIdSchema = typeof RecipeIdSchema.infer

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

export type AuthRecipeUserSchema = typeof AuthRecipeUserSchema.infer

export const TokenSchema = type('string')

export type TokenSchema = typeof TokenSchema.infer

export const EmailVerificationVerifyTokenRequestSchema = type({
  'userId?': UserIdSchema,
  'email?': EmailSchema,
})

export type EmailVerificationVerifyTokenRequestSchema =
  typeof EmailVerificationVerifyTokenRequestSchema.infer

export const IsVerifiedSchema = type('boolean')

export type IsVerifiedSchema = typeof IsVerifiedSchema.infer

export const ThirdPartyEmailSchema = type({ 'id?': EmailSchema, 'isVerified?': IsVerifiedSchema })

export type ThirdPartyEmailSchema = typeof ThirdPartyEmailSchema.infer

export const PasswordSchema = type('string')

export type PasswordSchema = typeof PasswordSchema.infer

export const RoleSchema = type('string')

export type RoleSchema = typeof RoleSchema.infer

export const PaginationTokenSchema = type('string')

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

export const CodeIdSchema = type('string').describe('Uniquely identifies a code')

export type CodeIdSchema = typeof CodeIdSchema.infer

export const DeviceIdSchema = type('string').describe(
  'A random identifier that should be stored on the device that started the sign in process.',
)

export type DeviceIdSchema = typeof DeviceIdSchema.infer

export const PreAuthSessionIdSchema = type('string').describe(
  'A random identifier that can be used to identify the login attempt/device.',
)

export type PreAuthSessionIdSchema = typeof PreAuthSessionIdSchema.infer

export const UserInputCodeSchema = type('string').describe(
  'This can be used to authenticate the user when paired with the deviceId',
)

export type UserInputCodeSchema = typeof UserInputCodeSchema.infer

export const LinkCodeSchema = type('string').describe(
  'URL-safe string that can be used to authenticate the user, without the deviceId',
)

export type LinkCodeSchema = typeof LinkCodeSchema.infer

export const CodeLifetimeSchema = type('number').describe(
  'The maximum lifetime of the code in milliseconds',
)

export type CodeLifetimeSchema = typeof CodeLifetimeSchema.infer

export const StatusOKSchema = type("'OK'")

export type StatusOKSchema = typeof StatusOKSchema.infer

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

export type OauthClientSchema = typeof OauthClientSchema.infer

export const UserMetadataSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserMetadataSchema = typeof UserMetadataSchema.infer

export const UserMetadataUpdateSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserMetadataUpdateSchema = typeof UserMetadataUpdateSchema.infer

export const UserDataInJWTSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserDataInJWTSchema = typeof UserDataInJWTSchema.infer

export const UserDataInDatabaseSchema = type({}).describe(
  'should be a JSON object (not a JSON literal nor an array)',
)

export type UserDataInDatabaseSchema = typeof UserDataInDatabaseSchema.infer

export const EnableAntiCsrfSchema = type('boolean')

export type EnableAntiCsrfSchema = typeof EnableAntiCsrfSchema.infer

export const HandleSchema = type('string')

export type HandleSchema = typeof HandleSchema.infer

export const MessageSchema = type('string')

export type MessageSchema = typeof MessageSchema.infer

export const SessionSchema = type({
  'handle?': HandleSchema,
  'userId?': UserIdSchema,
  'userDataInJWT?': UserDataInJWTSchema,
  'tenantId?': TenantIdSchema,
  'recipeUserId?': UserIdSchema,
})

export type SessionSchema = typeof SessionSchema.infer

export const ExpirySchema = type('number')

export type ExpirySchema = typeof ExpirySchema.infer

export const TimeCreatedSchema = type('number')

export type TimeCreatedSchema = typeof TimeCreatedSchema.infer

export const CookieInfoSchema = type({
  'token?': TokenSchema,
  'expiry?': ExpirySchema,
  'createdTime?': TimeCreatedSchema,
})

export type CookieInfoSchema = typeof CookieInfoSchema.infer

export const SessionHandlesSchema = type(HandleSchema).array()

export type SessionHandlesSchema = typeof SessionHandlesSchema.infer

export const CreateJWTPayloadSchema = type({}).describe(
  'The payload of the JWT, should be a JSON object.',
)

export type CreateJWTPayloadSchema = typeof CreateJWTPayloadSchema.infer

export const CreateJWTAlgorithmSchema = type("'RS256'").describe(
  'The algorithm to use when creating the JWT.',
)

export type CreateJWTAlgorithmSchema = typeof CreateJWTAlgorithmSchema.infer

export const JwksDomainSchema = type('string').describe(
  'This is used as the value for the issuer claim in the JWT payload.',
)

export type JwksDomainSchema = typeof JwksDomainSchema.infer

export const JwtValiditySchema = type('number').describe(
  'Duration in seconds, used to calculate JWT expiry',
)

export type JwtValiditySchema = typeof JwtValiditySchema.infer

export const JwkSchema = type({
  'alg?': CreateJWTAlgorithmSchema,
  'kty?': 'string',
  'use?': 'string',
  'kid?': type('string').describe('Unique identifier for the JWK'),
  'x5c?': type('string[]').describe('X.509 Certificate Chain'),
}).describe('A JWK that can be used to verify a JWT')

export type JwkSchema = typeof JwkSchema.infer

export const UnauthorisedResponseSchema = type("'UNAUTHORISED'")

export type UnauthorisedResponseSchema = typeof UnauthorisedResponseSchema.infer

export const UnauthorisedMessageResponseSchema = type({
  'status?': UnauthorisedResponseSchema,
  'message?': MessageSchema,
})

export type UnauthorisedMessageResponseSchema = typeof UnauthorisedMessageResponseSchema.infer

export const HelloResponseSchema = type("'Hello'")

export type HelloResponseSchema = typeof HelloResponseSchema.infer

export const StatusOKResponseSchema = type({ 'status?': "'OK'" })

export type StatusOKResponseSchema = typeof StatusOKResponseSchema.infer

export const WrongCredentialsResponseSchema = type({ 'status?': "'WRONG_CREDENTIALS_ERROR'" })

export type WrongCredentialsResponseSchema = typeof WrongCredentialsResponseSchema.infer

export const UnknownUserIdResponseSchema = type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" })

export type UnknownUserIdResponseSchema = typeof UnknownUserIdResponseSchema.infer

export const UnknownRoleResponseSchema = type({ 'status?': "'UNKNOWN_ROLE_ERROR'" })

export type UnknownRoleResponseSchema = typeof UnknownRoleResponseSchema.infer

export const TokenTheftResponseSchema = type("'TOKEN_THEFT_DETECTED'")

export type TokenTheftResponseSchema = typeof TokenTheftResponseSchema.infer

export const TryRefreshTokenResponseSchema = type("'TRY_REFRESH_TOKEN'")

export type TryRefreshTokenResponseSchema = typeof TryRefreshTokenResponseSchema.infer

export const InternalErrorSchema = type("'Internal Error'")

export type InternalErrorSchema = typeof InternalErrorSchema.infer

export const NotFoundSchema = type("'Not Found'")

export type NotFoundSchema = typeof NotFoundSchema.infer

export const MethodNotSupportedSchema = type("'Method not supported'")

export type MethodNotSupportedSchema = typeof MethodNotSupportedSchema.infer

export const InvalidJSONSchema = type('string')

export type InvalidJSONSchema = typeof InvalidJSONSchema.infer

export const RequestUnauthorisedSchema = type("'Invalid API key'")

export type RequestUnauthorisedSchema = typeof RequestUnauthorisedSchema.infer

export const LicenseErrorSchema = type("'License Error'")

export type LicenseErrorSchema = typeof LicenseErrorSchema.infer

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

export type ThirdPartyProviderConfigSchema = typeof ThirdPartyProviderConfigSchema.infer

export const FirstFactorsSchema = type('string[]')

export type FirstFactorsSchema = typeof FirstFactorsSchema.infer

export const RequiredSecondaryFactorsSchema = type('string[]')

export type RequiredSecondaryFactorsSchema = typeof RequiredSecondaryFactorsSchema.infer

export const TenantInputSchema = type({
  'emailPasswordEnabled?': 'boolean',
  'thirdPartyEnabled?': 'boolean',
  'passwordlessEnabled?': 'boolean',
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  'coreConfig?': type({}),
})

export type TenantInputSchema = typeof TenantInputSchema.infer

export const TenantInputV2Schema = type({
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  'coreConfig?': type({}),
})

export type TenantInputV2Schema = typeof TenantInputV2Schema.infer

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

export type TenantConfigSchema = typeof TenantConfigSchema.infer

export const TenantConfigV2Schema = type({
  tenantId: TenantIdSchema,
  thirdParty: type({ 'providers?': type(ThirdPartyProviderConfigSchema).array() }),
  'firstFactors?': FirstFactorsSchema,
  'requiredSecondaryFactors?': RequiredSecondaryFactorsSchema,
  coreConfig: type({}),
})

export type TenantConfigV2Schema = typeof TenantConfigV2Schema.infer

export const OauthErrorSchema = type({
  status: "'OAUTH_ERROR'",
  error: 'string',
  errorDescription: 'string',
  statusCode: 'number.integer',
})

export type OauthErrorSchema = typeof OauthErrorSchema.infer

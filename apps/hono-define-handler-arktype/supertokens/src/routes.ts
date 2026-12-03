import { defineHandler } from 'hono/factory'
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

export const getAppidAppIdRecipeAccountlinkingUserPrimaryCheckHandler = defineHandler({
  query: { '~standard': type({ recipeUserId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(type({ 'status?': StatusOKSchema, 'wasAlreadyAPrimaryUser?': 'boolean' })).or(
        type({
          'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'description?': 'string',
        }),
      ),
    ).or(
      type({
        'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
        'primaryUserId?': 'string',
        'description?': 'string',
      }),
    )['~standard'],
  },
})

export const getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler = defineHandler({
  query: { '~standard': type({ primaryUserId: 'string', recipeUserId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type(type({ 'status?': StatusOKSchema, 'accountsAlreadyLinked?': 'boolean' })).or(
          type({
            'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'description?': 'string',
          }),
        ),
      ).or(
        type({
          'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'description?': 'string',
        }),
      ),
    ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" }))['~standard'],
  },
})

export const postAppidAppIdRecipeAccountlinkingUserPrimaryHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ recipeUserId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type({
          'status?': StatusOKSchema,
          'wasAlreadyAPrimaryUser?': 'boolean',
          'user?': AuthRecipeUserSchema,
        }),
      ).or(
        type({
          'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'description?': 'string',
        }),
      ),
    ).or(
      type({
        'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
        'primaryUserId?': 'string',
        'description?': 'string',
      }),
    )['~standard'],
  },
})

export const postAppidAppIdRecipeAccountlinkingUserLinkHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ primaryUserId: 'string', recipeUserId: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'accountsAlreadyLinked?': 'boolean',
            'user?': AuthRecipeUserSchema,
          }),
        ).or(
          type({
            'status?': "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
            'primaryUserId?': 'string',
            'description?': 'string',
          }),
        ),
      ).or(
        type({
          'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
          'primaryUserId?': 'string',
          'user?': AuthRecipeUserSchema,
          'description?': 'string',
        }),
      ),
    ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" }))['~standard'],
  },
})

export const postAppidAppIdRecipeAccountlinkingUserUnlinkHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ recipeUserId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'wasRecipeUserDeleted?': 'boolean',
      'wasLinked?': 'boolean',
    })['~standard'],
  },
})

export const putAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      userId: UserIdSchema,
      existingDeviceName: 'string',
      newDeviceName: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type({ 'status?': StatusOKSchema })).or(type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" })),
    ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      userId: UserIdSchema,
      'deviceName?': 'string',
      skew: 'number',
      period: 'number',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'status?': StatusOKSchema, 'secret?': 'string', 'deviceName?': 'string' }),
    ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }))['~standard'],
  },
})

export const getAppidAppIdRecipeTotpDeviceListHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      'devices?': type(
        type({ 'name?': 'string', 'period?': 'number', 'skew?': 'number', 'verified?': 'boolean' }),
      ).array(),
    })['~standard'],
  },
})

export const postAppidAppIdRecipeTotpDeviceRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ userId: UserIdSchema, deviceName: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'didDeviceExist?': 'boolean' })['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeTotpVerifyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ userId: UserIdSchema, totp: 'string', allowUnverifiedDevices: 'boolean' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type(type({ 'status?': StatusOKSchema })).or(
          type({
            'status?': "'INVALID_TOTP_ERROR'",
            'currentNumberOfFailedAttempts?': 'number',
            'maxNumberOfFailedAttempts?': 'number',
          }),
        ),
      ).or(type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" })),
    ).or(
      type({
        'status?': "'LIMIT_REACHED_ERROR'",
        'retryAfterMs?': 'number',
        'currentNumberOfFailedAttempts?': 'number',
        'maxNumberOfFailedAttempts?': 'number',
      }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ userId: UserIdSchema, deviceName: 'string', totp: 'string' })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(type({ 'status?': StatusOKSchema, 'wasAlreadyVerified?': 'boolean' })).or(
          type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" }),
        ),
      ).or(
        type({
          'status?': "'INVALID_TOTP_ERROR'",
          'currentNumberOfFailedAttempts?': 'number',
          'maxNumberOfFailedAttempts?': 'number',
        }),
      ),
    ).or(
      type({
        'status?': "'LIMIT_REACHED_ERROR'",
        'retryAfterMs?': 'number',
        'currentNumberOfFailedAttempts?': 'number',
        'maxNumberOfFailedAttempts?': 'number',
      }),
    )['~standard'],
  },
})

export const getAppidAppIdRecipeUseridMapHandler = defineHandler({
  query: {
    '~standard': type({ userId: 'string', 'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        status: StatusOKSchema,
        superTokensUserId: UserIdSchema,
        externalUserId: 'string',
        'externalUserIdInfo?': 'string',
      }),
    ).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdRecipeUseridMapHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      superTokensUserId: UserIdSchema,
      externalUserId: 'string',
      'externalUserIdInfo?': 'string',
      'force?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type({ 'status?': StatusOKSchema })).or(
        type({ 'status?': "'UNKNOWN_SUPERTOKENS_USER_ID_ERROR'" }),
      ),
    ).or(
      type({
        'status?': "'USER_ID_MAPPING_ALREADY_EXISTS_ERROR'",
        'doesSuperTokensUserIdExist?': 'boolean',
        'doesExternalUserIdExist?': 'boolean',
      }),
    )['~standard'],
  },
})

export const postAppidAppIdRecipeUseridMapRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      userId: UserIdSchema,
      'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
      'force?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'didMappingExist?': 'boolean' })['~standard'],
  },
})

export const putAppidAppIdRecipeUseridExternalUserIdInfoHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      userId: UserIdSchema,
      'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
      externalUserIdInfo: 'string | null',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema })).or(
      type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    ).or(
      type({
        preAuthSessionId: PreAuthSessionIdSchema,
        deviceId: DeviceIdSchema,
        userInputCode: UserInputCodeSchema,
      }),
    )['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'status?': StatusOKSchema,
          'consumedDevice?': type({
            preAuthSessionId: PreAuthSessionIdSchema,
            failedCodeInputAttemptCount: 'number',
            'email?': EmailSchema,
            'phoneNumber?': PhoneNumberSchema,
          }),
        }),
      ).or(
        type({
          'status?': "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
          'failedCodeInputAttemptCount?': 'number',
          'maximumCodeInputAttempts?': 'number',
        }),
      ),
    ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    ).or(
      type({
        preAuthSessionId: PreAuthSessionIdSchema,
        deviceId: DeviceIdSchema,
        userInputCode: UserInputCodeSchema,
      }),
    )['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'status?': StatusOKSchema,
          'createdNewUser?': 'boolean',
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
          'consumedDevice?': type({
            preAuthSessionId: PreAuthSessionIdSchema,
            failedCodeInputAttemptCount: 'number',
            'email?': EmailSchema,
            'phoneNumber?': PhoneNumberSchema,
          }),
        }),
      ).or(
        type({
          'status?': "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
          'failedCodeInputAttemptCount?': 'number',
          'maximumCodeInputAttempts?': 'number',
        }),
      ),
    ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupCodeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type(type({ email: EmailSchema, 'userInputCode?': UserInputCodeSchema })).or(
        type({ phoneNumber: PhoneNumberSchema, 'userInputCode?': UserInputCodeSchema }),
      ),
    ).or(type({ deviceId: DeviceIdSchema, 'userInputCode?': UserInputCodeSchema }))['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'preAuthSessionId?': PreAuthSessionIdSchema,
        'codeId?': CodeIdSchema,
        'deviceId?': DeviceIdSchema,
        'userInputCode?': UserInputCodeSchema,
        'linkCode?': LinkCodeSchema,
        'timeCreated?': TimeCreatedSchema,
        'codeLifetime?': CodeLifetimeSchema,
      }),
    ).or(type({ 'status?': "'RESTART_FLOW_ERROR' | 'USER_INPUT_CODE_ALREADY_USED_ERROR'" }))[
      '~standard'
    ],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ codeId: CodeIdSchema })).or(
      type({ preAuthSessionId: PreAuthSessionIdSchema }),
    )['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const getAppidAppIdTenantIdRecipeSigninupCodesHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': 'string',
      'phoneNumber?': PhoneNumberSchema,
      'deviceId?': DeviceIdSchema,
      'preAuthSessionId?': PreAuthSessionIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'devices?': type(
        type({
          'preAuthSessionId?': PreAuthSessionIdSchema,
          'failedCodeInputAttemptCount?': 'number',
          'email?': EmailSchema,
          'phoneNumber?': PhoneNumberSchema,
          'codes?': type(
            type({
              'codeId?': CodeIdSchema,
              'timeCreated?': TimeCreatedSchema,
              'codeLifetime?': CodeLifetimeSchema,
            }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupCodesRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ email: EmailSchema })).or(type({ phoneNumber: PhoneNumberSchema }))[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const getAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  query: {
    '~standard': type({
      'userId?': 'string',
      'email?': EmailSchema,
      'phoneNumber?': PhoneNumberSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
      type({
        'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR' | 'UNKNOWN_PHONE_NUMBER_ERROR'",
      }),
    )['~standard'],
  },
})

export const putAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'recipeUserId?': UserIdSchema,
      'email?': type(EmailSchema).or('null'),
      'phoneNumber?': type(PhoneNumberSchema).or('null'),
      userId: 'unknown',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'status?':
          "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR'",
      }),
    ).or(
      type({
        'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR' | 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'",
        'reason?': 'string',
      }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'email?': EmailSchema, 'password?': PasswordSchema })['~standard'] },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'user?': AuthRecipeUserSchema,
        'recipeUserId?': UserIdSchema,
      }),
    ).or(WrongCredentialsResponseSchema)['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSignupHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'email?': EmailSchema, 'password?': PasswordSchema })['~standard'] },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'user?': AuthRecipeUserSchema,
        'recipeUserId?': UserIdSchema,
      }),
    ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" }))['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  query: { '~standard': type({ 'email?': EmailSchema, 'userId?': UserIdSchema })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
      type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR'" }),
    )['~standard'],
  },
})

export const putAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'recipeUserId?': UserIdSchema,
      'email?': EmailSchema,
      'password?': PasswordSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'status?': "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR'" }),
    ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' }))['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ userId: UserIdSchema, email: EmailSchema })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
      UnknownUserIdResponseSchema,
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ 'method?': "'token'", 'token?': TokenSchema, 'newPassword?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema })).or(
      type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'email?': EmailSchema,
      'passwordHash?': 'string',
      'hashingAlgorithm?': "'argon2' | 'bcrypt' | 'firebase_scrypt'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'user?': AuthRecipeUserSchema,
      'didUserAlreadyExist?': 'boolean',
    })['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'token?': TokenSchema })['~standard'] },
  response: {
    '~standard': type(
      type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema }),
    ).or(type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSigninupHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'thirdPartyId?': ThirdPartyIdSchema,
      'thirdPartyUserId?': ThirdPartyUserIdSchema,
      'email?': ThirdPartyEmailSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'createdNewUser?': 'boolean',
        'user?': AuthRecipeUserSchema,
        'recipeUserId?': UserIdSchema,
      }),
    ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' }))['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeUserHandler3 = defineHandler({
  query: {
    '~standard': type({
      'userId?': 'string',
      'thirdPartyId?': ThirdPartyIdSchema,
      'thirdPartyUserId?': ThirdPartyUserIdSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
      type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_THIRD_PARTY_USER_ERROR'" }),
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeUsersByEmailHandler = defineHandler({
  query: { '~standard': type({ email: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() })[
      '~standard'
    ],
  },
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': EmailVerificationVerifyTokenRequestSchema['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
      type({ 'status?': "'EMAIL_ALREADY_VERIFIED_ERROR'" }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': EmailVerificationVerifyTokenRequestSchema['~standard'] },
  response: { '~standard': type({ 'status?': "'OK'" })['~standard'] },
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'method?': "'token'", 'token?': TokenSchema })['~standard'] },
  response: {
    '~standard': type(
      type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema }),
    ).or(type({ 'status?': "'EMAIL_VERIFICATION_INVALID_TOKEN_ERROR'" }))['~standard'],
  },
})

export const getAppidAppIdRecipeUserEmailVerifyHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string', 'email?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'isVerified?': IsVerifiedSchema })['~standard'],
  },
})

export const postAppidAppIdRecipeUserEmailVerifyRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': EmailVerificationVerifyTokenRequestSchema['~standard'] },
  response: { '~standard': type({ 'status?': "'OK'" })['~standard'] },
})

export const getAppidAppIdRecipeUserMetadataHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema })['~standard'],
  },
})

export const putAppidAppIdRecipeUserMetadataHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ 'userId?': UserIdSchema, 'metadataUpdate?': UserMetadataUpdateSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema })['~standard'],
  },
})

export const postAppidAppIdRecipeUserMetadataRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'userId?': UserIdSchema })['~standard'] },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const putAppidAppIdTenantIdRecipeUserRoleHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ userId: UserIdSchema, role: RoleSchema })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didUserAlreadyHaveRole?': 'boolean' })).or(
      UnknownRoleResponseSchema,
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeUserRoleRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ userId: UserIdSchema, role: RoleSchema })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didUserHaveRole?': 'boolean' })).or(
      UnknownRoleResponseSchema,
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeUserRolesHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'roles?': type(RoleSchema).array() })[
      '~standard'
    ],
  },
})

export const getAppidAppIdTenantIdRecipeRoleUsersHandler = defineHandler({
  query: { '~standard': type({ role: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'users?': type(UserIdSchema).array() })).or(
      UnknownRoleResponseSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeRoleHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ role: RoleSchema, 'permissions?': 'string[]' })['~standard'] },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'createdNewRole?': 'boolean' })['~standard'],
  },
})

export const getAppidAppIdRecipeRolePermissionsHandler = defineHandler({
  query: { '~standard': type({ role: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'permissions?': 'string[]' })).or(
      UnknownRoleResponseSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeRolePermissionsRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ role: RoleSchema, 'permissions?': 'string[]' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema })).or(UnknownRoleResponseSchema)[
      '~standard'
    ],
  },
})

export const getAppidAppIdRecipePermissionRolesHandler = defineHandler({
  query: { '~standard': type({ permission: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })['~standard'] },
})

export const postAppidAppIdRecipeRoleRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ role: RoleSchema })['~standard'] },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'didRoleExist?': 'boolean' })['~standard'],
  },
})

export const getAppidAppIdRecipeRolesHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })['~standard'] },
})

export const postAppidAppIdTenantIdRecipeSessionHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'userId?': UserIdSchema,
      'userDataInJWT?': UserDataInJWTSchema,
      'userDataInDatabase?': UserDataInDatabaseSchema,
      'enableAntiCsrf?': EnableAntiCsrfSchema,
      'useDynamicSigningKey?': type('boolean').describe(
        'Decides if the token should be signed with a dynamic or static key, defaults to true',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'session?': SessionSchema,
      'accessToken?': CookieInfoSchema,
      'refreshToken?': CookieInfoSchema,
      'antiCsrfToken?': TokenSchema,
    })['~standard'],
  },
})

export const getAppidAppIdRecipeSessionHandler = defineHandler({
  query: { '~standard': type({ 'sessionHandle?': HandleSchema })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'userDataInDatabase?': UserDataInDatabaseSchema,
        'userDataInJWT?': UserDataInJWTSchema,
        'userId?': UserIdSchema,
        'expiry?': ExpirySchema,
        'timeCreated?': TimeCreatedSchema,
        'sessionHandle?': HandleSchema,
        'tenantId?': TenantIdSchema,
      }),
    ).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeSessionRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ 'sessionHandles?': SessionHandlesSchema })).or(
      type({ userId: UserIdSchema, 'revokeAcrossAllTenants?': 'boolean' }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'sessionHandlesRevoked?': SessionHandlesSchema,
    })['~standard'],
  },
})

export const postAppidAppIdRecipeSessionVerifyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'accessToken?': TokenSchema,
      'enableAntiCsrf?': EnableAntiCsrfSchema,
      'doAntiCsrfCheck?': 'boolean',
      'checkDatabase?': type('boolean').describe(
        'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
      ),
      'antiCsrfToken?': TokenSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'status?': StatusOKSchema,
          'session?': SessionSchema,
          'accessToken?': CookieInfoSchema,
        }),
      ).or(UnauthorisedMessageResponseSchema),
    ).or(type({ 'status?': TryRefreshTokenResponseSchema, 'message?': MessageSchema }))[
      '~standard'
    ],
  },
})

export const postAppidAppIdRecipeSessionRefreshHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      refreshToken: TokenSchema,
      enableAntiCsrf: EnableAntiCsrfSchema,
      'antiCsrfToken?': TokenSchema,
      useDynamicSigningKey: 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'status?': StatusOKSchema,
          'session?': SessionSchema,
          'accessToken?': CookieInfoSchema,
          'refreshToken?': CookieInfoSchema,
          'antiCsrfToken?': TokenSchema,
        }),
      ).or(
        type({
          'status?': TokenTheftResponseSchema,
          'session?': type({ 'handle?': HandleSchema, 'userId?': UserIdSchema }),
        }),
      ),
    ).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeSessionUserHandler = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string', 'fetchAcrossAllTenants?': "'true' | 'false'" })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'sessionHandles?': SessionHandlesSchema })[
      '~standard'
    ],
  },
})

export const postAppidAppIdRecipeSessionRegenerateHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ 'accessToken?': TokenSchema, 'userDataInJWT?': UserDataInJWTSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'session?': SessionSchema,
        'accessToken?': CookieInfoSchema,
      }),
    ).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const getAppidAppIdRecipeSessionDataHandler = defineHandler({
  query: { '~standard': type({ 'sessionHandle?': HandleSchema })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({ 'status?': StatusOKSchema, 'userDataInDatabase?': UserDataInDatabaseSchema }),
    ).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const putAppidAppIdRecipeSessionDataHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'sessionHandle?': HandleSchema,
      'userDataInDatabase?': UserDataInDatabaseSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const postAppidAppIdRecipeJwtHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'payload?': CreateJWTPayloadSchema,
      'algorithm?': CreateJWTAlgorithmSchema,
      'jwksDomain?': JwksDomainSchema,
      'validity?': JwtValiditySchema,
      'useStaticSigningKey?': type('boolean').describe(
        'Decides if the token should be signed with a dynamic or static key, defaults to true',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'jwt?': 'string' })).or(
      type({ 'status?': "'UNSUPPORTED_ALGORITHM_ERROR'" }),
    )['~standard'],
  },
})

export const getAppidAppIdRecipeJwtJwksHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': "'OK'", 'keys?': type(JwkSchema).array() })['~standard'],
  },
})

export const getAppidAppIdWellKnownJwksJsonHandler = defineHandler({
  response: { '~standard': type({ 'keys?': type(JwkSchema).array() })['~standard'] },
})

export const getAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  query: { '~standard': type({ 'sessionHandle?': HandleSchema })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({ 'status?': StatusOKSchema, 'userDataInJWT?': UserDataInJWTSchema }),
    ).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const putAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ 'sessionHandle?': HandleSchema, 'userDataInJWT?': UserDataInJWTSchema })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)['~standard'],
  },
})

export const putAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(
      type({ 'email?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }),
    ).or(type({ 'userId?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }))[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type({
              'status?': "'OK'",
              'user?': type({ 'userId?': 'string', 'email?': 'string', 'timeCreated?': 'number' }),
            }),
          ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
        ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
      ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
    ).or(type({ 'status?': "'UNKNOWN_USER_ERROR'" }))['~standard'],
  },
})

export const postAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'email?': 'string', 'password?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type(
          type({
            'status?': "'OK'",
            'user?': type({ 'userId?': 'string', 'email?': 'string', 'timeCreated?': 'number' }),
          }),
        ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
      ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
    ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" }))['~standard'],
  },
})

export const deleteAppidAppIdRecipeDashboardUserHandler = defineHandler({
  query: { '~standard': type({ 'email?': 'string', 'userId?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'didUserExist?': 'boolean' })['~standard'],
  },
})

export const getAppidAppIdRecipeDashboardUsersHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'status?': "'OK'",
      'users?': type(
        type({
          'email?': 'string',
          'userId?': 'string',
          'timeCreated?': 'number',
          'isSuspended?': 'boolean',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAppidAppIdRecipeDashboardSessionVerifyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'sessionId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ 'status?': "'OK'", 'email?': 'string' })).or(
        type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
      ),
    ).or(type({ 'status?': "'INVAlID_SESSION_ERROR'" }))['~standard'],
  },
})

export const deleteAppidAppIdRecipeDashboardSessionHandler = defineHandler({
  query: { '~standard': type({ 'sessionId?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const postAppidAppIdRecipeDashboardSigninHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'email?': 'string', 'password?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ 'status?': "'OK'", 'sessionId?': 'string' })).or(
        type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
      ),
    ).or(type({ 'status?': "'INVAlID_CREDENTIALS_ERROR'" }))['~standard'],
  },
})

export const getAppidAppIdRecipeDashboardUserSessionsHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'sessions?': type(
        type({
          'userId?': UserIdSchema,
          'sessionId?': 'string',
          'timeCreated?': 'number',
          'expiry?': 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getAppidAppIdApiversionHandler = defineHandler({
  query: { '~standard': type({ 'websiteDomain?': 'string', 'apiDomain?': 'string' })['~standard'] },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: { '~standard': type({ 'versions?': 'string[]' })['~standard'] },
})

export const getAppidAppIdTenantIdIndexHandler = defineHandler({
  response: { '~standard': HelloResponseSchema['~standard'] },
})

export const getAppidAppIdTenantIdHelloHandler = defineHandler({
  response: { '~standard': HelloResponseSchema['~standard'] },
})

export const putAppidAppIdTenantIdHelloHandler = defineHandler({
  response: { '~standard': HelloResponseSchema['~standard'] },
})

export const postAppidAppIdTenantIdHelloHandler = defineHandler({
  response: { '~standard': HelloResponseSchema['~standard'] },
})

export const deleteAppidAppIdTenantIdHelloHandler = defineHandler({
  response: { '~standard': HelloResponseSchema['~standard'] },
})

export const getAppidAppIdTelemetryHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type({ 'exists?': 'true', 'telemetryId?': 'string' })).or(
      type({ 'exists?': 'boolean' }),
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdUsersCountHandler = defineHandler({
  query: {
    '~standard': type({
      'includeRecipeIds?': 'string',
      'includeAllTenants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema, 'count?': 'number' })['~standard'] },
})

export const getAppidAppIdUsersCountActiveHandler = defineHandler({
  query: {
    '~standard': type({
      since: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema, 'count?': 'number' })['~standard'] },
})

export const getAppidAppIdTenantIdUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'includeRecipeIds?': 'string',
      'paginationToken?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeJoinedOrder?': "'ASC' | 'DESC'",
      'email?': 'string',
      'phone?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'recipe?': 'string',
      'provider?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'users?': type(type({ 'user?': AuthRecipeUserSchema, '+': 'reject' })).array(),
      'nextPaginationToken?': PaginationTokenSchema,
    })['~standard'],
  },
})

export const postAppidAppIdUserRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  json: {
    '~standard': type({ userId: UserIdSchema, 'removeAllLinkedAccounts?': 'boolean' })['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const getAppidAppIdUserSearchTagsHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema, 'tags?': 'string[]' })['~standard'] },
})

export const getAppidAppIdEeFeatureflagHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'features?': 'string[]',
      'usageStats?': type({}),
    })['~standard'],
  },
})

export const getAppidAppIdEeLicenseHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'licenseKey?': 'string' })).or(
      type({ 'status?': "'NO_LICENSE_KEY_FOUND_ERROR'" }),
    )['~standard'],
  },
})

export const putAppidAppIdEeLicenseHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  json: { '~standard': type({ 'licenseKey?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(type({ 'status?': StatusOKSchema })).or(
        type({ 'status?': "'MISSING_EE_FOLDER_ERROR'" }),
      ),
    ).or(type({ 'status?': "'INVALID_LICENSE_KEY_ERROR'" }))['~standard'],
  },
})

export const deleteAppidAppIdEeLicenseHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: { '~standard': type({ 'status?': StatusOKSchema })['~standard'] },
})

export const getAppidAppIdUserIdHandler = defineHandler({
  query: { '~standard': type({ 'userId?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
      type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" }),
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdUsersByAccountinfoHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': 'string',
      'phoneNumber?': 'string',
      'thirdPartyId?': 'string',
      'thirdPartyUserId?': 'string',
      doUnionOfAccountInfo: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() })[
      '~standard'
    ],
  },
})

export const getAppidAppIdRequestsStatsHandler = defineHandler({
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': StatusOKSchema,
      'atMinute?': 'number',
      'averageRequestsPerSecond?': 'number[]',
      'peakRequestsPerSecond?': 'number[]',
    })['~standard'],
  },
})

export const putAppidAppIdRecipeMultitenancyTenantHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ tenantId: TenantIdSchema })).and(TenantInputSchema)['~standard'],
  },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const putAppidAppIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ tenantId: TenantIdSchema })).and(TenantInputV2Schema)['~standard'],
  },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigSchema)).or(
      type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigV2Schema)).or(
      type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
    )['~standard'],
  },
})

export const getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      config: type(
        type({
          'key?': 'string',
          'valueType?': "'string' | 'number' | 'boolean' | null",
          'value?': 'string | number | boolean | null',
          'description?': 'string',
          'isDifferentAcrossTenants?': 'boolean',
          'possibleValues?': 'string[] | null',
          'isNullable?': 'boolean',
          'defaultValue?': 'string | number | boolean | null',
          'isPluginProperty?': 'boolean',
          'isPluginPropertyEditable?': 'boolean',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postAppidAppIdRecipeMultitenancyTenantRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ tenantId: TenantIdSchema })['~standard'] },
  response: { '~standard': type({ status: StatusOKSchema, didExist: 'boolean' })['~standard'] },
})

export const getAppidAppIdRecipeMultitenancyTenantListHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ status: StatusOKSchema, tenants: type(TenantConfigSchema).array() })[
      '~standard'
    ],
  },
})

export const getAppidAppIdRecipeMultitenancyTenantListV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({ status: StatusOKSchema, tenants: type(TenantConfigV2Schema).array() })[
      '~standard'
    ],
  },
})

export const putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ config: ThirdPartyProviderConfigSchema, 'skipValidation?': 'boolean' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ status: StatusOKSchema, createdNew: 'boolean' })).or(
      type({ status: "'CONFIG_VALIDATION_ERROR'", reason: 'string' }),
    )['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ thirdPartyId: ThirdPartyIdSchema })['~standard'] },
  response: {
    '~standard': type({ 'status?': StatusOKSchema, 'didConfigExist?': 'boolean' })['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ recipeUserId: UserIdSchema })['~standard'] },
  response: {
    '~standard': type(
      type(type({ status: StatusOKSchema, wasAlreadyAssociated: 'boolean' })).or(
        type({
          status:
            "'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR' | 'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR'",
        }),
      ),
    ).or(type({ 'status?': "'ASSOCIATION_NOT_ALLOWED_ERROR'", 'reason?': 'string' }))['~standard'],
  },
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ recipeUserId: UserIdSchema })['~standard'] },
  response: {
    '~standard': type({ status: StatusOKSchema, wasAssociated: 'boolean' })['~standard'],
  },
})

export const getAppidAppIdRecipeOauthClientsHandler = defineHandler({
  query: { '~standard': type({ clientId: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': OauthClientSchema['~standard'] },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': OauthClientSchema['~standard'] },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const getAppidAppIdRecipeOauthClientsListHandler = defineHandler({
  query: {
    '~standard': type({
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'clientName?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'clients?': type(OauthClientSchema).array(),
        'nextPaginationToken?': 'string',
      }),
    ).or(OauthErrorSchema)['~standard'],
  },
})

export const postAppidAppIdRecipeOauthClientsRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'clientId?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const getAppidAppIdRecipeOauthAuthRequestsConsentHandler = defineHandler({
  query: { '~standard': type({ consentChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'client?': OauthClientSchema,
        'requestedScope?': 'string[]',
        'requestedAudience?': 'string[]',
        'requestedClaims?': type({
          'idToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
        }),
        'loginHint?': 'string',
        'uiLocales?': 'string[]',
        'acrValues?': 'string[]',
        'subject?': 'string',
        'requestUrl?': 'string',
        'skip?': 'boolean',
        'clientId?': 'string',
        'redirectUri?': 'string',
        'forceSubjectIdentifier?': 'string',
        'requestedAccessTokenAudience?': 'string[]',
        'context?': type({}),
        'sessionId?': 'string',
        'loginSessionId?': 'string',
        'loginChallenge?': 'string',
        'loginRequestedAt?': 'string',
        'consentRequestedAt?': 'string',
        'consentChallenge?': 'string',
        'consentSkip?': 'boolean',
        'consentRemember?': 'boolean',
        'consentRememberFor?': 'number.integer',
        'consentError?': type({ 'name?': 'string', 'description?': 'string' }),
        'consentErrorDebug?': 'string',
        'consentErrorDescription?': 'string',
        'consentErrorHint?': 'string',
        'consentErrorCode?': 'string',
        'consentStatusCode?': 'number.integer',
        'sessionIdToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
        'sessionAccessToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
        'sessionToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
      }),
    ).or(OauthErrorSchema)['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler = defineHandler({
  query: { '~standard': type({ consentChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'context?': type({}),
      'grantAccessTokenAudience?': 'string[]',
      'grantScope?': 'string[]',
      'handledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'remember?': 'boolean',
      'rememberFor?': 'number.integer',
      'session?': type({ 'accessToken?': 'unknown', 'idToken?': 'unknown' }),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler = defineHandler({
  query: { '~standard': type({ consentChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'error?': 'string',
      'errorDebug?': 'string',
      'errorDescription?': 'string',
      'errorHint?': 'string',
      'statusCode?': 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const getAppidAppIdRecipeOauthAuthRequestsLoginHandler = defineHandler({
  query: { '~standard': type({ loginChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'challenge?': 'string',
        'client?': OauthClientSchema,
        'oidcContext?': type({
          'acrValues?': 'string[]',
          'display?': 'string',
          'idTokenHintClaims?': type({}),
          'loginHint?': 'string',
          'uiLocales?': 'string[]',
          'requestUrl?': 'string',
          'requestedAccessTokenAudience?': 'string[]',
          'requestedScope?': 'string[]',
          'sessionId?': 'string',
          'skip?': 'boolean',
          'subject?': 'string',
        }),
      }),
    ).or(OauthErrorSchema)['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler = defineHandler({
  query: { '~standard': type({ loginChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'acr?': 'string',
      'amr?': 'string[]',
      'context?': 'string | null',
      'extendSessionLifespan?': 'boolean',
      'forceSubjectIdentifier?': 'string',
      'identityProviderSessionId?': 'string',
      'remember?': 'boolean',
      'rememberFor?': 'number.integer',
      subject: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler = defineHandler({
  query: { '~standard': type({ loginChallenge: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'error?': 'string',
      'errorDebug?': 'string',
      'errorDescription?': 'string',
      'errorHint?': 'string',
      'statusCode?': 'number.integer',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'challenge?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'challenge?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema })).or(OauthErrorSchema)['~standard'],
  },
})

export const postAppidAppIdRecipeOauthSessionRevokeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'sessionHandle?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeOauthTokenRevokeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeOauthTokensRevokeHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ 'client_id?': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const getAppidAppIdRecipeOauthAuthHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeOauthTokenHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'iss?': 'string',
      'inputBody?': type({}),
      'useStaticSigningKey?': 'boolean',
      'authorizationHeader?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        status: StatusOKSchema,
        access_token: 'string',
        'expires_in?': 'number.integer',
        'id_token?': 'string',
        'refresh_token?': 'string',
        'scope?': 'string',
        'token_type?': 'string',
      }),
    ).or(OauthErrorSchema)['~standard'],
  },
})

export const getAppidAppIdRecipeOauthSessionsLogoutHandler = defineHandler({
  query: {
    '~standard': type({
      'clientId?': 'string',
      'idTokenHint?': 'string',
      'postLogoutRedirectUri?': 'string',
      'state?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
      OauthErrorSchema,
    )['~standard'],
  },
})

export const postAppidAppIdRecipeOauthIntrospectHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ token: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'status?': StatusOKSchema,
        'active?': 'boolean',
        'iat?': 'number.integer',
        'exp?': 'number.integer',
        'client_id?': 'string',
        'iss?': 'string',
        'jti?': 'string',
        'nbf?': 'number.integer',
        'scp?': 'string[]',
        'sub?': 'string',
        'stt?': 'number.integer',
        'sessionHandle?': 'string',
        'rsub?': 'string',
        'tId?': 'string',
        'gid?': 'string',
        'token_type?': 'string',
        'token_use?': 'string',
      }),
    ).or(OauthErrorSchema)['~standard'],
  },
})

export const postRecipeTotpDeviceImportHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      userId: UserIdSchema,
      'deviceName?': 'string',
      skew: 'number',
      period: 'number',
      secretKey: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'deviceName?': 'string' })).or(
      type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }),
    )['~standard'],
  },
})

export const putRecipeMultitenancyConnectionuridomainHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ connectionUriDomain: 'string' })).and(TenantInputSchema)['~standard'],
  },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const putRecipeMultitenancyConnectionuridomainV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type(type({ connectionUriDomain: 'string' })).and(TenantInputV2Schema)[
      '~standard'
    ],
  },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const postRecipeMultitenancyConnectionuridomainRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ connectionUriDomain: 'string' })['~standard'] },
  response: { '~standard': type({ status: StatusOKSchema, didExist: 'boolean' })['~standard'] },
})

export const getRecipeMultitenancyConnectionuridomainListHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      connectionUriDomains: type(
        type({
          'connectionUriDomain?': 'string',
          'apps?': type(
            type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getRecipeMultitenancyConnectionuridomainListV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      connectionUriDomains: type(
        type({
          'connectionUriDomain?': 'string',
          'apps?': type(
            type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const putRecipeMultitenancyAppHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(type({ appId: 'string' })).and(TenantInputSchema)['~standard'] },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const putRecipeMultitenancyAppV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type(type({ appId: 'string' })).and(TenantInputV2Schema)['~standard'] },
  response: { '~standard': type({ status: StatusOKSchema, createdNew: 'boolean' })['~standard'] },
})

export const postRecipeMultitenancyAppRemoveHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': type({ status: StatusOKSchema, didExist: 'boolean' })['~standard'] },
})

export const getRecipeMultitenancyAppListHandler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      apps: type(
        type({ 'appId?': 'string', 'tenants?': type(TenantConfigSchema).array() }),
      ).array(),
    })['~standard'],
  },
})

export const getRecipeMultitenancyAppListV2Handler = defineHandler({
  header: {
    '~standard': type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      status: StatusOKSchema,
      apps: type(
        type({ 'appId?': 'string', 'tenants?': type(TenantConfigV2Schema).array() }),
      ).array(),
    })['~standard'],
  },
})

export const getConfigHandler = defineHandler({
  query: { '~standard': type({ 'pid?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'authorization?': 'string', 'cdi-version?': 'string' })['~standard'],
  },
  response: {
    '~standard': type(type({ 'status?': StatusOKSchema, 'path?': 'string' })).or(
      type({ 'status?': "'NOT_ALLOWED'" }),
    )['~standard'],
  },
})

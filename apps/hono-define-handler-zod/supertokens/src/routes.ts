import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserIdSchema = z.string().meta({ examples: ['fa7a0841-b533-4478-95533-0fde890c3483'] })

export type UserId = z.infer<typeof UserIdSchema>

export const TenantIdSchema = z.string().meta({ examples: ['customer1'] })

export type TenantId = z.infer<typeof TenantIdSchema>

export const TimeJoinedSchema = z.number().meta({ examples: [1623918032231] })

export type TimeJoined = z.infer<typeof TimeJoinedSchema>

export const EmailSchema = z.string().meta({ examples: ['johndoe@gmail.com'] })

export type Email = z.infer<typeof EmailSchema>

export const PhoneNumberSchema = z.string().meta({ examples: ['+14155552671'] })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = z.string().meta({ examples: ['google'] })

export type ThirdPartyId = z.infer<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = z.string().meta({ examples: [106347997792363870000] })

export type ThirdPartyUserId = z.infer<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = z.enum(['emailpassword', 'passwordless', 'thirdparty'])

export type RecipeId = z.infer<typeof RecipeIdSchema>

export const AuthRecipeUserSchema = z.object({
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

export type AuthRecipeUser = z.infer<typeof AuthRecipeUserSchema>

export const TokenSchema = z.string().meta({ examples: ['ZTRiOTBjNz...jI5MTZlODkxw'] })

export type Token = z.infer<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = z.object({
  userId: UserIdSchema.exactOptional(),
  email: EmailSchema.exactOptional(),
})

export type EmailVerificationVerifyTokenRequest = z.infer<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = z.boolean().meta({ examples: [true] })

export type IsVerified = z.infer<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = z.object({
  id: EmailSchema.exactOptional(),
  isVerified: IsVerifiedSchema.exactOptional(),
})

export type ThirdPartyEmail = z.infer<typeof ThirdPartyEmailSchema>

export const PasswordSchema = z.string().meta({ examples: ['password123'] })

export type Password = z.infer<typeof PasswordSchema>

export const RoleSchema = z.string().meta({ examples: ['admin'] })

export type Role = z.infer<typeof RoleSchema>

export const PaginationTokenSchema = z
  .string()
  .meta({ examples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='] })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const CodeIdSchema = z
  .string()
  .meta({
    description: 'Uniquely identifies a code',
    examples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
  })

export type CodeId = z.infer<typeof CodeIdSchema>

export const DeviceIdSchema = z
  .string()
  .meta({
    description:
      'A random identifier that should be stored on the device that started the sign in process.',
    examples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
  })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = z
  .string()
  .meta({
    description: 'A random identifier that can be used to identify the login attempt/device.',
    examples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
  })

export type PreAuthSessionId = z.infer<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = z
  .string()
  .meta({
    description: 'This can be used to authenticate the user when paired with the deviceId',
    examples: [456123],
  })

export type UserInputCode = z.infer<typeof UserInputCodeSchema>

export const LinkCodeSchema = z
  .string()
  .meta({
    description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
    examples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
  })

export type LinkCode = z.infer<typeof LinkCodeSchema>

export const CodeLifetimeSchema = z
  .number()
  .meta({ description: 'The maximum lifetime of the code in milliseconds', examples: [900000] })

export type CodeLifetime = z.infer<typeof CodeLifetimeSchema>

export const StatusOKSchema = z.literal('OK')

export type StatusOK = z.infer<typeof StatusOKSchema>

export const OauthClientSchema = z.object({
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

export type OauthClient = z.infer<typeof OauthClientSchema>

export const UserMetadataSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  })

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ notifications: { sms: true }, todos: null }],
  })

export type UserMetadataUpdate = z.infer<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })

export type UserDataInJWT = z.infer<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = z
  .object({})
  .meta({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    examples: [{ test: 123 }],
  })

export type UserDataInDatabase = z.infer<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = z.boolean().meta({ examples: [false] })

export type EnableAntiCsrf = z.infer<typeof EnableAntiCsrfSchema>

export const HandleSchema = z.string().meta({ examples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'] })

export type Handle = z.infer<typeof HandleSchema>

export const MessageSchema = z.string().meta({ examples: ['Error Message'] })

export type Message = z.infer<typeof MessageSchema>

export const SessionSchema = z.object({
  handle: HandleSchema.exactOptional(),
  userId: UserIdSchema.exactOptional(),
  userDataInJWT: UserDataInJWTSchema.exactOptional(),
  tenantId: TenantIdSchema.exactOptional(),
  recipeUserId: UserIdSchema.exactOptional(),
})

export type Session = z.infer<typeof SessionSchema>

export const ExpirySchema = z.number().meta({ examples: [1637262633029] })

export type Expiry = z.infer<typeof ExpirySchema>

export const TimeCreatedSchema = z.number().meta({ examples: [1637262633029] })

export type TimeCreated = z.infer<typeof TimeCreatedSchema>

export const CookieInfoSchema = z.object({
  token: TokenSchema.exactOptional(),
  expiry: ExpirySchema.exactOptional(),
  createdTime: TimeCreatedSchema.exactOptional(),
})

export type CookieInfo = z.infer<typeof CookieInfoSchema>

export const SessionHandlesSchema = z.array(HandleSchema)

export type SessionHandles = z.infer<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = z
  .object({})
  .meta({
    description: 'The payload of the JWT, should be a JSON object.',
    examples: [{ 'custom-claim': '' }],
  })

export type CreateJWTPayload = z.infer<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = z
  .literal('RS256')
  .meta({ description: 'The algorithm to use when creating the JWT.' })

export type CreateJWTAlgorithm = z.infer<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = z
  .string()
  .meta({
    description: 'This is used as the value for the issuer claim in the JWT payload.',
    examples: ['https://api.test.com/'],
  })

export type JwksDomain = z.infer<typeof JwksDomainSchema>

export const JwtValiditySchema = z
  .number()
  .meta({ description: 'Duration in seconds, used to calculate JWT expiry', examples: [86400] })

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

export type Jwk = z.infer<typeof JwkSchema>

export const UnauthorisedResponseSchema = z.literal('UNAUTHORISED')

export type UnauthorisedResponse = z.infer<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = z.object({
  status: UnauthorisedResponseSchema.exactOptional(),
  message: MessageSchema.exactOptional(),
})

export type UnauthorisedMessageResponse = z.infer<typeof UnauthorisedMessageResponseSchema>

export const HelloResponseSchema = z.literal('Hello')

export type HelloResponse = z.infer<typeof HelloResponseSchema>

export const StatusOKResponseSchema = z.object({ status: z.literal('OK').exactOptional() })

export type StatusOKResponse = z.infer<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = z.object({
  status: z.literal('WRONG_CREDENTIALS_ERROR').exactOptional(),
})

export type WrongCredentialsResponse = z.infer<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = z.object({
  status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional(),
})

export type UnknownUserIdResponse = z.infer<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = z.object({
  status: z.literal('UNKNOWN_ROLE_ERROR').exactOptional(),
})

export type UnknownRoleResponse = z.infer<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = z.literal('TOKEN_THEFT_DETECTED')

export type TokenTheftResponse = z.infer<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = z.literal('TRY_REFRESH_TOKEN')

export type TryRefreshTokenResponse = z.infer<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = z.literal('Internal Error')

export type InternalError = z.infer<typeof InternalErrorSchema>

export const NotFoundSchema = z.literal('Not Found')

export type NotFound = z.infer<typeof NotFoundSchema>

export const MethodNotSupportedSchema = z.literal('Method not supported')

export type MethodNotSupported = z.infer<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = z.string()

export type InvalidJSON = z.infer<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = z.literal('Invalid API key')

export type RequestUnauthorised = z.infer<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = z.literal('License Error')

export type LicenseError = z.infer<typeof LicenseErrorSchema>

export const ThirdPartyProviderConfigSchema = z.object({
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

export type ThirdPartyProviderConfig = z.infer<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = z.array(z.string().meta({ examples: ['emailpassword'] }))

export type FirstFactors = z.infer<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = z.array(z.string().meta({ examples: ['otp-phone'] }))

export type RequiredSecondaryFactors = z.infer<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = z.object({
  emailPasswordEnabled: z.boolean().exactOptional(),
  thirdPartyEnabled: z.boolean().exactOptional(),
  passwordlessEnabled: z.boolean().exactOptional(),
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}).exactOptional(),
})

export type TenantInput = z.infer<typeof TenantInputSchema>

export const TenantInputV2Schema = z.object({
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}).exactOptional(),
})

export type TenantInputV2 = z.infer<typeof TenantInputV2Schema>

export const TenantConfigSchema = z.object({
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

export type TenantConfig = z.infer<typeof TenantConfigSchema>

export const TenantConfigV2Schema = z.object({
  tenantId: TenantIdSchema,
  thirdParty: z.object({ providers: z.array(ThirdPartyProviderConfigSchema).exactOptional() }),
  firstFactors: FirstFactorsSchema.exactOptional(),
  requiredSecondaryFactors: RequiredSecondaryFactorsSchema.exactOptional(),
  coreConfig: z.object({}),
})

export type TenantConfigV2 = z.infer<typeof TenantConfigV2Schema>

export const OauthErrorSchema = z.object({
  status: z.literal('OAUTH_ERROR'),
  error: z.string(),
  errorDescription: z.string(),
  statusCode: z.int(),
})

export type OauthError = z.infer<typeof OauthErrorSchema>

export const RidParamsSchema = z.string()
export const ApiKeyParamsSchema = z.string()
export const ThirdPartyRidParamsSchema = z.string()
export const PasswordlessRidParamsSchema = z.string()
export const EmailVerificationRidParamsSchema = z.string()
export const MultitenancyRidParamsSchema = z.string()
export const OauthRidParamsSchema = z.string()
export const UserMetadataRidParamsSchema = z.string()
export const UserRolesRidParamsSchema = z.string()
export const SessionRidParamsSchema = z.string()
export const JwtRIDParamsSchema = z.string()
export const UserIdMappingRidParamsSchema = z.string()
export const DashboardRidParamsSchema = z.string()
export const TotpRidParamsSchema = z.string()
export const AccountLinkingRidParamsSchema = z.string()
export const CdiVersionParamsSchema = z.string()
export const PaginationTokenParamsSchema = z.string()
export const LimitParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const TimeJoinedOrderParamsSchema = z.enum(['ASC', 'DESC'])
export const EmailParamsSchema = z.string().meta({ examples: ['johndoe@gmail.com'] })
export const UserIdParamsSchema = z
  .string()
  .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
export const UserIdRequiredParamsSchema = z
  .string()
  .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
export const RoleRequiredParamsSchema = z.string().meta({ examples: ['admin'] })
export const PermissionRequiredParamsSchema = z.string().meta({ examples: ['permission'] })
export const IncludeRecipeIdsParamsSchema = z.string().meta({ examples: ['val1,val2,val3..'] })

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
  query: z.object({
    recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      wasAlreadyAPrimaryUser: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    z.object({
      status: z
        .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({
      status: z.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR').exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
  ]),
})

export const getAppidAppIdRecipeAccountlinkingUserLinkCheckHandler = defineHandler({
  query: z.object({
    primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      accountsAlreadyLinked: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    z.object({
      status: z
        .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({
      status: z
        .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({ status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional() }),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserPrimaryHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      wasAlreadyAPrimaryUser: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({
      status: z
        .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({
      status: z.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR').exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserLinkHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
    recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      accountsAlreadyLinked: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({
      status: z
        .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({
      status: z
        .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
        .exactOptional(),
      primaryUserId: z
        .string()
        .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
        .exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
      description: z.string().exactOptional(),
    }),
    z.object({ status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional() }),
  ]),
})

export const postAppidAppIdRecipeAccountlinkingUserUnlinkHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      wasRecipeUserDeleted: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      wasLinked: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  ]),
})

export const putAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    existingDeviceName: z.string().meta({ examples: ['My Authy App'] }),
    newDeviceName: z.string().meta({ examples: ['A better name for my TOTP device'] }),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
    z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdRecipeTotpDeviceHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    deviceName: z
      .string()
      .meta({ examples: ['My Authy App'] })
      .exactOptional(),
    skew: z.number().meta({ examples: [0] }),
    period: z.number().meta({ examples: [30] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      secret: z
        .string()
        .meta({ examples: ['JBSWY3DPEHPK3PXP'] })
        .exactOptional(),
      deviceName: z
        .string()
        .meta({ examples: ['d1'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdRecipeTotpDeviceListHandler = defineHandler({
  query: z.object({ userId: z.string() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema,
      devices: z
        .array(
          z.object({
            name: z.string().exactOptional(),
            period: z.number().exactOptional(),
            skew: z.number().exactOptional(),
            verified: z.boolean().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  ]),
})

export const postAppidAppIdRecipeTotpDeviceRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    deviceName: z.string().meta({ examples: ['My Authy App'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didDeviceExist: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeTotpVerifyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    totp: z.string().meta({ examples: ['123456'] }),
    allowUnverifiedDevices: z.boolean().meta({ examples: [false] }),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    z.object({
      status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
      currentNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maxNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
    z.object({
      status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
      retryAfterMs: z
        .number()
        .meta({ examples: [90000] })
        .exactOptional(),
      currentNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maxNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeTotpDeviceVerifyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    deviceName: z.string().meta({ examples: ['My Authy App'] }),
    totp: z.string().meta({ examples: ['123456'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      wasAlreadyVerified: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
    z.object({
      status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
      currentNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maxNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
    z.object({
      status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
      retryAfterMs: z
        .number()
        .meta({ examples: [90000] })
        .exactOptional(),
      currentNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maxNumberOfFailedAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
  ]),
})

export const getAppidAppIdRecipeUseridMapHandler = defineHandler({
  query: z.object({
    userId: z.string(),
    userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema,
      superTokensUserId: UserIdSchema,
      externalUserId: z.string().meta({ examples: ['externalId'] }),
      externalUserIdInfo: z
        .string()
        .meta({ examples: ['Info about external userId'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdRecipeUseridMapHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    superTokensUserId: UserIdSchema,
    externalUserId: z.string().meta({ examples: ['externalId'] }),
    externalUserIdInfo: z
      .string()
      .meta({ examples: ['Info about external userId'] })
      .exactOptional(),
    force: z.boolean().exactOptional(),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    z.object({ status: z.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR').exactOptional() }),
    z.object({
      status: z.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR').exactOptional(),
      doesSuperTokensUserIdExist: z.boolean().exactOptional(),
      doesExternalUserIdExist: z.boolean().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdRecipeUseridMapRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
    force: z.boolean().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    didMappingExist: z.boolean().exactOptional(),
  }),
})

export const putAppidAppIdRecipeUseridExternalUserIdInfoHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
    externalUserIdInfo: z
      .string()
      .nullable()
      .meta({ examples: ['new external userId info'] }),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeCheckHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    z.object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      consumedDevice: z
        .object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
          email: EmailSchema.exactOptional(),
          phoneNumber: PhoneNumberSchema.exactOptional(),
        })
        .exactOptional(),
    }),
    z.object({
      status: z
        .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
        .exactOptional(),
      failedCodeInputAttemptCount: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maximumCodeInputAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeConsumeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    z.object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      createdNewUser: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
      recipeUserId: UserIdSchema.exactOptional(),
      consumedDevice: z
        .object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
          email: EmailSchema.exactOptional(),
          phoneNumber: PhoneNumberSchema.exactOptional(),
        })
        .exactOptional(),
    }),
    z.object({
      status: z
        .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
        .exactOptional(),
      failedCodeInputAttemptCount: z
        .number()
        .meta({ examples: [2] })
        .exactOptional(),
      maximumCodeInputAttempts: z
        .number()
        .meta({ examples: [5] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z
      .object({ email: EmailSchema, userInputCode: UserInputCodeSchema.exactOptional() })
      .meta({ examples: [{ email: 'test@example.com' }] }),
    z.object({
      phoneNumber: PhoneNumberSchema,
      userInputCode: UserInputCodeSchema.exactOptional(),
    }),
    z.object({ deviceId: DeviceIdSchema, userInputCode: UserInputCodeSchema.exactOptional() }),
  ]),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
      codeId: CodeIdSchema.exactOptional(),
      deviceId: DeviceIdSchema.exactOptional(),
      userInputCode: UserInputCodeSchema.exactOptional(),
      linkCode: LinkCodeSchema.exactOptional(),
      timeCreated: TimeCreatedSchema.exactOptional(),
      codeLifetime: CodeLifetimeSchema.exactOptional(),
    }),
    z.object({
      status: z.enum(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR']).exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupCodeRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z.object({ codeId: CodeIdSchema }),
    z.object({ preAuthSessionId: PreAuthSessionIdSchema }),
  ]),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const getAppidAppIdTenantIdRecipeSigninupCodesHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    phoneNumber: PhoneNumberSchema.exactOptional(),
    deviceId: DeviceIdSchema.exactOptional(),
    preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    devices: z
      .array(
        z.object({
          preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
          failedCodeInputAttemptCount: z
            .number()
            .meta({ examples: [2] })
            .exactOptional(),
          email: EmailSchema.exactOptional(),
          phoneNumber: PhoneNumberSchema.exactOptional(),
          codes: z
            .array(
              z.object({
                codeId: CodeIdSchema.exactOptional(),
                timeCreated: TimeCreatedSchema.exactOptional(),
                codeLifetime: CodeLifetimeSchema.exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postAppidAppIdTenantIdRecipeSigninupCodesRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([z.object({ email: EmailSchema }), z.object({ phoneNumber: PhoneNumberSchema })]),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const getAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
      .exactOptional(),
    email: EmailSchema.exactOptional(),
    phoneNumber: PhoneNumberSchema.exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({
      status: z
        .enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR', 'UNKNOWN_PHONE_NUMBER_ERROR'])
        .exactOptional(),
    }),
  ]),
})

export const putAppidAppIdTenantIdRecipeUserHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z
    .looseObject({
      recipeUserId: UserIdSchema.exactOptional(),
      email: EmailSchema.nullable().exactOptional(),
      phoneNumber: PhoneNumberSchema.nullable().exactOptional(),
    })
    .refine((val) => ['userId'].every((key) => key in val)),
  response: z.xor([
    z.object({
      status: z
        .enum([
          'OK',
          'UNKNOWN_USER_ID_ERROR',
          'EMAIL_ALREADY_EXISTS_ERROR',
          'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
        ])
        .exactOptional(),
    }),
    z.object({
      status: z
        .enum(['EMAIL_CHANGE_NOT_ALLOWED_ERROR', 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'])
        .exactOptional(),
      reason: z.string().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
      recipeUserId: UserIdSchema.exactOptional(),
    }),
    WrongCredentialsResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeSignupHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
      recipeUserId: UserIdSchema.exactOptional(),
    }),
    z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  query: z.object({ email: EmailSchema.exactOptional(), userId: UserIdSchema.exactOptional() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({ status: z.enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']).exactOptional() }),
  ]),
})

export const putAppidAppIdTenantIdRecipeUserHandler2 = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    recipeUserId: UserIdSchema.exactOptional(),
    email: EmailSchema.exactOptional(),
    password: PasswordSchema.exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: z.enum(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR']).exactOptional(),
    }),
    z.object({
      status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
      reason: z.string().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ userId: UserIdSchema, email: EmailSchema }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
    UnknownUserIdResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    method: z.literal('token').exactOptional(),
    token: TokenSchema.exactOptional(),
    newPassword: z
      .string()
      .meta({ examples: ['newpassword123'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional(), userId: UserIdSchema.exactOptional() }),
    z.object({ status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserPasswordhashImportHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    email: EmailSchema.exactOptional(),
    passwordHash: z
      .string()
      .meta({ examples: ['passwordHash'] })
      .exactOptional(),
    hashingAlgorithm: z.enum(['argon2', 'bcrypt', 'firebase_scrypt']).exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    user: AuthRecipeUserSchema.exactOptional(),
    didUserAlreadyExist: z.boolean().exactOptional(),
  }),
})

export const postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ token: TokenSchema.exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      userId: UserIdSchema.exactOptional(),
      email: EmailSchema.exactOptional(),
    }),
    z.object({ status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeSigninupHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    thirdPartyId: ThirdPartyIdSchema.exactOptional(),
    thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
    email: ThirdPartyEmailSchema.exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      createdNewUser: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
      recipeUserId: UserIdSchema.exactOptional(),
    }),
    z.object({
      status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
      reason: z.string().exactOptional(),
    }),
  ]),
})

export const getAppidAppIdTenantIdRecipeUserHandler3 = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
      .exactOptional(),
    thirdPartyId: ThirdPartyIdSchema.exactOptional(),
    thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({
      status: z.enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR']).exactOptional(),
    }),
  ]),
})

export const getAppidAppIdTenantIdRecipeUsersByEmailHandler = defineHandler({
  query: z.object({ email: z.string().meta({ examples: ['john.doe@example.com'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    users: z.array(AuthRecipeUserSchema).exactOptional(),
  }),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional(), token: TokenSchema.exactOptional() }),
    z.object({ status: z.literal('EMAIL_ALREADY_VERIFIED_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: z.object({ status: z.literal('OK').exactOptional() }),
})

export const postAppidAppIdTenantIdRecipeUserEmailVerifyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    method: z.literal('token').exactOptional(),
    token: TokenSchema.exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      userId: UserIdSchema.exactOptional(),
      email: EmailSchema.exactOptional(),
    }),
    z.object({ status: z.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdRecipeUserEmailVerifyHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['johndoe@gmail.com'] })
      .exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    isVerified: IsVerifiedSchema.exactOptional(),
  }),
})

export const postAppidAppIdRecipeUserEmailVerifyRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: EmailVerificationVerifyTokenRequestSchema,
  response: z.object({ status: z.literal('OK').exactOptional() }),
})

export const getAppidAppIdRecipeUserMetadataHandler = defineHandler({
  query: z.object({
    userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    metadata: UserMetadataSchema.exactOptional(),
  }),
})

export const putAppidAppIdRecipeUserMetadataHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema.exactOptional(),
    metadataUpdate: UserMetadataUpdateSchema.exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    metadata: UserMetadataSchema.exactOptional(),
  }),
})

export const postAppidAppIdRecipeUserMetadataRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ userId: UserIdSchema.exactOptional() }),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const putAppidAppIdTenantIdRecipeUserRoleHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ userId: UserIdSchema, role: RoleSchema }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didUserAlreadyHaveRole: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    UnknownRoleResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeUserRoleRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ userId: UserIdSchema, role: RoleSchema }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didUserHaveRole: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    UnknownRoleResponseSchema,
  ]),
})

export const getAppidAppIdTenantIdRecipeUserRolesHandler = defineHandler({
  query: z.object({
    userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    roles: z.array(RoleSchema).exactOptional(),
  }),
})

export const getAppidAppIdTenantIdRecipeRoleUsersHandler = defineHandler({
  query: z.object({ role: z.string().meta({ examples: ['admin'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      users: z.array(UserIdSchema).exactOptional(),
    }),
    UnknownRoleResponseSchema,
  ]),
})

export const putAppidAppIdRecipeRoleHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    role: RoleSchema,
    permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    createdNewRole: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getAppidAppIdRecipeRolePermissionsHandler = defineHandler({
  query: z.object({ role: z.string().meta({ examples: ['admin'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
    }),
    UnknownRoleResponseSchema,
  ]),
})

export const postAppidAppIdRecipeRolePermissionsRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    role: RoleSchema,
    permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    UnknownRoleResponseSchema,
  ]),
})

export const getAppidAppIdRecipePermissionRolesHandler = defineHandler({
  query: z.object({ permission: z.string().meta({ examples: ['permission'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
  }),
})

export const postAppidAppIdRecipeRoleRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ role: RoleSchema }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    didRoleExist: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getAppidAppIdRecipeRolesHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
  }),
})

export const postAppidAppIdTenantIdRecipeSessionHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema.exactOptional(),
    userDataInJWT: UserDataInJWTSchema.exactOptional(),
    userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
    enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
    useDynamicSigningKey: z
      .boolean()
      .meta({
        description:
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        examples: [false],
      })
      .exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    session: SessionSchema.exactOptional(),
    accessToken: CookieInfoSchema.exactOptional(),
    refreshToken: CookieInfoSchema.exactOptional(),
    antiCsrfToken: TokenSchema.exactOptional(),
  }),
})

export const getAppidAppIdRecipeSessionHandler = defineHandler({
  query: z.object({ sessionHandle: HandleSchema.exactOptional() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
      userDataInJWT: UserDataInJWTSchema.exactOptional(),
      userId: UserIdSchema.exactOptional(),
      expiry: ExpirySchema.exactOptional(),
      timeCreated: TimeCreatedSchema.exactOptional(),
      sessionHandle: HandleSchema.exactOptional(),
      tenantId: TenantIdSchema.exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const postAppidAppIdTenantIdRecipeSessionRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z.object({ sessionHandles: SessionHandlesSchema.exactOptional() }),
    z.object({ userId: UserIdSchema, revokeAcrossAllTenants: z.boolean().exactOptional() }),
  ]),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    sessionHandlesRevoked: SessionHandlesSchema.exactOptional(),
  }),
})

export const postAppidAppIdRecipeSessionVerifyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    accessToken: TokenSchema.exactOptional(),
    enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
    doAntiCsrfCheck: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    checkDatabase: z
      .boolean()
      .meta({
        description:
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    antiCsrfToken: TokenSchema.exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      session: SessionSchema.exactOptional(),
      accessToken: CookieInfoSchema.exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
    z.object({
      status: TryRefreshTokenResponseSchema.exactOptional(),
      message: MessageSchema.exactOptional(),
    }),
  ]),
})

export const postAppidAppIdRecipeSessionRefreshHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    refreshToken: TokenSchema,
    enableAntiCsrf: EnableAntiCsrfSchema,
    antiCsrfToken: TokenSchema.exactOptional(),
    useDynamicSigningKey: z.boolean(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      session: SessionSchema.exactOptional(),
      accessToken: CookieInfoSchema.exactOptional(),
      refreshToken: CookieInfoSchema.exactOptional(),
      antiCsrfToken: TokenSchema.exactOptional(),
    }),
    z.object({
      status: TokenTheftResponseSchema.exactOptional(),
      session: z
        .object({ handle: HandleSchema.exactOptional(), userId: UserIdSchema.exactOptional() })
        .exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const getAppidAppIdTenantIdRecipeSessionUserHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
      .exactOptional(),
    fetchAcrossAllTenants: z.enum(['true', 'false']).exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    sessionHandles: SessionHandlesSchema.exactOptional(),
  }),
})

export const postAppidAppIdRecipeSessionRegenerateHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    accessToken: TokenSchema.exactOptional(),
    userDataInJWT: UserDataInJWTSchema.exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      session: SessionSchema.exactOptional(),
      accessToken: CookieInfoSchema.exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const getAppidAppIdRecipeSessionDataHandler = defineHandler({
  query: z.object({ sessionHandle: HandleSchema.exactOptional() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const putAppidAppIdRecipeSessionDataHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    sessionHandle: HandleSchema.exactOptional(),
    userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
  }),
  response: z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
})

export const postAppidAppIdRecipeJwtHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    payload: CreateJWTPayloadSchema.exactOptional(),
    algorithm: CreateJWTAlgorithmSchema.exactOptional(),
    jwksDomain: JwksDomainSchema.exactOptional(),
    validity: JwtValiditySchema.exactOptional(),
    useStaticSigningKey: z
      .boolean()
      .meta({
        description:
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      jwt: z
        .string()
        .meta({
          examples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
          ],
        })
        .exactOptional(),
    }),
    z.object({ status: z.literal('UNSUPPORTED_ALGORITHM_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdRecipeJwtJwksHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: z.literal('OK').exactOptional(),
    keys: z.array(JwkSchema).exactOptional(),
  }),
})

export const getAppidAppIdWellKnownJwksJsonHandler = defineHandler({
  response: z.object({ keys: z.array(JwkSchema).exactOptional() }),
})

export const getAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  query: z.object({ sessionHandle: HandleSchema.exactOptional() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      userDataInJWT: UserDataInJWTSchema.exactOptional(),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
})

export const putAppidAppIdTenantIdRecipeJwtDataHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    sessionHandle: HandleSchema.exactOptional(),
    userDataInJWT: UserDataInJWTSchema.exactOptional(),
  }),
  response: z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
})

export const putAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.xor([
    z.object({
      email: z
        .string()
        .meta({ examples: ['test@example.com'] })
        .exactOptional(),
      newPassword: z
        .string()
        .meta({ examples: ['password@123'] })
        .exactOptional(),
      newEmail: z
        .string()
        .meta({ examples: ['test2@example.com'] })
        .exactOptional(),
    }),
    z.object({
      userId: z
        .string()
        .meta({ examples: ['ue21r-fw32r3-d121-d1'] })
        .exactOptional(),
      newPassword: z
        .string()
        .meta({ examples: ['password@123'] })
        .exactOptional(),
      newEmail: z
        .string()
        .meta({ examples: ['test2@example.com'] })
        .exactOptional(),
    }),
  ]),
  response: z.xor([
    z.object({
      status: z.literal('OK').exactOptional(),
      user: z
        .object({
          userId: z
            .string()
            .meta({ examples: ['r23r-f235th54-g3413gf-r32dr2'] })
            .exactOptional(),
          email: z
            .string()
            .meta({ examples: ['test@example.com'] })
            .exactOptional(),
          timeCreated: z
            .number()
            .meta({ examples: [391238234792] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
    z.object({
      status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Your password must have at least 8 characters'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
    z.object({ status: z.literal('UNKNOWN_USER_ERROR').exactOptional() }),
  ]),
})

export const postAppidAppIdRecipeDashboardUserHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    email: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: ['password@123'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: z.literal('OK').exactOptional(),
      user: z
        .object({
          userId: z
            .string()
            .meta({ examples: ['example-userid'] })
            .exactOptional(),
          email: z
            .string()
            .meta({ examples: ['test@example.com'] })
            .exactOptional(),
          timeCreated: z
            .number()
            .meta({ examples: [1231321231] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
    z.object({
      status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Your password must have at least 8 characters'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
  ]),
})

export const deleteAppidAppIdRecipeDashboardUserHandler = defineHandler({
  query: z.object({
    email: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    userId: z
      .string()
      .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
      .exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    didUserExist: z.boolean().exactOptional(),
  }),
})

export const getAppidAppIdRecipeDashboardUsersHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: z.literal('OK').exactOptional(),
    users: z
      .array(
        z.object({
          email: z
            .string()
            .meta({ examples: ['test@example.com'] })
            .exactOptional(),
          userId: z
            .string()
            .meta({ examples: ['uf2323-f223r233-f23-f23-f2f32'] })
            .exactOptional(),
          timeCreated: z
            .number()
            .meta({ examples: [16382348324] })
            .exactOptional(),
          isSuspended: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postAppidAppIdRecipeDashboardSessionVerifyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    sessionId: z
      .string()
      .meta({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({ status: z.literal('OK').exactOptional(), email: z.string().exactOptional() }),
    z.object({
      status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
      message: z
        .string()
        .meta({
          examples: [
            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
          ],
        })
        .exactOptional(),
    }),
    z.object({ status: z.literal('INVAlID_SESSION_ERROR').exactOptional() }),
  ]),
})

export const deleteAppidAppIdRecipeDashboardSessionHandler = defineHandler({
  query: z.object({
    sessionId: z
      .string()
      .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
      .exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const postAppidAppIdRecipeDashboardSigninHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    email: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ examples: ['password@123'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: z.literal('OK').exactOptional(),
      sessionId: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    z.object({
      status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
      message: z
        .string()
        .meta({
          examples: [
            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
          ],
        })
        .exactOptional(),
    }),
    z.object({ status: z.literal('INVAlID_CREDENTIALS_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdRecipeDashboardUserSessionsHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
      .exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    sessions: z
      .array(
        z.object({
          userId: UserIdSchema.exactOptional(),
          sessionId: z
            .string()
            .meta({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] })
            .exactOptional(),
          timeCreated: z
            .number()
            .meta({ examples: [16382348324] })
            .exactOptional(),
          expiry: z
            .number()
            .meta({ examples: [16382348324] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getAppidAppIdApiversionHandler = defineHandler({
  query: z.object({
    websiteDomain: z
      .string()
      .meta({ examples: ['https://example.com'] })
      .exactOptional(),
    apiDomain: z
      .string()
      .meta({ examples: ['https://api.example.com'] })
      .exactOptional(),
  }),
  header: z.object({ authorization: z.string().exactOptional() }),
  response: z.object({
    versions: z.array(z.string().meta({ examples: [['2.13']] })).exactOptional(),
  }),
})

export const getAppidAppIdTenantIdIndexHandler = defineHandler({ response: HelloResponseSchema })

export const getAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const putAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const postAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const deleteAppidAppIdTenantIdHelloHandler = defineHandler({ response: HelloResponseSchema })

export const getAppidAppIdTelemetryHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      exists: z.literal(true).exactOptional(),
      telemetryId: z
        .string()
        .meta({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] })
        .exactOptional(),
    }),
    z.object({
      exists: z
        .boolean()
        .meta({ examples: [[false]] })
        .exactOptional(),
    }),
  ]),
})

export const getAppidAppIdTenantIdUsersCountHandler = defineHandler({
  query: z.object({
    includeRecipeIds: z
      .string()
      .meta({ examples: ['val1,val2,val3..'] })
      .exactOptional(),
    includeAllTenants: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    count: z
      .number()
      .meta({ examples: [1000000] })
      .exactOptional(),
  }),
})

export const getAppidAppIdUsersCountActiveHandler = defineHandler({
  query: z.object({
    since: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [1679875200000] }),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    count: z
      .number()
      .meta({ examples: [100000] })
      .exactOptional(),
  }),
})

export const getAppidAppIdTenantIdUsersHandler = defineHandler({
  query: z.object({
    includeRecipeIds: z
      .string()
      .meta({ examples: ['val1,val2,val3..'] })
      .exactOptional(),
    paginationToken: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    timeJoinedOrder: z.enum(['ASC', 'DESC']).exactOptional(),
    email: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    phone: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [911234567890] })
      .exactOptional(),
    recipe: z
      .string()
      .meta({ examples: ['emailpassword'] })
      .exactOptional(),
    provider: z
      .string()
      .meta({ examples: ['google'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    users: z.array(z.strictObject({ user: AuthRecipeUserSchema.exactOptional() })).exactOptional(),
    nextPaginationToken: PaginationTokenSchema.exactOptional(),
  }),
})

export const postAppidAppIdUserRemoveHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    removeAllLinkedAccounts: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const getAppidAppIdUserSearchTagsHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    tags: z.array(z.string().meta({ examples: [['email', 'phone', 'provider']] })).exactOptional(),
  }),
})

export const getAppidAppIdEeFeatureflagHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    features: z
      .array(z.string())
      .meta({ examples: [['feature_1', 'feature_2']] })
      .exactOptional(),
    usageStats: z.object({}).exactOptional(),
  }),
})

export const getAppidAppIdEeLicenseHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      licenseKey: z
        .string()
        .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('NO_LICENSE_KEY_FOUND_ERROR').exactOptional() }),
  ]),
})

export const putAppidAppIdEeLicenseHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    licenseKey: z
      .string()
      .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema.exactOptional() }),
    z.object({ status: z.literal('MISSING_EE_FOLDER_ERROR').exactOptional() }),
    z.object({ status: z.literal('INVALID_LICENSE_KEY_ERROR').exactOptional() }),
  ]),
})

export const deleteAppidAppIdEeLicenseHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({ status: StatusOKSchema.exactOptional() }),
})

export const getAppidAppIdUserIdHandler = defineHandler({
  query: z.object({
    userId: z
      .string()
      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      user: AuthRecipeUserSchema.exactOptional(),
    }),
    z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdTenantIdUsersByAccountinfoHandler = defineHandler({
  query: z.object({
    email: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({ examples: ['+911234567890'] })
      .exactOptional(),
    thirdPartyId: z
      .string()
      .meta({ examples: ['google'] })
      .exactOptional(),
    thirdPartyUserId: z
      .string()
      .meta({ examples: ['1234567890'] })
      .exactOptional(),
    doUnionOfAccountInfo: z.stringbool().meta({ examples: [true] }),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    users: z.array(AuthRecipeUserSchema).exactOptional(),
  }),
})

export const getAppidAppIdRequestsStatsHandler = defineHandler({
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema.exactOptional(),
    atMinute: z
      .number()
      .meta({ examples: [16382348] })
      .exactOptional(),
    averageRequestsPerSecond: z.array(z.number().meta({ examples: [10.5] })).exactOptional(),
    peakRequestsPerSecond: z.array(z.number().meta({ examples: [20] })).exactOptional(),
  }),
})

export const putAppidAppIdRecipeMultitenancyTenantHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputSchema),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const putAppidAppIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputV2Schema),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigSchema),
    z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdTenantIdRecipeMultitenancyTenantV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), TenantConfigV2Schema),
    z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
  ]),
})

export const getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema,
    config: z.array(
      z.object({
        key: z
          .string()
          .meta({ examples: ['password_reset_token_lifetime'] })
          .exactOptional(),
        valueType: z
          .enum(['string', 'number', 'boolean'])
          .nullable()
          .meta({ examples: ['number'] })
          .exactOptional(),
        value: z
          .xor([z.string(), z.number(), z.boolean()])
          .nullable()
          .meta({ examples: [3600000] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            examples: [
              'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
            ],
          })
          .exactOptional(),
        isDifferentAcrossTenants: z.boolean().exactOptional(),
        possibleValues: z.array(z.string()).nullable().exactOptional(),
        isNullable: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        defaultValue: z
          .xor([z.string(), z.number(), z.boolean()])
          .nullable()
          .meta({ examples: [3600000] })
          .exactOptional(),
        isPluginProperty: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        isPluginPropertyEditable: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
  }),
})

export const postAppidAppIdRecipeMultitenancyTenantRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ tenantId: TenantIdSchema }),
  response: z.object({ status: StatusOKSchema, didExist: z.boolean() }),
})

export const getAppidAppIdRecipeMultitenancyTenantListHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigSchema) }),
})

export const getAppidAppIdRecipeMultitenancyTenantListV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigV2Schema) }),
})

export const putAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    config: ThirdPartyProviderConfigSchema,
    skipValidation: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
    z.object({ status: z.literal('CONFIG_VALIDATION_ERROR'), reason: z.string() }),
  ]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ thirdPartyId: ThirdPartyIdSchema }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didConfigExist: z.boolean().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ recipeUserId: UserIdSchema }),
  response: z.xor([
    z.object({ status: StatusOKSchema, wasAlreadyAssociated: z.boolean() }),
    z.object({
      status: z.enum([
        'UNKNOWN_USER_ID_ERROR',
        'EMAIL_ALREADY_EXISTS_ERROR',
        'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
        'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
      ]),
    }),
    z.object({
      status: z.literal('ASSOCIATION_NOT_ALLOWED_ERROR').exactOptional(),
      reason: z.string().exactOptional(),
    }),
  ]),
})

export const postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ recipeUserId: UserIdSchema }),
  response: z.object({ status: StatusOKSchema, wasAssociated: z.boolean() }),
})

export const getAppidAppIdRecipeOauthClientsHandler = defineHandler({
  query: z.object({ clientId: z.string() }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: OauthClientSchema,
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthClientsHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: OauthClientSchema,
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthClientsListHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [250] })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({ examples: ['1234567890'] })
      .exactOptional(),
    clientName: z
      .string()
      .meta({ examples: ['My App'] })
      .exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      clients: z.array(OauthClientSchema).exactOptional(),
      nextPaginationToken: z.string().exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthClientsRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    clientId: z
      .string()
      .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didExist: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthRequestsConsentHandler = defineHandler({
  query: z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      client: OauthClientSchema.exactOptional(),
      requestedScope: z.array(z.string()).exactOptional(),
      requestedAudience: z.array(z.string()).exactOptional(),
      requestedClaims: z
        .object({
          idToken: z
            .object({
              property1: z.string().exactOptional(),
              property2: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      loginHint: z.string().exactOptional(),
      uiLocales: z.array(z.string()).exactOptional(),
      acrValues: z.array(z.string()).exactOptional(),
      subject: z.string().exactOptional(),
      requestUrl: z.string().exactOptional(),
      skip: z.boolean().exactOptional(),
      clientId: z.string().exactOptional(),
      redirectUri: z.string().exactOptional(),
      forceSubjectIdentifier: z.string().exactOptional(),
      requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
      context: z.object({}).exactOptional(),
      sessionId: z.string().exactOptional(),
      loginSessionId: z.string().exactOptional(),
      loginChallenge: z.string().exactOptional(),
      loginRequestedAt: z.string().exactOptional(),
      consentRequestedAt: z.string().exactOptional(),
      consentChallenge: z.string().exactOptional(),
      consentSkip: z.boolean().exactOptional(),
      consentRemember: z.boolean().exactOptional(),
      consentRememberFor: z.int().exactOptional(),
      consentError: z
        .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
        .exactOptional(),
      consentErrorDebug: z.string().exactOptional(),
      consentErrorDescription: z.string().exactOptional(),
      consentErrorHint: z.string().exactOptional(),
      consentErrorCode: z.string().exactOptional(),
      consentStatusCode: z.int().exactOptional(),
      sessionIdToken: z
        .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
        .exactOptional(),
      sessionAccessToken: z
        .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
        .exactOptional(),
      sessionToken: z
        .object({ property1: z.string().exactOptional(), property2: z.string().exactOptional() })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentAcceptHandler = defineHandler({
  query: z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    context: z.object({}).exactOptional(),
    grantAccessTokenAudience: z.array(z.string()).exactOptional(),
    grantScope: z.array(z.string()).exactOptional(),
    handledAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-08-24T14:15:22Z'] })
      .exactOptional(),
    remember: z.boolean().exactOptional(),
    rememberFor: z.int().exactOptional(),
    session: z
      .object({ accessToken: z.any().exactOptional(), idToken: z.any().exactOptional() })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsConsentRejectHandler = defineHandler({
  query: z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    error: z.string().exactOptional(),
    errorDebug: z.string().exactOptional(),
    errorDescription: z.string().exactOptional(),
    errorHint: z.string().exactOptional(),
    statusCode: z
      .int()
      .meta({ examples: [400] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthRequestsLoginHandler = defineHandler({
  query: z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      challenge: z.string().exactOptional(),
      client: OauthClientSchema.exactOptional(),
      oidcContext: z
        .object({
          acrValues: z.array(z.string()).exactOptional(),
          display: z.string().exactOptional(),
          idTokenHintClaims: z.object({}).exactOptional(),
          loginHint: z.string().exactOptional(),
          uiLocales: z.array(z.string()).exactOptional(),
          requestUrl: z.string().exactOptional(),
          requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
          requestedScope: z.array(z.string()).exactOptional(),
          sessionId: z.string().exactOptional(),
          skip: z.boolean().exactOptional(),
          subject: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginAcceptHandler = defineHandler({
  query: z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    acr: z.string().exactOptional(),
    amr: z.array(z.string()).exactOptional(),
    context: z.string().nullable().exactOptional(),
    extendSessionLifespan: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    forceSubjectIdentifier: z.string().exactOptional(),
    identityProviderSessionId: z.string().exactOptional(),
    remember: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    rememberFor: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
    subject: z.string(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/login?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLoginRejectHandler = defineHandler({
  query: z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    error: z.string().exactOptional(),
    errorDebug: z.string().exactOptional(),
    errorDescription: z.string().exactOptional(),
    errorHint: z.string().exactOptional(),
    statusCode: z
      .int()
      .meta({ examples: [0] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/login?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutAcceptHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ challenge: z.string().exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const putAppidAppIdRecipeOauthAuthRequestsLogoutRejectHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ challenge: z.string().exactOptional() }),
  response: z.xor([z.object({ status: StatusOKSchema.exactOptional() }), OauthErrorSchema]),
})

export const postAppidAppIdRecipeOauthSessionRevokeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ sessionHandle: z.string().exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didExist: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokenRevokeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ token: z.string().exactOptional() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didExist: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokensRevokeHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    client_id: z
      .string()
      .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      didExist: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthAuthHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.intersection(z.object({ status: StatusOKSchema.exactOptional() }), OauthClientSchema),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthTokenHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    iss: z
      .string()
      .meta({ examples: ['https://api.auth.com'] })
      .exactOptional(),
    inputBody: z
      .object({})
      .meta({ examples: [{}] })
      .exactOptional(),
    useStaticSigningKey: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    authorizationHeader: z
      .string()
      .meta({ examples: ['Bearer 1234567890'] })
      .exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema,
      access_token: z
        .string()
        .meta({
          examples: [
            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
          ],
        }),
      expires_in: z
        .int()
        .meta({ examples: [3599] })
        .exactOptional(),
      id_token: z
        .string()
        .meta({
          examples: [
            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
          ],
        })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({
          examples: [
            'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
          ],
        })
        .exactOptional(),
      scope: z
        .string()
        .meta({ examples: ['openid offline_access'] })
        .exactOptional(),
      token_type: z
        .string()
        .meta({ examples: ['bearer'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const getAppidAppIdRecipeOauthSessionsLogoutHandler = defineHandler({
  query: z.object({
    clientId: z
      .string()
      .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
      .exactOptional(),
    idTokenHint: z.string().exactOptional(),
    postLogoutRedirectUri: z.string().exactOptional(),
    state: z.string().exactOptional(),
  }),
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      redirectTo: z
        .string()
        .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const postAppidAppIdRecipeOauthIntrospectHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ token: z.string() }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      active: z.boolean().exactOptional(),
      iat: z
        .int()
        .meta({ examples: [1740992368] })
        .exactOptional(),
      exp: z
        .int()
        .meta({ examples: [1740995969] })
        .exactOptional(),
      client_id: z
        .string()
        .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
        .exactOptional(),
      iss: z
        .string()
        .meta({ examples: ['http://localhost:3001/auth'] })
        .exactOptional(),
      jti: z
        .string()
        .meta({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] })
        .exactOptional(),
      nbf: z
        .int()
        .meta({ examples: [1740992368] })
        .exactOptional(),
      scp: z
        .array(z.string())
        .meta({ examples: [['openid', 'offline_access']] })
        .exactOptional(),
      sub: z
        .string()
        .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
        .exactOptional(),
      stt: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
      sessionHandle: z
        .string()
        .meta({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] })
        .exactOptional(),
      rsub: z
        .string()
        .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
        .exactOptional(),
      tId: z
        .string()
        .meta({ examples: ['public'] })
        .exactOptional(),
      gid: z
        .string()
        .meta({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] })
        .exactOptional(),
      token_type: z
        .string()
        .meta({ examples: ['Bearer'] })
        .exactOptional(),
      token_use: z
        .string()
        .meta({ examples: ['access_token'] })
        .exactOptional(),
    }),
    OauthErrorSchema,
  ]),
})

export const postRecipeTotpDeviceImportHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    userId: UserIdSchema,
    deviceName: z
      .string()
      .meta({ examples: ['My Authy App'] })
      .exactOptional(),
    skew: z.number().meta({ examples: [0] }),
    period: z.number().meta({ examples: [30] }),
    secretKey: z.string().meta({ examples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'] }),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      deviceName: z
        .string()
        .meta({ examples: ['d1'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
  ]),
})

export const putRecipeMultitenancyConnectionuridomainHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(
    z.object({
      connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
    }),
    TenantInputSchema,
  ),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const putRecipeMultitenancyConnectionuridomainV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(
    z.object({
      connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
    }),
    TenantInputV2Schema,
  ),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const postRecipeMultitenancyConnectionuridomainRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({
    connectionUriDomain: z.string().meta({ examples: ['core-1234.supertokens.io:3567'] }),
  }),
  response: z.object({ status: StatusOKSchema, didExist: z.boolean() }),
})

export const getRecipeMultitenancyConnectionuridomainListHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema,
    connectionUriDomains: z.array(
      z.object({
        connectionUriDomain: z
          .string()
          .meta({ examples: ['core-1234.supertokens.io:3567'] })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              appId: z
                .string()
                .meta({ examples: ['app1'] })
                .exactOptional(),
              tenants: z.array(TenantConfigSchema).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  }),
})

export const getRecipeMultitenancyConnectionuridomainListV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema,
    connectionUriDomains: z.array(
      z.object({
        connectionUriDomain: z
          .string()
          .meta({ examples: ['core-1234.supertokens.io:3567'] })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              appId: z
                .string()
                .meta({ examples: ['app1'] })
                .exactOptional(),
              tenants: z.array(TenantConfigV2Schema).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  }),
})

export const putRecipeMultitenancyAppHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(
    z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
    TenantInputSchema,
  ),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const putRecipeMultitenancyAppV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.intersection(
    z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
    TenantInputV2Schema,
  ),
  response: z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
})

export const postRecipeMultitenancyAppRemoveHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  json: z.object({ appId: z.string().meta({ examples: ['app1'] }) }),
  response: z.object({ status: StatusOKSchema, didExist: z.boolean() }),
})

export const getRecipeMultitenancyAppListHandler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema,
    apps: z.array(
      z.object({
        appId: z
          .string()
          .meta({ examples: ['app1'] })
          .exactOptional(),
        tenants: z.array(TenantConfigSchema).exactOptional(),
      }),
    ),
  }),
})

export const getRecipeMultitenancyAppListV2Handler = defineHandler({
  header: z.object({
    rid: z.string().exactOptional(),
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.object({
    status: StatusOKSchema,
    apps: z.array(
      z.object({
        appId: z
          .string()
          .meta({ examples: ['app1'] })
          .exactOptional(),
        tenants: z.array(TenantConfigV2Schema).exactOptional(),
      }),
    ),
  }),
})

export const getConfigHandler = defineHandler({
  query: z.object({
    pid: z
      .string()
      .meta({ examples: [21307] })
      .exactOptional(),
  }),
  header: z.object({
    authorization: z.string().exactOptional(),
    'cdi-version': z.string().exactOptional(),
  }),
  response: z.xor([
    z.object({
      status: StatusOKSchema.exactOptional(),
      path: z
        .string()
        .meta({ examples: ['/usr/lib/supertokens/config.yaml'] })
        .exactOptional(),
    }),
    z.object({ status: z.literal('NOT_ALLOWED').exactOptional() }),
  ]),
})

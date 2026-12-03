import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: ['fa7a0841-b533-4478-95533-0fde890c3483'],
}).annotate({ identifier: 'userId' })

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const TenantIdSchema = Schema.String.annotate({
  jsonSchemaExamples: ['customer1'],
}).annotate({ identifier: 'tenantId' })

export type TenantId = Schema.Schema.Type<typeof TenantIdSchema>

export const TimeJoinedSchema = Schema.Number.annotate({
  jsonSchemaExamples: [1623918032231],
}).annotate({ identifier: 'timeJoined' })

export type TimeJoined = Schema.Schema.Type<typeof TimeJoinedSchema>

export const EmailSchema = Schema.String.annotate({
  jsonSchemaExamples: ['johndoe@gmail.com'],
}).annotate({ identifier: 'email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const PhoneNumberSchema = Schema.String.annotate({
  jsonSchemaExamples: ['+14155552671'],
}).annotate({ identifier: 'phoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ThirdPartyIdSchema = Schema.String.annotate({
  jsonSchemaExamples: ['google'],
}).annotate({ identifier: 'thirdPartyId' })

export type ThirdPartyId = Schema.Schema.Type<typeof ThirdPartyIdSchema>

export const ThirdPartyUserIdSchema = Schema.String.annotate({
  jsonSchemaExamples: [106347997792363870000],
}).annotate({ identifier: 'thirdPartyUserId' })

export type ThirdPartyUserId = Schema.Schema.Type<typeof ThirdPartyUserIdSchema>

export const RecipeIdSchema = Schema.Literals([
  'emailpassword',
  'passwordless',
  'thirdparty',
]).annotate({ identifier: 'recipeId' })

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
}).annotate({ identifier: 'authRecipeUser' })

export type AuthRecipeUser = Schema.Schema.Type<typeof AuthRecipeUserSchema>

export const TokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZTRiOTBjNz...jI5MTZlODkxw'],
}).annotate({ identifier: 'token' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const EmailVerificationVerifyTokenRequestSchema = Schema.Struct({
  userId: Schema.optionalKey(UserIdSchema),
  email: Schema.optionalKey(EmailSchema),
}).annotate({ identifier: 'emailVerificationVerifyTokenRequest' })

export type EmailVerificationVerifyTokenRequest = Schema.Schema.Type<
  typeof EmailVerificationVerifyTokenRequestSchema
>

export const IsVerifiedSchema = Schema.Boolean.annotate({ jsonSchemaExamples: [true] }).annotate({
  identifier: 'isVerified',
})

export type IsVerified = Schema.Schema.Type<typeof IsVerifiedSchema>

export const ThirdPartyEmailSchema = Schema.Struct({
  id: Schema.optionalKey(EmailSchema),
  isVerified: Schema.optionalKey(IsVerifiedSchema),
}).annotate({ identifier: 'thirdPartyEmail' })

export type ThirdPartyEmail = Schema.Schema.Type<typeof ThirdPartyEmailSchema>

export const PasswordSchema = Schema.String.annotate({
  jsonSchemaExamples: ['password123'],
}).annotate({ identifier: 'password' })

export type Password = Schema.Schema.Type<typeof PasswordSchema>

export const RoleSchema = Schema.String.annotate({ jsonSchemaExamples: ['admin'] }).annotate({
  identifier: 'role',
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const PaginationTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['ZmE3YTA4ND...OzE2MjM5MTgwMzIyMzE='],
}).annotate({ identifier: 'paginationToken' })

export type PaginationToken = Schema.Schema.Type<typeof PaginationTokenSchema>

export const CodeIdSchema = Schema.String.annotate({
  description: 'Uniquely identifies a code',
  jsonSchemaExamples: ['QZ0Mx9zG9cfqNXmPI0I/67r9bpKghUBDQZeMMbayi+I='],
}).annotate({ identifier: 'codeId' })

export type CodeId = Schema.Schema.Type<typeof CodeIdSchema>

export const DeviceIdSchema = Schema.String.annotate({
  description:
    'A random identifier that should be stored on the device that started the sign in process.',
  jsonSchemaExamples: ['TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk='],
}).annotate({ identifier: 'deviceId' })

export type DeviceId = Schema.Schema.Type<typeof DeviceIdSchema>

export const PreAuthSessionIdSchema = Schema.String.annotate({
  description: 'A random identifier that can be used to identify the login attempt/device.',
  jsonSchemaExamples: ['kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs='],
}).annotate({ identifier: 'preAuthSessionId' })

export type PreAuthSessionId = Schema.Schema.Type<typeof PreAuthSessionIdSchema>

export const UserInputCodeSchema = Schema.String.annotate({
  description: 'This can be used to authenticate the user when paired with the deviceId',
  jsonSchemaExamples: [456123],
}).annotate({ identifier: 'userInputCode' })

export type UserInputCode = Schema.Schema.Type<typeof UserInputCodeSchema>

export const LinkCodeSchema = Schema.String.annotate({
  description: 'URL-safe string that can be used to authenticate the user, without the deviceId',
  jsonSchemaExamples: ['b10lbT_SnDC4flA6Fn7pE5TtG5k5NfigLef4QMBeGA8'],
}).annotate({ identifier: 'linkCode' })

export type LinkCode = Schema.Schema.Type<typeof LinkCodeSchema>

export const CodeLifetimeSchema = Schema.Number.annotate({
  description: 'The maximum lifetime of the code in milliseconds',
  jsonSchemaExamples: [900000],
}).annotate({ identifier: 'codeLifetime' })

export type CodeLifetime = Schema.Schema.Type<typeof CodeLifetimeSchema>

export const StatusOKSchema = Schema.Literal('OK').annotate({ identifier: 'statusOK' })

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
}).annotate({ identifier: 'oauthClient' })

export type OauthClient = Schema.Schema.Type<typeof OauthClientSchema>

export const UserMetadataSchema = Schema.Struct({})
  .annotate({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    jsonSchemaExamples: [
      { preferences: { theme: 'dark' }, notifications: { email: true }, todos: ['example'] },
    ],
  })
  .annotate({ identifier: 'userMetadata' })

export type UserMetadata = Schema.Schema.Type<typeof UserMetadataSchema>

export const UserMetadataUpdateSchema = Schema.Struct({})
  .annotate({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    jsonSchemaExamples: [{ notifications: { sms: true }, todos: null }],
  })
  .annotate({ identifier: 'userMetadataUpdate' })

export type UserMetadataUpdate = Schema.Schema.Type<typeof UserMetadataUpdateSchema>

export const UserDataInJWTSchema = Schema.Struct({})
  .annotate({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    jsonSchemaExamples: [{ test: 123 }],
  })
  .annotate({ identifier: 'userDataInJWT' })

export type UserDataInJWT = Schema.Schema.Type<typeof UserDataInJWTSchema>

export const UserDataInDatabaseSchema = Schema.Struct({})
  .annotate({
    description: 'should be a JSON object (not a JSON literal nor an array)',
    jsonSchemaExamples: [{ test: 123 }],
  })
  .annotate({ identifier: 'userDataInDatabase' })

export type UserDataInDatabase = Schema.Schema.Type<typeof UserDataInDatabaseSchema>

export const EnableAntiCsrfSchema = Schema.Boolean.annotate({
  jsonSchemaExamples: [false],
}).annotate({ identifier: 'enableAntiCsrf' })

export type EnableAntiCsrf = Schema.Schema.Type<typeof EnableAntiCsrfSchema>

export const HandleSchema = Schema.String.annotate({
  jsonSchemaExamples: ['68en6gd6-865b-4af6-ba00-96e5c153257d'],
}).annotate({ identifier: 'handle' })

export type Handle = Schema.Schema.Type<typeof HandleSchema>

export const MessageSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Error Message'],
}).annotate({ identifier: 'message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const SessionSchema = Schema.Struct({
  handle: Schema.optionalKey(HandleSchema),
  userId: Schema.optionalKey(UserIdSchema),
  userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
  tenantId: Schema.optionalKey(TenantIdSchema),
  recipeUserId: Schema.optionalKey(UserIdSchema),
}).annotate({ identifier: 'session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const ExpirySchema = Schema.Number.annotate({
  jsonSchemaExamples: [1637262633029],
}).annotate({ identifier: 'expiry' })

export type Expiry = Schema.Schema.Type<typeof ExpirySchema>

export const TimeCreatedSchema = Schema.Number.annotate({
  jsonSchemaExamples: [1637262633029],
}).annotate({ identifier: 'timeCreated' })

export type TimeCreated = Schema.Schema.Type<typeof TimeCreatedSchema>

export const CookieInfoSchema = Schema.Struct({
  token: Schema.optionalKey(TokenSchema),
  expiry: Schema.optionalKey(ExpirySchema),
  createdTime: Schema.optionalKey(TimeCreatedSchema),
}).annotate({ identifier: 'cookieInfo' })

export type CookieInfo = Schema.Schema.Type<typeof CookieInfoSchema>

export const SessionHandlesSchema = Schema.Array(HandleSchema).annotate({
  identifier: 'sessionHandles',
})

export type SessionHandles = Schema.Schema.Type<typeof SessionHandlesSchema>

export const CreateJWTPayloadSchema = Schema.Struct({})
  .annotate({
    description: 'The payload of the JWT, should be a JSON object.',
    jsonSchemaExamples: [{ 'custom-claim': '' }],
  })
  .annotate({ identifier: 'createJWTPayload' })

export type CreateJWTPayload = Schema.Schema.Type<typeof CreateJWTPayloadSchema>

export const CreateJWTAlgorithmSchema = Schema.Literal('RS256')
  .annotate({ description: 'The algorithm to use when creating the JWT.' })
  .annotate({ identifier: 'createJWTAlgorithm' })

export type CreateJWTAlgorithm = Schema.Schema.Type<typeof CreateJWTAlgorithmSchema>

export const JwksDomainSchema = Schema.String.annotate({
  description: 'This is used as the value for the issuer claim in the JWT payload.',
  jsonSchemaExamples: ['https://api.test.com/'],
}).annotate({ identifier: 'jwksDomain' })

export type JwksDomain = Schema.Schema.Type<typeof JwksDomainSchema>

export const JwtValiditySchema = Schema.Number.annotate({
  description: 'Duration in seconds, used to calculate JWT expiry',
  jsonSchemaExamples: [86400],
}).annotate({ identifier: 'jwtValidity' })

export type JwtValidity = Schema.Schema.Type<typeof JwtValiditySchema>

export const JwkSchema = Schema.Struct({
  alg: Schema.optionalKey(CreateJWTAlgorithmSchema),
  kty: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RSA'] })),
  use: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sig'] })),
  kid: Schema.optionalKey(Schema.String.annotate({ description: 'Unique identifier for the JWK' })),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'X.509 Certificate Chain' }),
  ),
})
  .annotate({ description: 'A JWK that can be used to verify a JWT' })
  .annotate({ identifier: 'jwk' })

export type Jwk = Schema.Schema.Type<typeof JwkSchema>

export const UnauthorisedResponseSchema = Schema.Literal('UNAUTHORISED').annotate({
  identifier: 'unauthorisedResponse',
})

export type UnauthorisedResponse = Schema.Schema.Type<typeof UnauthorisedResponseSchema>

export const UnauthorisedMessageResponseSchema = Schema.Struct({
  status: Schema.optionalKey(UnauthorisedResponseSchema),
  message: Schema.optionalKey(MessageSchema),
}).annotate({ identifier: 'unauthorisedMessageResponse' })

export type UnauthorisedMessageResponse = Schema.Schema.Type<
  typeof UnauthorisedMessageResponseSchema
>

export const HelloResponseSchema = Schema.Literal('Hello').annotate({ identifier: 'helloResponse' })

export type HelloResponse = Schema.Schema.Type<typeof HelloResponseSchema>

export const StatusOKResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('OK')),
}).annotate({ identifier: 'statusOKResponse' })

export type StatusOKResponse = Schema.Schema.Type<typeof StatusOKResponseSchema>

export const WrongCredentialsResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('WRONG_CREDENTIALS_ERROR')),
}).annotate({ identifier: 'wrongCredentialsResponse' })

export type WrongCredentialsResponse = Schema.Schema.Type<typeof WrongCredentialsResponseSchema>

export const UnknownUserIdResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')),
}).annotate({ identifier: 'unknownUserIdResponse' })

export type UnknownUserIdResponse = Schema.Schema.Type<typeof UnknownUserIdResponseSchema>

export const UnknownRoleResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literal('UNKNOWN_ROLE_ERROR')),
}).annotate({ identifier: 'unknownRoleResponse' })

export type UnknownRoleResponse = Schema.Schema.Type<typeof UnknownRoleResponseSchema>

export const TokenTheftResponseSchema = Schema.Literal('TOKEN_THEFT_DETECTED').annotate({
  identifier: 'tokenTheftResponse',
})

export type TokenTheftResponse = Schema.Schema.Type<typeof TokenTheftResponseSchema>

export const TryRefreshTokenResponseSchema = Schema.Literal('TRY_REFRESH_TOKEN').annotate({
  identifier: 'tryRefreshTokenResponse',
})

export type TryRefreshTokenResponse = Schema.Schema.Type<typeof TryRefreshTokenResponseSchema>

export const InternalErrorSchema = Schema.Literal('Internal Error').annotate({
  identifier: 'internalError',
})

export type InternalError = Schema.Schema.Type<typeof InternalErrorSchema>

export const NotFoundSchema = Schema.Literal('Not Found').annotate({ identifier: 'notFound' })

export type NotFound = Schema.Schema.Type<typeof NotFoundSchema>

export const MethodNotSupportedSchema = Schema.Literal('Method not supported').annotate({
  identifier: 'methodNotSupported',
})

export type MethodNotSupported = Schema.Schema.Type<typeof MethodNotSupportedSchema>

export const InvalidJSONSchema = Schema.String.annotate({ identifier: 'invalidJSON' })

export type InvalidJSON = Schema.Schema.Type<typeof InvalidJSONSchema>

export const RequestUnauthorisedSchema = Schema.Literal('Invalid API key').annotate({
  identifier: 'requestUnauthorised',
})

export type RequestUnauthorised = Schema.Schema.Type<typeof RequestUnauthorisedSchema>

export const LicenseErrorSchema = Schema.Literal('License Error').annotate({
  identifier: 'licenseError',
})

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
}).annotate({ identifier: 'thirdPartyProviderConfig' })

export type ThirdPartyProviderConfig = Schema.Schema.Type<typeof ThirdPartyProviderConfigSchema>

export const FirstFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
).annotate({ identifier: 'firstFactors' })

export type FirstFactors = Schema.Schema.Type<typeof FirstFactorsSchema>

export const RequiredSecondaryFactorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['otp-phone'] }),
).annotate({ identifier: 'requiredSecondaryFactors' })

export type RequiredSecondaryFactors = Schema.Schema.Type<typeof RequiredSecondaryFactorsSchema>

export const TenantInputSchema = Schema.Struct({
  emailPasswordEnabled: Schema.optionalKey(Schema.Boolean),
  thirdPartyEnabled: Schema.optionalKey(Schema.Boolean),
  passwordlessEnabled: Schema.optionalKey(Schema.Boolean),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'tenantInput' })

export type TenantInput = Schema.Schema.Type<typeof TenantInputSchema>

export const TenantInputV2Schema = Schema.Struct({
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'tenantInputV2' })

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
}).annotate({ identifier: 'tenantConfig' })

export type TenantConfig = Schema.Schema.Type<typeof TenantConfigSchema>

export const TenantConfigV2Schema = Schema.Struct({
  tenantId: TenantIdSchema,
  thirdParty: Schema.Struct({
    providers: Schema.optionalKey(Schema.Array(ThirdPartyProviderConfigSchema)),
  }),
  firstFactors: Schema.optionalKey(FirstFactorsSchema),
  requiredSecondaryFactors: Schema.optionalKey(RequiredSecondaryFactorsSchema),
  coreConfig: Schema.Struct({}),
}).annotate({ identifier: 'tenantConfigV2' })

export type TenantConfigV2 = Schema.Schema.Type<typeof TenantConfigV2Schema>

export const OauthErrorSchema = Schema.Struct({
  status: Schema.Literal('OAUTH_ERROR'),
  error: Schema.String,
  errorDescription: Schema.String,
  statusCode: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'oauthError' })

export type OauthError = Schema.Schema.Type<typeof OauthErrorSchema>

export const RidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ApiKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ThirdPartyRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PasswordlessRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EmailVerificationRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MultitenancyRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserMetadataRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserRolesRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SessionRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const JwtRIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserIdMappingRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DashboardRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TotpRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AccountLinkingRidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CdiVersionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PaginationTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const TimeJoinedOrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ASC', 'DESC'])),
)
export const EmailParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] })),
)
export const UserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  ),
)
export const UserIdRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
  ),
)
export const RoleRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
)
export const PermissionRequiredParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
)
export const IncludeRecipeIdsParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] })),
)

export const _400Response = {
  description: 'error code 400',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(InvalidJSONSchema)) } },
}
export const _401Response = {
  description: 'error code 401',
  content: {
    'text/plain': { schema: resolver(Schema.toStandardSchemaV1(RequestUnauthorisedSchema)) },
  },
}
export const _402Response = {
  description: 'error code 402',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(LicenseErrorSchema)) } },
}
export const _404Response = {
  description: 'error code 404',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(NotFoundSchema)) } },
}
export const _405Response = {
  description: 'error code 405',
  content: {
    'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MethodNotSupportedSchema)) },
  },
}
export const _500Response = {
  description: 'error code 500',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(InternalErrorSchema)) } },
}
export const HelloResponse = {
  description: 'return a simple hello message',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(HelloResponseSchema)) },
  },
}

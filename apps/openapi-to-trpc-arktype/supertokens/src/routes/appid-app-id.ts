import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthRecipeUserSchema,
  CodeIdSchema,
  CodeLifetimeSchema,
  CookieInfoSchema,
  CreateJWTAlgorithmSchema,
  CreateJWTPayloadSchema,
  DeviceIdSchema,
  EmailSchema,
  EmailVerificationVerifyTokenRequestSchema,
  EnableAntiCsrfSchema,
  ExpirySchema,
  HandleSchema,
  HelloResponseSchema,
  IsVerifiedSchema,
  JwkSchema,
  JwksDomainSchema,
  JwtValiditySchema,
  LinkCodeSchema,
  MessageSchema,
  OauthClientSchema,
  OauthErrorSchema,
  PaginationTokenSchema,
  PasswordSchema,
  PhoneNumberSchema,
  PreAuthSessionIdSchema,
  RoleSchema,
  SessionHandlesSchema,
  SessionSchema,
  StatusOKResponseSchema,
  StatusOKSchema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  TenantIdSchema,
  TenantInputSchema,
  TenantInputV2Schema,
  ThirdPartyEmailSchema,
  ThirdPartyIdSchema,
  ThirdPartyProviderConfigSchema,
  ThirdPartyUserIdSchema,
  TimeCreatedSchema,
  TokenSchema,
  TokenTheftResponseSchema,
  TryRefreshTokenResponseSchema,
  UnauthorisedMessageResponseSchema,
  UnknownRoleResponseSchema,
  UnknownUserIdResponseSchema,
  UserDataInDatabaseSchema,
  UserDataInJWTSchema,
  UserIdSchema,
  UserInputCodeSchema,
  UserMetadataSchema,
  UserMetadataUpdateSchema,
  WrongCredentialsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const appidAppIdRouter = t.router({
  getAppidAppIdRecipeAccountlinkingUserPrimaryCheck: t.procedure
    .input(type({ recipeUserId: 'string' }))
    .output(
      type(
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeAccountlinkingUserLinkCheck: t.procedure
    .input(type({ primaryUserId: 'string', recipeUserId: 'string' }))
    .output(
      type(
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
      ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserPrimary: t.procedure
    .input(type({ recipeUserId: 'string' }))
    .output(
      type(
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserLink: t.procedure
    .input(type({ primaryUserId: 'string', recipeUserId: 'string' }))
    .output(
      type(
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
      ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeAccountlinkingUserUnlink: t.procedure
    .input(type({ recipeUserId: 'string' }))
    .output(
      type({
        'status?': StatusOKSchema,
        'wasRecipeUserDeleted?': 'boolean',
        'wasLinked?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeTotpDevice: t.procedure
    .input(type({ userId: UserIdSchema, existingDeviceName: 'string', newDeviceName: 'string' }))
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" })),
      ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDevice: t.procedure
    .input(
      type({ userId: UserIdSchema, 'deviceName?': 'string', skew: 'number', period: 'number' }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'secret?': 'string', 'deviceName?': 'string' })).or(
        type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeTotpDeviceList: t.procedure
    .input(type({ userId: 'string' }))
    .output(
      type({
        status: StatusOKSchema,
        'devices?': type(
          type({
            'name?': 'string',
            'period?': 'number',
            'skew?': 'number',
            'verified?': 'boolean',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeTotpDeviceRemove: t.procedure
    .input(type({ userId: UserIdSchema, deviceName: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'didDeviceExist?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpVerify: t.procedure
    .input(type({ userId: UserIdSchema, totp: 'string', allowUnverifiedDevices: 'boolean' }))
    .output(
      type(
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeTotpDeviceVerify: t.procedure
    .input(type({ userId: UserIdSchema, deviceName: 'string', totp: 'string' }))
    .output(
      type(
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUseridMap: t.procedure
    .input(type({ userId: 'string', 'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'" }))
    .output(
      type(
        type({
          status: StatusOKSchema,
          superTokensUserId: UserIdSchema,
          externalUserId: 'string',
          'externalUserIdInfo?': 'string',
        }),
      ).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMap: t.procedure
    .input(
      type({
        superTokensUserId: UserIdSchema,
        externalUserId: 'string',
        'externalUserIdInfo?': 'string',
        'force?': 'boolean',
      }),
    )
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(
          type({ 'status?': "'UNKNOWN_SUPERTOKENS_USER_ID_ERROR'" }),
        ),
      ).or(
        type({
          'status?': "'USER_ID_MAPPING_ALREADY_EXISTS_ERROR'",
          'doesSuperTokensUserIdExist?': 'boolean',
          'doesExternalUserIdExist?': 'boolean',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUseridMapRemove: t.procedure
    .input(
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        'force?': 'boolean',
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'didMappingExist?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUseridExternalUserIdInfo: t.procedure
    .input(
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        externalUserIdInfo: 'string | null',
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema })).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeCheck: t.procedure
    .input(
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    )
    .output(
      type(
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
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeConsume: t.procedure
    .input(
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    )
    .output(
      type(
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
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCode: t.procedure
    .input(
      type(
        type(type({ email: EmailSchema, 'userInputCode?': UserInputCodeSchema })).or(
          type({ phoneNumber: PhoneNumberSchema, 'userInputCode?': UserInputCodeSchema }),
        ),
      ).or(type({ deviceId: DeviceIdSchema, 'userInputCode?': UserInputCodeSchema })),
    )
    .output(
      type(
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
      ).or(type({ 'status?': "'RESTART_FLOW_ERROR' | 'USER_INPUT_CODE_ALREADY_USED_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodeRemove: t.procedure
    .input(
      type(type({ codeId: CodeIdSchema })).or(type({ preAuthSessionId: PreAuthSessionIdSchema })),
    )
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSigninupCodes: t.procedure
    .input(
      type({
        'email?': 'string',
        'phoneNumber?': PhoneNumberSchema,
        'deviceId?': DeviceIdSchema,
        'preAuthSessionId?': PreAuthSessionIdSchema,
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninupCodesRemove: t.procedure
    .input(type(type({ email: EmailSchema })).or(type({ phoneNumber: PhoneNumberSchema })))
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(type({ 'userId?': 'string', 'email?': EmailSchema, 'phoneNumber?': PhoneNumberSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({
          'status?':
            "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR' | 'UNKNOWN_PHONE_NUMBER_ERROR'",
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      type({
        'recipeUserId?': UserIdSchema,
        'email?': type(EmailSchema).or('null'),
        'phoneNumber?': type(PhoneNumberSchema).or('null'),
        userId: 'unknown',
      }),
    )
    .output(
      type(
        type({
          'status?':
            "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR'",
        }),
      ).or(
        type({
          'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR' | 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'",
          'reason?': 'string',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignin: t.procedure
    .input(type({ 'email?': EmailSchema, 'password?': PasswordSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(WrongCredentialsResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSignup: t.procedure
    .input(type({ 'email?': EmailSchema, 'password?': PasswordSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(type({ 'email?': EmailSchema, 'userId?': UserIdSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      type({ 'recipeUserId?': UserIdSchema, 'email?': EmailSchema, 'password?': PasswordSchema }),
    )
    .output(
      type(type({ 'status?': "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR'" })).or(
        type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetToken: t.procedure
    .input(type({ userId: UserIdSchema, email: EmailSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
        UnknownUserIdResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordReset: t.procedure
    .input(type({ 'method?': "'token'", 'token?': TokenSchema, 'newPassword?': 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema })).or(
        type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordhashImport: t.procedure
    .input(
      type({
        'email?': EmailSchema,
        'passwordHash?': 'string',
        'hashingAlgorithm?': "'argon2' | 'bcrypt' | 'firebase_scrypt'",
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'user?': AuthRecipeUserSchema,
        'didUserAlreadyExist?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume: t.procedure
    .input(type({ 'token?': TokenSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema })).or(
        type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSigninup: t.procedure
    .input(
      type({
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
        'email?': ThirdPartyEmailSchema,
      }),
    )
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'createdNewUser?': 'boolean',
          'user?': AuthRecipeUserSchema,
          'recipeUserId?': UserIdSchema,
        }),
      ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUser: t.procedure
    .input(
      type({
        'userId?': 'string',
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_THIRD_PARTY_USER_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUsersByEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyToken: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(
      type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
        type({ 'status?': "'EMAIL_ALREADY_VERIFIED_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(type({ 'status?': "'OK'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserEmailVerify: t.procedure
    .input(type({ 'method?': "'token'", 'token?': TokenSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema, 'email?': EmailSchema })).or(
        type({ 'status?': "'EMAIL_VERIFICATION_INVALID_TOKEN_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserEmailVerify: t.procedure
    .input(type({ 'userId?': 'string', 'email?': 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'isVerified?': IsVerifiedSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserEmailVerifyRemove: t.procedure
    .input(EmailVerificationVerifyTokenRequestSchema)
    .output(type({ 'status?': "'OK'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeUserMetadata: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeUserMetadata: t.procedure
    .input(type({ 'userId?': UserIdSchema, 'metadataUpdate?': UserMetadataUpdateSchema }))
    .output(type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeUserMetadataRemove: t.procedure
    .input(type({ 'userId?': UserIdSchema }))
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeUserRole: t.procedure
    .input(type({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'didUserAlreadyHaveRole?': 'boolean' })).or(
        UnknownRoleResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeUserRoleRemove: t.procedure
    .input(type({ userId: UserIdSchema, role: RoleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'didUserHaveRole?': 'boolean' })).or(
        UnknownRoleResponseSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeUserRoles: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'roles?': type(RoleSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeRoleUsers: t.procedure
    .input(type({ role: 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'users?': type(UserIdSchema).array() })).or(
        UnknownRoleResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeRole: t.procedure
    .input(type({ role: RoleSchema, 'permissions?': 'string[]' }))
    .output(type({ 'status?': StatusOKSchema, 'createdNewRole?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRolePermissions: t.procedure
    .input(type({ role: 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'permissions?': 'string[]' })).or(
        UnknownRoleResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRolePermissionsRemove: t.procedure
    .input(type({ role: RoleSchema, 'permissions?': 'string[]' }))
    .output(type(type({ 'status?': StatusOKSchema })).or(UnknownRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipePermissionRoles: t.procedure
    .input(type({ permission: 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeRoleRemove: t.procedure
    .input(type({ role: RoleSchema }))
    .output(type({ 'status?': StatusOKSchema, 'didRoleExist?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeRoles: t.procedure
    .output(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSession: t.procedure
    .input(
      type({
        'userId?': UserIdSchema,
        'userDataInJWT?': UserDataInJWTSchema,
        'userDataInDatabase?': UserDataInDatabaseSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'useDynamicSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'session?': SessionSchema,
        'accessToken?': CookieInfoSchema,
        'refreshToken?': CookieInfoSchema,
        'antiCsrfToken?': TokenSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSession: t.procedure
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(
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
      ).or(UnauthorisedMessageResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeSessionRemove: t.procedure
    .input(
      type(type({ 'sessionHandles?': SessionHandlesSchema })).or(
        type({ userId: UserIdSchema, 'revokeAcrossAllTenants?': 'boolean' }),
      ),
    )
    .output(type({ 'status?': StatusOKSchema, 'sessionHandlesRevoked?': SessionHandlesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionVerify: t.procedure
    .input(
      type({
        'accessToken?': TokenSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'doAntiCsrfCheck?': 'boolean',
        'checkDatabase?': type('boolean').describe(
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        ),
        'antiCsrfToken?': TokenSchema,
      }),
    )
    .output(
      type(
        type(
          type({
            'status?': StatusOKSchema,
            'session?': SessionSchema,
            'accessToken?': CookieInfoSchema,
          }),
        ).or(UnauthorisedMessageResponseSchema),
      ).or(type({ 'status?': TryRefreshTokenResponseSchema, 'message?': MessageSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRefresh: t.procedure
    .input(
      type({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        'antiCsrfToken?': TokenSchema,
        useDynamicSigningKey: 'boolean',
      }),
    )
    .output(
      type(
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
      ).or(UnauthorisedMessageResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeSessionUser: t.procedure
    .input(type({ 'userId?': 'string', 'fetchAcrossAllTenants?': "'true' | 'false'" }))
    .output(type({ 'status?': StatusOKSchema, 'sessionHandles?': SessionHandlesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeSessionRegenerate: t.procedure
    .input(type({ 'accessToken?': TokenSchema, 'userDataInJWT?': UserDataInJWTSchema }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'session?': SessionSchema,
          'accessToken?': CookieInfoSchema,
        }),
      ).or(UnauthorisedMessageResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeSessionData: t.procedure
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userDataInDatabase?': UserDataInDatabaseSchema })).or(
        UnauthorisedMessageResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeSessionData: t.procedure
    .input(
      type({ 'sessionHandle?': HandleSchema, 'userDataInDatabase?': UserDataInDatabaseSchema }),
    )
    .output(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeJwt: t.procedure
    .input(
      type({
        'payload?': CreateJWTPayloadSchema,
        'algorithm?': CreateJWTAlgorithmSchema,
        'jwksDomain?': JwksDomainSchema,
        'validity?': JwtValiditySchema,
        'useStaticSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    )
    .output(
      type(type({ 'status?': StatusOKSchema, 'jwt?': 'string' })).or(
        type({ 'status?': "'UNSUPPORTED_ALGORITHM_ERROR'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeJwtJwks: t.procedure
    .output(type({ 'status?': "'OK'", 'keys?': type(JwkSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdWellKnownJwksJson: t.procedure
    .output(type({ 'keys?': type(JwkSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(type({ 'sessionHandle?': HandleSchema }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'userDataInJWT?': UserDataInJWTSchema })).or(
        UnauthorisedMessageResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeJwtData: t.procedure
    .input(type({ 'sessionHandle?': HandleSchema, 'userDataInJWT?': UserDataInJWTSchema }))
    .output(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeDashboardUser: t.procedure
    .input(
      type(type({ 'email?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' })).or(
        type({ 'userId?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }),
      ),
    )
    .output(
      type(
        type(
          type(
            type(
              type({
                'status?': "'OK'",
                'user?': type({
                  'userId?': 'string',
                  'email?': 'string',
                  'timeCreated?': 'number',
                }),
              }),
            ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
          ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
        ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
      ).or(type({ 'status?': "'UNKNOWN_USER_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardUser: t.procedure
    .input(type({ 'email?': 'string', 'password?': 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardUser: t.procedure
    .input(type({ 'email?': 'string', 'userId?': 'string' }))
    .output(type({ 'status?': StatusOKSchema, 'didUserExist?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUsers: t.procedure
    .output(
      type({
        'status?': "'OK'",
        'users?': type(
          type({
            'email?': 'string',
            'userId?': 'string',
            'timeCreated?': 'number',
            'isSuspended?': 'boolean',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSessionVerify: t.procedure
    .input(type({ 'sessionId?': 'string' }))
    .output(
      type(
        type(type({ 'status?': "'OK'", 'email?': 'string' })).or(
          type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
        ),
      ).or(type({ 'status?': "'INVAlID_SESSION_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdRecipeDashboardSession: t.procedure
    .input(type({ 'sessionId?': 'string' }))
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeDashboardSignin: t.procedure
    .input(type({ 'email?': 'string', 'password?': 'string' }))
    .output(
      type(
        type(type({ 'status?': "'OK'", 'sessionId?': 'string' })).or(
          type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
        ),
      ).or(type({ 'status?': "'INVAlID_CREDENTIALS_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeDashboardUserSessions: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(
      type({
        'sessions?': type(
          type({
            'userId?': UserIdSchema,
            'sessionId?': 'string',
            'timeCreated?': 'number',
            'expiry?': 'number',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdApiversion: t.procedure
    .input(type({ 'websiteDomain?': 'string', 'apiDomain?': 'string' }))
    .output(type({ 'versions?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantId: t.procedure.output(HelloResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAppidAppIdTenantIdHello: t.procedure.output(HelloResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppidAppIdTelemetry: t.procedure
    .output(
      type(type({ 'exists?': 'true', 'telemetryId?': 'string' })).or(
        type({ 'exists?': 'boolean' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersCount: t.procedure
    .input(type({ 'includeRecipeIds?': 'string', 'includeAllTenants?': 'boolean' }))
    .output(type({ 'status?': StatusOKSchema, 'count?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUsersCountActive: t.procedure
    .input(type({ since: 'number' }))
    .output(type({ 'status?': StatusOKSchema, 'count?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsers: t.procedure
    .input(
      type({
        'includeRecipeIds?': 'string',
        'paginationToken?': 'string',
        'limit?': 'number',
        'timeJoinedOrder?': "'ASC' | 'DESC'",
        'email?': 'string',
        'phone?': 'number',
        'recipe?': 'string',
        'provider?': 'string',
      }),
    )
    .output(
      type({
        'status?': StatusOKSchema,
        'users?': type(type({ 'user?': AuthRecipeUserSchema, '+': 'reject' })).array(),
        'nextPaginationToken?': PaginationTokenSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdUserRemove: t.procedure
    .input(type({ userId: UserIdSchema, 'removeAllLinkedAccounts?': 'boolean' }))
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserSearchTags: t.procedure
    .output(type({ 'status?': StatusOKSchema, 'tags?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeFeatureflag: t.procedure
    .output(type({ 'status?': StatusOKSchema, 'features?': 'string[]', 'usageStats?': type({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdEeLicense: t.procedure
    .output(
      type(type({ 'status?': StatusOKSchema, 'licenseKey?': 'string' })).or(
        type({ 'status?': "'NO_LICENSE_KEY_FOUND_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdEeLicense: t.procedure
    .input(type({ 'licenseKey?': 'string' }))
    .output(
      type(
        type(type({ 'status?': StatusOKSchema })).or(
          type({ 'status?': "'MISSING_EE_FOLDER_ERROR'" }),
        ),
      ).or(type({ 'status?': "'INVALID_LICENSE_KEY_ERROR'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppidAppIdEeLicense: t.procedure
    .output(type({ 'status?': StatusOKSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdUserId: t.procedure
    .input(type({ 'userId?': 'string' }))
    .output(
      type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
        type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdUsersByAccountinfo: t.procedure
    .input(
      type({
        'email?': 'string',
        'phoneNumber?': 'string',
        'thirdPartyId?': 'string',
        'thirdPartyUserId?': 'string',
        doUnionOfAccountInfo: 'boolean',
      }),
    )
    .output(type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRequestsStats: t.procedure
    .output(
      type({
        'status?': StatusOKSchema,
        'atMinute?': 'number',
        'averageRequestsPerSecond?': 'number[]',
        'peakRequestsPerSecond?': 'number[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenant: t.procedure
    .input(type(type({ tenantId: TenantIdSchema })).and(TenantInputSchema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeMultitenancyTenantV2: t.procedure
    .input(type(type({ tenantId: TenantIdSchema })).and(TenantInputV2Schema))
    .output(type({ status: StatusOKSchema, createdNew: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenant: t.procedure
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigSchema)).or(
        type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeMultitenancyTenantV2: t.procedure
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigV2Schema)).or(
        type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdTenantIdRecipeDashboardTenantCoreConfig: t.procedure
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeMultitenancyTenantRemove: t.procedure
    .input(type({ tenantId: TenantIdSchema }))
    .output(type({ status: StatusOKSchema, didExist: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantList: t.procedure
    .output(type({ status: StatusOKSchema, tenants: type(TenantConfigSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeMultitenancyTenantListV2: t.procedure
    .output(type({ status: StatusOKSchema, tenants: type(TenantConfigV2Schema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty: t.procedure
    .input(type({ config: ThirdPartyProviderConfigSchema, 'skipValidation?': 'boolean' }))
    .output(
      type(type({ status: StatusOKSchema, createdNew: 'boolean' })).or(
        type({ status: "'CONFIG_VALIDATION_ERROR'", reason: 'string' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove: t.procedure
    .input(type({ thirdPartyId: ThirdPartyIdSchema }))
    .output(type({ 'status?': StatusOKSchema, 'didConfigExist?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUser: t.procedure
    .input(type({ recipeUserId: UserIdSchema }))
    .output(
      type(
        type(type({ status: StatusOKSchema, wasAlreadyAssociated: 'boolean' })).or(
          type({
            status:
              "'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR' | 'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR'",
          }),
        ),
      ).or(type({ 'status?': "'ASSOCIATION_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove: t.procedure
    .input(type({ recipeUserId: UserIdSchema }))
    .output(type({ status: StatusOKSchema, wasAssociated: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClients: t.procedure
    .input(type({ clientId: 'string' }))
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClients: t.procedure
    .input(OauthClientSchema)
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthClientsList: t.procedure
    .input(type({ 'pageSize?': 'number.integer', 'pageToken?': 'string', 'clientName?': 'string' }))
    .output(
      type(
        type({
          'status?': StatusOKSchema,
          'clients?': type(OauthClientSchema).array(),
          'nextPaginationToken?': 'string',
        }),
      ).or(OauthErrorSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthClientsRemove: t.procedure
    .input(type({ 'clientId?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsConsent: t.procedure
    .input(type({ consentChallenge: 'string' }))
    .output(
      type(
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
      ).or(OauthErrorSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentAccept: t.procedure
    .input(
      type({
        consentChallenge: 'string',
        'context?': type({}),
        'grantAccessTokenAudience?': 'string[]',
        'grantScope?': 'string[]',
        'handledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'remember?': 'boolean',
        'rememberFor?': 'number.integer',
        'session?': type({ 'accessToken?': 'unknown', 'idToken?': 'unknown' }),
      }),
    )
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsConsentReject: t.procedure
    .input(
      type({
        consentChallenge: 'string',
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
      }),
    )
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuthRequestsLogin: t.procedure
    .input(type({ loginChallenge: 'string' }))
    .output(
      type(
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
      ).or(OauthErrorSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginAccept: t.procedure
    .input(
      type({
        loginChallenge: 'string',
        'acr?': 'string',
        'amr?': 'string[]',
        'context?': 'string | null',
        'extendSessionLifespan?': 'boolean',
        'forceSubjectIdentifier?': 'string',
        'identityProviderSessionId?': 'string',
        'remember?': 'boolean',
        'rememberFor?': 'number.integer',
        subject: 'string',
      }),
    )
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLoginReject: t.procedure
    .input(
      type({
        loginChallenge: 'string',
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
      }),
    )
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutAccept: t.procedure
    .input(type({ 'challenge?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppidAppIdRecipeOauthAuthRequestsLogoutReject: t.procedure
    .input(type({ 'challenge?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthSessionRevoke: t.procedure
    .input(type({ 'sessionHandle?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokenRevoke: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthTokensRevoke: t.procedure
    .input(type({ 'client_id?': 'string' }))
    .output(type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(OauthErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthAuth: t.procedure
    .output(
      type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(OauthErrorSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthToken: t.procedure
    .input(
      type({
        'iss?': 'string',
        'inputBody?': type({}),
        'useStaticSigningKey?': 'boolean',
        'authorizationHeader?': 'string',
      }),
    )
    .output(
      type(
        type({
          status: StatusOKSchema,
          access_token: 'string',
          'expires_in?': 'number.integer',
          'id_token?': 'string',
          'refresh_token?': 'string',
          'scope?': 'string',
          'token_type?': 'string',
        }),
      ).or(OauthErrorSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppidAppIdRecipeOauthSessionsLogout: t.procedure
    .input(
      type({
        'clientId?': 'string',
        'idTokenHint?': 'string',
        'postLogoutRedirectUri?': 'string',
        'state?': 'string',
      }),
    )
    .output(type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(OauthErrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppidAppIdRecipeOauthIntrospect: t.procedure
    .input(type({ token: 'string' }))
    .output(
      type(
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
      ).or(OauthErrorSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

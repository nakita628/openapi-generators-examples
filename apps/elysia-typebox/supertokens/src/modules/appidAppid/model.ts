import { t, type UnwrapSchema } from 'elysia'
import {
  AuthRecipeUserSchema,
  CodeIdSchema,
  CodeLifetimeSchema,
  CookieInfoSchema,
  CreateJWTAlgorithmSchema,
  CreateJWTPayloadSchema,
  DeviceIdSchema,
  EmailSchema,
  EnableAntiCsrfSchema,
  ExpirySchema,
  HandleSchema,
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
  SessionSchema,
  SessionHandlesSchema,
  StatusOKSchema,
  StatusOKResponseSchema,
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
} from '../../components/schemas'

export const AppidAppidModel = {
  canCreatePrimaryUserQuery: t.Object({
    recipeUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  canCreatePrimaryUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  canCreatePrimaryUserResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      wasAlreadyAPrimaryUser: t.Optional(t.Boolean({ example: true })),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
    t.Object({
      status: t.Optional(t.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
  ]),
  canLinkAccountsQuery: t.Object({
    primaryUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
    recipeUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  canLinkAccountsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  canLinkAccountsResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      accountsAlreadyLinked: t.Optional(t.Boolean({ example: true })),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
    t.Object({ status: t.Optional(t.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')) }),
  ]),
  createPrimaryUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createPrimaryUserBody: t.Object({
    recipeUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  createPrimaryUserResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      wasAlreadyAPrimaryUser: t.Optional(t.Boolean({ example: true })),
      user: t.Optional(AuthRecipeUserSchema),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
    t.Object({
      status: t.Optional(t.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
  ]),
  linkAccountsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  linkAccountsBody: t.Object({
    primaryUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
    recipeUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  linkAccountsResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      accountsAlreadyLinked: t.Optional(t.Boolean({ example: true })),
      user: t.Optional(AuthRecipeUserSchema),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      description: t.Optional(t.String()),
    }),
    t.Object({
      status: t.Optional(
        t.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'),
      ),
      primaryUserId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
      user: t.Optional(AuthRecipeUserSchema),
      description: t.Optional(t.String()),
    }),
    t.Object({ status: t.Optional(t.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')) }),
  ]),
  unlinkAccountsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  unlinkAccountsBody: t.Object({
    recipeUserId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  unlinkAccountsResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    wasRecipeUserDeleted: t.Optional(t.Boolean({ example: true })),
    wasLinked: t.Optional(t.Boolean({ example: true })),
  }),
  updateTotpDeviceNameHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  updateTotpDeviceNameBody: t.Object({
    userId: UserIdSchema,
    existingDeviceName: t.String({ example: 'My Authy App' }),
    newDeviceName: t.String({ example: 'A better name for my TOTP device' }),
  }),
  updateTotpDeviceNameResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_DEVICE_ERROR')) }),
    t.Object({ status: t.Optional(t.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
  ]),
  createTotpDeviceHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createTotpDeviceBody: t.Object({
    userId: UserIdSchema,
    deviceName: t.Optional(t.String({ example: 'My Authy App' })),
    skew: t.Number({ example: 0 }),
    period: t.Number({ example: 30 }),
  }),
  createTotpDeviceResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      secret: t.Optional(t.String({ example: 'JBSWY3DPEHPK3PXP' })),
      deviceName: t.Optional(t.String({ example: 'd1' })),
    }),
    t.Object({ status: t.Optional(t.Literal('DEVICE_ALREADY_EXISTS_ERROR')) }),
  ]),
  getTotpDevicesQuery: t.Object({ userId: t.String() }),
  getTotpDevicesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getTotpDevicesResponse200: t.Object({
    status: StatusOKSchema,
    devices: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String()),
          period: t.Optional(t.Number()),
          skew: t.Optional(t.Number()),
          verified: t.Optional(t.Boolean()),
        }),
      ),
    ),
  }),
  removeTotpDeviceHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeTotpDeviceBody: t.Object({
    userId: UserIdSchema,
    deviceName: t.String({ example: 'My Authy App' }),
  }),
  removeTotpDeviceResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    didDeviceExist: t.Optional(t.Boolean({ example: true })),
  }),
  verifyTotpCodeHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  verifyTotpCodeBody: t.Object({
    userId: UserIdSchema,
    totp: t.String({ example: '123456' }),
    allowUnverifiedDevices: t.Boolean({ example: false }),
  }),
  verifyTotpCodeResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    t.Object({
      status: t.Optional(t.Literal('INVALID_TOTP_ERROR')),
      currentNumberOfFailedAttempts: t.Optional(t.Number({ example: 2 })),
      maxNumberOfFailedAttempts: t.Optional(t.Number({ example: 5 })),
    }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_USER_ID_ERROR')) }),
    t.Object({
      status: t.Optional(t.Literal('LIMIT_REACHED_ERROR')),
      retryAfterMs: t.Optional(t.Number({ example: 90000 })),
      currentNumberOfFailedAttempts: t.Optional(t.Number({ example: 2 })),
      maxNumberOfFailedAttempts: t.Optional(t.Number({ example: 5 })),
    }),
  ]),
  verifyTotpDeviceHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  verifyTotpDeviceBody: t.Object({
    userId: UserIdSchema,
    deviceName: t.String({ example: 'My Authy App' }),
    totp: t.String({ example: '123456' }),
  }),
  verifyTotpDeviceResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      wasAlreadyVerified: t.Optional(t.Boolean({ example: false })),
    }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_DEVICE_ERROR')) }),
    t.Object({
      status: t.Optional(t.Literal('INVALID_TOTP_ERROR')),
      currentNumberOfFailedAttempts: t.Optional(t.Number({ example: 2 })),
      maxNumberOfFailedAttempts: t.Optional(t.Number({ example: 5 })),
    }),
    t.Object({
      status: t.Optional(t.Literal('LIMIT_REACHED_ERROR')),
      retryAfterMs: t.Optional(t.Number({ example: 90000 })),
      currentNumberOfFailedAttempts: t.Optional(t.Number({ example: 2 })),
      maxNumberOfFailedAttempts: t.Optional(t.Number({ example: 5 })),
    }),
  ]),
  userIdMappingGetMappingQuery: t.Object({
    userId: t.String(),
    userIdType: t.Optional(t.UnionEnum(['SUPERTOKENS', 'EXTERNAL', 'ANY'], { default: undefined })),
  }),
  userIdMappingGetMappingHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userIdMappingGetMappingResponse200: t.Union([
    t.Object({
      status: StatusOKSchema,
      superTokensUserId: UserIdSchema,
      externalUserId: t.String({ example: 'externalId' }),
      externalUserIdInfo: t.Optional(t.String({ example: 'Info about external userId' })),
    }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_MAPPING_ERROR')) }),
  ]),
  userIdMappingCreateMappingHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userIdMappingCreateMappingBody: t.Object({
    superTokensUserId: UserIdSchema,
    externalUserId: t.String({ example: 'externalId' }),
    externalUserIdInfo: t.Optional(t.String({ example: 'Info about external userId' })),
    force: t.Optional(t.Boolean()),
  }),
  userIdMappingCreateMappingResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR')) }),
    t.Object({
      status: t.Optional(t.Literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR')),
      doesSuperTokensUserIdExist: t.Optional(t.Boolean()),
      doesExternalUserIdExist: t.Optional(t.Boolean()),
    }),
  ]),
  userIdMappingRemoveMappingHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userIdMappingRemoveMappingBody: t.Object({
    userId: UserIdSchema,
    userIdType: t.Optional(t.UnionEnum(['SUPERTOKENS', 'EXTERNAL', 'ANY'], { default: undefined })),
    force: t.Optional(t.Boolean()),
  }),
  userIdMappingRemoveMappingResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    didMappingExist: t.Optional(t.Boolean()),
  }),
  userIdMappingUpateExternalUserIdInfoHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userIdMappingUpateExternalUserIdInfoBody: t.Object({
    userId: UserIdSchema,
    userIdType: t.Optional(t.UnionEnum(['SUPERTOKENS', 'EXTERNAL', 'ANY'], { default: undefined })),
    externalUserIdInfo: t.Union([t.String({ example: 'new external userId info' }), t.Null()]),
  }),
  userIdMappingUpateExternalUserIdInfoResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_MAPPING_ERROR')) }),
  ]),
  passwordlessCheckCodeHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessCheckCodeBody: t.Union([
    t.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    t.Object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  passwordlessCheckCodeResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      consumedDevice: t.Optional(
        t.Object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: t.Number({ example: 2 }),
          email: t.Optional(EmailSchema),
          phoneNumber: t.Optional(PhoneNumberSchema),
        }),
      ),
    }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'], {
          default: undefined,
        }),
      ),
      failedCodeInputAttemptCount: t.Optional(t.Number({ example: 2 })),
      maximumCodeInputAttempts: t.Optional(t.Number({ example: 5 })),
    }),
    t.Object({ status: t.Optional(t.Literal('RESTART_FLOW_ERROR')) }),
  ]),
  passwordlessTryUseCodeHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessTryUseCodeBody: t.Union([
    t.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
    t.Object({
      preAuthSessionId: PreAuthSessionIdSchema,
      deviceId: DeviceIdSchema,
      userInputCode: UserInputCodeSchema,
    }),
  ]),
  passwordlessTryUseCodeResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      createdNewUser: t.Optional(t.Boolean({ example: true })),
      user: t.Optional(AuthRecipeUserSchema),
      recipeUserId: t.Optional(UserIdSchema),
      consumedDevice: t.Optional(
        t.Object({
          preAuthSessionId: PreAuthSessionIdSchema,
          failedCodeInputAttemptCount: t.Number({ example: 2 }),
          email: t.Optional(EmailSchema),
          phoneNumber: t.Optional(PhoneNumberSchema),
        }),
      ),
    }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'], {
          default: undefined,
        }),
      ),
      failedCodeInputAttemptCount: t.Optional(t.Number({ example: 2 })),
      maximumCodeInputAttempts: t.Optional(t.Number({ example: 5 })),
    }),
    t.Object({ status: t.Optional(t.Literal('RESTART_FLOW_ERROR')) }),
  ]),
  passwordlessStartSignInHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessStartSignInBody: t.Union([
    t.Object(
      { email: EmailSchema, userInputCode: t.Optional(UserInputCodeSchema) },
      { example: { email: 'test@example.com' } },
    ),
    t.Object({ phoneNumber: PhoneNumberSchema, userInputCode: t.Optional(UserInputCodeSchema) }),
    t.Object({ deviceId: DeviceIdSchema, userInputCode: t.Optional(UserInputCodeSchema) }),
  ]),
  passwordlessStartSignInResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      preAuthSessionId: t.Optional(PreAuthSessionIdSchema),
      codeId: t.Optional(CodeIdSchema),
      deviceId: t.Optional(DeviceIdSchema),
      userInputCode: t.Optional(UserInputCodeSchema),
      linkCode: t.Optional(LinkCodeSchema),
      timeCreated: t.Optional(TimeCreatedSchema),
      codeLifetime: t.Optional(CodeLifetimeSchema),
    }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR'], {
          default: undefined,
        }),
      ),
    }),
  ]),
  passwordlessRevokeCodeHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessRevokeCodeBody: t.Union([
    t.Object({ codeId: CodeIdSchema }),
    t.Object({ preAuthSessionId: PreAuthSessionIdSchema }),
  ]),
  passwordlessRevokeCodeResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  passwordlessListCodesQuery: t.Object({
    email: t.Optional(t.String()),
    phoneNumber: t.Optional(t.String({ example: '+14155552671' })),
    deviceId: t.Optional(
      t.String({
        example: 'TU/52WOcktSv99zqaAZuWJG9BSoS0aRLfCbep8rFEwk=',
        description:
          'A random identifier that should be stored on the device that started the sign in process.',
      }),
    ),
    preAuthSessionId: t.Optional(
      t.String({
        example: 'kFmkPQEAJtACiT2w/K8fndEuNm+XozJXSZSlWEr+iGs=',
        description: 'A random identifier that can be used to identify the login attempt/device.',
      }),
    ),
  }),
  passwordlessListCodesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessListCodesResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    devices: t.Optional(
      t.Array(
        t.Object({
          preAuthSessionId: t.Optional(PreAuthSessionIdSchema),
          failedCodeInputAttemptCount: t.Optional(t.Number({ example: 2 })),
          email: t.Optional(EmailSchema),
          phoneNumber: t.Optional(PhoneNumberSchema),
          codes: t.Optional(
            t.Array(
              t.Object({
                codeId: t.Optional(CodeIdSchema),
                timeCreated: t.Optional(TimeCreatedSchema),
                codeLifetime: t.Optional(CodeLifetimeSchema),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  passwordlessRevokeAllCodesOfUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessRevokeAllCodesOfUserBody: t.Union([
    t.Object({ email: EmailSchema }),
    t.Object({ phoneNumber: PhoneNumberSchema }),
  ]),
  passwordlessRevokeAllCodesOfUserResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  passwordlessGetUserQuery: t.Object({
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
    email: t.Optional(t.String({ example: 'johndoe@gmail.com' })),
    phoneNumber: t.Optional(t.String({ example: '+14155552671' })),
  }),
  passwordlessGetUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessGetUserResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), user: t.Optional(AuthRecipeUserSchema) }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(
          ['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR', 'UNKNOWN_PHONE_NUMBER_ERROR'],
          { default: undefined },
        ),
      ),
    }),
  ]),
  passwordlessPutUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  passwordlessPutUserBody: t.Object({
    recipeUserId: t.Optional(UserIdSchema),
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    phoneNumber: t.Optional(t.Intersect([PhoneNumberSchema, t.Unknown()])),
  }),
  passwordlessPutUserResponse200: t.Union([
    t.Object({
      status: t.Optional(
        t.UnionEnum(
          [
            'OK',
            'UNKNOWN_USER_ID_ERROR',
            'EMAIL_ALREADY_EXISTS_ERROR',
            'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
          ],
          { default: undefined },
        ),
      ),
    }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['EMAIL_CHANGE_NOT_ALLOWED_ERROR', 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'], {
          default: undefined,
        }),
      ),
      reason: t.Optional(t.String()),
    }),
  ]),
  emailPasswordSigninHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordSigninBody: t.Object({
    email: t.Optional(EmailSchema),
    password: t.Optional(PasswordSchema),
  }),
  emailPasswordSigninResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      user: t.Optional(AuthRecipeUserSchema),
      recipeUserId: t.Optional(UserIdSchema),
    }),
    WrongCredentialsResponseSchema,
  ]),
  emailPasswordSignupHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordSignupBody: t.Object({
    email: t.Optional(EmailSchema),
    password: t.Optional(PasswordSchema),
  }),
  emailPasswordSignupResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      user: t.Optional(AuthRecipeUserSchema),
      recipeUserId: t.Optional(UserIdSchema),
    }),
    t.Object({ status: t.Optional(t.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
  ]),
  emailPasswordGetUserQuery: t.Object({
    email: t.Optional(t.String({ example: 'johndoe@gmail.com' })),
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-95533-0fde890c3483' })),
  }),
  emailPasswordGetUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordGetUserResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), user: t.Optional(AuthRecipeUserSchema) }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR'], { default: undefined }),
      ),
    }),
  ]),
  emailPasswordPutUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordPutUserBody: t.Object({
    recipeUserId: t.Optional(UserIdSchema),
    email: t.Optional(EmailSchema),
    password: t.Optional(PasswordSchema),
  }),
  emailPasswordPutUserResponse200: t.Union([
    t.Object({
      status: t.Optional(
        t.UnionEnum(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR'], {
          default: undefined,
        }),
      ),
    }),
    t.Object({
      status: t.Optional(t.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
      reason: t.Optional(t.String()),
    }),
  ]),
  emailPasswordGetPasswordResetTokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordGetPasswordResetTokenBody: t.Object({ userId: UserIdSchema, email: EmailSchema }),
  emailPasswordGetPasswordResetTokenResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), token: t.Optional(TokenSchema) }),
    UnknownUserIdResponseSchema,
  ]),
  emailPasswordGetPasswordResetHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordGetPasswordResetBody: t.Object({
    method: t.Optional(t.Literal('token')),
    token: t.Optional(TokenSchema),
    newPassword: t.Optional(t.String({ example: 'newpassword123' })),
  }),
  emailPasswordGetPasswordResetResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), userId: t.Optional(UserIdSchema) }),
    t.Object({ status: t.Optional(t.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')) }),
  ]),
  userImportHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userImportBody: t.Object({
    email: t.Optional(EmailSchema),
    passwordHash: t.Optional(t.String({ example: 'passwordHash' })),
    hashingAlgorithm: t.Optional(
      t.UnionEnum(['argon2', 'bcrypt', 'firebase_scrypt'], { default: undefined }),
    ),
  }),
  userImportResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    user: t.Optional(AuthRecipeUserSchema),
    didUserAlreadyExist: t.Optional(t.Boolean()),
  }),
  emailPasswordResetPasswordConsumeTokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailPasswordResetPasswordConsumeTokenBody: t.Object({ token: t.Optional(TokenSchema) }),
  emailPasswordResetPasswordConsumeTokenResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      userId: t.Optional(UserIdSchema),
      email: t.Optional(EmailSchema),
    }),
    t.Object({ status: t.Optional(t.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')) }),
  ]),
  thirdPartySigninupHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  thirdPartySigninupBody: t.Object({
    thirdPartyId: t.Optional(ThirdPartyIdSchema),
    thirdPartyUserId: t.Optional(ThirdPartyUserIdSchema),
    email: t.Optional(ThirdPartyEmailSchema),
  }),
  thirdPartySigninupResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      createdNewUser: t.Optional(t.Boolean({ example: true })),
      user: t.Optional(AuthRecipeUserSchema),
      recipeUserId: t.Optional(UserIdSchema),
    }),
    t.Object({
      status: t.Optional(t.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
      reason: t.Optional(t.String()),
    }),
  ]),
  thirdPartyGetUserQuery: t.Object({
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
    thirdPartyId: t.Optional(t.String({ example: 'google' })),
    thirdPartyUserId: t.Optional(t.String({ example: 106347997792363870000 })),
  }),
  thirdPartyGetUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  thirdPartyGetUserResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), user: t.Optional(AuthRecipeUserSchema) }),
    t.Object({
      status: t.Optional(
        t.UnionEnum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR'], {
          default: undefined,
        }),
      ),
    }),
  ]),
  thirdPartyGetUsersByEmailQuery: t.Object({
    email: t.String({ example: 'john.doe@example.com' }),
  }),
  thirdPartyGetUsersByEmailHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  thirdPartyGetUsersByEmailResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    users: t.Optional(t.Array(AuthRecipeUserSchema)),
  }),
  emailVerificationVerifyTokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailVerificationVerifyTokenResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), token: t.Optional(TokenSchema) }),
    t.Object({ status: t.Optional(t.Literal('EMAIL_ALREADY_VERIFIED_ERROR')) }),
  ]),
  emailVerificationVerifyTokenRemoveHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailVerificationVerifyTokenRemoveResponse200: t.Object({ status: t.Optional(t.Literal('OK')) }),
  emailVerificationVerifyHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailVerificationVerifyBody: t.Object({
    method: t.Optional(t.Literal('token')),
    token: t.Optional(TokenSchema),
  }),
  emailVerificationVerifyResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      userId: t.Optional(UserIdSchema),
      email: t.Optional(EmailSchema),
    }),
    t.Object({ status: t.Optional(t.Literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR')) }),
  ]),
  emailVerificationVerifyGetQuery: t.Object({
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
    email: t.Optional(t.String({ example: 'johndoe@gmail.com' })),
  }),
  emailVerificationVerifyGetHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailVerificationVerifyGetResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    isVerified: t.Optional(IsVerifiedSchema),
  }),
  emailVerificationVerifyRemoveHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  emailVerificationVerifyRemoveResponse200: t.Object({ status: t.Optional(t.Literal('OK')) }),
  userMetadataReadQuery: t.Object({
    userId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  userMetadataReadHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userMetadataReadResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    metadata: t.Optional(UserMetadataSchema),
  }),
  userMetadataUpdateHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userMetadataUpdateBody: t.Object({
    userId: t.Optional(UserIdSchema),
    metadataUpdate: t.Optional(UserMetadataUpdateSchema),
  }),
  userMetadataUpdateResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    metadata: t.Optional(UserMetadataSchema),
  }),
  userMetadataDeleteHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  userMetadataDeleteBody: t.Object({ userId: t.Optional(UserIdSchema) }),
  userMetadataDeleteResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  addUserRoleHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  addUserRoleBody: t.Object({ userId: UserIdSchema, role: RoleSchema }),
  addUserRoleResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didUserAlreadyHaveRole: t.Optional(t.Boolean({ example: true })),
    }),
    UnknownRoleResponseSchema,
  ]),
  removeUserRoleHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeUserRoleBody: t.Object({ userId: UserIdSchema, role: RoleSchema }),
  removeUserRoleResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didUserHaveRole: t.Optional(t.Boolean({ example: true })),
    }),
    UnknownRoleResponseSchema,
  ]),
  getUserRolesQuery: t.Object({
    userId: t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' }),
  }),
  getUserRolesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUserRolesResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    roles: t.Optional(t.Array(RoleSchema)),
  }),
  getRoleUsersQuery: t.Object({ role: t.String({ example: 'admin' }) }),
  getRoleUsersHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getRoleUsersResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), users: t.Optional(t.Array(UserIdSchema)) }),
    UnknownRoleResponseSchema,
  ]),
  putRoleHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  putRoleBody: t.Object({
    role: RoleSchema,
    permissions: t.Optional(t.Array(t.String({ example: 'permission' }))),
  }),
  putRoleResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    createdNewRole: t.Optional(t.Boolean({ example: true })),
  }),
  getRolePermissionsQuery: t.Object({ role: t.String({ example: 'admin' }) }),
  getRolePermissionsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getRolePermissionsResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      permissions: t.Optional(t.Array(t.String({ example: 'permission' }))),
    }),
    UnknownRoleResponseSchema,
  ]),
  removeRolePermissionsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeRolePermissionsBody: t.Object({
    role: RoleSchema,
    permissions: t.Optional(t.Array(t.String({ example: 'permission' }))),
  }),
  removeRolePermissionsResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    UnknownRoleResponseSchema,
  ]),
  getPermissionRolesQuery: t.Object({ permission: t.String({ example: 'permission' }) }),
  getPermissionRolesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getPermissionRolesResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    roles: t.Optional(t.Array(t.String({ example: 'admin' }))),
  }),
  removeRoleHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeRoleBody: t.Object({ role: RoleSchema }),
  removeRoleResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    didRoleExist: t.Optional(t.Boolean({ example: true })),
  }),
  getRolesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getRolesResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    roles: t.Optional(t.Array(t.String({ example: 'admin' }))),
  }),
  createNewSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createNewSessionBody: t.Object({
    userId: t.Optional(UserIdSchema),
    userDataInJWT: t.Optional(UserDataInJWTSchema),
    userDataInDatabase: t.Optional(UserDataInDatabaseSchema),
    enableAntiCsrf: t.Optional(EnableAntiCsrfSchema),
    useDynamicSigningKey: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
      }),
    ),
  }),
  createNewSessionResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    session: t.Optional(SessionSchema),
    accessToken: t.Optional(CookieInfoSchema),
    refreshToken: t.Optional(CookieInfoSchema),
    antiCsrfToken: t.Optional(TokenSchema),
  }),
  getSessionInfoQuery: t.Object({
    sessionHandle: t.Optional(t.String({ example: '68en6gd6-865b-4af6-ba00-96e5c153257d' })),
  }),
  getSessionInfoHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getSessionInfoResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      userDataInDatabase: t.Optional(UserDataInDatabaseSchema),
      userDataInJWT: t.Optional(UserDataInJWTSchema),
      userId: t.Optional(UserIdSchema),
      expiry: t.Optional(ExpirySchema),
      timeCreated: t.Optional(TimeCreatedSchema),
      sessionHandle: t.Optional(HandleSchema),
      tenantId: t.Optional(TenantIdSchema),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
  deleteSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteSessionBody: t.Union([
    t.Object({ sessionHandles: t.Optional(SessionHandlesSchema) }),
    t.Object({ userId: UserIdSchema, revokeAcrossAllTenants: t.Optional(t.Boolean()) }),
  ]),
  deleteSessionResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    sessionHandlesRevoked: t.Optional(SessionHandlesSchema),
  }),
  verifySessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  verifySessionBody: t.Object({
    accessToken: t.Optional(TokenSchema),
    enableAntiCsrf: t.Optional(EnableAntiCsrfSchema),
    doAntiCsrfCheck: t.Optional(t.Boolean({ example: false })),
    checkDatabase: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
      }),
    ),
    antiCsrfToken: t.Optional(TokenSchema),
  }),
  verifySessionResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      session: t.Optional(SessionSchema),
      accessToken: t.Optional(CookieInfoSchema),
    }),
    UnauthorisedMessageResponseSchema,
    t.Object({
      status: t.Optional(TryRefreshTokenResponseSchema),
      message: t.Optional(MessageSchema),
    }),
  ]),
  refreshSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  refreshSessionBody: t.Object({
    refreshToken: TokenSchema,
    enableAntiCsrf: EnableAntiCsrfSchema,
    antiCsrfToken: t.Optional(TokenSchema),
    useDynamicSigningKey: t.Boolean(),
  }),
  refreshSessionResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      session: t.Optional(SessionSchema),
      accessToken: t.Optional(CookieInfoSchema),
      refreshToken: t.Optional(CookieInfoSchema),
      antiCsrfToken: t.Optional(TokenSchema),
    }),
    t.Object({
      status: t.Optional(TokenTheftResponseSchema),
      session: t.Optional(
        t.Object({ handle: t.Optional(HandleSchema), userId: t.Optional(UserIdSchema) }),
      ),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
  getUserSessionHandlesQuery: t.Object({
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
    fetchAcrossAllTenants: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
  }),
  getUserSessionHandlesHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUserSessionHandlesResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    sessionHandles: t.Optional(SessionHandlesSchema),
  }),
  regenerateSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  regenerateSessionBody: t.Object({
    accessToken: t.Optional(TokenSchema),
    userDataInJWT: t.Optional(UserDataInJWTSchema),
  }),
  regenerateSessionResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      session: t.Optional(SessionSchema),
      accessToken: t.Optional(CookieInfoSchema),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
  getSessionDataQuery: t.Object({
    sessionHandle: t.Optional(t.String({ example: '68en6gd6-865b-4af6-ba00-96e5c153257d' })),
  }),
  getSessionDataHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getSessionDataResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      userDataInDatabase: t.Optional(UserDataInDatabaseSchema),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
  putSessionDataHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  putSessionDataBody: t.Object({
    sessionHandle: t.Optional(HandleSchema),
    userDataInDatabase: t.Optional(UserDataInDatabaseSchema),
  }),
  putSessionDataResponse200: t.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
  createSignedJWTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createSignedJWTBody: t.Object({
    payload: t.Optional(CreateJWTPayloadSchema),
    algorithm: t.Optional(CreateJWTAlgorithmSchema),
    jwksDomain: t.Optional(JwksDomainSchema),
    validity: t.Optional(JwtValiditySchema),
    useStaticSigningKey: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
      }),
    ),
  }),
  createSignedJWTResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      jwt: t.Optional(
        t.String({
          example:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        }),
      ),
    }),
    t.Object({ status: t.Optional(t.Literal('UNSUPPORTED_ALGORITHM_ERROR')) }),
  ]),
  getAppidAppIdRecipeJwtJwksHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getAppidAppIdRecipeJwtJwksResponse200: t.Object({
    status: t.Optional(t.Literal('OK')),
    keys: t.Optional(t.Array(JwkSchema)),
  }),
  getAppidAppIdWellKnownJwksJsonResponse200: t.Object({ keys: t.Optional(t.Array(JwkSchema)) }),
  getJWTDataQuery: t.Object({
    sessionHandle: t.Optional(t.String({ example: '68en6gd6-865b-4af6-ba00-96e5c153257d' })),
  }),
  getJWTDataHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getJWTDataResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      userDataInJWT: t.Optional(UserDataInJWTSchema),
    }),
    UnauthorisedMessageResponseSchema,
  ]),
  putJWTDataHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  putJWTDataBody: t.Object({
    sessionHandle: t.Optional(HandleSchema),
    userDataInJWT: t.Optional(UserDataInJWTSchema),
  }),
  putJWTDataResponse200: t.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
  updateDashboardUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  updateDashboardUserBody: t.Union([
    t.Object({
      email: t.Optional(t.String({ example: 'test@example.com' })),
      newPassword: t.Optional(t.String({ example: 'password@123' })),
      newEmail: t.Optional(t.String({ example: 'test2@example.com' })),
    }),
    t.Object({
      userId: t.Optional(t.String({ example: 'ue21r-fw32r3-d121-d1' })),
      newPassword: t.Optional(t.String({ example: 'password@123' })),
      newEmail: t.Optional(t.String({ example: 'test2@example.com' })),
    }),
  ]),
  updateDashboardUserResponse200: t.Union([
    t.Object({
      status: t.Optional(t.Literal('OK')),
      user: t.Optional(
        t.Object({
          userId: t.Optional(t.String({ example: 'r23r-f235th54-g3413gf-r32dr2' })),
          email: t.Optional(t.String({ example: 'test@example.com' })),
          timeCreated: t.Optional(t.Number({ example: 391238234792 })),
        }),
      ),
    }),
    t.Object({ status: t.Optional(t.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
    t.Object({
      status: t.Optional(t.Literal('PASSWORD_WEAK_ERROR')),
      message: t.Optional(t.String({ example: 'Your password must have at least 8 characters' })),
    }),
    t.Object({ status: t.Optional(t.Literal('INVALID_EMAIL_ERROR')) }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_USER_ERROR')) }),
  ]),
  createDashboardUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createDashboardUserBody: t.Object({
    email: t.Optional(t.String({ example: 'test@example.com' })),
    password: t.Optional(t.String({ example: 'password@123' })),
  }),
  createDashboardUserResponse200: t.Union([
    t.Object({
      status: t.Optional(t.Literal('OK')),
      user: t.Optional(
        t.Object({
          userId: t.Optional(t.String({ example: 'example-userid' })),
          email: t.Optional(t.String({ example: 'test@example.com' })),
          timeCreated: t.Optional(t.Number({ example: 1231321231 })),
        }),
      ),
    }),
    t.Object({ status: t.Optional(t.Literal('EMAIL_ALREADY_EXISTS_ERROR')) }),
    t.Object({
      status: t.Optional(t.Literal('PASSWORD_WEAK_ERROR')),
      message: t.Optional(t.String({ example: 'Your password must have at least 8 characters' })),
    }),
    t.Object({ status: t.Optional(t.Literal('INVALID_EMAIL_ERROR')) }),
  ]),
  createDashboardUserResponse402: t.Object({
    status: t.Optional(t.Literal('USER_LIMIT_REACHED_ERROR')),
    message: t.Optional(
      t.String({
        example:
          'You have reached the free limit for creating users, please purchase the dashboard feature to create new users',
      }),
    ),
  }),
  deleteDashboardUserQuery: t.Object({
    email: t.Optional(t.String({ example: 'test@example.com' })),
    userId: t.Optional(t.String({ example: 'ue1231-f32f290f2-f23r23f-323f2' })),
  }),
  deleteDashboardUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteDashboardUserResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    didUserExist: t.Optional(t.Boolean()),
  }),
  getAllDashboardUsersHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getAllDashboardUsersResponse200: t.Object({
    status: t.Optional(t.Literal('OK')),
    users: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ example: 'test@example.com' })),
          userId: t.Optional(t.String({ example: 'uf2323-f223r233-f23-f23-f2f32' })),
          timeCreated: t.Optional(t.Number({ example: 16382348324 })),
          isSuspended: t.Optional(t.Boolean({ example: false })),
        }),
      ),
    ),
  }),
  verifyDashboardUserSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  verifyDashboardUserSessionBody: t.Object({
    sessionId: t.Optional(t.String({ example: 'rf32f-f32342f-32f-323r2f3-23' })),
  }),
  verifyDashboardUserSessionResponse200: t.Union([
    t.Object({ status: t.Optional(t.Literal('OK')), email: t.Optional(t.String()) }),
    t.Object({
      status: t.Optional(t.Literal('USER_SUSPENDED_ERROR')),
      message: t.Optional(
        t.String({
          example:
            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
        }),
      ),
    }),
    t.Object({ status: t.Optional(t.Literal('INVAlID_SESSION_ERROR')) }),
  ]),
  RevokeDashboardUsersSessionQuery: t.Object({
    sessionId: t.Optional(t.String({ example: 'ue1231-f32f290f2-f23r23f-323f2' })),
  }),
  RevokeDashboardUsersSessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  RevokeDashboardUsersSessionResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  signInDashboardUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  signInDashboardUserBody: t.Object({
    email: t.Optional(t.String({ example: 'test@example.com' })),
    password: t.Optional(t.String({ example: 'password@123' })),
  }),
  signInDashboardUserResponse200: t.Union([
    t.Object({
      status: t.Optional(t.Literal('OK')),
      sessionId: t.Optional(t.String({ example: null })),
    }),
    t.Object({
      status: t.Optional(t.Literal('USER_SUSPENDED_ERROR')),
      message: t.Optional(
        t.String({
          example:
            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
        }),
      ),
    }),
    t.Object({ status: t.Optional(t.Literal('INVAlID_CREDENTIALS_ERROR')) }),
  ]),
  getAllSessionsForDashboardUserQuery: t.Object({
    userId: t.Optional(t.String({ example: 'ue1231-f32f290f2-f23r23f-323f2' })),
  }),
  getAllSessionsForDashboardUserHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getAllSessionsForDashboardUserResponse200: t.Object({
    sessions: t.Optional(
      t.Array(
        t.Object({
          userId: t.Optional(UserIdSchema),
          sessionId: t.Optional(t.String({ example: 'fni29f-f23f23-f2fq32qt-h35evf' })),
          timeCreated: t.Optional(t.Number({ example: 16382348324 })),
          expiry: t.Optional(t.Number({ example: 16382348324 })),
        }),
      ),
    ),
  }),
  getApiVersionQuery: t.Object({
    websiteDomain: t.Optional(t.String({ example: 'https://example.com' })),
    apiDomain: t.Optional(t.String({ example: 'https://api.example.com' })),
  }),
  getApiVersionHeaders: t.Object({ authorization: t.Optional(t.String()) }),
  getApiVersionResponse200: t.Object({
    versions: t.Optional(t.Array(t.String({ example: ['2.13'] }))),
  }),
  getTelemetryHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getTelemetryResponse200: t.Union([
    t.Object({
      exists: t.Optional(t.Literal(true)),
      telemetryId: t.Optional(t.String({ example: '99c87c72-1807-22d-9b39-7a88f95re56c' })),
    }),
    t.Object({ exists: t.Optional(t.Boolean({ example: [false] })) }),
  ]),
  getUsersCountQuery: t.Object({
    includeRecipeIds: t.Optional(t.String({ example: 'val1,val2,val3..' })),
    includeAllTenants: t.Optional(t.Boolean({ default: false })),
  }),
  getUsersCountHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUsersCountResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    count: t.Optional(t.Number({ example: 1000000 })),
  }),
  getActiveUsersCountQuery: t.Object({ since: t.Number({ example: 1679875200000 }) }),
  getActiveUsersCountHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getActiveUsersCountResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    count: t.Optional(t.Number({ example: 100000 })),
  }),
  getUsersQuery: t.Object({
    includeRecipeIds: t.Optional(t.String({ example: 'val1,val2,val3..' })),
    paginationToken: t.Optional(t.String()),
    limit: t.Optional(t.Number()),
    timeJoinedOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    email: t.Optional(t.String({ example: 'test@example.com' })),
    phone: t.Optional(t.Number({ example: 911234567890 })),
    recipe: t.Optional(t.String({ example: 'emailpassword' })),
    provider: t.Optional(t.String({ example: 'google' })),
  }),
  getUsersHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUsersResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    users: t.Optional(
      t.Array(
        t.Object({ user: t.Optional(AuthRecipeUserSchema) }, { additionalProperties: false }),
      ),
    ),
    nextPaginationToken: t.Optional(PaginationTokenSchema),
  }),
  deleteUserHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteUserBody: t.Object({
    userId: UserIdSchema,
    removeAllLinkedAccounts: t.Optional(t.Boolean({ example: true })),
  }),
  deleteUserResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  getSearchTagsHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getSearchTagsResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    tags: t.Optional(t.Array(t.String({ example: ['email', 'phone', 'provider'] }))),
  }),
  getFeatureFlagHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getFeatureFlagResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    features: t.Optional(t.Array(t.String(), { example: ['feature_1', 'feature_2'] })),
    usageStats: t.Optional(t.Object({})),
  }),
  getLicenseHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getLicenseResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      licenseKey: t.Optional(t.String({ example: 'eyJhbGciOiJIUzI1NiIsIn...' })),
    }),
    t.Object({ status: t.Optional(t.Literal('NO_LICENSE_KEY_FOUND_ERROR')) }),
  ]),
  setLicenseHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  setLicenseBody: t.Object({
    licenseKey: t.Optional(t.String({ example: 'eyJhbGciOiJIUzI1NiIsIn...' })),
  }),
  setLicenseResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    t.Object({ status: t.Optional(t.Literal('MISSING_EE_FOLDER_ERROR')) }),
    t.Object({ status: t.Optional(t.Literal('INVALID_LICENSE_KEY_ERROR')) }),
  ]),
  deleteLicenseHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteLicenseResponse200: t.Object({ status: t.Optional(StatusOKSchema) }),
  getUserIdQuery: t.Object({
    userId: t.Optional(t.String({ example: 'fa7a0841-b533-4478-9253-0fde890c576' })),
  }),
  getUserIdHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUserIdResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema), user: t.Optional(AuthRecipeUserSchema) }),
    t.Object({ status: t.Optional(t.Literal('UNKNOWN_USER_ID_ERROR')) }),
  ]),
  getUsersByAccountInfoQuery: t.Object({
    email: t.Optional(t.String({ example: 'test@example.com' })),
    phoneNumber: t.Optional(t.String({ example: '+911234567890' })),
    thirdPartyId: t.Optional(t.String({ example: 'google' })),
    thirdPartyUserId: t.Optional(t.String({ example: '1234567890' })),
    doUnionOfAccountInfo: t.Boolean({ example: true }),
  }),
  getUsersByAccountInfoHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getUsersByAccountInfoResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    users: t.Optional(t.Array(AuthRecipeUserSchema)),
  }),
  getRequestsStatsHeaders: t.Object({
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getRequestsStatsResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    atMinute: t.Optional(t.Number({ example: 16382348 })),
    averageRequestsPerSecond: t.Optional(t.Array(t.Number({ example: 10.5 }))),
    peakRequestsPerSecond: t.Optional(t.Array(t.Number({ example: 20 }))),
  }),
  createOrUpdateTenantPUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateTenantPUTBody: t.Intersect([
    t.Object({ tenantId: TenantIdSchema }),
    TenantInputSchema,
  ]),
  createOrUpdateTenantPUTResponse200: t.Object({ status: StatusOKSchema, createdNew: t.Boolean() }),
  createOrUpdateTenantV2PUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateTenantV2PUTBody: t.Intersect([
    t.Object({ tenantId: TenantIdSchema }),
    TenantInputV2Schema,
  ]),
  createOrUpdateTenantV2PUTResponse200: t.Object({
    status: StatusOKSchema,
    createdNew: t.Boolean(),
  }),
  tenantConfigGetHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  tenantConfigGetResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), TenantConfigSchema]),
    t.Object({ status: t.Optional(t.Literal('TENANT_NOT_FOUND_ERROR')) }),
  ]),
  tenantConfigV2GetHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  tenantConfigV2GetResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), TenantConfigV2Schema]),
    t.Object({ status: t.Optional(t.Literal('TENANT_NOT_FOUND_ERROR')) }),
  ]),
  tenantCoreConfigForDashboardGETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  tenantCoreConfigForDashboardGETResponse200: t.Object({
    status: StatusOKSchema,
    config: t.Array(
      t.Object({
        key: t.Optional(t.String({ example: 'password_reset_token_lifetime' })),
        valueType: t.Optional(
          t.Union([
            t.UnionEnum(['string', 'number', 'boolean'], { example: 'number', default: undefined }),
            t.Null(),
          ]),
        ),
        value: t.Optional(
          t.Union([t.Union([t.String(), t.Number(), t.Boolean()], { example: 3600000 }), t.Null()]),
        ),
        description: t.Optional(
          t.String({
            example:
              'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
          }),
        ),
        isDifferentAcrossTenants: t.Optional(t.Boolean()),
        possibleValues: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
        isNullable: t.Optional(t.Boolean({ example: false })),
        defaultValue: t.Optional(
          t.Union([t.Union([t.String(), t.Number(), t.Boolean()], { example: 3600000 }), t.Null()]),
        ),
        isPluginProperty: t.Optional(t.Boolean({ example: false })),
        isPluginPropertyEditable: t.Optional(t.Boolean({ example: false })),
      }),
    ),
  }),
  deleteTenantPOSTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteTenantPOSTBody: t.Object({ tenantId: TenantIdSchema }),
  deleteTenantPOSTResponse200: t.Object({ status: StatusOKSchema, didExist: t.Boolean() }),
  tenantListGETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  tenantListGETResponse200: t.Object({
    status: StatusOKSchema,
    tenants: t.Array(TenantConfigSchema),
  }),
  tenantListV2GETHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  tenantListV2GETResponse200: t.Object({
    status: StatusOKSchema,
    tenants: t.Array(TenantConfigV2Schema),
  }),
  createOrUpdateTenantConfigPUTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOrUpdateTenantConfigPUTBody: t.Object({
    config: ThirdPartyProviderConfigSchema,
    skipValidation: t.Optional(t.Boolean({ example: false })),
  }),
  createOrUpdateTenantConfigPUTResponse200: t.Union([
    t.Object({ status: StatusOKSchema, createdNew: t.Boolean() }),
    t.Object({ status: t.Literal('CONFIG_VALIDATION_ERROR'), reason: t.String() }),
  ]),
  deleteTenantConfigPOSTHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  deleteTenantConfigPOSTBody: t.Object({ thirdPartyId: ThirdPartyIdSchema }),
  deleteTenantConfigPOSTResponse200: t.Object({
    status: t.Optional(StatusOKSchema),
    didConfigExist: t.Optional(t.Boolean()),
  }),
  addUserToTenantHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  addUserToTenantBody: t.Object({ recipeUserId: UserIdSchema }),
  addUserToTenantResponse200: t.Union([
    t.Object({ status: StatusOKSchema, wasAlreadyAssociated: t.Boolean() }),
    t.Object({
      status: t.UnionEnum(
        [
          'UNKNOWN_USER_ID_ERROR',
          'EMAIL_ALREADY_EXISTS_ERROR',
          'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
          'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
        ],
        { default: undefined },
      ),
    }),
    t.Object({
      status: t.Optional(t.Literal('ASSOCIATION_NOT_ALLOWED_ERROR')),
      reason: t.Optional(t.String()),
    }),
  ]),
  removeUserFromTenantHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeUserFromTenantBody: t.Object({ recipeUserId: UserIdSchema }),
  removeUserFromTenantResponse200: t.Object({ status: StatusOKSchema, wasAssociated: t.Boolean() }),
  getOAuth2ClientQuery: t.Object({ clientId: t.String() }),
  getOAuth2ClientHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2ClientResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), OauthClientSchema]),
    OauthErrorSchema,
  ]),
  updateOAuth2ClientHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  updateOAuth2ClientResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), OauthClientSchema]),
    OauthErrorSchema,
  ]),
  createOAuth2ClientHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  createOAuth2ClientResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), OauthClientSchema]),
    OauthErrorSchema,
  ]),
  listOAuth2ClientsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 250 })),
    pageToken: t.Optional(t.String({ example: '1234567890' })),
    clientName: t.Optional(t.String({ example: 'My App' })),
  }),
  listOAuth2ClientsHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  listOAuth2ClientsResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      clients: t.Optional(t.Array(OauthClientSchema)),
      nextPaginationToken: t.Optional(t.String()),
    }),
    OauthErrorSchema,
  ]),
  removeOAuth2ClientHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  removeOAuth2ClientBody: t.Object({
    clientId: t.Optional(t.String({ example: 'stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb' })),
  }),
  removeOAuth2ClientResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didExist: t.Optional(t.Boolean({ example: true })),
    }),
    OauthErrorSchema,
  ]),
  getOAuth2ConsentRequestQuery: t.Object({ consentChallenge: t.String({ example: '1234567890' }) }),
  getOAuth2ConsentRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2ConsentRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      client: t.Optional(OauthClientSchema),
      requestedScope: t.Optional(t.Array(t.String())),
      requestedAudience: t.Optional(t.Array(t.String())),
      requestedClaims: t.Optional(
        t.Object({
          idToken: t.Optional(
            t.Object({ property1: t.Optional(t.String()), property2: t.Optional(t.String()) }),
          ),
        }),
      ),
      loginHint: t.Optional(t.String()),
      uiLocales: t.Optional(t.Array(t.String())),
      acrValues: t.Optional(t.Array(t.String())),
      subject: t.Optional(t.String()),
      requestUrl: t.Optional(t.String()),
      skip: t.Optional(t.Boolean()),
      clientId: t.Optional(t.String()),
      redirectUri: t.Optional(t.String()),
      forceSubjectIdentifier: t.Optional(t.String()),
      requestedAccessTokenAudience: t.Optional(t.Array(t.String())),
      context: t.Optional(t.Object({})),
      sessionId: t.Optional(t.String()),
      loginSessionId: t.Optional(t.String()),
      loginChallenge: t.Optional(t.String()),
      loginRequestedAt: t.Optional(t.String()),
      consentRequestedAt: t.Optional(t.String()),
      consentChallenge: t.Optional(t.String()),
      consentSkip: t.Optional(t.Boolean()),
      consentRemember: t.Optional(t.Boolean()),
      consentRememberFor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      consentError: t.Optional(
        t.Object({ name: t.Optional(t.String()), description: t.Optional(t.String()) }),
      ),
      consentErrorDebug: t.Optional(t.String()),
      consentErrorDescription: t.Optional(t.String()),
      consentErrorHint: t.Optional(t.String()),
      consentErrorCode: t.Optional(t.String()),
      consentStatusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      sessionIdToken: t.Optional(
        t.Object({ property1: t.Optional(t.String()), property2: t.Optional(t.String()) }),
      ),
      sessionAccessToken: t.Optional(
        t.Object({ property1: t.Optional(t.String()), property2: t.Optional(t.String()) }),
      ),
      sessionToken: t.Optional(
        t.Object({ property1: t.Optional(t.String()), property2: t.Optional(t.String()) }),
      ),
    }),
    OauthErrorSchema,
  ]),
  acceptOAuth2ConsentRequestQuery: t.Object({
    consentChallenge: t.String({ example: '1234567890' }),
  }),
  acceptOAuth2ConsentRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  acceptOAuth2ConsentRequestBody: t.Object({
    context: t.Optional(t.Object({})),
    grantAccessTokenAudience: t.Optional(t.Array(t.String())),
    grantScope: t.Optional(t.Array(t.String())),
    handledAt: t.Optional(t.Date({ example: '2019-08-24T14:15:22Z' })),
    remember: t.Optional(t.Boolean()),
    rememberFor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    session: t.Optional(
      t.Object({ accessToken: t.Optional(t.Object({})), idToken: t.Optional(t.Object({})) }),
    ),
  }),
  acceptOAuth2ConsentRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/consent?...' })),
    }),
    OauthErrorSchema,
  ]),
  rejectOAuth2ConsentRequestQuery: t.Object({
    consentChallenge: t.String({ example: '1234567890' }),
  }),
  rejectOAuth2ConsentRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  rejectOAuth2ConsentRequestBody: t.Object({
    error: t.Optional(t.String()),
    errorDebug: t.Optional(t.String()),
    errorDescription: t.Optional(t.String()),
    errorHint: t.Optional(t.String()),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991, example: 400 })),
  }),
  rejectOAuth2ConsentRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/consent?...' })),
    }),
    OauthErrorSchema,
  ]),
  getOAuth2LoginRequestQuery: t.Object({ loginChallenge: t.String({ example: '1234567890' }) }),
  getOAuth2LoginRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2LoginRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      challenge: t.Optional(t.String()),
      client: t.Optional(OauthClientSchema),
      oidcContext: t.Optional(
        t.Object({
          acrValues: t.Optional(t.Array(t.String())),
          display: t.Optional(t.String()),
          idTokenHintClaims: t.Optional(t.Object({})),
          loginHint: t.Optional(t.String()),
          uiLocales: t.Optional(t.Array(t.String())),
          requestUrl: t.Optional(t.String()),
          requestedAccessTokenAudience: t.Optional(t.Array(t.String())),
          requestedScope: t.Optional(t.Array(t.String())),
          sessionId: t.Optional(t.String()),
          skip: t.Optional(t.Boolean()),
          subject: t.Optional(t.String()),
        }),
      ),
    }),
    OauthErrorSchema,
  ]),
  acceptOAuth2LoginRequestQuery: t.Object({ loginChallenge: t.String({ example: '1234567890' }) }),
  acceptOAuth2LoginRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  acceptOAuth2LoginRequestBody: t.Object({
    acr: t.Optional(t.String()),
    amr: t.Optional(t.Array(t.String())),
    context: t.Optional(t.Union([t.String(), t.Null()])),
    extendSessionLifespan: t.Optional(t.Boolean({ example: true })),
    forceSubjectIdentifier: t.Optional(t.String()),
    identityProviderSessionId: t.Optional(t.String()),
    remember: t.Optional(t.Boolean({ example: true })),
    rememberFor: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
    subject: t.String(),
  }),
  acceptOAuth2LoginRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/login?...' })),
    }),
    OauthErrorSchema,
  ]),
  rejectOAuth2LoginRequestQuery: t.Object({ loginChallenge: t.String({ example: '1234567890' }) }),
  rejectOAuth2LoginRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  rejectOAuth2LoginRequestBody: t.Object({
    error: t.Optional(t.String()),
    errorDebug: t.Optional(t.String()),
    errorDescription: t.Optional(t.String()),
    errorHint: t.Optional(t.String()),
    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  }),
  rejectOAuth2LoginRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/login?...' })),
    }),
    OauthErrorSchema,
  ]),
  acceptOAuth2LogoutRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  acceptOAuth2LogoutRequestBody: t.Object({ challenge: t.Optional(t.String()) }),
  acceptOAuth2LogoutRequestResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/logout?...' })),
    }),
    OauthErrorSchema,
  ]),
  rejectOAuth2LogoutRequestHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  rejectOAuth2LogoutRequestBody: t.Object({ challenge: t.Optional(t.String()) }),
  rejectOAuth2LogoutRequestResponse200: t.Union([
    t.Object({ status: t.Optional(StatusOKSchema) }),
    OauthErrorSchema,
  ]),
  revokeOAuth2SessionHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  revokeOAuth2SessionBody: t.Object({ sessionHandle: t.Optional(t.String()) }),
  revokeOAuth2SessionResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didExist: t.Optional(t.Boolean({ example: true })),
    }),
    OauthErrorSchema,
  ]),
  revokeOAuth2TokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  revokeOAuth2TokenBody: t.Object({ token: t.Optional(t.String()) }),
  revokeOAuth2TokenResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didExist: t.Optional(t.Boolean({ example: true })),
    }),
    OauthErrorSchema,
  ]),
  revokeOAuth2TokensHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  revokeOAuth2TokensBody: t.Object({
    client_id: t.Optional(t.String({ example: 'stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a' })),
  }),
  revokeOAuth2TokensResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      didExist: t.Optional(t.Boolean({ example: true })),
    }),
    OauthErrorSchema,
  ]),
  getOAuth2AuthHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2AuthResponse200: t.Union([
    t.Intersect([t.Object({ status: t.Optional(StatusOKSchema) }), OauthClientSchema]),
    OauthErrorSchema,
  ]),
  getOAuth2TokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2TokenBody: t.Object({
    iss: t.Optional(t.String({ example: 'https://api.auth.com' })),
    inputBody: t.Optional(t.Object({}, { example: {} })),
    useStaticSigningKey: t.Optional(t.Boolean({ example: false })),
    authorizationHeader: t.Optional(t.String({ example: 'Bearer 1234567890' })),
  }),
  getOAuth2TokenResponse200: t.Union([
    t.Object({
      status: StatusOKSchema,
      access_token: t.String({
        example:
          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
      }),
      expires_in: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3599 })),
      id_token: t.Optional(
        t.String({
          example:
            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
        }),
      ),
      refresh_token: t.Optional(
        t.String({
          example:
            'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
        }),
      ),
      scope: t.Optional(t.String({ example: 'openid offline_access' })),
      token_type: t.Optional(t.String({ example: 'bearer' })),
    }),
    OauthErrorSchema,
  ]),
  getOAuth2SessionsLogoutQuery: t.Object({
    clientId: t.Optional(t.String({ example: 'stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a' })),
    idTokenHint: t.Optional(t.String()),
    postLogoutRedirectUri: t.Optional(t.String()),
    state: t.Optional(t.String()),
  }),
  getOAuth2SessionsLogoutHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  getOAuth2SessionsLogoutResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      redirectTo: t.Optional(t.String({ example: '{apiDomain}/oauth/logout?...' })),
    }),
    OauthErrorSchema,
  ]),
  introspectOAuth2TokenHeaders: t.Object({
    rid: t.Optional(t.String()),
    authorization: t.Optional(t.String()),
    'cdi-version': t.Optional(t.String()),
  }),
  introspectOAuth2TokenBody: t.Object({ token: t.String() }),
  introspectOAuth2TokenResponse200: t.Union([
    t.Object({
      status: t.Optional(StatusOKSchema),
      active: t.Optional(t.Boolean()),
      iat: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1740992368 })),
      exp: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1740995969 })),
      client_id: t.Optional(t.String({ example: 'stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a' })),
      iss: t.Optional(t.String({ example: 'http://localhost:3001/auth' })),
      jti: t.Optional(t.String({ example: '1c229efe-c55b-44c1-98cf-9fa3a366502e' })),
      nbf: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1740992368 })),
      scp: t.Optional(t.Array(t.String(), { example: ['openid', 'offline_access'] })),
      sub: t.Optional(t.String({ example: '137d053d-0d69-4dea-8a19-06ddbdfa4f96' })),
      stt: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
      sessionHandle: t.Optional(t.String({ example: '87bcc2d8-f159-4e10-a097-0898179a2d7d' })),
      rsub: t.Optional(t.String({ example: '137d053d-0d69-4dea-8a19-06ddbdfa4f96' })),
      tId: t.Optional(t.String({ example: 'public' })),
      gid: t.Optional(t.String({ example: '575b7130-d982-4945-be49-3ecde2a49eaa' })),
      token_type: t.Optional(t.String({ example: 'Bearer' })),
      token_use: t.Optional(t.String({ example: 'access_token' })),
    }),
    OauthErrorSchema,
  ]),
} as const

export type AppidAppidModel = {
  [k in keyof typeof AppidAppidModel]: UnwrapSchema<(typeof AppidAppidModel)[k]>
}

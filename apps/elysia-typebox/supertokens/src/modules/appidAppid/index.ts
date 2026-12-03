import { Elysia, t } from 'elysia'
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
  FirstFactorsSchema,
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
  RecipeIdSchema,
  RequiredSecondaryFactorsSchema,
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
  TimeJoinedSchema,
  TokenSchema,
  TokenTheftResponseSchema,
  TryRefreshTokenResponseSchema,
  UnauthorisedMessageResponseSchema,
  UnauthorisedResponseSchema,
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
import { AppidAppidModel } from './model'

export const appidAppid = new Elysia()
  .model({
    AuthRecipeUser: AuthRecipeUserSchema,
    CodeId: CodeIdSchema,
    CodeLifetime: CodeLifetimeSchema,
    CookieInfo: CookieInfoSchema,
    CreateJWTAlgorithm: CreateJWTAlgorithmSchema,
    CreateJWTPayload: CreateJWTPayloadSchema,
    DeviceId: DeviceIdSchema,
    Email: EmailSchema,
    EmailVerificationVerifyTokenRequest: EmailVerificationVerifyTokenRequestSchema,
    EnableAntiCsrf: EnableAntiCsrfSchema,
    Expiry: ExpirySchema,
    FirstFactors: FirstFactorsSchema,
    Handle: HandleSchema,
    HelloResponse: HelloResponseSchema,
    IsVerified: IsVerifiedSchema,
    Jwk: JwkSchema,
    JwksDomain: JwksDomainSchema,
    JwtValidity: JwtValiditySchema,
    LinkCode: LinkCodeSchema,
    Message: MessageSchema,
    OauthClient: OauthClientSchema,
    OauthError: OauthErrorSchema,
    PaginationToken: PaginationTokenSchema,
    Password: PasswordSchema,
    PhoneNumber: PhoneNumberSchema,
    PreAuthSessionId: PreAuthSessionIdSchema,
    RecipeId: RecipeIdSchema,
    RequiredSecondaryFactors: RequiredSecondaryFactorsSchema,
    Role: RoleSchema,
    Session: SessionSchema,
    SessionHandles: SessionHandlesSchema,
    StatusOK: StatusOKSchema,
    StatusOKResponse: StatusOKResponseSchema,
    TenantConfig: TenantConfigSchema,
    TenantConfigV2: TenantConfigV2Schema,
    TenantId: TenantIdSchema,
    TenantInput: TenantInputSchema,
    TenantInputV2: TenantInputV2Schema,
    ThirdPartyEmail: ThirdPartyEmailSchema,
    ThirdPartyId: ThirdPartyIdSchema,
    ThirdPartyProviderConfig: ThirdPartyProviderConfigSchema,
    ThirdPartyUserId: ThirdPartyUserIdSchema,
    TimeCreated: TimeCreatedSchema,
    TimeJoined: TimeJoinedSchema,
    Token: TokenSchema,
    TokenTheftResponse: TokenTheftResponseSchema,
    TryRefreshTokenResponse: TryRefreshTokenResponseSchema,
    UnauthorisedMessageResponse: UnauthorisedMessageResponseSchema,
    UnauthorisedResponse: UnauthorisedResponseSchema,
    UnknownRoleResponse: UnknownRoleResponseSchema,
    UnknownUserIdResponse: UnknownUserIdResponseSchema,
    UserDataInDatabase: UserDataInDatabaseSchema,
    UserDataInJWT: UserDataInJWTSchema,
    UserId: UserIdSchema,
    UserInputCode: UserInputCodeSchema,
    UserMetadata: UserMetadataSchema,
    UserMetadataUpdate: UserMetadataUpdateSchema,
    WrongCredentialsResponse: WrongCredentialsResponseSchema,
  })
  .get('/appid-<appId>/recipe/accountlinking/user/primary/check', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.canCreatePrimaryUserQuery,
    headers: AppidAppidModel.canCreatePrimaryUserHeaders,
    response: {
      200: AppidAppidModel.canCreatePrimaryUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Linking Recipe'],
      description: 'Check if primary user can be created for given user id\n',
      operationId: 'canCreatePrimaryUser',
    },
  })
  .get('/appid-<appId>/recipe/accountlinking/user/link/check', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.canLinkAccountsQuery,
    headers: AppidAppidModel.canLinkAccountsHeaders,
    response: {
      200: AppidAppidModel.canLinkAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Linking Recipe'],
      description: 'Check if accounts can be linked for given primary and recipe user id\n',
      operationId: 'canLinkAccounts',
    },
  })
  .post('/appid-<appId>/recipe/accountlinking/user/primary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createPrimaryUserHeaders,
    body: AppidAppidModel.createPrimaryUserBody,
    response: {
      200: AppidAppidModel.createPrimaryUserResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Linking Recipe'],
      description: 'Create a primary user for given user id\n',
      operationId: 'createPrimaryUser',
    },
  })
  .post('/appid-<appId>/recipe/accountlinking/user/link', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.linkAccountsHeaders,
    body: AppidAppidModel.linkAccountsBody,
    response: {
      200: AppidAppidModel.linkAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Linking Recipe'],
      description: 'Link accounts for given primary and recipe user id\n',
      operationId: 'linkAccounts',
    },
  })
  .post('/appid-<appId>/recipe/accountlinking/user/unlink', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.unlinkAccountsHeaders,
    body: AppidAppidModel.unlinkAccountsBody,
    response: {
      200: AppidAppidModel.unlinkAccountsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Account Linking Recipe'],
      description: 'Unlink accounts for given recipe user id\n',
      operationId: 'unlinkAccounts',
    },
  })
  .put('/appid-<appId>/recipe/totp/device', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.updateTotpDeviceNameHeaders,
    body: AppidAppidModel.updateTotpDeviceNameBody,
    response: {
      200: AppidAppidModel.updateTotpDeviceNameResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description: 'Update the name of a TOTP device for a user.\n',
      operationId: 'updateTotpDeviceName',
    },
  })
  .post('/appid-<appId>/recipe/totp/device', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createTotpDeviceHeaders,
    body: AppidAppidModel.createTotpDeviceBody,
    response: {
      200: AppidAppidModel.createTotpDeviceResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
      operationId: 'createTotpDevice',
    },
  })
  .get('/appid-<appId>/recipe/totp/device/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getTotpDevicesQuery,
    headers: AppidAppidModel.getTotpDevicesHeaders,
    response: {
      200: AppidAppidModel.getTotpDevicesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description: 'Retrieve a list of TOTP devices for a user.\n',
      operationId: 'getTotpDevices',
    },
  })
  .post('/appid-<appId>/recipe/totp/device/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.removeTotpDeviceHeaders,
    body: AppidAppidModel.removeTotpDeviceBody,
    response: {
      200: AppidAppidModel.removeTotpDeviceResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description:
        'Remove a TOTP device for a user. If all devices are removed, TOTP is disabled for the user.\n',
      operationId: 'removeTotpDevice',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/totp/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.verifyTotpCodeHeaders,
    body: AppidAppidModel.verifyTotpCodeBody,
    response: {
      200: AppidAppidModel.verifyTotpCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description: 'Check if a TOTP code is valid against any of the TOTP devices for a user.\n',
      operationId: 'verifyTotpCode',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/totp/device/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.verifyTotpDeviceHeaders,
    body: AppidAppidModel.verifyTotpDeviceBody,
    response: {
      200: AppidAppidModel.verifyTotpDeviceResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Totp Recipe'],
      description:
        'Mark a TOTP device as verified if the given TOTP code is valid for that device.\n',
      operationId: 'verifyTotpDevice',
    },
  })
  .get('/appid-<appId>/recipe/userid/map', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.userIdMappingGetMappingQuery,
    headers: AppidAppidModel.userIdMappingGetMappingHeaders,
    response: {
      200: AppidAppidModel.userIdMappingGetMappingResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserIdMapping Recipe'],
      description: 'Retrieve a UserIdMapping\n',
      operationId: 'userIdMappingGetMapping',
    },
  })
  .post('/appid-<appId>/recipe/userid/map', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userIdMappingCreateMappingHeaders,
    body: AppidAppidModel.userIdMappingCreateMappingBody,
    response: {
      200: AppidAppidModel.userIdMappingCreateMappingResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserIdMapping Recipe'],
      description: 'Create a mapping between a SuperTokens userId and an external userId.\n',
      operationId: 'userIdMappingCreateMapping',
    },
  })
  .post('/appid-<appId>/recipe/userid/map/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userIdMappingRemoveMappingHeaders,
    body: AppidAppidModel.userIdMappingRemoveMappingBody,
    response: {
      200: AppidAppidModel.userIdMappingRemoveMappingResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserIdMapping Recipe'],
      description: 'Delete a mapping between a SuperTokens userId and an external userId.\n',
      operationId: 'userIdMappingRemoveMapping',
    },
  })
  .put('/appid-<appId>/recipe/userid/external-user-id-info', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userIdMappingUpateExternalUserIdInfoHeaders,
    body: AppidAppidModel.userIdMappingUpateExternalUserIdInfoBody,
    response: {
      200: AppidAppidModel.userIdMappingUpateExternalUserIdInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['UserIdMapping Recipe'],
      description: 'Update or delete externalUserIdInfo\n',
      operationId: 'userIdMappingUpateExternalUserIdInfo',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signinup/code/check', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessCheckCodeHeaders,
    body: AppidAppidModel.passwordlessCheckCodeBody,
    response: {
      200: AppidAppidModel.passwordlessCheckCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description:
        'Tries to check if the passed userInputCode+deviceId combo or the linkCode is valid\n',
      operationId: 'passwordlessCheckCode',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signinup/code/consume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessTryUseCodeHeaders,
    body: AppidAppidModel.passwordlessTryUseCodeBody,
    response: {
      200: AppidAppidModel.passwordlessTryUseCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description:
        'Tries to consume the passed userInputCode+deviceId combo or the linkCode to sign the user in\n',
      operationId: 'passwordlessTryUseCode',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signinup/code', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessStartSignInHeaders,
    body: AppidAppidModel.passwordlessStartSignInBody,
    response: {
      200: AppidAppidModel.passwordlessStartSignInResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description:
        'Starts a sign in process by requesting a linkCode and a deviceId + userInputCode combination the user can use to sign in.\nPassing the optional deviceId signifies a resend code flow.\n',
      operationId: 'passwordlessStartSignIn',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signinup/code/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessRevokeCodeHeaders,
    body: AppidAppidModel.passwordlessRevokeCodeBody,
    response: {
      200: AppidAppidModel.passwordlessRevokeCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description: 'Revokes a code by id\n',
      operationId: 'passwordlessRevokeCode',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/signinup/codes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.passwordlessListCodesQuery,
    headers: AppidAppidModel.passwordlessListCodesHeaders,
    response: {
      200: AppidAppidModel.passwordlessListCodesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description: 'Lists all active passwordless codes of the user\n',
      operationId: 'passwordlessListCodes',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signinup/codes/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessRevokeAllCodesOfUserHeaders,
    body: AppidAppidModel.passwordlessRevokeAllCodesOfUserBody,
    response: {
      200: AppidAppidModel.passwordlessRevokeAllCodesOfUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description: 'Revokes all codes issued for the user\n',
      operationId: 'passwordlessRevokeAllCodesOfUser',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/user⠀⠀', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.passwordlessGetUserQuery,
    headers: AppidAppidModel.passwordlessGetUserHeaders,
    response: {
      200: AppidAppidModel.passwordlessGetUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description:
        "Get a user's information.\n\nAPI is tenant specific if querying by email or phone number.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
      operationId: 'passwordlessGetUser',
    },
  })
  .put('/appid-<appId>/<tenantId>/recipe/user⠀⠀', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.passwordlessPutUserHeaders,
    body: AppidAppidModel.passwordlessPutUserBody,
    response: {
      200: AppidAppidModel.passwordlessPutUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Passwordless Recipe'],
      description:
        "Update a user's information.\nIf the email or phoneNumber is set to null the previous value will be deleted. If they are not set (i.e., undefined/missing from the request), they are left as-is.\n",
      operationId: 'passwordlessPutUser',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailPasswordSigninHeaders,
    body: AppidAppidModel.emailPasswordSigninBody,
    response: {
      200: AppidAppidModel.emailPasswordSigninResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: 'Signin a user with email ID and password\n',
      operationId: 'emailPasswordSignin',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/signup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailPasswordSignupHeaders,
    body: AppidAppidModel.emailPasswordSignupBody,
    response: {
      200: AppidAppidModel.emailPasswordSignupResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: 'Signup a user with email ID and password\n',
      operationId: 'emailPasswordSignup',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/user', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.emailPasswordGetUserQuery,
    headers: AppidAppidModel.emailPasswordGetUserHeaders,
    response: {
      200: AppidAppidModel.emailPasswordGetUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description:
        "Get a user's information\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n",
      operationId: 'emailPasswordGetUser',
    },
  })
  .put('/appid-<appId>/<tenantId>/recipe/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailPasswordPutUserHeaders,
    body: AppidAppidModel.emailPasswordPutUserBody,
    response: {
      200: AppidAppidModel.emailPasswordPutUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: "Update a user's information\n",
      operationId: 'emailPasswordPutUser',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/user/password/reset/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailPasswordGetPasswordResetTokenHeaders,
    body: AppidAppidModel.emailPasswordGetPasswordResetTokenBody,
    response: {
      200: AppidAppidModel.emailPasswordGetPasswordResetTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: 'Generate a new reset password token for this user\n',
      operationId: 'emailPasswordGetPasswordResetToken',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/user/password/reset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailPasswordGetPasswordResetHeaders,
    body: AppidAppidModel.emailPasswordGetPasswordResetBody,
    response: {
      200: AppidAppidModel.emailPasswordGetPasswordResetResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: 'Reset a password using password reset token\n',
      operationId: 'emailPasswordGetPasswordReset',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/user/passwordhash/import', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userImportHeaders,
    body: AppidAppidModel.userImportBody,
    response: {
      200: AppidAppidModel.userImportResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailPassword Recipe'],
      description: 'Import a user with email ID and password hash\n',
      operationId: 'userImport',
    },
  })
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: AppidAppidModel.emailPasswordResetPasswordConsumeTokenHeaders,
      body: AppidAppidModel.emailPasswordResetPasswordConsumeTokenBody,
      response: {
        200: AppidAppidModel.emailPasswordResetPasswordConsumeTokenResponse200,
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['EmailPassword Recipe'],
        description: 'Consume a password reset token\n',
        operationId: 'emailPasswordResetPasswordConsumeToken',
      },
    },
  )
  .post('/appid-<appId>/<tenantId>/recipe/signinup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.thirdPartySigninupHeaders,
    body: AppidAppidModel.thirdPartySigninupBody,
    response: {
      200: AppidAppidModel.thirdPartySigninupResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ThirdParty Recipe'],
      description: 'Signin/up a user\n',
      operationId: 'thirdPartySigninup',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/user⠀', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.thirdPartyGetUserQuery,
    headers: AppidAppidModel.thirdPartyGetUserHeaders,
    response: {
      200: AppidAppidModel.thirdPartyGetUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ThirdParty Recipe'],
      description:
        "Get a user's information.\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
      operationId: 'thirdPartyGetUser',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/users/by-email', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.thirdPartyGetUsersByEmailQuery,
    headers: AppidAppidModel.thirdPartyGetUsersByEmailHeaders,
    response: {
      200: AppidAppidModel.thirdPartyGetUsersByEmailResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ThirdParty Recipe'],
      description: 'Get all users accounts associated with given email\n',
      operationId: 'thirdPartyGetUsersByEmail',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/user/email/verify/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailVerificationVerifyTokenHeaders,
    body: 'EmailVerificationVerifyTokenRequest',
    response: {
      200: AppidAppidModel.emailVerificationVerifyTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailVerification Recipe'],
      description: 'Generate a new email verification token for this user\n',
      operationId: 'emailVerificationVerifyToken',
    },
  })
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: AppidAppidModel.emailVerificationVerifyTokenRemoveHeaders,
      body: 'EmailVerificationVerifyTokenRequest',
      response: {
        200: AppidAppidModel.emailVerificationVerifyTokenRemoveResponse200,
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['EmailVerification Recipe'],
        description: 'Remove all unused email verification tokens for this user\n',
        operationId: 'emailVerificationVerifyTokenRemove',
      },
    },
  )
  .post('/appid-<appId>/<tenantId>/recipe/user/email/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailVerificationVerifyHeaders,
    body: AppidAppidModel.emailVerificationVerifyBody,
    response: {
      200: AppidAppidModel.emailVerificationVerifyResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailVerification Recipe'],
      description: 'Verify an email\n',
      operationId: 'emailVerificationVerify',
    },
  })
  .get('/appid-<appId>/recipe/user/email/verify', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.emailVerificationVerifyGetQuery,
    headers: AppidAppidModel.emailVerificationVerifyGetHeaders,
    response: {
      200: AppidAppidModel.emailVerificationVerifyGetResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailVerification Recipe'],
      description: 'Check if an email is verified\n',
      operationId: 'emailVerificationVerifyGet',
    },
  })
  .post('/appid-<appId>/recipe/user/email/verify/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.emailVerificationVerifyRemoveHeaders,
    body: 'EmailVerificationVerifyTokenRequest',
    response: {
      200: AppidAppidModel.emailVerificationVerifyRemoveResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailVerification Recipe'],
      description: 'Unverify an email\n',
      operationId: 'emailVerificationVerifyRemove',
    },
  })
  .get('/appid-<appId>/recipe/user/metadata', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.userMetadataReadQuery,
    headers: AppidAppidModel.userMetadataReadHeaders,
    response: {
      200: AppidAppidModel.userMetadataReadResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Metadata Recipe'],
      description: 'Gets the stored metadata object of the user\n',
      operationId: 'userMetadataRead',
    },
  })
  .put('/appid-<appId>/recipe/user/metadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userMetadataUpdateHeaders,
    body: AppidAppidModel.userMetadataUpdateBody,
    response: {
      200: AppidAppidModel.userMetadataUpdateResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Metadata Recipe'],
      description:
        'Updates the metadata object stored about the user by doing a shallow merge of the stored and the update JSONs\nand removing properties set to null on the root level of the update object. The merged object is then reserialized and stored.\n\ne.g.:\n  - stored: `{ "preferences": { "theme":"dark" }, "notifications": { "email": true }, "todos": ["example"] }`\n\n  - update: `{ "notifications": { "sms": true }, "todos": null }`\n\n  - result: `{ "preferences": { "theme":"dark" }, "notifications": { "sms": true } }`\n',
      operationId: 'userMetadataUpdate',
    },
  })
  .post('/appid-<appId>/recipe/user/metadata/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.userMetadataDeleteHeaders,
    body: AppidAppidModel.userMetadataDeleteBody,
    response: {
      200: AppidAppidModel.userMetadataDeleteResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Metadata Recipe'],
      description: 'Removes the entire metadata JSON stored about the user.\n',
      operationId: 'userMetadataDelete',
    },
  })
  .put('/appid-<appId>/<tenantId>/recipe/user/role', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.addUserRoleHeaders,
    body: AppidAppidModel.addUserRoleBody,
    response: {
      200: AppidAppidModel.addUserRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Creates a User Role mapping\n',
      operationId: 'addUserRole',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/user/role/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.removeUserRoleHeaders,
    body: AppidAppidModel.removeUserRoleBody,
    response: {
      200: AppidAppidModel.removeUserRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Removes a User Role mapping\n',
      operationId: 'removeUserRole',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/user/roles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUserRolesQuery,
    headers: AppidAppidModel.getUserRolesHeaders,
    response: {
      200: AppidAppidModel.getUserRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the user.\n',
      operationId: 'getUserRoles',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/role/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getRoleUsersQuery,
    headers: AppidAppidModel.getRoleUsersHeaders,
    response: {
      200: AppidAppidModel.getRoleUsersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Retrive the users associated with the role.\n',
      operationId: 'getRoleUsers',
    },
  })
  .put('/appid-<appId>/recipe/role', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.putRoleHeaders,
    body: AppidAppidModel.putRoleBody,
    response: {
      200: AppidAppidModel.putRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description:
        'Creates a role with permissions, can also be used to add permissions to a role\n',
      operationId: 'putRole',
    },
  })
  .get('/appid-<appId>/recipe/role/permissions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getRolePermissionsQuery,
    headers: AppidAppidModel.getRolePermissionsHeaders,
    response: {
      200: AppidAppidModel.getRolePermissionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Retrive the permissions associated with a role\n',
      operationId: 'getRolePermissions',
    },
  })
  .post('/appid-<appId>/recipe/role/permissions/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.removeRolePermissionsHeaders,
    body: AppidAppidModel.removeRolePermissionsBody,
    response: {
      200: AppidAppidModel.removeRolePermissionsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description:
        'Removes permissions mapped to a role, if no permissions are passed all permissions mapped to the role are removed\n',
      operationId: 'removeRolePermissions',
    },
  })
  .get('/appid-<appId>/recipe/permission/roles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getPermissionRolesQuery,
    headers: AppidAppidModel.getPermissionRolesHeaders,
    response: {
      200: AppidAppidModel.getPermissionRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Retrive the roles associated with the permission\n',
      operationId: 'getPermissionRoles',
    },
  })
  .post('/appid-<appId>/recipe/role/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.removeRoleHeaders,
    body: AppidAppidModel.removeRoleBody,
    response: {
      200: AppidAppidModel.removeRoleResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Deletes a role\n',
      operationId: 'removeRole',
    },
  })
  .get('/appid-<appId>/recipe/roles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getRolesHeaders,
    response: {
      200: AppidAppidModel.getRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User Roles Recipe'],
      description: 'Retrive all created roles\n',
      operationId: 'getRoles',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/session', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createNewSessionHeaders,
    body: AppidAppidModel.createNewSessionBody,
    response: {
      200: AppidAppidModel.createNewSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Create a new Session\n',
      operationId: 'createNewSession',
    },
  })
  .get('/appid-<appId>/recipe/session', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getSessionInfoQuery,
    headers: AppidAppidModel.getSessionInfoHeaders,
    response: {
      200: AppidAppidModel.getSessionInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Get user and session information for a given session handle\n',
      operationId: 'getSessionInfo',
    },
  })
  .post('/appid-<appId>/<tenantId>/recipe/session/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.deleteSessionHeaders,
    body: AppidAppidModel.deleteSessionBody,
    response: {
      200: AppidAppidModel.deleteSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description:
        'Delete a sesion\n\nIf revoking session by `userId`, the sessions are cleared across all tenants by default.\n\nNote: If `revokeAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      operationId: 'deleteSession',
    },
  })
  .post('/appid-<appId>/recipe/session/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.verifySessionHeaders,
    body: AppidAppidModel.verifySessionBody,
    response: {
      200: AppidAppidModel.verifySessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Verify a Session\n',
      operationId: 'verifySession',
    },
  })
  .post('/appid-<appId>/recipe/session/refresh', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.refreshSessionHeaders,
    body: AppidAppidModel.refreshSessionBody,
    response: {
      200: AppidAppidModel.refreshSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Refresh a Session\n',
      operationId: 'refreshSession',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/session/user', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUserSessionHandlesQuery,
    headers: AppidAppidModel.getUserSessionHandlesHeaders,
    response: {
      200: AppidAppidModel.getUserSessionHandlesResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description:
        'Get session handles for a user\n\nBy default, the session handles are fetched across all tenants. Set `fetchAcrossAllTenants` to `false` to get sessionHandles for the user for a particular tenant.\n\nNote: If `fetchAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      operationId: 'getUserSessionHandles',
    },
  })
  .post('/appid-<appId>/recipe/session/regenerate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.regenerateSessionHeaders,
    body: AppidAppidModel.regenerateSessionBody,
    response: {
      200: AppidAppidModel.regenerateSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Regenerate a session\n',
      operationId: 'regenerateSession',
    },
  })
  .get('/appid-<appId>/recipe/session/data', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getSessionDataQuery,
    headers: AppidAppidModel.getSessionDataHeaders,
    response: {
      200: AppidAppidModel.getSessionDataResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Get session data\n',
      operationId: 'getSessionData',
    },
  })
  .put('/appid-<appId>/recipe/session/data', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.putSessionDataHeaders,
    body: AppidAppidModel.putSessionDataBody,
    response: {
      200: AppidAppidModel.putSessionDataResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Change session data\n',
      operationId: 'putSessionData',
    },
  })
  .post('/appid-<appId>/recipe/jwt', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createSignedJWTHeaders,
    body: AppidAppidModel.createSignedJWTBody,
    response: {
      200: AppidAppidModel.createSignedJWTResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['JWT Recipe'],
      description: 'Create a signed JWT\n',
      operationId: 'createSignedJWT',
    },
  })
  .get('/appid-<appId>/recipe/jwt/jwks', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getAppidAppIdRecipeJwtJwksHeaders,
    response: {
      200: AppidAppidModel.getAppidAppIdRecipeJwtJwksResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['JWT Recipe'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      operationId: 'getAppid-<appId>RecipeJwtJwks',
    },
  })
  .get('/appid-<appId>/.well-known/jwks.json', () => { throw new Error('Not implemented') }, {
    response: {
      200: AppidAppidModel.getAppidAppIdWellKnownJwksJsonResponse200,
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      operationId: 'getAppid-<appId>.wellKnownJwks.json',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/jwt/data', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getJWTDataQuery,
    headers: AppidAppidModel.getJWTDataHeaders,
    response: {
      200: AppidAppidModel.getJWTDataResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Get JWT data for a session\n',
      operationId: 'getJWTData',
    },
  })
  .put('/appid-<appId>/<tenantId>/recipe/jwt/data', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.putJWTDataHeaders,
    body: AppidAppidModel.putJWTDataBody,
    response: {
      200: AppidAppidModel.putJWTDataResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Session Recipe'],
      description: 'Change JWT data for a session\n',
      operationId: 'putJWTData',
    },
  })
  .put('/appid-<appId>/recipe/dashboard/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.updateDashboardUserHeaders,
    body: AppidAppidModel.updateDashboardUserBody,
    response: {
      200: AppidAppidModel.updateDashboardUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: "Update a user's email or password\n",
      operationId: 'updateDashboardUser',
    },
  })
  .post('/appid-<appId>/recipe/dashboard/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createDashboardUserHeaders,
    body: AppidAppidModel.createDashboardUserBody,
    response: {
      200: AppidAppidModel.createDashboardUserResponse200,
      400: t.Void(),
      401: t.Void(),
      402: AppidAppidModel.createDashboardUserResponse402,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: 'Create a dashboard user\n',
      operationId: 'createDashboardUser',
    },
  })
  .delete('/appid-<appId>/recipe/dashboard/user', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.deleteDashboardUserQuery,
    headers: AppidAppidModel.deleteDashboardUserHeaders,
    response: {
      200: AppidAppidModel.deleteDashboardUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: 'Delete a dashboard user with their userId or email\n',
      operationId: 'deleteDashboardUser',
    },
  })
  .get('/appid-<appId>/recipe/dashboard/users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getAllDashboardUsersHeaders,
    response: {
      200: AppidAppidModel.getAllDashboardUsersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: 'Get a list of call the dashboard users\n',
      operationId: 'getAllDashboardUsers',
    },
  })
  .post('/appid-<appId>/recipe/dashboard/session/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.verifyDashboardUserSessionHeaders,
    body: AppidAppidModel.verifyDashboardUserSessionBody,
    response: {
      200: AppidAppidModel.verifyDashboardUserSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: "Verify a Dashboard user's sessionId\n",
      operationId: 'verifyDashboardUserSession',
    },
  })
  .delete('/appid-<appId>/recipe/dashboard/session', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.RevokeDashboardUsersSessionQuery,
    headers: AppidAppidModel.RevokeDashboardUsersSessionHeaders,
    response: {
      200: AppidAppidModel.RevokeDashboardUsersSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: "Revoke a Dashboard user's session\n",
      operationId: 'RevokeDashboardUsersSession',
    },
  })
  .post('/appid-<appId>/recipe/dashboard/signin', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.signInDashboardUserHeaders,
    body: AppidAppidModel.signInDashboardUserBody,
    response: {
      200: AppidAppidModel.signInDashboardUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: 'Signin a Dashboard user\n',
      operationId: 'signInDashboardUser',
    },
  })
  .get('/appid-<appId>/recipe/dashboard/user/sessions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getAllSessionsForDashboardUserQuery,
    headers: AppidAppidModel.getAllSessionsForDashboardUserHeaders,
    response: {
      200: AppidAppidModel.getAllSessionsForDashboardUserResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description: 'Get a list of the sessions for the dashboard user\n',
      operationId: 'getAllSessionsForDashboardUser',
    },
  })
  .get('/appid-<appId>/apiversion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getApiVersionQuery,
    headers: AppidAppidModel.getApiVersionHeaders,
    response: {
      200: AppidAppidModel.getApiVersionResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get a list of compatible CDI versions\n',
      operationId: 'getApiVersion',
    },
  })
  .get('/appid-<appId>/<tenantId>', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HelloResponse', 500: t.Void() },
    detail: {
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      operationId: 'getHelloOnRootPath',
    },
  })
  .get('/appid-<appId>/<tenantId>/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HelloResponse', 500: t.Void() },
    detail: {
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      operationId: 'getHello',
    },
  })
  .put('/appid-<appId>/<tenantId>/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HelloResponse', 500: t.Void() },
    detail: {
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      operationId: 'putHello',
    },
  })
  .post('/appid-<appId>/<tenantId>/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HelloResponse', 500: t.Void() },
    detail: {
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      operationId: 'postHello',
    },
  })
  .delete('/appid-<appId>/<tenantId>/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HelloResponse', 500: t.Void() },
    detail: {
      tags: ['Core'],
      description: 'Return a simple hello message\n',
      operationId: 'deleteHello',
    },
  })
  .get('/appid-<appId>/telemetry', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getTelemetryHeaders,
    response: {
      200: AppidAppidModel.getTelemetryResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Returns the telemetryID if it exists\n',
      operationId: 'getTelemetry',
    },
  })
  .get('/appid-<appId>/<tenantId>/users/count', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUsersCountQuery,
    headers: AppidAppidModel.getUsersCountHeaders,
    response: {
      200: AppidAppidModel.getUsersCountResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description:
        'Get number of users.\n\nAPI is tenant specific if `includeAllTenants` is false.\nElse, `tenantId` is ignored.\n',
      operationId: 'getUsersCount',
    },
  })
  .get('/appid-<appId>/users/count/active', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getActiveUsersCountQuery,
    headers: AppidAppidModel.getActiveUsersCountHeaders,
    response: {
      200: AppidAppidModel.getActiveUsersCountResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get number of active users.\n',
      operationId: 'getActiveUsersCount',
    },
  })
  .get('/appid-<appId>/<tenantId>/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUsersQuery,
    headers: AppidAppidModel.getUsersHeaders,
    response: {
      200: AppidAppidModel.getUsersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Core'], description: 'User Pagination\n', operationId: 'getUsers' },
  })
  .post('/appid-<appId>/user/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.deleteUserHeaders,
    body: AppidAppidModel.deleteUserBody,
    response: {
      200: AppidAppidModel.deleteUserResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Core'], description: 'Delete user\n', operationId: 'deleteUser' },
  })
  .get('/appid-<appId>/user/search/tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getSearchTagsHeaders,
    response: {
      200: AppidAppidModel.getSearchTagsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Retrieve available tags for search\n',
      operationId: 'getSearchTags',
    },
  })
  .get('/appid-<appId>/ee/featureflag', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getFeatureFlagHeaders,
    response: {
      200: AppidAppidModel.getFeatureFlagResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get a list of the enabled enterprise features\n',
      operationId: 'getFeatureFlag',
    },
  })
  .get('/appid-<appId>/ee/license', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getLicenseHeaders,
    response: {
      200: AppidAppidModel.getLicenseResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Core'], description: 'Retrieve license key\n', operationId: 'getLicense' },
  })
  .put('/appid-<appId>/ee/license', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.setLicenseHeaders,
    body: AppidAppidModel.setLicenseBody,
    response: {
      200: AppidAppidModel.setLicenseResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Core'], description: 'Set or sync license key\n', operationId: 'setLicense' },
  })
  .delete('/appid-<appId>/ee/license', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.deleteLicenseHeaders,
    response: {
      200: AppidAppidModel.deleteLicenseResponse200,
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Core'], description: 'Delete license key\n', operationId: 'deleteLicense' },
  })
  .get('/appid-<appId>/user/id', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUserIdQuery,
    headers: AppidAppidModel.getUserIdHeaders,
    response: {
      200: AppidAppidModel.getUserIdResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get user id from email or phone number\n',
      operationId: 'getUserId',
    },
  })
  .get('/appid-<appId>/<tenantId>/users/by-accountinfo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getUsersByAccountInfoQuery,
    headers: AppidAppidModel.getUsersByAccountInfoHeaders,
    response: {
      200: AppidAppidModel.getUsersByAccountInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description: 'Get users by email, phoneNumber or thirdParty info\n',
      operationId: 'getUsersByAccountInfo',
    },
  })
  .get('/appid-<appId>/requests/stats', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getRequestsStatsHeaders,
    response: {
      200: AppidAppidModel.getRequestsStatsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Core'],
      description:
        'Get requests stats for last 24 hours\n\n`averageRequestsPerSecond` and `peakRequestsPerSecond` would countain `1440` values corresponding to `now - 1440 minutes` until `now - 1 minute`.\n\nA value of `-1` would mean that there is no data for that minute.\n',
      operationId: 'getRequestsStats',
    },
  })
  .put('/appid-<appId>/recipe/multitenancy/tenant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createOrUpdateTenantPUTHeaders,
    body: AppidAppidModel.createOrUpdateTenantPUTBody,
    response: {
      200: AppidAppidModel.createOrUpdateTenantPUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nIf creating a new tenant, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n',
      operationId: 'createOrUpdateTenantPUT',
    },
  })
  .put('/appid-<appId>/recipe/multitenancy/tenant/v2', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createOrUpdateTenantV2PUTHeaders,
    body: AppidAppidModel.createOrUpdateTenantV2PUTBody,
    response: {
      200: AppidAppidModel.createOrUpdateTenantV2PUTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "Creates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the tenant.\n- `[]` (empty array): No login methods will be enabled for the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the tenant. For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new tenant, all the login methods will be disabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the tenant must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n",
      operationId: 'createOrUpdateTenantV2PUT',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/multitenancy/tenant', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.tenantConfigGetHeaders,
    response: {
      200: AppidAppidModel.tenantConfigGetResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a tenant config of the tenant specified by the url prefix.\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n",
      operationId: 'tenantConfigGet',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.tenantConfigV2GetHeaders,
    response: {
      200: AppidAppidModel.tenantConfigV2GetResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Get a tenant config of the tenant specified by the url prefix.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n',
      operationId: 'tenantConfigV2Get',
    },
  })
  .get('/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.tenantCoreConfigForDashboardGETHeaders,
    response: {
      200: AppidAppidModel.tenantCoreConfigForDashboardGETResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard Recipe'],
      description:
        'Get the core config of the tenant specified by the url prefix, along with the metadata of each of the fields.\n',
      operationId: 'tenantCoreConfigForDashboardGET',
    },
  })
  .post('/appid-<appId>/recipe/multitenancy/tenant/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.deleteTenantPOSTHeaders,
    body: AppidAppidModel.deleteTenantPOSTBody,
    response: {
      200: AppidAppidModel.deleteTenantPOSTResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description: 'Delete a tenant.\n\nRequest must originate from public tenant.\n',
      operationId: 'deleteTenantPOST',
    },
  })
  .get('/appid-<appId>/recipe/multitenancy/tenant/list', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.tenantListGETHeaders,
    response: {
      200: AppidAppidModel.tenantListGETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all tenants in an app.\n\nRequest must originate from public tenant.\n",
      operationId: 'tenantListGET',
    },
  })
  .get('/appid-<appId>/recipe/multitenancy/tenant/list/v2', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.tenantListV2GETHeaders,
    response: {
      200: AppidAppidModel.tenantListV2GETResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all tenants in an app.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public tenant.\n',
      operationId: 'tenantListV2GET',
    },
  })
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: AppidAppidModel.createOrUpdateTenantConfigPUTHeaders,
      body: AppidAppidModel.createOrUpdateTenantConfigPUTBody,
      response: {
        200: AppidAppidModel.createOrUpdateTenantConfigPUTResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Multitenancy Recipe'],
        description:
          'Creates or updates ThirdParty Provider Config for a tenant.\n\nIf `skipValidation` is set to true, the config will be saved without any validation.\n\nIf the config already exists for the given `tenantId` and `thirdPartyId`, the config in the core will be completely replaced with the config provided in the request body.\n\n**Validations done by the core:**\n\n`thirdPartyId` and `name` are required\n\nCommon to all providers:\n  - `clients` list:\n    - can be undefined or empty\n    - if contains 1 element, clientType can be empty or undefined\n    - if contains more than 1 element, clientType must be defined and unique\n  - for each element in `clients`:\n    - `clientId` must not be empty\n\nBuilt-in provider\'s specific validation is invoked if the `thirdPartyId` starts with the provider\'s id\n\nApple (id: apple):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `clientSecret` must be empty or undefined\n      - `additionalConfig` should contain the following keys:\n        - `keyId` must be a non empty string\n        - `teamId` must be a non empty string\n        - `privateKey` must be a non empty string\n\nGoogle Workspaces (id: google-workspaces):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `additionalConfig` may contain the key `hd`\n        - `hd` is optional\n        - if specified, it must be either `"*"`, or a valid domain\n\nBoxy SAML (id: boxy-saml):\n  - `clients`\n    - `additionalConfig` in the each element must contain `boxyURL` and must be non-empty string\n',
        operationId: 'createOrUpdateTenantConfigPUT',
      },
    },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: AppidAppidModel.deleteTenantConfigPOSTHeaders,
      body: AppidAppidModel.deleteTenantConfigPOSTBody,
      response: {
        200: AppidAppidModel.deleteTenantConfigPOSTResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Multitenancy Recipe'],
        description: 'Delete ThirdParty Provider config for a tenant.\n',
        operationId: 'deleteTenantConfigPOST',
      },
    },
  )
  .post('/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.addUserToTenantHeaders,
    body: AppidAppidModel.addUserToTenantBody,
    response: {
      200: AppidAppidModel.addUserToTenantResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Multitenancy Recipe'],
      description:
        "Add user's association with the tenant.\n\nUser will be added to the tenant based on the url prefix of the request.\n\nNote: To associate a user to a tenant, the tenant must be in the same database\nand user must already exist in the app\n",
      operationId: 'addUserToTenant',
    },
  })
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: AppidAppidModel.removeUserFromTenantHeaders,
      body: AppidAppidModel.removeUserFromTenantBody,
      response: {
        200: AppidAppidModel.removeUserFromTenantResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Multitenancy Recipe'],
        description:
          "Remove user's association with the tenant\n\nUser will be removed from the tenant based on the url prefix of the request.\n",
        operationId: 'removeUserFromTenant',
      },
    },
  )
  .get('/appid-<appId>/recipe/oauth/clients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getOAuth2ClientQuery,
    headers: AppidAppidModel.getOAuth2ClientHeaders,
    response: {
      200: AppidAppidModel.getOAuth2ClientResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Client\n',
      operationId: 'getOAuth2Client',
    },
  })
  .put('/appid-<appId>/recipe/oauth/clients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.updateOAuth2ClientHeaders,
    body: 'OauthClient',
    response: {
      200: AppidAppidModel.updateOAuth2ClientResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Update OAuth2 Client\n',
      operationId: 'updateOAuth2Client',
    },
  })
  .post('/appid-<appId>/recipe/oauth/clients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.createOAuth2ClientHeaders,
    body: 'OauthClient',
    response: {
      200: AppidAppidModel.createOAuth2ClientResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Create OAuth2 Client\n',
      operationId: 'createOAuth2Client',
    },
  })
  .get('/appid-<appId>/recipe/oauth/clients/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.listOAuth2ClientsQuery,
    headers: AppidAppidModel.listOAuth2ClientsHeaders,
    response: {
      200: AppidAppidModel.listOAuth2ClientsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'List OAuth2 Clients\n',
      operationId: 'listOAuth2Clients',
    },
  })
  .post('/appid-<appId>/recipe/oauth/clients/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.removeOAuth2ClientHeaders,
    body: AppidAppidModel.removeOAuth2ClientBody,
    response: {
      200: AppidAppidModel.removeOAuth2ClientResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Remove OAuth2 Client\n',
      operationId: 'removeOAuth2Client',
    },
  })
  .get('/appid-<appId>/recipe/oauth/auth/requests/consent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getOAuth2ConsentRequestQuery,
    headers: AppidAppidModel.getOAuth2ConsentRequestHeaders,
    response: {
      200: AppidAppidModel.getOAuth2ConsentRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Consent Request\n',
      operationId: 'getOAuth2ConsentRequest',
    },
  })
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: AppidAppidModel.acceptOAuth2ConsentRequestQuery,
      headers: AppidAppidModel.acceptOAuth2ConsentRequestHeaders,
      body: AppidAppidModel.acceptOAuth2ConsentRequestBody,
      response: {
        200: AppidAppidModel.acceptOAuth2ConsentRequestResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['OAuth2Provider Recipe'],
        description: 'Accept OAuth2 Consent Request\n',
        operationId: 'acceptOAuth2ConsentRequest',
      },
    },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: AppidAppidModel.rejectOAuth2ConsentRequestQuery,
      headers: AppidAppidModel.rejectOAuth2ConsentRequestHeaders,
      body: AppidAppidModel.rejectOAuth2ConsentRequestBody,
      response: {
        200: AppidAppidModel.rejectOAuth2ConsentRequestResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['OAuth2Provider Recipe'],
        description: 'Reject OAuth2 Consent Request\n',
        operationId: 'rejectOAuth2ConsentRequest',
      },
    },
  )
  .get('/appid-<appId>/recipe/oauth/auth/requests/login', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getOAuth2LoginRequestQuery,
    headers: AppidAppidModel.getOAuth2LoginRequestHeaders,
    response: {
      200: AppidAppidModel.getOAuth2LoginRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Login Request\n',
      operationId: 'getOAuth2LoginRequest',
    },
  })
  .put('/appid-<appId>/recipe/oauth/auth/requests/login/accept', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.acceptOAuth2LoginRequestQuery,
    headers: AppidAppidModel.acceptOAuth2LoginRequestHeaders,
    body: AppidAppidModel.acceptOAuth2LoginRequestBody,
    response: {
      200: AppidAppidModel.acceptOAuth2LoginRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Login Request\n',
      operationId: 'acceptOAuth2LoginRequest',
    },
  })
  .put('/appid-<appId>/recipe/oauth/auth/requests/login/reject', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.rejectOAuth2LoginRequestQuery,
    headers: AppidAppidModel.rejectOAuth2LoginRequestHeaders,
    body: AppidAppidModel.rejectOAuth2LoginRequestBody,
    response: {
      200: AppidAppidModel.rejectOAuth2LoginRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Login Request\n',
      operationId: 'rejectOAuth2LoginRequest',
    },
  })
  .put('/appid-<appId>/recipe/oauth/auth/requests/logout/accept', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.acceptOAuth2LogoutRequestHeaders,
    body: AppidAppidModel.acceptOAuth2LogoutRequestBody,
    response: {
      200: AppidAppidModel.acceptOAuth2LogoutRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Logout Request\n',
      operationId: 'acceptOAuth2LogoutRequest',
    },
  })
  .put('/appid-<appId>/recipe/oauth/auth/requests/logout/reject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.rejectOAuth2LogoutRequestHeaders,
    body: AppidAppidModel.rejectOAuth2LogoutRequestBody,
    response: {
      200: AppidAppidModel.rejectOAuth2LogoutRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Logout Request\n',
      operationId: 'rejectOAuth2LogoutRequest',
    },
  })
  .post('/appid-<appId>/recipe/oauth/session/revoke', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.revokeOAuth2SessionHeaders,
    body: AppidAppidModel.revokeOAuth2SessionBody,
    response: {
      200: AppidAppidModel.revokeOAuth2SessionResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Session\n',
      operationId: 'revokeOAuth2Session',
    },
  })
  .post('/appid-<appId>/recipe/oauth/token/revoke', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.revokeOAuth2TokenHeaders,
    body: AppidAppidModel.revokeOAuth2TokenBody,
    response: {
      200: AppidAppidModel.revokeOAuth2TokenResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      operationId: 'revokeOAuth2Token',
    },
  })
  .post('/appid-<appId>/recipe/oauth/tokens/revoke', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.revokeOAuth2TokensHeaders,
    body: AppidAppidModel.revokeOAuth2TokensBody,
    response: {
      200: AppidAppidModel.revokeOAuth2TokensResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      operationId: 'revokeOAuth2Tokens',
    },
  })
  .get('/appid-<appId>/recipe/oauth/auth', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getOAuth2AuthHeaders,
    response: {
      200: AppidAppidModel.getOAuth2AuthResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Auth\n',
      operationId: 'getOAuth2Auth',
    },
  })
  .post('/appid-<appId>/recipe/oauth/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.getOAuth2TokenHeaders,
    body: AppidAppidModel.getOAuth2TokenBody,
    response: {
      200: AppidAppidModel.getOAuth2TokenResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Token\n',
      operationId: 'getOAuth2Token',
    },
  })
  .get('/appid-<appId>/recipe/oauth/sessions/logout', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AppidAppidModel.getOAuth2SessionsLogoutQuery,
    headers: AppidAppidModel.getOAuth2SessionsLogoutHeaders,
    response: {
      200: AppidAppidModel.getOAuth2SessionsLogoutResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Sessions Logout\n',
      operationId: 'getOAuth2SessionsLogout',
    },
  })
  .post('/appid-<appId>/recipe/oauth/introspect', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AppidAppidModel.introspectOAuth2TokenHeaders,
    body: AppidAppidModel.introspectOAuth2TokenBody,
    response: {
      200: AppidAppidModel.introspectOAuth2TokenResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['OAuth2Provider Recipe'],
      description: 'Introspect OAuth2 Token\n',
      operationId: 'introspectOAuth2Token',
    },
  })

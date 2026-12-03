import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TokenSchema,
  EmailVerificationVerifyTokenRequestSchema,
  ThirdPartyIdSchema,
  ThirdPartyUserIdSchema,
  ThirdPartyEmailSchema,
  EmailSchema,
  PasswordSchema,
  UserIdSchema,
  RoleSchema,
  PhoneNumberSchema,
  CodeIdSchema,
  DeviceIdSchema,
  PreAuthSessionIdSchema,
  UserInputCodeSchema,
  LinkCodeSchema,
  OauthClientSchema,
  UserMetadataUpdateSchema,
  UserDataInJWTSchema,
  UserDataInDatabaseSchema,
  EnableAntiCsrfSchema,
  HandleSchema,
  SessionHandlesSchema,
  CreateJWTPayloadSchema,
  CreateJWTAlgorithmSchema,
  JwksDomainSchema,
  JwtValiditySchema,
  TenantIdSchema,
  ThirdPartyProviderConfigSchema,
  TenantInputSchema,
  TenantInputV2Schema,
} from '../components'

export const appidAppIdHandler = new Hono()
  .get(
    '/appid-<appId>/recipe/accountlinking/user/primary/check',
    sValidator('query', type({ recipeUserId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    sValidator('query', type({ primaryUserId: 'string', recipeUserId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ recipeUserId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ primaryUserId: 'string', recipeUserId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ recipeUserId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ userId: UserIdSchema, existingDeviceName: 'string', newDeviceName: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ userId: UserIdSchema, 'deviceName?': 'string', skew: 'number', period: 'number' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    sValidator('query', type({ userId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ userId: UserIdSchema, deviceName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ userId: UserIdSchema, totp: 'string', allowUnverifiedDevices: 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ userId: UserIdSchema, deviceName: 'string', totp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'query',
      type({ userId: 'string', 'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'" }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        superTokensUserId: UserIdSchema,
        externalUserId: 'string',
        'externalUserIdInfo?': 'string',
        'force?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        'force?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        externalUserIdInfo: 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(
        type(type({ email: EmailSchema, 'userInputCode?': UserInputCodeSchema })).or(
          type({ phoneNumber: PhoneNumberSchema, 'userInputCode?': UserInputCodeSchema }),
        ),
      ).or(type({ deviceId: DeviceIdSchema, 'userInputCode?': UserInputCodeSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ codeId: CodeIdSchema })).or(type({ preAuthSessionId: PreAuthSessionIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    sValidator(
      'query',
      type({
        'email?': 'string',
        'phoneNumber?': PhoneNumberSchema,
        'deviceId?': DeviceIdSchema,
        'preAuthSessionId?': PreAuthSessionIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ email: EmailSchema })).or(type({ phoneNumber: PhoneNumberSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'query',
      type({ 'userId?': 'string', 'email?': EmailSchema, 'phoneNumber?': PhoneNumberSchema }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'recipeUserId?': UserIdSchema,
        'email?': type(EmailSchema).or('null'),
        'phoneNumber?': type(PhoneNumberSchema).or('null'),
        userId: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'email?': EmailSchema, 'password?': PasswordSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'email?': EmailSchema, 'password?': PasswordSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator('query', type({ 'email?': EmailSchema, 'userId?': UserIdSchema })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'recipeUserId?': UserIdSchema, 'email?': EmailSchema, 'password?': PasswordSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ userId: UserIdSchema, email: EmailSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'method?': "'token'", 'token?': TokenSchema, 'newPassword?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'email?': EmailSchema,
        'passwordHash?': 'string',
        'hashingAlgorithm?': "'argon2' | 'bcrypt' | 'firebase_scrypt'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'token?': TokenSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
        'email?': ThirdPartyEmailSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
      }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    sValidator('query', type({ email: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'method?': "'token'", 'token?': TokenSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    sValidator('query', type({ 'userId?': 'string', 'email?': 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    sValidator('query', type({ userId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'userId?': UserIdSchema, 'metadataUpdate?': UserMetadataUpdateSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'userId?': UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    sValidator('query', type({ userId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    sValidator('query', type({ role: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ role: RoleSchema, 'permissions?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    sValidator('query', type({ role: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ role: RoleSchema, 'permissions?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    sValidator('query', type({ permission: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'userId?': UserIdSchema,
        'userDataInJWT?': UserDataInJWTSchema,
        'userDataInDatabase?': UserDataInDatabaseSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'useDynamicSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    sValidator('query', type({ 'sessionHandle?': HandleSchema })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ 'sessionHandles?': SessionHandlesSchema })).or(
        type({ userId: UserIdSchema, 'revokeAcrossAllTenants?': 'boolean' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'accessToken?': TokenSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'doAntiCsrfCheck?': 'boolean',
        'checkDatabase?': type('boolean').describe(
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        ),
        'antiCsrfToken?': TokenSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        'antiCsrfToken?': TokenSchema,
        useDynamicSigningKey: 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    sValidator(
      'query',
      type({ 'userId?': 'string', 'fetchAcrossAllTenants?': "'true' | 'false'" }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'accessToken?': TokenSchema, 'userDataInJWT?': UserDataInJWTSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    sValidator('query', type({ 'sessionHandle?': HandleSchema })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'sessionHandle?': HandleSchema, 'userDataInDatabase?': UserDataInDatabaseSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'payload?': CreateJWTPayloadSchema,
        'algorithm?': CreateJWTAlgorithmSchema,
        'jwksDomain?': JwksDomainSchema,
        'validity?': JwtValiditySchema,
        'useStaticSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator('query', type({ 'sessionHandle?': HandleSchema })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ 'sessionHandle?': HandleSchema, 'userDataInJWT?': UserDataInJWTSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type(type({ 'email?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' })).or(
        type({ 'userId?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'email?': 'string', 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator('query', type({ 'email?': 'string', 'userId?': 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'sessionId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    sValidator('query', type({ 'sessionId?': 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'email?': 'string', 'password?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    sValidator('query', type({ 'userId?': 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    sValidator('query', type({ 'websiteDomain?': 'string', 'apiDomain?': 'string' })),
    sValidator('header', type({ 'authorization?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/<tenantId>/', (c) => { throw new Error('Not implemented') })
  .get('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .put('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .post('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .delete('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/telemetry',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    sValidator(
      'query',
      type({
        'includeRecipeIds?': 'string',
        'includeAllTenants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    sValidator(
      'query',
      type({
        since: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    sValidator(
      'query',
      type({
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
      }),
    ),
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    sValidator('json', type({ userId: UserIdSchema, 'removeAllLinkedAccounts?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    sValidator('json', type({ 'licenseKey?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    sValidator('query', type({ 'userId?': 'string' })),
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    sValidator(
      'query',
      type({
        'email?': 'string',
        'phoneNumber?': 'string',
        'thirdPartyId?': 'string',
        'thirdPartyUserId?': 'string',
        doUnionOfAccountInfo: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    sValidator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ tenantId: TenantIdSchema })).and(TenantInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type(type({ tenantId: TenantIdSchema })).and(TenantInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ tenantId: TenantIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({ config: ThirdPartyProviderConfigSchema, 'skipValidation?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ thirdPartyId: ThirdPartyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator('query', type({ clientId: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    sValidator(
      'query',
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'clientName?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'clientId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    sValidator('query', type({ consentChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    sValidator('query', type({ consentChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    sValidator('query', type({ consentChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    sValidator('query', type({ loginChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    sValidator('query', type({ loginChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    sValidator('query', type({ loginChallenge: 'string' })),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'challenge?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'challenge?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'sessionHandle?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ 'client_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        'iss?': 'string',
        'inputBody?': type({}),
        'useStaticSigningKey?': 'boolean',
        'authorizationHeader?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    sValidator(
      'query',
      type({
        'clientId?': 'string',
        'idTokenHint?': 'string',
        'postLogoutRedirectUri?': 'string',
        'state?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    sValidator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    sValidator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

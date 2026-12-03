import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    tbValidator(
      'query',
      Type.Object({
        primaryUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        primaryUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        existingDeviceName: Type.String({ examples: ['My Authy App'] }),
        newDeviceName: Type.String({ examples: ['A better name for my TOTP device'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        deviceName: Type.Optional(Type.String({ examples: ['My Authy App'] })),
        skew: Type.Number({ examples: [0] }),
        period: Type.Number({ examples: [30] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    tbValidator('query', Type.Object({ userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        deviceName: Type.String({ examples: ['My Authy App'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        totp: Type.String({ examples: ['123456'] }),
        allowUnverifiedDevices: Type.Boolean({ examples: [false] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        deviceName: Type.String({ examples: ['My Authy App'] }),
        totp: Type.String({ examples: ['123456'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.String(),
        userIdType: Type.Optional(
          Type.Union([Type.Literal('SUPERTOKENS'), Type.Literal('EXTERNAL'), Type.Literal('ANY')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        superTokensUserId: UserIdSchema,
        externalUserId: Type.String({ examples: ['externalId'] }),
        externalUserIdInfo: Type.Optional(
          Type.String({ examples: ['Info about external userId'] }),
        ),
        force: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        userIdType: Type.Optional(
          Type.Union([Type.Literal('SUPERTOKENS'), Type.Literal('EXTERNAL'), Type.Literal('ANY')]),
        ),
        force: Type.Optional(Type.Boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        userIdType: Type.Optional(
          Type.Union([Type.Literal('SUPERTOKENS'), Type.Literal('EXTERNAL'), Type.Literal('ANY')]),
        ),
        externalUserIdInfo: Type.Union([
          Type.String({ examples: ['new external userId info'] }),
          Type.Null(),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        Type.Object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        Type.Object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          { email: EmailSchema, userInputCode: Type.Optional(UserInputCodeSchema) },
          { examples: [{ email: 'test@example.com' }] },
        ),
        Type.Object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: Type.Optional(UserInputCodeSchema),
        }),
        Type.Object({
          deviceId: DeviceIdSchema,
          userInputCode: Type.Optional(UserInputCodeSchema),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ codeId: CodeIdSchema }),
        Type.Object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String()),
        phoneNumber: Type.Optional(PhoneNumberSchema),
        deviceId: Type.Optional(DeviceIdSchema),
        preAuthSessionId: Type.Optional(PreAuthSessionIdSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ email: EmailSchema }),
        Type.Object({ phoneNumber: PhoneNumberSchema }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        email: Type.Optional(EmailSchema),
        phoneNumber: Type.Optional(PhoneNumberSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        recipeUserId: Type.Optional(UserIdSchema),
        email: Type.Optional(Type.Union([EmailSchema, Type.Null()])),
        phoneNumber: Type.Optional(Type.Union([PhoneNumberSchema, Type.Null()])),
        userId: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ email: Type.Optional(EmailSchema), password: Type.Optional(PasswordSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ email: Type.Optional(EmailSchema), password: Type.Optional(PasswordSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    tbValidator(
      'query',
      Type.Object({ email: Type.Optional(EmailSchema), userId: Type.Optional(UserIdSchema) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        recipeUserId: Type.Optional(UserIdSchema),
        email: Type.Optional(EmailSchema),
        password: Type.Optional(PasswordSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ userId: UserIdSchema, email: EmailSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        method: Type.Optional(Type.Literal('token')),
        token: Type.Optional(TokenSchema),
        newPassword: Type.Optional(Type.String({ examples: ['newpassword123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(EmailSchema),
        passwordHash: Type.Optional(Type.String({ examples: ['passwordHash'] })),
        hashingAlgorithm: Type.Optional(
          Type.Union([
            Type.Literal('argon2'),
            Type.Literal('bcrypt'),
            Type.Literal('firebase_scrypt'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ token: Type.Optional(TokenSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        thirdPartyId: Type.Optional(ThirdPartyIdSchema),
        thirdPartyUserId: Type.Optional(ThirdPartyUserIdSchema),
        email: Type.Optional(ThirdPartyEmailSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        thirdPartyId: Type.Optional(ThirdPartyIdSchema),
        thirdPartyUserId: Type.Optional(ThirdPartyUserIdSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    tbValidator(
      'query',
      Type.Object({ email: Type.String({ examples: ['john.doe@example.com'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        method: Type.Optional(Type.Literal('token')),
        token: Type.Optional(TokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        email: Type.Optional(Type.String({ examples: ['johndoe@gmail.com'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    tbValidator(
      'query',
      Type.Object({ userId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(UserIdSchema),
        metadataUpdate: Type.Optional(UserMetadataUpdateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ userId: Type.Optional(UserIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    tbValidator(
      'query',
      Type.Object({ userId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    tbValidator('query', Type.Object({ role: Type.String({ examples: ['admin'] }) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        role: RoleSchema,
        permissions: Type.Optional(Type.Array(Type.String({ examples: ['permission'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    tbValidator('query', Type.Object({ role: Type.String({ examples: ['admin'] }) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        role: RoleSchema,
        permissions: Type.Optional(Type.Array(Type.String({ examples: ['permission'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    tbValidator('query', Type.Object({ permission: Type.String({ examples: ['permission'] }) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.Optional(UserIdSchema),
        userDataInJWT: Type.Optional(UserDataInJWTSchema),
        userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
        enableAntiCsrf: Type.Optional(EnableAntiCsrfSchema),
        useDynamicSigningKey: Type.Optional(
          Type.Boolean({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [false],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    tbValidator('query', Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ sessionHandles: Type.Optional(SessionHandlesSchema) }),
        Type.Object({
          userId: UserIdSchema,
          revokeAcrossAllTenants: Type.Optional(Type.Boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accessToken: Type.Optional(TokenSchema),
        enableAntiCsrf: Type.Optional(EnableAntiCsrfSchema),
        doAntiCsrfCheck: Type.Optional(Type.Boolean({ examples: [false] })),
        checkDatabase: Type.Optional(
          Type.Boolean({
            description:
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            examples: [false],
          }),
        ),
        antiCsrfToken: Type.Optional(TokenSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: Type.Optional(TokenSchema),
        useDynamicSigningKey: Type.Boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        fetchAcrossAllTenants: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        accessToken: Type.Optional(TokenSchema),
        userDataInJWT: Type.Optional(UserDataInJWTSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    tbValidator('query', Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionHandle: Type.Optional(HandleSchema),
        userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        payload: Type.Optional(CreateJWTPayloadSchema),
        algorithm: Type.Optional(CreateJWTAlgorithmSchema),
        jwksDomain: Type.Optional(JwksDomainSchema),
        validity: Type.Optional(JwtValiditySchema),
        useStaticSigningKey: Type.Optional(
          Type.Boolean({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [true],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    tbValidator('query', Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionHandle: Type.Optional(HandleSchema),
        userDataInJWT: Type.Optional(UserDataInJWTSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          newPassword: Type.Optional(Type.String({ examples: ['password@123'] })),
          newEmail: Type.Optional(Type.String({ examples: ['test2@example.com'] })),
        }),
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['ue21r-fw32r3-d121-d1'] })),
          newPassword: Type.Optional(Type.String({ examples: ['password@123'] })),
          newEmail: Type.Optional(Type.String({ examples: ['test2@example.com'] })),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        password: Type.Optional(Type.String({ examples: ['password@123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        userId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionId: Type.Optional(Type.String({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    tbValidator(
      'query',
      Type.Object({
        sessionId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        password: Type.Optional(Type.String({ examples: ['password@123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    tbValidator(
      'query',
      Type.Object({
        websiteDomain: Type.Optional(Type.String({ examples: ['https://example.com'] })),
        apiDomain: Type.Optional(Type.String({ examples: ['https://api.example.com'] })),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/<tenantId>/', (c) => { throw new Error('Not implemented') })
  .get('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .put('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .post('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .delete('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/telemetry',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    tbValidator(
      'query',
      Type.Object({
        includeRecipeIds: Type.Optional(Type.String({ examples: ['val1,val2,val3..'] })),
        includeAllTenants: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    tbValidator(
      'query',
      Type.Object({
        since: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    tbValidator(
      'query',
      Type.Object({
        includeRecipeIds: Type.Optional(Type.String({ examples: ['val1,val2,val3..'] })),
        paginationToken: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        timeJoinedOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        phone: Type.Optional(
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
        recipe: Type.Optional(Type.String({ examples: ['emailpassword'] })),
        provider: Type.Optional(Type.String({ examples: ['google'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: Type.Optional(Type.Boolean({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        licenseKey: Type.Optional(Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    tbValidator(
      'query',
      Type.Object({
        email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
        phoneNumber: Type.Optional(Type.String({ examples: ['+911234567890'] })),
        thirdPartyId: Type.Optional(Type.String({ examples: ['google'] })),
        thirdPartyUserId: Type.Optional(Type.String({ examples: ['1234567890'] })),
        doUnionOfAccountInfo: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([Type.Object({ tenantId: TenantIdSchema }), TenantInputSchema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([Type.Object({ tenantId: TenantIdSchema }), TenantInputV2Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ tenantId: TenantIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ thirdPartyId: ThirdPartyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    tbValidator('query', Type.Object({ clientId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String({ examples: ['1234567890'] })),
        clientName: Type.Optional(Type.String({ examples: ['My App'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientId: Type.Optional(
          Type.String({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    tbValidator(
      'query',
      Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    tbValidator(
      'query',
      Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        context: Type.Optional(Type.Object({})),
        grantAccessTokenAudience: Type.Optional(Type.Array(Type.String())),
        grantScope: Type.Optional(Type.Array(Type.String())),
        handledAt: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2019-08-24T14:15:22Z'] }),
        ),
        remember: Type.Optional(Type.Boolean()),
        rememberFor: Type.Optional(Type.Integer()),
        session: Type.Optional(
          Type.Object({
            accessToken: Type.Optional(Type.Any()),
            idToken: Type.Optional(Type.Any()),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    tbValidator(
      'query',
      Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        error: Type.Optional(Type.String()),
        errorDebug: Type.Optional(Type.String()),
        errorDescription: Type.Optional(Type.String()),
        errorHint: Type.Optional(Type.String()),
        statusCode: Type.Optional(Type.Integer({ examples: [400] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    tbValidator(
      'query',
      Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    tbValidator(
      'query',
      Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        acr: Type.Optional(Type.String()),
        amr: Type.Optional(Type.Array(Type.String())),
        context: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        extendSessionLifespan: Type.Optional(Type.Boolean({ examples: [true] })),
        forceSubjectIdentifier: Type.Optional(Type.String()),
        identityProviderSessionId: Type.Optional(Type.String()),
        remember: Type.Optional(Type.Boolean({ examples: [true] })),
        rememberFor: Type.Optional(Type.Integer({ examples: [0] })),
        subject: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    tbValidator(
      'query',
      Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        error: Type.Optional(Type.String()),
        errorDebug: Type.Optional(Type.String()),
        errorDescription: Type.Optional(Type.String()),
        errorHint: Type.Optional(Type.String()),
        statusCode: Type.Optional(Type.Integer({ examples: [0] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ challenge: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ challenge: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ sessionHandle: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        client_id: Type.Optional(
          Type.String({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        iss: Type.Optional(Type.String({ examples: ['https://api.auth.com'] })),
        inputBody: Type.Optional(Type.Object({}, { examples: [{}] })),
        useStaticSigningKey: Type.Optional(Type.Boolean({ examples: [false] })),
        authorizationHeader: Type.Optional(Type.String({ examples: ['Bearer 1234567890'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    tbValidator(
      'query',
      Type.Object({
        clientId: Type.Optional(
          Type.String({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
        ),
        idTokenHint: Type.Optional(Type.String()),
        postLogoutRedirectUri: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    tbValidator(
      'header',
      Type.Object({
        rid: Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String()),
        'cdi-version': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

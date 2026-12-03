import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    sValidator(
      'query',
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        existingDeviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        newDeviceName: v.pipe(
          v.string(),
          v.metadata({ examples: ['A better name for my TOTP device'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    sValidator('query', v.object({ userId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        allowUnverifiedDevices: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        superTokensUserId: UserIdSchema,
        externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
        externalUserIdInfo: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
        ),
        force: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        force: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        externalUserIdInfo: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['new external userId info'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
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
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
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
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.object({ email: EmailSchema, userInputCode: v.optional(UserInputCodeSchema) }),
          v.metadata({ examples: [{ email: 'test@example.com' }] }),
        ),
        v.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: v.optional(UserInputCodeSchema),
        }),
        v.object({ deviceId: DeviceIdSchema, userInputCode: v.optional(UserInputCodeSchema) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.object({ codeId: CodeIdSchema }),
        v.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    sValidator(
      'query',
      v.partial(
        v.object({
          email: v.string(),
          phoneNumber: PhoneNumberSchema,
          deviceId: DeviceIdSchema,
          preAuthSessionId: PreAuthSessionIdSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([v.object({ email: EmailSchema }), v.object({ phoneNumber: PhoneNumberSchema })]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: EmailSchema,
          phoneNumber: PhoneNumberSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          recipeUserId: v.optional(UserIdSchema),
          email: v.optional(v.nullable(EmailSchema)),
          phoneNumber: v.optional(v.nullable(PhoneNumberSchema)),
        }),
        v.check((input) => ['userId'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ email: EmailSchema, password: PasswordSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ email: EmailSchema, password: PasswordSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator('query', v.partial(v.object({ email: EmailSchema, userId: UserIdSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ recipeUserId: UserIdSchema, email: EmailSchema, password: PasswordSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ userId: UserIdSchema, email: EmailSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          method: v.literal('token'),
          token: TokenSchema,
          newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpassword123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: EmailSchema,
          passwordHash: v.pipe(v.string(), v.metadata({ examples: ['passwordHash'] })),
          hashingAlgorithm: v.picklist(['argon2', 'bcrypt', 'firebase_scrypt']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ token: TokenSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
          email: ThirdPartyEmailSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    sValidator(
      'query',
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ method: v.literal('token'), token: TokenSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'query',
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ userId: UserIdSchema, metadataUpdate: UserMetadataUpdateSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    sValidator(
      'query',
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    sValidator(
      'query',
      v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    sValidator(
      'query',
      v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    sValidator(
      'query',
      v.object({ permission: v.pipe(v.string(), v.metadata({ examples: ['permission'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          userId: UserIdSchema,
          userDataInJWT: UserDataInJWTSchema,
          userDataInDatabase: UserDataInDatabaseSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          useDynamicSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    sValidator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(v.object({ sessionHandles: SessionHandlesSchema })),
        v.object({ userId: UserIdSchema, revokeAcrossAllTenants: v.optional(v.boolean()) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          accessToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          doAntiCsrfCheck: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          checkDatabase: v.pipe(
            v.boolean(),
            v.description(
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            ),
            v.metadata({ examples: [false] }),
          ),
          antiCsrfToken: TokenSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: v.optional(TokenSchema),
        useDynamicSigningKey: v.boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: v.picklist(['true', 'false']),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ accessToken: TokenSchema, userDataInJWT: UserDataInJWTSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    sValidator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({ sessionHandle: HandleSchema, userDataInDatabase: UserDataInDatabaseSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          payload: CreateJWTPayloadSchema,
          algorithm: CreateJWTAlgorithmSchema,
          jwksDomain: JwksDomainSchema,
          validity: JwtValiditySchema,
          useStaticSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ sessionHandle: HandleSchema, userDataInJWT: UserDataInJWTSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
        v.partial(
          v.object({
            userId: v.pipe(v.string(), v.metadata({ examples: ['ue21r-fw32r3-d121-d1'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'query',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          sessionId: v.pipe(v.string(), v.metadata({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    sValidator(
      'query',
      v.partial(
        v.object({
          sessionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    sValidator(
      'query',
      v.partial(
        v.object({
          websiteDomain: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
          apiDomain: v.pipe(v.string(), v.metadata({ examples: ['https://api.example.com'] })),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/<tenantId>/', (c) => { throw new Error('Not implemented') })
  .get('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .put('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .post('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .delete('/appid-<appId>/<tenantId>/hello', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/telemetry',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    sValidator(
      'query',
      v.object({
        includeRecipeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
        ),
        includeAllTenants: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    sValidator(
      'query',
      v.object({
        since: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1679875200000] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          includeRecipeIds: v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
          paginationToken: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          timeJoinedOrder: v.picklist(['ASC', 'DESC']),
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          phone: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [911234567890] }),
          ),
          recipe: v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] })),
          provider: v.pipe(v.string(), v.metadata({ examples: ['google'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    sValidator(
      'json',
      v.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    sValidator(
      'query',
      v.object({
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+911234567890'] }))),
        thirdPartyId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
        thirdPartyUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
        doUnionOfAccountInfo: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    sValidator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputV2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ tenantId: TenantIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ thirdPartyId: ThirdPartyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator('query', v.object({ clientId: v.string() })),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [250] }),
          ),
          pageToken: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
          clientName: v.pipe(v.string(), v.metadata({ examples: ['My App'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    sValidator(
      'query',
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    sValidator(
      'query',
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          context: v.object({}),
          grantAccessTokenAudience: v.array(v.string()),
          grantScope: v.array(v.string()),
          handledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: v.boolean(),
          rememberFor: v.pipe(v.number(), v.integer()),
          session: v.partial(v.object({ accessToken: v.any(), idToken: v.any() })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    sValidator(
      'query',
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          error: v.string(),
          errorDebug: v.string(),
          errorDescription: v.string(),
          errorHint: v.string(),
          statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    sValidator(
      'query',
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    sValidator(
      'query',
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        acr: v.optional(v.string()),
        amr: v.optional(v.array(v.string())),
        context: v.optional(v.nullable(v.string())),
        extendSessionLifespan: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        forceSubjectIdentifier: v.optional(v.string()),
        identityProviderSessionId: v.optional(v.string()),
        remember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        rememberFor: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
        subject: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    sValidator(
      'query',
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          error: v.string(),
          errorDebug: v.string(),
          errorDescription: v.string(),
          errorHint: v.string(),
          statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ challenge: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ challenge: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ sessionHandle: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          iss: v.pipe(v.string(), v.metadata({ examples: ['https://api.auth.com'] })),
          inputBody: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
          useStaticSigningKey: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          authorizationHeader: v.pipe(v.string(), v.metadata({ examples: ['Bearer 1234567890'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    sValidator(
      'query',
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
          idTokenHint: v.string(),
          postLogoutRedirectUri: v.string(),
          state: v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    sValidator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    sValidator('json', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

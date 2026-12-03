import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    sValidator(
      'query',
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        existingDeviceName: z.string().meta({ examples: ['My Authy App'] }),
        newDeviceName: z.string().meta({ examples: ['A better name for my TOTP device'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z
          .string()
          .meta({ examples: ['My Authy App'] })
          .exactOptional(),
        skew: z.number().meta({ examples: [0] }),
        period: z.number().meta({ examples: [30] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    sValidator('query', z.object({ userId: z.string() })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        totp: z.string().meta({ examples: ['123456'] }),
        allowUnverifiedDevices: z.boolean().meta({ examples: [false] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
        totp: z.string().meta({ examples: ['123456'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        superTokensUserId: UserIdSchema,
        externalUserId: z.string().meta({ examples: ['externalId'] }),
        externalUserIdInfo: z
          .string()
          .meta({ examples: ['Info about external userId'] })
          .exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        force: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        externalUserIdInfo: z
          .string()
          .nullable()
          .meta({ examples: ['new external userId info'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z
          .object({ email: EmailSchema, userInputCode: UserInputCodeSchema.exactOptional() })
          .meta({ examples: [{ email: 'test@example.com' }] }),
        z.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: UserInputCodeSchema.exactOptional(),
        }),
        z.object({ deviceId: DeviceIdSchema, userInputCode: UserInputCodeSchema.exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.object({ codeId: CodeIdSchema }),
        z.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    sValidator(
      'query',
      z.object({
        email: z.string().exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        deviceId: DeviceIdSchema.exactOptional(),
        preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([z.object({ email: EmailSchema }), z.object({ phoneNumber: PhoneNumberSchema })]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: EmailSchema.exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .looseObject({
          recipeUserId: UserIdSchema.exactOptional(),
          email: EmailSchema.nullable().exactOptional(),
          phoneNumber: PhoneNumberSchema.nullable().exactOptional(),
        })
        .refine((val) => ['userId'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'query',
      z.object({ email: EmailSchema.exactOptional(), userId: UserIdSchema.exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        recipeUserId: UserIdSchema.exactOptional(),
        email: EmailSchema.exactOptional(),
        password: PasswordSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ userId: UserIdSchema, email: EmailSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        method: z.literal('token').exactOptional(),
        token: TokenSchema.exactOptional(),
        newPassword: z
          .string()
          .meta({ examples: ['newpassword123'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: EmailSchema.exactOptional(),
        passwordHash: z
          .string()
          .meta({ examples: ['passwordHash'] })
          .exactOptional(),
        hashingAlgorithm: z.enum(['argon2', 'bcrypt', 'firebase_scrypt']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ token: TokenSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
        email: ThirdPartyEmailSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    sValidator(
      'query',
      z.object({ email: z.string().meta({ examples: ['john.doe@example.com'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ method: z.literal('token').exactOptional(), token: TokenSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['johndoe@gmail.com'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', EmailVerificationVerifyTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'query',
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema.exactOptional(),
        metadataUpdate: UserMetadataUpdateSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ userId: UserIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ userId: UserIdSchema, role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    sValidator(
      'query',
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    sValidator('query', z.object({ role: z.string().meta({ examples: ['admin'] }) })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    sValidator('query', z.object({ role: z.string().meta({ examples: ['admin'] }) })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    sValidator('query', z.object({ permission: z.string().meta({ examples: ['permission'] }) })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ role: RoleSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    sValidator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
        z.object({ sessionHandles: SessionHandlesSchema.exactOptional() }),
        z.object({ userId: UserIdSchema, revokeAcrossAllTenants: z.boolean().exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: TokenSchema.exactOptional(),
        useDynamicSigningKey: z.boolean(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        fetchAcrossAllTenants: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        accessToken: TokenSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    sValidator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.xor([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'query',
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    sValidator(
      'query',
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    sValidator(
      'query',
      z.object({
        websiteDomain: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        apiDomain: z
          .string()
          .meta({ examples: ['https://api.example.com'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    sValidator(
      'query',
      z.object({
        includeRecipeIds: z
          .string()
          .meta({ examples: ['val1,val2,val3..'] })
          .exactOptional(),
        includeAllTenants: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    sValidator(
      'query',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    sValidator(
      'query',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        licenseKey: z
          .string()
          .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    sValidator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    sValidator(
      'query',
      z.object({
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
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    sValidator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ tenantId: TenantIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ thirdPartyId: ThirdPartyIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ recipeUserId: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator('query', z.object({ clientId: z.string() })),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OauthClientSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    sValidator(
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    sValidator(
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    sValidator(
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    sValidator(
      'query',
      z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    sValidator(
      'query',
      z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    sValidator(
      'query',
      z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ challenge: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ challenge: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ sessionHandle: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        client_id: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    sValidator(
      'query',
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
        idTokenHint: z.string().exactOptional(),
        postLogoutRedirectUri: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    sValidator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

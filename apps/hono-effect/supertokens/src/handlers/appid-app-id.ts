import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          existingDeviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          newDeviceName: Schema.String.annotate({
            jsonSchemaExamples: ['A better name for my TOTP device'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          ),
          skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          allowUnverifiedDevices: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          superTokensUserId: UserIdSchema,
          externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
          externalUserIdInfo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
          ),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          externalUserIdInfo: Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['new external userId info'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: EmailSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }).annotate({ jsonSchemaExamples: [{ email: 'test@example.com' }] }),
          Schema.Struct({
            phoneNumber: PhoneNumberSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }),
          Schema.Struct({
            deviceId: DeviceIdSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ codeId: CodeIdSchema }),
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          deviceId: Schema.optionalKey(DeviceIdSchema),
          preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ email: EmailSchema }),
          Schema.Struct({ phoneNumber: PhoneNumberSchema }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(EmailSchema),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            recipeUserId: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(Schema.NullOr(EmailSchema)),
            phoneNumber: Schema.optionalKey(Schema.NullOr(PhoneNumberSchema)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['userId'].every((key) => key in input))),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          userId: Schema.optionalKey(UserIdSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.optionalKey(UserIdSchema),
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, email: EmailSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
          newPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['newpassword123'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          passwordHash: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['passwordHash'] }),
          ),
          hashingAlgorithm: Schema.optionalKey(
            Schema.Literals(['argon2', 'bcrypt', 'firebase_scrypt']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
          email: Schema.optionalKey(ThirdPartyEmailSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          metadataUpdate: Schema.optionalKey(UserMetadataUpdateSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(UserIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permission: Schema.String.annotate({ jsonSchemaExamples: ['permission'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ role: RoleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          useDynamicSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ sessionHandles: Schema.optionalKey(SessionHandlesSchema) }),
          Schema.Struct({
            userId: UserIdSchema,
            revokeAcrossAllTenants: Schema.optionalKey(Schema.Boolean),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          doAntiCsrfCheck: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          checkDatabase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
              jsonSchemaExamples: [false],
            }),
          ),
          antiCsrfToken: Schema.optionalKey(TokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          antiCsrfToken: Schema.optionalKey(TokenSchema),
          useDynamicSigningKey: Schema.Boolean,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(CreateJWTPayloadSchema),
          algorithm: Schema.optionalKey(CreateJWTAlgorithmSchema),
          jwksDomain: Schema.optionalKey(JwksDomainSchema),
          validity: Schema.optionalKey(JwtValiditySchema),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [true],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/appid-<appId>/.well-known/jwks.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
          }),
          Schema.Struct({
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ue21r-fw32r3-d121-d1'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rf32f-f32342f-32f-323r2f3-23'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          websiteDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          apiDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.example.com'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          includeAllTenants: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1679875200000] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          paginationToken: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeJoinedOrder: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [911234567890] }),
          ),
          recipe: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
          ),
          provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['google'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          removeAllLinkedAccounts: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+911234567890'] }),
          ),
          thirdPartyId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['google'] }),
          ),
          thirdPartyUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          doUnionOfAccountInfo: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputV2Schema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: TenantIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: ThirdPartyProviderConfigSchema,
          skipValidation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ thirdPartyId: ThirdPartyIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [250] }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          clientName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My App'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.Struct({})),
          grantAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
          grantScope: Schema.optionalKey(Schema.Array(Schema.String)),
          handledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: Schema.optionalKey(Schema.Boolean),
          rememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          session: Schema.optionalKey(
            Schema.Struct({
              accessToken: Schema.optionalKey(Schema.Unknown),
              idToken: Schema.optionalKey(Schema.Unknown),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acr: Schema.optionalKey(Schema.String),
          amr: Schema.optionalKey(Schema.Array(Schema.String)),
          context: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extendSessionLifespan: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          forceSubjectIdentifier: Schema.optionalKey(Schema.String),
          identityProviderSessionId: Schema.optionalKey(Schema.String),
          remember: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          rememberFor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          subject: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionHandle: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iss: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.auth.com'] }),
          ),
          inputBody: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          authorizationHeader: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer 1234567890'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
          ),
          idTokenHint: Schema.optionalKey(Schema.String),
          postLogoutRedirectUri: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

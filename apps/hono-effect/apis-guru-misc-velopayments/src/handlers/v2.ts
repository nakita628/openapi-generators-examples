import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateFundingAccountRequestV2Schema,
  FundingAccountTypeV2Schema,
  FundingRequestV2Schema,
  InviteUserRequestSchema,
  PasswordRequestSchema,
  PayeeTypeSchema,
  PayeeUserSelfUpdateRequestSchema,
  RegisterSmsRequestSchema,
  ResendTokenRequestSchema,
  RoleUpdateRequestSchema,
  SelfMFATypeUnregisterRequestSchema,
  SelfUpdatePasswordRequestSchema,
  TransferRequestV2Schema,
  UnregisterMFARequestSchema,
  UserDetailsUpdateRequestSchema,
  UserStatusSchema,
  UserTypeSchema,
} from '../components'

export const v2Handler = new Hono()
  .get('/v2/currencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/fundingAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
          type: Schema.optionalKey(FundingAccountTypeV2Schema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('accountName:asc')),
          ),
          sensitive: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/fundingAccounts',
    sValidator('json', Schema.toStandardSchemaV1(CreateFundingAccountRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fundingAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payors/:payorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          physicalAccountName: Schema.optionalKey(Schema.String),
          physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(
            Schema.isPattern(/[fundingRef|name|balance]+[:desc|:asc]/),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('fundingRef:asc'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FundingRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferRequestV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/supportedCountries', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(UserTypeSchema),
          status: Schema.optionalKey(UserStatusSchema),
          entityId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payeeType: Schema.optionalKey(PayeeTypeSchema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email:asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/invite',
    sValidator('json', Schema.toStandardSchemaV1(InviteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/registration/sms',
    sValidator('json', Schema.toStandardSchemaV1(RegisterSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/users/self', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/users/self/mfa/unregister',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SelfMFATypeUnregisterRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/password',
    sValidator('json', Schema.toStandardSchemaV1(SelfUpdatePasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/password/validate',
    sValidator('json', Schema.toStandardSchemaV1(PasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/self/userDetailsUpdate',
    sValidator('json', Schema.toStandardSchemaV1(PayeeUserSelfUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/mfa/unregister',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnregisterMFARequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RoleUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/tokens',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResendTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/unlock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserDetailsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

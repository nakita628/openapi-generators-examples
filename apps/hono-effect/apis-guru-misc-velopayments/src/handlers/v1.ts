import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccessTokenValidationRequestSchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  PayorCreateApiKeyRequestSchema,
  PayorCreateApplicationRequestSchema,
  PayorEmailOptOutRequestSchema,
  PayorLogoRequestSchema,
  ResetPasswordRequestSchema,
  SetNotificationsRequestSchema,
  UpdateWebhookRequestSchema,
  WithdrawPaymentRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/authenticate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('client_credentials')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/fundings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/deltas/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/fundings/:fundingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fundingId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/password/reset',
    sValidator('json', Schema.toStandardSchemaV1(ResetPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/paymentChannelRules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentaudit/fundings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/paymentaudit/payoutStatistics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments/:paymentId/withdraw',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WithdrawPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payorLinks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          descendantsOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          parentOfPayor: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payorLinks',
    sValidator('json', Schema.toStandardSchemaV1(CreatePayorLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayorCreateApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/applications/:applicationId/keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          applicationId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayorCreateApiKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payors/:payorId/branding',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/branding/logos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('form', Schema.toStandardSchemaV1(PayorLogoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payors/:payorId/reminderEmailsUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payorId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayorEmailOptOutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sourceAccounts/:sourceAccountId/notifications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetNotificationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/supportedCountries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/validate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccessTokenValidationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          payorId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks/:webhookId/ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

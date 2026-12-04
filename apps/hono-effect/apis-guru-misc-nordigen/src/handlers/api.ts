import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddressCountryEnumSchema,
  CreditorAccountWriteRequestSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  ExecutionRuleEnumSchema,
  FrequencyEnumSchema,
  InstructedAmountRequestSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaymentProductEnumSchema,
  PaymentWriteRequestSchema,
  RequisitionV2RequestSchema,
  TypeEnumSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/accounts/premium/:id/transactions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/details/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agreements/enduser/',
    sValidator('json', Schema.toStandardSchemaV1(EndUserAgreementRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_scope: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Unknown.pipe(
                        Schema.withDecodingDefaultType(
                          Effect.succeed(['balances', 'details', 'transactions']),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ).annotate({
            description:
              "Array containing one or several values of ['balances', 'details', 'transactions']",
          }),
          access_valid_for_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(90))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
            .annotate({
              description: 'Number of days from acceptance that the access can be used.',
            }),
          institution_id: Schema.String.annotate({ description: 'an Institution ID for this EUA' }),
          max_historical_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(730),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
            .annotate({ description: 'Maximum number of days of transaction data to retrieve.' }),
        }).annotate({ description: 'EndUserAgreement.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          payments_enabled: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/',
    sValidator('json', Schema.toStandardSchemaV1(PaymentWriteRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditor_account: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Registered creditor account',
          }),
          custom_payment_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({ description: 'Payment Custom Payment ID' }),
          ),
          debtor_account: Schema.Struct({
            account: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ).annotate({ description: 'Debtor account type identifier' }),
            ),
            address_country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2, {
                  expected: 'a string of at most 2 characters',
                }),
              ).annotate({ description: 'Debtor account address country' }),
            ),
            address_street: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({ description: 'Debtor account address street' }),
            ),
            currency: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 3, {
                  expected: 'a string of at most 3 characters',
                }),
              ).annotate({ description: 'Debtor account currency' }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 70, {
                expected: 'a string of at most 70 characters',
              }),
            ).annotate({ description: 'Debtor account name' }),
            post_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ).annotate({ description: 'Debtor account post code' }),
            ),
            type: TypeEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('IBAN')),
            ).annotate({ description: 'Debtor account type' }),
            type_number: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ).annotate({ description: 'Debtor account type identifier' }),
            ),
          })
            .annotate({ description: 'Debtor account write serializer.' })
            .annotate({ description: 'Debtor account', writeOnly: true }),
          description: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('GOCARDLESS')),
          ).annotate({ description: 'Payment description' }),
          institution_id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SWEDBANK_SANDBOX_SANDLV22')),
          ).annotate({ description: 'Institution ID for Payment', writeOnly: true }),
          instructed_amount: InstructedAmountRequestSchema.annotate({
            description: 'Instructed amount',
          }),
          payment_product: PaymentProductEnumSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ISCT')),
          ).annotate({ description: 'Payment product' }),
          periodic_payment: Schema.Struct({
            day_of_execution: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            execution_rule: ExecutionRuleEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('following')),
            ).annotate({ description: 'Behavior when periodic payment dates fall on holiday.' }),
            frequency: FrequencyEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('Monthly')),
            ),
            start_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          }).annotate({ description: 'Periodic Payment Serializer.' }),
          redirect: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Redirect URL to your application after payment is done' }),
          requested_execution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Payment Execution date (for periodic payments)' }),
          ),
        }).annotate({ description: 'PaymentWriteSerializer.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/payments/account/', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/payments/creditors/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          agent: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/creditors/',
    sValidator('json', Schema.toStandardSchemaV1(CreditorAccountWriteRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Creditor account type identifier' }),
          address_country: Schema.optionalKey(AddressCountryEnumSchema),
          address_street: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Creditor account address street' }),
          ),
          agent: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Creditor account BICFI Identifier' }),
          ),
          agent_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Creditor account agent name' }),
          ),
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 3, {
              expected: 'a string of at most 3 characters',
            }),
          ).annotate({ description: 'Creditor account currency' }),
          institution_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'an Institution ID for this CreditorAccount' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 70, {
              expected: 'a string of at most 70 characters',
            }),
          ).annotate({ description: 'Creditor account name' }),
          post_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Creditor account address post code' }),
          ),
          type: TypeEnumSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('IBAN')),
          ).annotate({ description: 'Creditor account type' }),
        }).annotate({ description: 'Creditor account write serializer.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requisitions/',
    sValidator('json', Schema.toStandardSchemaV1(RequisitionV2RequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_selection: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'option to enable account selection view for the end user' }),
          agreement: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'EUA associated with this requisition',
            }),
          ),
          institution_id: Schema.String.annotate({
            description: 'an Institution ID for this Requisition',
          }),
          redirect: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'redirect URL to your application after end-user authorization with ASPSP',
          }),
          redirect_immediate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'enable redirect back to the client after account list received',
            }),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'additional ID to identify the end user' }),
          ),
          ssn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
          ),
          user_language: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
          ),
        }).annotate({ description: 'RequisitionV2Serializer.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/requisitions/:id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/new/',
    sValidator('json', Schema.toStandardSchemaV1(JWTObtainPairRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(JWTObtainPairRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/refresh/',
    sValidator('json', Schema.toStandardSchemaV1(JWTRefreshRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(JWTRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

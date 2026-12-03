import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreatePayeesCSVRequestV3Schema,
  CreatePayeesRequestV3Schema,
  CreatePayoutRequestV3Schema,
  FundingRequestV3Schema,
  InstructPayoutRequestV3Schema,
  InvitationStatusV4Schema,
  InvitePayeeRequestV3Schema,
  OnboardedStatusV4Schema,
  PayeeType2Schema,
  SchedulePayoutRequestV3Schema,
  SetNotificationsRequest2Schema,
  SourceAccountTypeV3Schema,
  TransferRequestV3Schema,
  UpdatePayeeDetailsRequestV3Schema,
  UpdateRemoteIdRequestV3Schema,
  WatchlistStatusV3Schema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/payees',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          watchlistStatus: Schema.optionalKey(WatchlistStatusV3Schema),
          disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          onboardedStatus: Schema.optionalKey(OnboardedStatusV4Schema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bob Smith'] }),
          ),
          remoteId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['remoteId123'] }),
          ),
          payeeType: Schema.optionalKey(PayeeType2Schema),
          payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('displayName:asc')))
            .annotate({ jsonSchemaExamples: ['displayName:asc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees',
    sValidator('json', Schema.toStandardSchemaV1(CreatePayeesRequestV3Schema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CreatePayeesCSVRequestV3Schema)),
            ).annotate({ description: 'CSV File of payee data' }),
          ),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/batch/:batchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/deltas',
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/payors/:payorId/invitationStatus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
            }),
          ),
          invitationStatus: Schema.optionalKey(InvitationStatusV4Schema),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/:payeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payees/:payeeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvitePayeeRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePayeeDetailsRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateRemoteIdRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorName: Schema.optionalKey(Schema.String),
          remoteId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          sourceAccountName: Schema.optionalKey(Schema.String),
          sourceAmountFrom: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          sourceAmountTo: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          sourceCurrency: Schema.optionalKey(Schema.String),
          paymentAmountFrom: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          paymentAmountTo: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          paymentCurrency: Schema.optionalKey(Schema.String),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          paymentMemo: Schema.optionalKey(Schema.String),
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
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          payoutMemo: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'REJECTED',
              'SUBMITTED',
              'QUOTED',
              'INSTRUCTED',
              'COMPLETED',
              'INCOMPLETE',
              'CONFIRMED',
              'WITHDRAWN',
            ]),
          ),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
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
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remoteId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          sourceAmountFrom: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          sourceAmountTo: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          paymentAmountFrom: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          paymentAmountTo: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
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
          sort: Schema.optionalKey(Schema.String),
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/transactions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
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
  .post(
    '/v3/payouts',
    sValidator('json', Schema.toStandardSchemaV1(CreatePayoutRequestV3Schema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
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
                  Schema.Struct({
                    amount: Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(1n),
                    ).annotate({
                      description:
                        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                      jsonSchemaExamples: [1299],
                    }),
                    currency: Schema.String.check(
                      Schema.isPattern(/^[A-Z]{3}$/),
                      Schema.makeFilter((input) => [...input].length === 3, {
                        expected: 'a string of 3 characters',
                      }),
                    ).annotate({
                      description:
                        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                      jsonSchemaExamples: ['USD'],
                    }),
                    paymentMemo: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 40, {
                          expected: 'a string of at most 40 characters',
                        }),
                      ).annotate({
                        description:
                          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                        jsonSchemaExamples: ['my memo'],
                      }),
                    ),
                    paymentMetadata: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 512, {
                          expected: 'a string of at most 512 characters',
                        }),
                      ).annotate({
                        description:
                          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                        jsonSchemaExamples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                      }),
                    ),
                    payorPaymentId: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 0, {
                          expected: 'a string of at least 0 characters',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 40, {
                          expected: 'a string of at most 40 characters',
                        }),
                      ).annotate({
                        description:
                          'A reference identifier for the payor for the given payee payment',
                        jsonSchemaExamples: ['123211321ABSD'],
                      }),
                    ),
                    remoteId: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 100, {
                        expected: 'a string of at most 100 characters',
                      }),
                    ).annotate({
                      description: 'Your identifier for the payee',
                      jsonSchemaExamples: ['remoteId1234'],
                    }),
                    remoteSystemId: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length >= 1, {
                          expected: 'a string of at least 1 character',
                        }),
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({
                        description:
                          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                      }),
                    ),
                    sourceAccountName: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 64, {
                        expected: 'a string of at most 64 characters',
                      }),
                    ).annotate({
                      description: 'Must match a valid source account name belonging to the payor',
                      jsonSchemaExamples: ['MyAccountName'],
                    }),
                    transmissionType: Schema.optionalKey(
                      Schema.Literals(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']).annotate({
                        description:
                          'Optionally choose a specific transmission method for the payment',
                        jsonSchemaExamples: ['ACH'],
                      }),
                    ),
                  }).annotate({
                    description: 'Instruction for creating a payment',
                    jsonSchemaExamples: [
                      {
                        amount: 1299,
                        currency: 'USD',
                        paymentMemo: 'my memo',
                        paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
                        payorPaymentId: '123211321ABSD',
                        remoteId: 'remoteId1234',
                        remoteSystemId: 'remoteSystemId',
                        sourceAccountName: 'MyAccountName',
                        transmissionType: 'ACH',
                      },
                    ],
                  }),
                ),
              ),
            ).annotate({
              description:
                'Create a new payout from a CSV source file and return a location header with a link to get the payout',
            }),
          ),
          payorId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
              jsonSchemaDeprecated: true,
            }),
          ),
          payoutFromPayorId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            }),
          ),
          payoutToPayorId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InstructPayoutRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']),
          ),
          remoteId: Schema.optionalKey(Schema.String),
          payorPaymentId: Schema.optionalKey(Schema.String),
          sourceAccountName: Schema.optionalKey(Schema.String),
          transmissionType: Schema.optionalKey(Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
          paymentMemo: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchedulePayoutRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          physicalAccountName: Schema.optionalKey(Schema.String),
          physicalAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          fundingAccountId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          includeUserDeleted: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(SourceAccountTypeV3Schema),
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
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FundingRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetNotificationsRequest2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceAccountId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )

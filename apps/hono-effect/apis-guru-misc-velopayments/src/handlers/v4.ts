import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreatePayeesCSVRequestV4Schema,
  CreatePayeesRequestV4Schema,
  InvitationStatusV4Schema,
  InvitePayeeRequestV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PayeeType2Schema,
  UpdatePayeeDetailsRequestV4Schema,
  UpdateRemoteIdRequestV4Schema,
  WatchlistStatusV3Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/payees',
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
          ofacStatus: Schema.optionalKey(OfacStatusV4Schema),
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
    '/v4/payees',
    sValidator('json', Schema.toStandardSchemaV1(CreatePayeesRequestV4Schema)),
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
              Schema.decodeTo(Schema.Array(CreatePayeesCSVRequestV4Schema)),
            ).annotate({ description: 'CSV File of payee data' }),
          ),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/batch/:batchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/deltas',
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
    '/v4/payees/payors/:payorId/invitationStatus',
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
    '/v4/payees/:payeeId',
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
    '/v4/payees/:payeeId',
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
    '/v4/payees/:payeeId/invite',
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
    sValidator('json', Schema.toStandardSchemaV1(InvitePayeeRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/payeeDetailsUpdate',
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
    sValidator('json', Schema.toStandardSchemaV1(UpdatePayeeDetailsRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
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
    sValidator('json', Schema.toStandardSchemaV1(UpdateRemoteIdRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/fundings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          sourceAccountName: Schema.optionalKey(Schema.String),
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
    '/v4/paymentaudit/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorName: Schema.optionalKey(Schema.String),
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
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
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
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
          railsId: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
          ),
          postInstructFxStatus: Schema.optionalKey(
            Schema.Literals([
              'ANY',
              'INITIATED',
              'CANCELLED',
              'EXECUTED',
              'COMPLETED',
              'RETURNED',
              'RESUBMITTED',
              'REFUNDED',
            ]),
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
    '/v4/paymentaudit/payments/:paymentId',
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
    '/v4/paymentaudit/payoutStatistics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
          fromPayorName: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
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
    '/v4/paymentaudit/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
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
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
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
    '/v4/paymentaudit/transactions',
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
          include: Schema.optionalKey(Schema.Literals(['payorOnly', 'payorAndDescendants'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payments/deltas',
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

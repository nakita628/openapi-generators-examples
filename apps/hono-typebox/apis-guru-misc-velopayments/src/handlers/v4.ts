import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        watchlistStatus: Type.Optional(WatchlistStatusV3Schema),
        disabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        onboardedStatus: Type.Optional(OnboardedStatusV4Schema),
        email: Type.Optional(Type.String({ format: 'email', examples: ['bob@example.com'] })),
        displayName: Type.Optional(Type.String({ examples: ['Bob Smith'] })),
        remoteId: Type.Optional(Type.String({ examples: ['remoteId123'] })),
        payeeType: Type.Optional(PayeeType2Schema),
        payeeCountry: Type.Optional(Type.String({ examples: ['US'] })),
        ofacStatus: Type.Optional(OfacStatusV4Schema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z]+[:desc|:asc]',
            examples: ['displayName:asc'],
            default: 'displayName:asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees',
    tbValidator('json', CreatePayeesRequestV4Schema),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.Array(CreatePayeesCSVRequestV4Schema, { description: 'CSV File of payee data' }),
        ),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/batch/:batchId',
    tbValidator('param', Type.Object({ batchId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/deltas',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        updatedSince: Type.String({ format: 'date-time' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/payors/:payorId/invitationStatus',
    tbValidator(
      'param',
      Type.Object({
        payorId: Type.String({
          format: 'uuid',
          examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        payeeId: Type.Optional(
          Type.String({ format: 'uuid', examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
        invitationStatus: Type.Optional(InvitationStatusV4Schema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/:payeeId',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/payees/:payeeId',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/invite',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', InvitePayeeRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/payeeDetailsUpdate',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', UpdatePayeeDetailsRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', UpdateRemoteIdRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/fundings',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        sourceAccountName: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments',
    tbValidator(
      'query',
      Type.Object({
        payeeId: Type.Optional(Type.String({ format: 'uuid' })),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        payorName: Type.Optional(Type.String()),
        remoteId: Type.Optional(Type.String()),
        remoteSystemId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('ACCEPTED'),
            Type.Literal('AWAITING_FUNDS'),
            Type.Literal('FUNDED'),
            Type.Literal('UNFUNDED'),
            Type.Literal('BANK_PAYMENT_REQUESTED'),
            Type.Literal('REJECTED'),
            Type.Literal('ACCEPTED_BY_RAILS'),
            Type.Literal('CONFIRMED'),
            Type.Literal('FAILED'),
            Type.Literal('RETURNED'),
            Type.Literal('WITHDRAWN'),
          ]),
        ),
        transmissionType: Type.Optional(
          Type.Union([
            Type.Literal('ACH'),
            Type.Literal('SAME_DAY_ACH'),
            Type.Literal('WIRE'),
            Type.Literal('LOCAL'),
            Type.Literal('GACHO'),
          ]),
        ),
        sourceAccountName: Type.Optional(Type.String()),
        sourceAmountFrom: Type.Optional(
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
        sourceAmountTo: Type.Optional(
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
        sourceCurrency: Type.Optional(Type.String()),
        paymentAmountFrom: Type.Optional(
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
        paymentAmountTo: Type.Optional(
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
        paymentCurrency: Type.Optional(Type.String()),
        submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
        submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
        paymentMemo: Type.Optional(Type.String()),
        railsId: Type.Optional(Type.String()),
        scheduledForDateFrom: Type.Optional(Type.String({ format: 'date' })),
        scheduledForDateTo: Type.Optional(Type.String({ format: 'date' })),
        scheduleStatus: Type.Optional(
          Type.Union([
            Type.Literal('ANY'),
            Type.Literal('SCHEDULED'),
            Type.Literal('EXECUTED'),
            Type.Literal('FAILED'),
          ]),
        ),
        postInstructFxStatus: Type.Optional(
          Type.Union([
            Type.Literal('ANY'),
            Type.Literal('INITIATED'),
            Type.Literal('CANCELLED'),
            Type.Literal('EXECUTED'),
            Type.Literal('COMPLETED'),
            Type.Literal('RETURNED'),
            Type.Literal('RESUBMITTED'),
            Type.Literal('REFUNDED'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payoutStatistics',
    tbValidator('query', Type.Object({ payorId: Type.Optional(Type.String({ format: 'uuid' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        payoutMemo: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('ACCEPTED'),
            Type.Literal('REJECTED'),
            Type.Literal('SUBMITTED'),
            Type.Literal('QUOTED'),
            Type.Literal('INSTRUCTED'),
            Type.Literal('COMPLETED'),
            Type.Literal('INCOMPLETE'),
            Type.Literal('CONFIRMED'),
            Type.Literal('WITHDRAWN'),
          ]),
        ),
        submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
        submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
        fromPayorName: Type.Optional(Type.String()),
        scheduledForDateFrom: Type.Optional(Type.String({ format: 'date' })),
        scheduledForDateTo: Type.Optional(Type.String({ format: 'date' })),
        scheduleStatus: Type.Optional(
          Type.Union([
            Type.Literal('ANY'),
            Type.Literal('SCHEDULED'),
            Type.Literal('EXECUTED'),
            Type.Literal('FAILED'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts/:payoutId',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        remoteId: Type.Optional(Type.String()),
        remoteSystemId: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('ACCEPTED'),
            Type.Literal('AWAITING_FUNDS'),
            Type.Literal('FUNDED'),
            Type.Literal('UNFUNDED'),
            Type.Literal('BANK_PAYMENT_REQUESTED'),
            Type.Literal('REJECTED'),
            Type.Literal('ACCEPTED_BY_RAILS'),
            Type.Literal('CONFIRMED'),
            Type.Literal('FAILED'),
            Type.Literal('RETURNED'),
            Type.Literal('WITHDRAWN'),
          ]),
        ),
        sourceAmountFrom: Type.Optional(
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
        sourceAmountTo: Type.Optional(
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
        paymentAmountFrom: Type.Optional(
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
        paymentAmountTo: Type.Optional(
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
        submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
        submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
        transmissionType: Type.Optional(
          Type.Union([
            Type.Literal('ACH'),
            Type.Literal('SAME_DAY_ACH'),
            Type.Literal('WIRE'),
            Type.Literal('LOCAL'),
            Type.Literal('GACHO'),
          ]),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        sensitive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/transactions',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
        include: Type.Optional(
          Type.Union([Type.Literal('payorOnly'), Type.Literal('payorAndDescendants')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payments/deltas',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
        updatedSince: Type.String({ format: 'date-time' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
